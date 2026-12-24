import assert from 'node:assert/strict';
import { after, before, beforeEach, test } from 'node:test';
import {
  changeName, editAnswer, editIdea, markAnswer, markIdea, readAnswers, readIdeas, removeAnswer, removeIdea, voteForIdea, writeAnswer, writeIdea,
} from '../../lib/ideas.mjs';
import { FakeSupabase, addPlayer, call, makeDatabase, makeRequest, makeServices, makeUser } from './helpers.mjs';

const SCRIPT = '<img src=x onerror="alert(1)"><script>alert(2)</script>';
let database;
let services;
let admin;
let ada;
let ben;
before(async () => {
  database = await makeDatabase();
  services = makeServices(new FakeSupabase(), database);
});
beforeEach(async () => {
  await database.postgres.exec('DELETE FROM auth.users');
  ({ cookie: admin } = await addPlayer(services, makeUser({ email: 'admin@example.com', name: 'Real Admin' })));
  ({ cookie: ada } = await addPlayer(services, makeUser({ email: 'ada@example.com', name: 'Real Ada' })));
  ({ cookie: ben } = await addPlayer(services, makeUser({ email: 'ben@example.com', name: 'Real Ben' })));
});
after(() => database.postgres.close());

const send = (handle, method, cookie, body, options) => call(handle, makeRequest('/api/ideas', { method, cookie, body, ...options }), services);
const read = (cookie, query = '') => call(readIdeas, makeRequest(`/api/ideas${query}`, { cookie }), services);
const post = (cookie, words, name, kind = 'better') => send(writeIdea, 'POST', cookie, { kind, words, name });
const reply = (cookie, idea, words, name) => send(writeAnswer, 'POST', cookie, { idea, words, name });
const vote = (cookie, id, isVoted) => send(voteForIdea, 'PUT', cookie, { id, isVoted });
const wordsOf = ({ body }) => body.ideas.map(({ words }) => words);

test('everybody reads, only somebody signed in writes', async () => {
  const { body } = await post(ada, 'More hens', 'Ada');
  const { id } = body.idea;
  const reading = await read(null);
  assert.equal(reading.status, 200);
  assert.equal(reading.body.reader, null);
  assert.equal(reading.body.loginReady, true);
  assert.deepEqual(wordsOf(reading), ['More hens']);
  assert.equal(reading.body.ideas[0].isMine, false);
  const changes = [
    [writeIdea, 'POST', { kind: 'better', words: 'x', name: 'Eve' }], [writeAnswer, 'POST', { idea: id, words: 'x', name: 'Eve' }], [voteForIdea, 'PUT', { id, isVoted: true }],
    [editIdea, 'PUT', { id, words: 'x' }], [editAnswer, 'PUT', { id, words: 'x' }], [removeIdea, 'DELETE', { id }], [removeAnswer, 'DELETE', { id }],
    [changeName, 'PUT', { name: 'Eve' }], [markIdea, 'PATCH', { id, isDone: true }], [markAnswer, 'PATCH', { id, isHidden: true }],
  ];
  for (const [handle, method, values] of changes) {
    assert.equal((await send(handle, method, null, values)).status, 401, handle.name);
    assert.equal((await send(handle, method, admin, values, { origin: 'https://evil.example' })).status, 403, handle.name);
    assert.equal((await send(handle, method, admin, values, { origin: null })).status, 403, handle.name);
    assert.equal((await send(handle, method, admin, values, { type: 'text/plain' })).status, 415, handle.name);
  }
  assert.deepEqual((await read(null)).body, reading.body);
});

test('a nickname is chosen once, and nobody else gets it', async () => {
  const nameless = await post(ada, 'More hens');
  assert.equal(nameless.status, 409);
  assert.equal(nameless.body.trouble, 'name_needed');
  assert.equal((await read(ada)).body.reader.name, null);
  assert.equal((await post(ada, 'More hens', ' Ada  the Second ')).body.idea.name, 'Ada the Second');
  assert.equal((await post(ada, 'More geese', 'Another')).body.idea.name, 'Ada the Second');
  assert.equal((await read(ada)).body.reader.name, 'Ada the Second');
  const copy = await post(ben, 'Me too', 'ADA THE SECOND');
  assert.equal(copy.body.trouble, 'name_taken');
  for (const name of ['B', 'x'.repeat(21), 'ben@example.com', '<b>Ben</b>', 'Аda', 'Admin', 'a.d.m.i.n', 'ａｄｍｉｎ', 'The Moderator', ' . ', 'Be\u202en', 7, {}]) {
    assert.equal((await post(ben, 'Me too', name)).status, 400, String(name));
  }
  assert.equal((await post(ben, 'Me too', 'Őrült Benő')).status, 201);
});

test('a nickname can be changed once a week, and what was written before shows the new one', async () => {
  const rename = (cookie, name) => send(changeName, 'PUT', cookie, { name });
  assert.equal((await rename(ada, 'Ada')).body.trouble, 'no_name');
  const { id } = (await post(ada, 'More hens', 'Adda')).body.idea;
  await reply(ada, id, 'Many more');
  await post(ben, 'Fewer hens', 'Benny');
  assert.equal((await rename(ada, 'BENNY')).body.trouble, 'name_taken');
  for (const name of ['', 'x', 'Admin', 'ada@example.com', undefined, 5]) assert.equal((await rename(ada, name)).status, 400, String(name));
  assert.deepEqual((await rename(ada, 'Ada')).body, { name: 'Ada' }); // the refused ones do not count
  const { ideas, reader } = (await read(ada)).body;
  assert.deepEqual([reader.name, ideas[1].name, ideas[1].answers[0].name, ideas[0].name], ['Ada', 'Ada', 'Ada', 'Benny']);
  assert.equal((await rename(ada, 'Ada')).status, 200);
  const again = await Promise.all([rename(ada, 'Ada Two'), rename(ada, 'ADA')]);
  assert.deepEqual(again.map(({ status, body }) => [status, body.trouble]), [[429, 'too_soon'], [429, 'too_soon']]);
  assert.equal((await post(ben, 'I am Ada now', 'Ada')).body.idea.name, 'Benny');
  assert.equal((await rename(ben, 'Adda')).status, 200); // the old name is free
  await database.postgres.exec("UPDATE public.idea_names SET changed_at = changed_at - interval '7 days'");
  assert.deepEqual((await rename(ada, 'ADA')).body, { name: 'ADA' });
});

test('nothing from the Google account and no id of a player is ever sent out', async () => {
  const { body } = await post(ada, 'More hens', 'Hen Friend');
  const answers = [await reply(ben, body.idea.id, 'Yes', 'Benny'), await read(null), await read(ada), await read(ben), await read(admin)];
  const { rows } = await database.postgres.query('SELECT id FROM auth.users');
  const secrets = ['Real', 'example.com', 'googleusercontent', ...rows.map(({ id }) => id)];
  const text = JSON.stringify([body, ...answers.map((answer) => answer.body)]);
  secrets.forEach((secret) => assert.equal(text.includes(secret), false, secret));
});

test('only the author changes the words; the author and the admin delete', async () => {
  const { id } = (await post(ada, 'More hens', 'Ada')).body.idea;
  const answer = (await reply(ben, id, 'Yes', 'Benny')).body.answer.id;
  for (const other of [ben, admin]) assert.equal((await send(editIdea, 'PUT', other, { id, words: 'No hens' })).status, 403);
  for (const other of [ada, admin]) assert.equal((await send(editAnswer, 'PUT', other, { id: answer, words: 'No' })).status, 403);
  assert.equal((await send(removeIdea, 'DELETE', ben, { id })).status, 403);
  assert.equal((await send(removeAnswer, 'DELETE', ada, { id: answer })).status, 403);
  assert.deepEqual((await send(editIdea, 'PUT', ada, { id, words: ' Many hens ' })).body, { words: 'Many hens' });
  assert.deepEqual((await send(editAnswer, 'PUT', ben, { id: answer, words: 'Yes!' })).body, { words: 'Yes!' });
  const [idea] = (await read(ben)).body.ideas;
  assert.deepEqual([idea.words, idea.isEdited, idea.isMine, idea.answers[0].words, idea.answers[0].isEdited, idea.answers[0].isMine], ['Many hens', true, false, 'Yes!', true, true]);
  assert.equal((await send(removeAnswer, 'DELETE', admin, { id: answer })).status, 200);
  assert.equal((await send(removeIdea, 'DELETE', ada, { id })).status, 200);
  assert.equal((await send(removeIdea, 'DELETE', ada, { id })).status, 404);
  assert.deepEqual(wordsOf(await read(null)), []);
});

test('one vote per person, which can be taken back', async () => {
  const { id } = (await post(ada, 'More hens', 'Ada')).body.idea;
  assert.deepEqual((await vote(ben, id, true)).body, { votes: 1 });
  assert.deepEqual((await vote(ben, id, true)).body, { votes: 1 });
  assert.deepEqual((await vote(ada, id, true)).body, { votes: 2 });
  assert.deepEqual((await vote(ben, id, false)).body, { votes: 1 });
  assert.equal((await read(ada)).body.ideas[0].isVoted, true);
  assert.equal((await read(ben)).body.ideas[0].isVoted, false);
  assert.equal((await vote(ben, id + 1, true)).status, 404);
  assert.equal((await vote(ben, id, 'yes')).status, 400);
});

test('the admin hides and marks as done, nobody else', async () => {
  const { id } = (await post(ada, 'More hens', 'Ada')).body.idea;
  const answer = (await reply(ben, id, 'Rude words', 'Benny')).body.answer.id;
  assert.equal((await send(markIdea, 'PATCH', ada, { id, isDone: true })).status, 403);
  assert.equal((await send(markAnswer, 'PATCH', ada, { id: answer, isHidden: true })).status, 403);
  await send(markIdea, 'PATCH', admin, { id, isDone: true });
  await send(markAnswer, 'PATCH', admin, { id: answer, isHidden: true });
  const [seen] = (await read(ada)).body.ideas;
  assert.deepEqual([seen.isDone, seen.answers, seen.answerCount], [true, [], 0]);
  assert.equal((await read(admin)).body.ideas[0].answers[0].isHidden, true);
  assert.equal((await send(editAnswer, 'PUT', ben, { id: answer, words: 'x' })).status, 404);
  await send(markIdea, 'PATCH', admin, { id, isHidden: true });
  assert.deepEqual(wordsOf(await read(ada)), []);
  assert.deepEqual([(await read(admin)).body.ideas[0].isHidden, (await read(admin)).body.ideas[0].isDone], [true, true]);
  const earlier = await call(readAnswers, makeRequest(`/api/answers?idea=${id}&before=999`, { cookie: ben }), services);
  assert.deepEqual(earlier.body, { answers: [] });
  assert.equal((await reply(ben, id, 'Hello?')).status, 404);
  assert.equal((await vote(ben, id, true)).status, 404);
  assert.equal((await send(editIdea, 'PUT', ada, { id, words: 'x' })).status, 404);
  assert.equal((await send(markIdea, 'PATCH', admin, { id: id + 1, isDone: true })).status, 404);
  assert.equal((await send(markIdea, 'PATCH', admin, { id, isDone: 'yes' })).status, 400);
});

test('five ideas and thirty answers a day, also when they come at once or are deleted again', async () => {
  const { id } = (await post(ada, 'Idea', 'Ada')).body.idea;
  await send(removeIdea, 'DELETE', ada, { id });
  const ideas = await Promise.all(Array.from({ length: 7 }, (_, index) => post(ada, `Idea ${index}`)));
  const statuses = ideas.map(({ status }) => status).sort();
  assert.deepEqual(statuses, [201, 201, 201, 201, 429, 429, 429]);
  const target = ideas.find(({ status }) => status === 201).body.idea.id;
  await reply(ben, target, 'First', 'Benny');
  const answers = await Promise.all(Array.from({ length: 32 }, () => reply(ben, target, 'Again')));
  assert.equal(answers.filter(({ status }) => status === 201).length, 29);
  await database.postgres.exec("UPDATE public.idea_uses SET day = day - 1");
  assert.equal((await post(ada, 'A new day')).status, 201);
  assert.equal((await reply(ben, target, 'A new day')).status, 201);
});

test('words are cleaned and limited, and script stays a text', async () => {
  const { idea } = (await post(ada, `${SCRIPT}\r\n\n\n\n\u0000\u202eend\ud800`, 'Ada')).body;
  assert.equal(idea.words, `${SCRIPT}\n\nend\ufffd`);
  assert.equal((await post(ada, 'é'.repeat(1000))).status, 201);
  const tooLong = await post(ada, 'é'.repeat(1001));
  assert.deepEqual([tooLong.status, tooLong.body.error], [400, 'This is 1001 letters long. 1000 is the most']);
  for (const words of ['', ' \n ', '\u200b', undefined, null, 5, ['x']]) assert.equal((await post(ada, words)).status, 400, String(words));
  assert.equal((await post(ada, 'x', undefined, 'idea')).status, 400);
  assert.equal((await reply(ada, "1' or 1=1", 'x')).status, 400);
  assert.equal((await reply(ada, idea.id + 100, 'x')).status, 404);
  const towers = (await reply(ada, idea.id, `a${'\u0301\u0302'.repeat(40)}`)).body.answer.words;
  assert.equal([...towers.normalize('NFD')].length <= 4, true);
});

test('pages follow each other, by age and by votes, with what is done at the end', async () => {
  await post(ada, 'Idea 0', 'Ada');
  await database.postgres.exec("INSERT INTO public.ideas (player_id, kind, words) SELECT player_id, 'broken', 'Idea ' || number FROM public.idea_names, generate_series(1, 44) AS number");
  const byAge = [];
  let page = await read(null);
  byAge.push(...wordsOf(page));
  while (page.body.next) {
    page = await read(null, `?after=${page.body.next}`);
    byAge.push(...wordsOf(page));
  }
  assert.deepEqual(byAge, Array.from({ length: 45 }, (_, index) => `Idea ${44 - index}`));

  const { rows } = await database.postgres.query("SELECT id, words FROM public.ideas WHERE words IN ('Idea 3', 'Idea 7', 'Idea 9')");
  const idOf = (words) => Number(rows.find((row) => row.words === words).id);
  await vote(ada, idOf('Idea 3'), true);
  await vote(ben, idOf('Idea 3'), true);
  await vote(ben, idOf('Idea 7'), true);
  await vote(ben, idOf('Idea 9'), true);
  await send(markIdea, 'PATCH', admin, { id: idOf('Idea 9'), isDone: true });
  const byVotes = [];
  page = await read(null, '?order=votes');
  byVotes.push(...wordsOf(page));
  while (page.body.next) {
    page = await read(null, `?order=votes&after=${page.body.next}`);
    byVotes.push(...wordsOf(page));
  }
  assert.equal(new Set(byVotes).size, 45);
  assert.deepEqual([byVotes[0], byVotes[1], byVotes[2], byVotes[44]], ['Idea 3', 'Idea 7', 'Idea 44', 'Idea 9']);
  for (const after of ['1', '1.2.3', "1.1'--", '-2.1', '1.']) assert.equal((await read(null, `?after=${after}`)).status, 400, after);
});

test('below an idea stand its last three answers, the earlier ones are asked for', async () => {
  const { id } = (await post(ada, 'More hens', 'Ada')).body.idea;
  for (const words of ['one', 'two', 'three', 'four', 'five']) await reply(ada, id, words);
  const [idea] = (await read(null)).body.ideas;
  assert.equal(idea.answerCount, 5);
  assert.deepEqual(idea.answers.map(({ words }) => words), ['three', 'four', 'five']);
  const earlier = await call(readAnswers, makeRequest(`/api/answers?idea=${id}&before=${idea.answers[0].id}`), services);
  assert.deepEqual(earlier.body.answers.map(({ words }) => words), ['one', 'two']);
  assert.equal((await call(readAnswers, makeRequest('/api/answers'), services)).status, 400);
});

test('everything a player wrote goes away with the account', async () => {
  const { id } = (await post(ada, 'More hens', 'Ada')).body.idea;
  await reply(ben, id, 'Yes', 'Benny');
  await vote(ben, id, true);
  await database.postgres.exec("DELETE FROM auth.users WHERE id IN (SELECT player_id FROM public.idea_names WHERE name = 'Benny')");
  const [idea] = (await read(null)).body.ideas;
  assert.deepEqual([idea.votes, idea.answerCount], [0, 0]);
});

test('without a database the page says so', async () => {
  const answer = await call(readIdeas, makeRequest('/api/ideas'), { ...services, database: null });
  assert.equal(answer.status, 503);
});
