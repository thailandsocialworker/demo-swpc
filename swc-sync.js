/* ชั้นเชื่อมต่อข้อมูล: Member Platform ⇄ Apps Script ⇄ Google Sheets */
(function () {
  var C = window.SWC_CONFIG || {};
  try {
    var q = new URLSearchParams(location.search).get('mode');
    if (q === 'demo' || q === 'live') C.mode = q;
  } catch (e) {}
  var live = C.mode === 'live' && !!C.apiUrl;
  if (C.legacyApiUrl) { try { localStorage.setItem('swc_legacy_api', C.legacyApiUrl); } catch (e) {} }

  function call(action, payload) {
    var body = Object.assign({ action: action, token: C.apiToken || '' }, payload || {});
    return fetch(C.apiUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) throw new Error(j.error || 'API error'); return j.data; });
  }

  var timer = null, pending = {}, listeners = [];
  function status(s) { listeners.forEach(function (fn) { try { fn(s); } catch (e) {} }); }

  window.SWCSync = {
    live: live,
    mode: live ? 'live' : 'demo',
    call: call,
    onStatus: function (fn) { listeners.push(fn); },
    load: function () { status('loading'); return call('load', {}).then(function (d) { status('ok'); return d; }, function (e) { status('error'); throw e; }); },
    save: function (slices) {
      if (!live) return;
      Object.assign(pending, slices);
      clearTimeout(timer);
      timer = setTimeout(function () {
        var p = pending; pending = {};
        status('saving');
        call('save', { slices: p }).then(function () { status('ok'); }, function (e) { console.warn('[SWCSync] save failed', e); status('error'); });
      }, 800);
    },
    login: function (u, p) { return call('login', { username: u, password: p }); }
  };
})();
