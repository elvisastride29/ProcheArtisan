import assert from 'node:assert/strict';
import { beforeEach, describe, test } from 'node:test';
import { buildUrl, configureClient, http } from '../../src/api/client.js';
import { afterLoginUrl, checkAccess, homeFor } from '../../src/auth/guards.js';
import { matchRoute } from '../../src/router/match.js';
import { routes } from '../../src/router/routes.js';
import { html, safeUrl } from '../../src/utils/html.js';

const route = (path) => matchRoute(routes, path);

describe('routes', () => {
  test('chemins fixes avant paramètres', () => {
    assert.equal(route('/artisan/requests/available').route.path, '/artisan/requests/available');
    assert.deepEqual(route('/artisan/requests/12').params, { id: '12' });
    assert.equal(route('/admin/artisans/pending').route.path, '/admin/artisans/pending');
    assert.equal(route('/client/requests/new').route.path, '/client/requests/new');
  });
  test('slash final, inconnu et encodage invalide', () => {
    assert.equal(route('/tarifs/').route.path, '/tarifs');
    assert.equal(route('/nimporte'), null);
    assert.equal(route('/artisans/%E0%A4%A'), null);
  });
  test('chaque route d’espace exige son rôle', () => {
    for (const r of routes.filter((r) => !r.redirect && /^\/(client|artisan|admin)\//.test(r.path))) {
      assert.deepEqual(r.roles, [r.path.split('/')[1]], r.path);
    }
  });
});

describe('guards', () => {
  const client = { role: 'client' };
  const priv = route('/client/dashboard').route;
  test('visiteur renvoyé à la connexion', () => {
    assert.equal(checkAccess(priv, { token: null, user: null }, '/client/dashboard'), '/login?redirect=%2Fclient%2Fdashboard');
  });
  test('mauvais rôle et page réservée aux invités', () => {
    assert.equal(checkAccess(route('/admin/dashboard').route, { token: 't', user: client }, '/admin/dashboard'), '/client/dashboard');
    assert.equal(checkAccess(route('/login').route, { token: 't', user: client }, '/login'), '/client/dashboard');
    assert.equal(checkAccess(priv, { token: 't', user: client }, '/client/dashboard'), null);
  });
  test('destinations après connexion', () => {
    assert.equal(afterLoginUrl(client, '/client/requests/3'), '/client/requests/3');
    for (const bad of ['https://evil.test', '//evil.test', '/admin/dashboard', '/client//evil']) {
      assert.equal(afterLoginUrl(client, bad), '/client/dashboard', bad);
    }
    assert.equal(homeFor({ role: 'artisan', profile_complete: false }), '/artisan/profile');
  });
});

describe('html', () => {
  test('échappe les données, pas les gabarits imbriqués', () => {
    const out = String(html`<p title="${'"><img>'}">${'<script>'}${[html`<b>${'&'}</b>`]}${null}</p>`);
    assert.equal(out, '<p title="&quot;&gt;&lt;img&gt;">&lt;script&gt;<b>&amp;</b></p>');
  });
  test('safeUrl', () => {
    for (const bad of ['javascript:alert(1)', 'data:text/html,x', '//evil.test']) assert.equal(safeUrl(bad), '#');
    assert.equal(safeUrl('/storage/a.jpg'), '/storage/a.jpg');
  });
});

describe('client API', () => {
  let calls;
  let unauthorized;
  const reply = (status, body) => (globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    return new Response(body, { status });
  });
  beforeEach(() => {
    calls = [];
    unauthorized = 0;
    configureClient({ getToken: () => 'abc', onUnauthorized: () => (unauthorized += 1), onMaintenance: () => {} });
  });

  test('paramètres vides ignorés', () => {
    assert.equal(buildUrl('/artisans', { q: 'a b', city: '', page: null }), '/api/artisans?q=a+b');
  });
  test('jeton, JSON et méthodes', async () => {
    reply(200, '{"ok":true}');
    for (const method of ['get', 'delete']) await http[method]('/x');
    for (const method of ['post', 'put', 'patch']) await http[method]('/x', { a: 1 });
    assert.deepEqual(calls.map((c) => c.init.method), ['GET', 'DELETE', 'POST', 'PUT', 'PATCH']);
    assert.equal(calls[2].init.headers.Authorization, 'Bearer abc');
    assert.equal(calls[2].init.body, '{"a":1}');
  });
  test('FormData sans Content-Type', async () => {
    reply(200, '{}');
    await http.post('/x', new FormData());
    assert.equal(calls[0].init.headers['Content-Type'], undefined);
  });
  test('422, 401 et réponse non JSON', async () => {
    reply(422, '{"message":"Invalide","errors":{"email":["Pris"]}}');
    await assert.rejects(http.post('/x', {}), (e) => e.status === 422 && e.errors.email[0] === 'Pris');
    reply(401, '{}');
    await assert.rejects(http.post('/auth/login', {}));
    assert.equal(unauthorized, 0);
    await assert.rejects(http.get('/auth/me'));
    assert.equal(unauthorized, 1);
    reply(413, '<html>');
    await assert.rejects(http.post('/x', {}), (e) => e.status === 413 && /volumineux/.test(e.message));
  });
  test('réseau, délai et annulation', async () => {
    globalThis.fetch = async () => { throw new TypeError('down'); };
    await assert.rejects(http.get('/x'), (e) => e.kind === 'network');
    globalThis.fetch = (url, { signal }) => new Promise((_, no) => {
      if (signal.aborted) no(new Error('abort'));
      signal.addEventListener('abort', () => no(new Error('abort')));
    });
    await assert.rejects(http.get('/x', { timeout: 10 }), (e) => e.kind === 'timeout');
    await assert.rejects(http.get('/x', { signal: AbortSignal.abort() }), (e) => e.kind === 'abort');
  });
});
