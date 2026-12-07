// まもるジャッジ！ Web版：一度ひらけば 通信が なくても動く（つながる時は いつも 新しい版を 取りにいく）
var CACHE = 'mamoru-judge-622cc090';
var FILES = ["./","index.html","app.html","backend.js","sensei.html","qrcode.js","manifest.json","icon-180.png","icon-192.png","icon-512.png","img/bg_bus.webp","img/bg_chushajo.webp","img/bg_densha.webp","img/bg_elevator.webp","img/bg_escalator.webp","img/bg_fumikiri.webp","img/bg_ie.webp","img/bg_kaidan.webp","img/bg_kateika.webp","img/bg_kawa.webp","img/bg_koen.webp","img/bg_kosaten.webp","img/bg_kotei.webp","img/bg_kyoshitsu.webp","img/bg_machi.webp","img/bg_mansion.webp","img/bg_mise.webp","img/bg_ongaku.webp","img/bg_pool.webp","img/bg_rika.webp","img/bg_roka.webp","img/bg_shinshitsu.webp","img/bg_taiikukan.webp","img/bg_toire.webp","img/bg_tosho.webp","img/bg_tsugakuro.webp","img/bg_umi.webp","img/chara1_crouch.webp","img/chara1_duck.webp","img/chara1_stand.webp","img/chara2_crouch.webp","img/chara2_duck.webp","img/chara2_stand.webp","img/chara3_crouch.webp","img/chara3_duck.webp","img/chara3_stand.webp","img/chara4_crouch.webp","img/chara4_duck.webp","img/chara4_stand.webp"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('index.html'); });
  }));
});
