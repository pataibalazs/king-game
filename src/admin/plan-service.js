// Talks to the server. With ?demo in the address there is a make-believe one, so the page can be tried without any.
const DAYS_PER_REQUEST = 60; // the server takes at most 62

class ServiceError extends Error {
  constructor(status) {
    super(`status ${status}`);
    this.status = status;
  }
}

class PlanService {
  async request(address, options = {}) {
    const response = await fetch(address, { credentials: 'same-origin', ...options });
    if (!response.ok) throw new ServiceError(response.status);
    return response.json();
  }

  // { loginReady, user: null | { name, picture, isAdmin } }
  me() {
    return this.request('/api/me');
  }

  async load(from, to) {
    const { days } = await this.request(`/api/admin/plan?from=${from}&to=${to}`);
    return days ?? {};
  }

  // days: { date: [id, ...] | null }. "onSaved" hears of every part that has arrived, in case a later one fails.
  async save(days, onSaved) {
    const entries = Object.entries(days);
    for (let start = 0; start < entries.length; start += DAYS_PER_REQUEST) {
      const part = Object.fromEntries(entries.slice(start, start + DAYS_PER_REQUEST));
      await this.put(part);
      onSaved(part);
    }
  }

  put(days) {
    const headers = { 'Content-Type': 'application/json' };
    const body = JSON.stringify({ days });
    return this.request('/api/admin/plan', { method: 'PUT', headers, body });
  }
}

// ?demo, or to see the other faces of the page: ?demo=visitor, ?demo=player, ?demo=broken
const DEMO_KEY = 'king-game-admin-demo';
const DEMO_USERS = {
  visitor: null,
  player: { name: 'Próba Játékos', picture: '', isAdmin: false },
};

export class DemoService extends PlanService {
  constructor(role) {
    super();
    this.role = role;
    const text = sessionStorage.getItem(DEMO_KEY); // so it can be loaded again like the real one
    this.days = JSON.parse(text) ?? {};
  }

  async me() {
    if (this.role === 'broken') throw new ServiceError(500);
    const admin = { name: 'Próba Admin', picture: '', isAdmin: true };
    const user = this.role in DEMO_USERS ? DEMO_USERS[this.role] : admin;
    return { loginReady: true, user };
  }

  async load(from, to) {
    const inside = Object.entries(this.days).filter(([date]) => date >= from && date <= to);
    return Object.fromEntries(inside);
  }

  async put(days) {
    Object.entries(days).forEach(([date, ids]) => {
      if (ids) this.days[date] = ids;
      else delete this.days[date];
    });
    sessionStorage.setItem(DEMO_KEY, JSON.stringify(this.days));
  }
}

export function createService(search = location.search) {
  const role = new URLSearchParams(search).get('demo');
  return role === null ? new PlanService() : new DemoService(role);
}
