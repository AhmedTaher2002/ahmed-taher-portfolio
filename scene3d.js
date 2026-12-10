/* Hero scene for the personal site.
   Its own geometry and palette: an amber constellation of polyhedra over a dust field.
   Loaded lazily, skipped for reduced motion, small screens and save-data, and the
   static .hero-fallback rings stay in place whenever this never runs. */
const canvas = document.getElementById('hero-canvas');
const hero = document.getElementById('hero');
const reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
const conn = navigator.connection || navigator.mozConnection || {};

if (canvas && hero && !(reduce && reduce.matches) && !conn.saveData && window.innerWidth >= 760) {
  let started = false;

  const boot = async () => {
    if (started) return;
    started = true;
    let THREE;
    try {
      THREE = await import('./assets/vendor/three.module.min.js');
    } catch (e) { return; }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch (e) { return; }

    const AMBER = 0xf2a33c;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 11);

    const size = () => {
      const w = hero.clientWidth, h = hero.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    const group = new THREE.Group();
    /* the hero text sits on the leading side, so the scene lives on the other one */
    const sideX = () => (document.documentElement.dir === 'rtl' ? -3.5 : 3.5);
    group.position.set(sideX(), 2.4, 0);
    scene.add(group);

    /* the core: a faceted amber shell, wireframe over a faint solid */
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.6, 1),
      new THREE.MeshBasicMaterial({ color: AMBER, wireframe: true, transparent: true, opacity: 0.55 })
    );
    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 0),
      new THREE.MeshBasicMaterial({ color: AMBER, transparent: true, opacity: 0.055, side: THREE.DoubleSide })
    );
    group.add(core, inner);

    /* satellites: small tetrahedra and octahedra drifting on their own orbits */
    const shapes = [
      new THREE.TetrahedronGeometry(0.17, 0),
      new THREE.OctahedronGeometry(0.15, 0),
      new THREE.IcosahedronGeometry(0.13, 0)
    ];
    const mat = new THREE.MeshBasicMaterial({ color: AMBER, wireframe: true, transparent: true, opacity: 0.5 });
    const satellites = [];
    for (let i = 0; i < 26; i++) {
      const m = new THREE.Mesh(shapes[i % shapes.length], mat);
      const r = 2.5 + Math.random() * 2.3;
      const a = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 3.4;
      m.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      m.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      m.userData = { a, r, y, sp: 0.06 + Math.random() * 0.16, rs: 0.2 + Math.random() * 0.5 };
      group.add(m);
      satellites.push(m);
    }

    /* dust */
    const N = 420;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 3.4 + Math.random() * 5.5;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(p) * Math.cos(t);
      pos[i * 3 + 1] = r * Math.cos(p) * 0.65;
      pos[i * 3 + 2] = r * Math.sin(p) * Math.sin(t);
    }
    const dust = new THREE.Points(
      new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3)),
      new THREE.PointsMaterial({ color: AMBER, size: 0.035, transparent: true, opacity: 0.55, sizeAttenuation: true })
    );
    group.add(dust);

    /* pointer parallax, easing back to rest */
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    window.addEventListener('pointermove', (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    size();
    window.addEventListener('resize', size);
    hero.classList.add('scene-live');
    canvas.classList.add('on');

    let visible = true, raf = 0;
    const t0 = performance.now();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    }, { threshold: 0.01 });
    io.observe(hero);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
      else if (visible && !raf) raf = requestAnimationFrame(tick);
    });

    function tick(now) {
      raf = 0;
      const t = (now - t0) / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      core.rotation.y = t * 0.16;
      core.rotation.x = Math.sin(t * 0.22) * 0.18;
      inner.rotation.y = -t * 0.11;
      dust.rotation.y = t * 0.03;

      for (const m of satellites) {
        const d = m.userData;
        const a = d.a + t * d.sp;
        m.position.set(Math.cos(a) * d.r, d.y + Math.sin(t * 0.5 + d.a) * 0.22, Math.sin(a) * d.r);
        m.rotation.x += 0.004 * d.rs;
        m.rotation.y += 0.005 * d.rs;
      }

      group.rotation.y = pointer.x * 0.22;
      group.rotation.x = pointer.y * 0.12;
      group.position.x += (sideX() + pointer.x * 0.3 - group.position.x) * 0.08;
      group.position.y = 2.4 - pointer.y * 0.22;

      renderer.render(scene, camera);
      if (visible && !document.hidden) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    /* if the visitor switches reduced motion on mid-session, stop and hand back the static hero */
    if (reduce && reduce.addEventListener) {
      reduce.addEventListener('change', (e) => {
        if (!e.matches) return;
        cancelAnimationFrame(raf);
        raf = 0;
        io.disconnect();
        hero.classList.remove('scene-live');
        canvas.classList.remove('on');
        setTimeout(() => { renderer.dispose(); }, 400);
      });
    }
  };

  /* do not touch three.js until the hero is actually on screen */
  const kick = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { kick.disconnect(); boot(); }
  }, { rootMargin: '200px' });
  kick.observe(hero);
}
