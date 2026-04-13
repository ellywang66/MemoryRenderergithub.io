/* ── Gallery (results section) ──────────────────────── */

const galleryTabs = document.querySelectorAll('.gallery-tab');
const gVideo = document.getElementById('g-video');
const gScene = document.getElementById('g-scene');
const gLabel = document.getElementById('g-label');
const gImgA  = document.getElementById('g-img-a');
const gImgB  = document.getElementById('g-img-b');

function selectGalleryTab(tab) {
  galleryTabs.forEach(t => {
    t.classList.toggle('is-active', t === tab);
    t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
  });

  gScene.textContent = tab.dataset.scene;
  gLabel.textContent = tab.dataset.label;
  gImgA.src = tab.dataset.imgA;
  gImgB.src = tab.dataset.imgB;
  gVideo.src = tab.dataset.video;
  gVideo.load();
  gVideo.play().catch(function() {});
}

galleryTabs.forEach(function(tab) {
  tab.addEventListener('click', function() { selectGalleryTab(tab); });
});


/* ── Route tabs (full renderings section) ──────────── */

var routeVariants = {
  route1: {
    video: './assets/videos/1880_route_render.mp4',
    scenes: 'Route 1',
    duration: '26 spatial-memory images',
  },
  route2: {
    video: './assets/videos/1882_route_render.mp4',
    scenes: 'Route 2',
    duration: '26 spatial-memory images',
  },
};

var routeTabs = document.querySelectorAll('.route-tab');
var rVideo    = document.getElementById('r-video');
var rScenes   = document.getElementById('r-scenes');
var rDuration = document.getElementById('r-duration');

function selectRoute(key) {
  var v = routeVariants[key];
  if (!v) return;

  routeTabs.forEach(function(tab) {
    var active = tab.dataset.variant === key;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  rVideo.src = v.video;
  rVideo.load();
  rVideo.play().catch(function() {});
  rScenes.textContent = v.scenes;
  rDuration.textContent = v.duration;
}

routeTabs.forEach(function(tab) {
  tab.addEventListener('click', function() { selectRoute(tab.dataset.variant); });
});


/* ── Initialize ────────────────────────────────────── */

selectRoute('route1');
if (galleryTabs[0]) selectGalleryTab(galleryTabs[0]);
