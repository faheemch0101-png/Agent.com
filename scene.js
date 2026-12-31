/* 3D hero: silver "A" core, aur 4 service areas ke 4 nodes orbit mein */
(function () {
  var stage = document.getElementById('stage');
  if (!window.THREE || !stage) return; // library na chale to SVG logo dikhta hai
  var renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputEncoding = THREE.sRGBEncoding;
  stage.appendChild(renderer.domElement);
  stage.classList.add('live');

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);

  // Chrome reflections ke liye chhota studio environment
  var c = document.createElement('canvas'); c.width = 512; c.height = 256;
  var g = c.getContext('2d');
  var sky = g.createLinearGradient(0, 0, 0, 256);
  [[0, '#ffffff'], [0.3, '#59616f'], [0.52, '#0b0d12'], [0.75, '#2b3550'], [1, '#05060a']].forEach(function (s) { sky.addColorStop(s[0], s[1]); });
  g.fillStyle = sky; g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#ffffff'; g.fillRect(60, 40, 40, 120); g.fillRect(300, 20, 90, 40);
  g.fillStyle = '#3f74ff'; g.fillRect(420, 70, 40, 110);
  var tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.encoding = THREE.sRGBEncoding;
  scene.environment = new THREE.PMREMGenerator(renderer).fromEquirectangular(tex).texture;

  var chrome = new THREE.MeshStandardMaterial({ color: 0xdfe4ee, metalness: 1, roughness: 0.18 });
  var blue = new THREE.MeshStandardMaterial({ color: 0x3f74ff, metalness: 0.7, roughness: 0.25, emissive: 0x123a80 });

  var root = new THREE.Group(); scene.add(root);
  var extrude = { depth: 0.42, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.08, bevelSegments: 3 };
  function solid(points, mat) {
    var s = new THREE.Shape();
    points.forEach(function (p, i) { s[i ? 'lineTo' : 'moveTo'](p[0], p[1]); });
    var geo = new THREE.ExtrudeGeometry(s, extrude); geo.translate(0, 0, -0.21);
    var m = new THREE.Mesh(geo, mat); root.add(m); return m;
  }
  solid([[0, 1.45], [1.3, -1.15], [0.62, -1.15], [0, 0.18], [-0.62, -1.15], [-1.3, -1.15]], chrome);
  solid([[0, -0.38], [0.27, -0.94], [-0.27, -0.94]], blue);

  var orbit = new THREE.Group(); scene.add(orbit);
  orbit.rotation.set(0.38, 0, -0.16);
  var R = 2.15;
  orbit.add(new THREE.Mesh(new THREE.TorusGeometry(R, 0.008, 8, 160), new THREE.MeshBasicMaterial({ color: 0x59627a })));
  orbit.children[0].rotation.x = Math.PI / 2;
  var spinner = new THREE.Group(); orbit.add(spinner);
  for (var i = 0; i < 4; i++) {
    var n = new THREE.Mesh(new THREE.IcosahedronGeometry(i % 2 ? 0.12 : 0.17, 0), i % 2 ? chrome : blue);
    var a = i / 4 * Math.PI * 2;
    n.position.set(Math.cos(a) * R, 0, Math.sin(a) * R);
    spinner.add(n);
  }
  var light = new THREE.DirectionalLight(0xffffff, 0.7); light.position.set(2, 3, 4); scene.add(light);

  function resize() {
    var w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // poora orbit chhoti screen par bhi frame mein rahe
    var t = Math.tan(camera.fov * Math.PI / 360);
    camera.position.z = Math.max(2.5 / (t * camera.aspect), 2.0 / t);
    camera.updateProjectionMatrix();
    if (still) draw(0);
  }
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var drag = 0, last = null, px = 0, py = 0, visible = true, raf = 0;

  function draw(t) {
    var time = still ? 0 : t * 0.001;
    root.rotation.y = Math.sin(time * 0.5) * 0.45 + drag + px * 0.3;
    root.rotation.x = py * 0.15;
    root.position.y = Math.sin(time * 0.9) * 0.06;
    spinner.rotation.y = time * 0.22 + drag * 0.5;
    renderer.render(scene, camera);
  }
  function loop(t) { draw(t); raf = requestAnimationFrame(loop); }
  function run() {
    var should = visible && !document.hidden && !still;
    if (should && !raf) raf = requestAnimationFrame(loop);
    if (!should && raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  var el = renderer.domElement;
  el.addEventListener('pointerdown', function (e) { last = e.clientX; });
  el.addEventListener('pointermove', function (e) {
    if (last !== null) { drag += (e.clientX - last) * 0.01; last = e.clientX; if (still) draw(0); }
    else if (e.pointerType === 'mouse') {
      var r = el.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5; py = (e.clientY - r.top) / r.height - 0.5;
    }
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { el.addEventListener(n, function () { last = null; }); });

  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', run);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (x) { visible = x[0].isIntersecting; run(); }).observe(stage);
  resize(); draw(0); run();
})();
