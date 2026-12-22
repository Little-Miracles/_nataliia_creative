'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"version.json": "75f51133b08c43e13493f2213deab2de",
"index.html": "01fa29bc5499e871c3778fb9a5cd9f0f",
"/": "01fa29bc5499e871c3778fb9a5cd9f0f",
"main.dart.js": "ebbb1a76bf9a9fa5704465394acbc30f",
"flutter.js": "6fef97aeca90b426343ba6c5c9dc5d4a",
"favicon.png": "3de057e476c0dd07bf7d80f886e0e9ae",
"icons/Icon-192.png": "54a23274a1cc55bcc08d708a6122b3ae",
"icons/Icon-maskable-512.png": "8723a96f5482566b0023ec68cb8a2130",
"icons/Icon-512.png": "8723a96f5482566b0023ec68cb8a2130",
"icons/Icon-maskable-192.png": "54a23274a1cc55bcc08d708a6122b3ae",
"manifest.json": "b09609185a320c042400d7b547c536ac",
"assets/AssetManifest.json": "9e63a6fda3fdda68b3ed3e1a679d106b",
"assets/NOTICES": "bcbb3e294c63c68999aac8e700ec8384",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "e986ebe42ef785b27164c36a9abc7818",
"assets/shaders/ink_sparkle.frag": "f8b80e740d33eb157090be4e995febdf",
"assets/AssetManifest.bin": "b92307cb8e2f75e067bdb985d6692cf8",
"assets/fonts/MaterialIcons-Regular.otf": "7527fae6df580563a4d56d12ae30cb64",
"assets/assets/anim/goat/03.webp": "a2d9488fd6e98758ea4df11c04ec784a",
"assets/assets/anim/goat/15.webp": "9e96e1f94ea5fb6940be40c8d4346001",
"assets/assets/anim/goat/19.webp": "84226940e2e9e13bb313091eeeca1121",
"assets/assets/anim/goat/35.webp": "4f4eb465ebf31040d132f0a6d6a250c6",
"assets/assets/anim/goat/23.webp": "c5e648bfe6ecc404c66ec611929822d5",
"assets/assets/anim/goat/22.webp": "1947f61513e1e18cf0128f0306c5c237",
"assets/assets/anim/goat/34.webp": "ca658f7ff2ff641abcf4f5cf20d4554a",
"assets/assets/anim/goat/18.webp": "633ec3043ebfaf795a165ef536195c3b",
"assets/assets/anim/goat/14.webp": "e051695a8a16e70949dd0ced8a6aff2d",
"assets/assets/anim/goat/02.webp": "406dbc94f1754aaa0f464d71fcc46f48",
"assets/assets/anim/goat/09.webp": "0174e0b035e01bebd806d9d872b744b7",
"assets/assets/anim/goat/33.webp": "19941ef4d5e721243d998bca234c9e71",
"assets/assets/anim/goat/25.webp": "af5ba0d35f0ba25d586ca3ac89d1126a",
"assets/assets/anim/goat/05.webp": "a7ec92134290dab3c7649b03083e4493",
"assets/assets/anim/goat/13.webp": "115bcabd5e39de2db386bd36cc8fd8c5",
"assets/assets/anim/goat/29.webp": "c194f6057d5a94e410a77ffff613cac5",
"assets/assets/anim/goat/28.webp": "25656d801197719dfe873133226af60d",
"assets/assets/anim/goat/12.webp": "310e4a8d7965bd9278e642b03f4755d2",
"assets/assets/anim/goat/04.webp": "bd054a2c77a601cd01a6f148b8cc02f7",
"assets/assets/anim/goat/24.webp": "c743c488961485a518392f984ab1e704",
"assets/assets/anim/goat/32.webp": "70b5f2b9f4fc7a3d8760303293f24a42",
"assets/assets/anim/goat/08.webp": "6d4ceee2daba9625258d75223c945d81",
"assets/assets/anim/goat/27.webp": "9208cedfbbf834941b5ea6cd160bb917",
"assets/assets/anim/goat/31.webp": "55aea5146993c872e7475a5c735dcefa",
"assets/assets/anim/goat/11.webp": "dd384db8c69bf8ebd4d2b55a9107071d",
"assets/assets/anim/goat/07.webp": "e22be20d3705b16c9d36a8b80050e0b2",
"assets/assets/anim/goat/06.webp": "7a0e2c90b07227067a1315a9ce4bba28",
"assets/assets/anim/goat/10.webp": "656e1e0a963e13a3633398ac0fe95cc0",
"assets/assets/anim/goat/30.webp": "2bc518053c9c90968af3bc5ae8b7ed21",
"assets/assets/anim/goat/26.webp": "666da25ada150577f0309d0366f8e22a",
"assets/assets/anim/goat/17.webp": "23ba7ba5dd1c71da6a16bc197bdc1cd9",
"assets/assets/anim/goat/01.webp": "21fe99647da7f86a656a2d49e5543614",
"assets/assets/anim/goat/21.webp": "ea3e32b487288237810c18f5f64e66eb",
"assets/assets/anim/goat/36.webp": "a5afd8cf5f0eb75c1aef28fa30c23a48",
"assets/assets/anim/goat/20.webp": "f7277d196372f6cf13e7e30f0881deb1",
"assets/assets/anim/goat/16.webp": "3bec13d00c5ee22ef329ab179a8cb6c2",
"assets/assets/anim/dragon/03.webp": "a5949fb827f058a03702409ee857a91e",
"assets/assets/anim/dragon/15.webp": "fc5a7cdba28b438f6264ecafaf09b245",
"assets/assets/anim/dragon/19.webp": "0893bd096fe2ee99880e821ec72036ab",
"assets/assets/anim/dragon/35.webp": "22fcf70c8487431bd4637f2187b9543b",
"assets/assets/anim/dragon/23.webp": "0e1b251f1dc7843c47b14608c4cb6f7d",
"assets/assets/anim/dragon/22.webp": "50f88d9d7329029f0331b1f866de5ad4",
"assets/assets/anim/dragon/34.webp": "0d8da84cc391635855e48da8c43ad828",
"assets/assets/anim/dragon/18.webp": "2040aa7c8196c32141c4af8b58ff89a1",
"assets/assets/anim/dragon/14.webp": "62de0c34a226adeb99c052e385a38a88",
"assets/assets/anim/dragon/02.webp": "30b0d142ac5018126b5028c9ad5b099c",
"assets/assets/anim/dragon/09.webp": "c9cc622cb2c4356f38017c9f2823b057",
"assets/assets/anim/dragon/33.webp": "4b9118fb9db8c2173c0e3a4e83be6cd7",
"assets/assets/anim/dragon/25.webp": "81c7e2f73b6c078bf955b2491a2f7381",
"assets/assets/anim/dragon/05.webp": "aace1a3345509d0f1a41b99762450d55",
"assets/assets/anim/dragon/13.webp": "e9ccd511437782485c72c79247d619d3",
"assets/assets/anim/dragon/29.webp": "0095b9eb5510818f37f24b3725c9c6f2",
"assets/assets/anim/dragon/28.webp": "f854adecb73d16daec6531bc9f0e6bb1",
"assets/assets/anim/dragon/12.webp": "77c51af4a432b3056dc3aca331c515de",
"assets/assets/anim/dragon/04.webp": "21b9b1bcf86e4903dce95c634550ac38",
"assets/assets/anim/dragon/24.webp": "92051db7be88ee5999d669d9e661ff5b",
"assets/assets/anim/dragon/32.webp": "9c0d2d4a7adb76cca875a219902e21a9",
"assets/assets/anim/dragon/08.webp": "17161d7beec9895a0a8f774c4da3d53c",
"assets/assets/anim/dragon/27.webp": "56d77fd585083301f0350b4cdf6fb43a",
"assets/assets/anim/dragon/31.webp": "44746040142ae087f19f7350071e8b5d",
"assets/assets/anim/dragon/11.webp": "c97478dfaa739915308d783f660a7460",
"assets/assets/anim/dragon/07.webp": "48fa36d3631427991f298976b32e018a",
"assets/assets/anim/dragon/06.webp": "afe8c967c9e28a840e259c4705b0677a",
"assets/assets/anim/dragon/10.webp": "bcf7dc03ac3359754cc1869e8545bd3a",
"assets/assets/anim/dragon/30.webp": "ecb8e489563a211762b5151b2d5d5a3d",
"assets/assets/anim/dragon/26.webp": "509bb3553f4ca8aa385d79df17d6653a",
"assets/assets/anim/dragon/17.webp": "945149149a41c565d9748b20288b72dc",
"assets/assets/anim/dragon/01.webp": "77a6010595b241293a95d80b40401253",
"assets/assets/anim/dragon/21.webp": "d5b377d82d3c09c1897ae3455be07897",
"assets/assets/anim/dragon/36.webp": "88cb5eaaa8e50bb9b9ed7262377b7626",
"assets/assets/anim/dragon/20.webp": "a4a4d2cc559b7e8fa5122c7f7429ac8f",
"assets/assets/anim/dragon/16.webp": "b27ff9d631b8095cf5ed11b67d4fc620",
"assets/assets/anim/hello/03.webp": "8568fb8ec9a71d4d8188337b690ff835",
"assets/assets/anim/hello/15.webp": "4f0979e2d1753a6ed17df12e742c4f33",
"assets/assets/anim/hello/42.webp": "5322cda34ba3448cab298560f1057ce2",
"assets/assets/anim/hello/39.webp": "86d57d72c7fd6341dcd9c2c930047bfc",
"assets/assets/anim/hello/19.webp": "0270c6b3efbaa307d34185e780ab1bfa",
"assets/assets/anim/hello/35.webp": "6166bc5427ea55dc51d3a1339b7d770e",
"assets/assets/anim/hello/23.webp": "d36823963ae543c0b43716363357fd33",
"assets/assets/anim/hello/22.webp": "480aee45e3840293af851890762c79d6",
"assets/assets/anim/hello/34.webp": "19325b7fbd9f682f8da38b51d3192029",
"assets/assets/anim/hello/18.webp": "9af3ffa1c397e643d06a61d40407d573",
"assets/assets/anim/hello/38.webp": "650961552cb8aca9d07f8a84f0b54730",
"assets/assets/anim/hello/43.webp": "0d8b29e44892ffef96da211a39433fde",
"assets/assets/anim/hello/14.webp": "7d947abe1fe81fb9e5c5cd6a96fae020",
"assets/assets/anim/hello/02.webp": "563fa6f2e2ab84d2b08e076e8400f308",
"assets/assets/anim/hello/09.webp": "4605ebcc3ed9d0d079f729ea5b395da2",
"assets/assets/anim/hello/48.webp": "7c587407f1e43ce76c7ba90a92d30495",
"assets/assets/anim/hello/33.webp": "a02bc28f123ed8166852aab1e092becc",
"assets/assets/anim/hello/25.webp": "794cdae9d34dec9336c2c8e1fa1fc682",
"assets/assets/anim/hello/05.webp": "fdf14ab8119974abda9d238c30966c02",
"assets/assets/anim/hello/13.webp": "f044497dd54e1243f83885fc71cf6f05",
"assets/assets/anim/hello/44.webp": "05bc5d480eab6e2e39cc4aa4df0a25c9",
"assets/assets/anim/hello/29.webp": "940154b0f531061a68cc3c047a2204f8",
"assets/assets/anim/hello/28.webp": "587303bad5a0e7d5c329b7f585b56519",
"assets/assets/anim/hello/45.webp": "3a7f1665b5f7f96cb3da13ef00a03443",
"assets/assets/anim/hello/12.webp": "19a319b4a9fb089bcc102cc06a4e7df7",
"assets/assets/anim/hello/04.webp": "9ab3c8fa02ab842278f12434e3c884a4",
"assets/assets/anim/hello/24.webp": "0302ac3bd1963be9e1ee25750758a82a",
"assets/assets/anim/hello/32.webp": "f30848ca0d9657f848f59adb209bbffe",
"assets/assets/anim/hello/08.webp": "baa26086f4f0e5b708977d186f6018f3",
"assets/assets/anim/hello/27.webp": "0e1e5abbb145434fbce383769edd6df7",
"assets/assets/anim/hello/31.webp": "6cae899d223094e390e3ba60d9dc8191",
"assets/assets/anim/hello/46.webp": "8a0537c7ab657a2d292f515dff295dbf",
"assets/assets/anim/hello/11.webp": "d5cba5a993209d5b56299230f5e57562",
"assets/assets/anim/hello/07.webp": "2319ba1fc6aeffcea1983b08946f33fe",
"assets/assets/anim/hello/06.webp": "934cfd703302881e161f3e25eb248950",
"assets/assets/anim/hello/10.webp": "460adfa13549565d8ccdf441c57a2f08",
"assets/assets/anim/hello/47.webp": "3fb71ab620ee3db5970db2f8d5f3ea5d",
"assets/assets/anim/hello/30.webp": "cae7ab4f8db06414376326617b14ab84",
"assets/assets/anim/hello/26.webp": "5913bd485bd77f47bc79522b801ab762",
"assets/assets/anim/hello/40.webp": "efc6050ba4515ab5c862461ce4095b37",
"assets/assets/anim/hello/17.webp": "bfc04adaf3604fa65c8c411f45b27d0c",
"assets/assets/anim/hello/01.webp": "487f5562a8a7159727caeb842719a83b",
"assets/assets/anim/hello/21.webp": "172984f68adebf47ec6cf14db3370156",
"assets/assets/anim/hello/37.webp": "18622b24f2acadebb4b6ca87994cf0c0",
"assets/assets/anim/hello/36.webp": "0de63e5d523a2438997ec9a332f62f83",
"assets/assets/anim/hello/20.webp": "835452e99497c082467979b22564d002",
"assets/assets/anim/hello/16.webp": "39c0d30c53f302be1f915bd4460a39f0",
"assets/assets/anim/hello/41.webp": "4c59f21ce9d3bba1580d0b476a2326c7",
"assets/assets/logo/logo_start.png": "9f6bc54fdef3ac1568ce411d74c95b4c",
"assets/assets/logo/mark.png": "944f75239e2359695ec8788c7234999c",
"assets/assets/works/dragon_model.png": "d728fabc995db34f4a45ceebe2af97e6",
"assets/assets/works/dragon_print_red.jpg": "2f3fa74ab405da65a72d26b4ad0f623b",
"assets/assets/works/dragon.jpg": "9c5c115e0cadf6e838197262c2c24968",
"assets/assets/works/goat_model.png": "9e31457f639bc7d5df477d791cd4c5d3",
"assets/assets/works/dragon_print_gold.jpg": "572ba7f0d46f94fe0c0a7a555204137c",
"assets/assets/works/dragon_whiskers.jpg": "1a2418b818773f936cac67406fe46ad3",
"assets/assets/works/goat.jpg": "b68a3d3c603902563cae53bbca3f07e7",
"assets/assets/files/bowl.jpg": "87dc1e7b216609b65eaf8e8e641c6c7a",
"assets/assets/files/holder.jpg": "935c2abb779070279c498ae58681d6b7",
"assets/assets/files/stand.jpg": "487f0a68c78e6f4c2a7987640a00d9aa",
"assets/assets/files/crystal.jpg": "8069176ad1681cc6913ee45a567ad42f",
"assets/assets/files/box.jpg": "d190dcde9a31f1ce6fc21b23ef7322f5",
"assets/assets/helper/dragon_head.png": "c5fe60ac6dc692f7bd28dc2d86689a71",
"assets/assets/helper/dragon_sign.png": "90f526478b01b0e9eb1554038cb70bf7",
"canvaskit/skwasm.js": "95f16c6690f955a45b2317496983dbe9",
"canvaskit/skwasm.wasm": "1a074e8452fe5e0d02b112e22cdcf455",
"canvaskit/chromium/canvaskit.js": "96ae916cd2d1b7320fff853ee22aebb0",
"canvaskit/chromium/canvaskit.wasm": "be0e3b33510f5b7b0cc76cc4d3e50048",
"canvaskit/canvaskit.js": "bbf39143dfd758d8d847453b120c8ebb",
"canvaskit/canvaskit.wasm": "42df12e09ecc0d5a4a34a69d7ee44314",
"canvaskit/skwasm.worker.js": "51253d3321b11ddb8d73fa8aa87d3b15"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"assets/AssetManifest.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
