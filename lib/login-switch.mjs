// Signing in is offered only when Google is switched on in the Supabase project, so the button never leads to an error.
const TIMEOUT = 3000; // milliseconds
const KEPT_FOR = 60 * 1000; // milliseconds

export class LoginSwitch {
  constructor(config, send = fetch) {
    this.config = config;
    this.send = send;
    this.isOn = false;
    this.askedAt = null;
  }

  async isReady(now = Date.now()) {
    if (!this.config.hasLogin) return false;
    const isFresh = this.askedAt !== null && now - this.askedAt < KEPT_FOR;
    if (isFresh) return this.isOn;
    this.isOn = await this.ask();
    this.askedAt = now;
    return this.isOn;
  }

  async ask() {
    const { supabaseUrl, publishableKey } = this.config;
    const headers = { apikey: publishableKey };
    const signal = AbortSignal.timeout(TIMEOUT);
    try {
      const response = await this.send(`${supabaseUrl}/auth/v1/settings`, { headers, signal });
      const settings = await response.json();
      return settings.external?.google === true;
    } catch (error) {
      console.error('The settings of Supabase Auth cannot be read:', error.message);
      return false;
    }
  }
}
