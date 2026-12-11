/* Hero scene for the personal site.
   A small studio desk at night: three monitors showing real project builds, a lit desk lamp,
   a wall behind them and a few floating shapes for depth. Amber on near-black, its own camera
   angle. Loaded lazily, skipped for reduced motion, small screens and save-data; the static
   .hero-fallback desk stays in place whenever this never runs. */
const canvas = document.getElementById('hero-canvas');
const hero = document.getElementById('hero');
const reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
const conn = navigator.connection || navigator.mozConnection || {};

const QS = new URLSearchParams(location.search);
const CINE = QS.has('render');
const CYC = parseFloat(QS.get('cycle')) || 12;
/* render mode (?render) draws exact frames for the hero video, so the scattered props come from a
   fixed seed instead of Math.random: every capture pass lays the desk out the same way */
let rndSeed = (parseInt(QS.get('seed') || '20261211', 10) >>> 0);
const nativeRandom = Math.random;
const rnd = () => {
  if (!CINE) return nativeRandom();
  rndSeed = (rndSeed + 0x6d2b79f5) >>> 0;
  let x = rndSeed;
  x = Math.imul(x ^ (x >>> 15), x | 1);
  x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
  return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
};
if (canvas && hero && (CINE || (!(reduce && reduce.matches) && !conn.saveData && window.innerWidth >= 760))) {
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

    const ACCENT = 0xf2a33c;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    camera.position.set(0, 1.62, 7.2);

    const size = () => {
      const w = hero.clientWidth, h = hero.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    /* the hero text sits on the leading side, so the desk fills the other one */
    const rtl = () => document.documentElement.dir === 'rtl';
    const sideX = () => (rtl() ? -3.4 : 3.4);

    const group = new THREE.Group();
    group.position.set(sideX(), 0.34, 0);
    scene.add(group);

    /* ---------- light ---------- */
    const ambient = new THREE.AmbientLight(0xffffff, 0.34);
    scene.add(ambient);
    const key = new THREE.DirectionalLight(0xffd7a8, 0.55);
    key.position.set(2.5, 4.5, 3.5);
    scene.add(key);

    const lampLight = new THREE.PointLight(0xffd0a0, 34, 14, 2);

    /* the monitors throw their own cold-ish light onto the wall and desk */
    const screenLight = new THREE.PointLight(0xe6d6c0, 6, 9, 2);
    screenLight.position.set(0.1, 1.0, 0.5);
    group.add(screenLight);

    const fill = new THREE.PointLight(0xf2a33c, 6, 14, 2);
    fill.position.set(2.2, -0.4, 2.4);
    group.add(fill);

    /* ---------- wall ---------- */
    const wallGlow = document.createElement('canvas');
    wallGlow.width = wallGlow.height = 256;
    const wctx = wallGlow.getContext('2d');
    const wg = wctx.createRadialGradient(128, 150, 10, 128, 150, 128);
    wg.addColorStop(0, 'rgba(242,163,60,0.30)');
    wg.addColorStop(0.45, 'rgba(242,163,60,0.10)');
    wg.addColorStop(1, 'rgba(242,163,60,0)');
    wctx.fillStyle = wg; wctx.fillRect(0, 0, 256, 256);
    const wallTex = new THREE.CanvasTexture(wallGlow);
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 1, metalness: 0 });
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), wallMat);
    wall.position.set(0, 1.4, -2.1);
    group.add(wall);
    const wallHalo = new THREE.Mesh(
      new THREE.PlaneGeometry(9, 6),
      new THREE.MeshBasicMaterial({ map: wallTex, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    wallHalo.position.set(0, 1.35, -2.04);
    group.add(wallHalo);

    /* ---------- desk ---------- */
    const deskMat = new THREE.MeshStandardMaterial({ color: 0x17130e, roughness: 0.82, metalness: 0.12 });
    const desk = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.14, 1.75), deskMat);
    desk.position.set(0, -0.07, 0.1);
    group.add(desk);
    const deskEdge = new THREE.Mesh(
      new THREE.BoxGeometry(5.4, 0.014, 0.02),
      new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.5 })
    );
    deskEdge.position.set(0, 0.005, 0.985);
    group.add(deskEdge);

    /* ---------- monitors ---------- */
    const bezelMat = new THREE.MeshStandardMaterial({ color: 0x101013, roughness: 0.6, metalness: 0.35 });
    const standMat = new THREE.MeshStandardMaterial({ color: 0x1b1b1f, roughness: 0.55, metalness: 0.45 });
    const loader = new THREE.TextureLoader();

    /* a 2D canvas that becomes a screen texture, redrawn a few times a second */
    const makeCanvasTex = (cw, ch) => {
      const c = document.createElement('canvas');
      c.width = cw; c.height = ch;
      const ctx = c.getContext('2d');
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return { c, ctx, tex };
    };

    const tube = (a, b, r, mat) => {
      const dir = new THREE.Vector3().subVectors(b, a);
      const len = dir.length();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 14), mat);
      m.position.copy(a).addScaledVector(dir, 0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      return m;
    };

    const makeMonitor = (w, h, texPath, live) => {
      const m = new THREE.Group();
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), bezelMat);
      m.add(bezel);
      const screenMat = live ? new THREE.MeshBasicMaterial({ map: live.tex })
                             : new THREE.MeshBasicMaterial({ color: 0x2a2a30 });
      if (!live) {
        loader.load(texPath, (loaded) => {
          const img = loaded.image;
          /* a real page photographed off a monitor: knock the paper-white down,
             give it the room's cool cast and a soft sheen so it reads as a screen */
          const cw = 720, ch = 440;
          const c = document.createElement('canvas');
          c.width = cw; c.height = ch;
          const cx = c.getContext('2d');
          cx.drawImage(img, 0, 0, cw, ch);
          cx.globalCompositeOperation = 'multiply';
          cx.fillStyle = '#c9c7c2'; cx.fillRect(0, 0, cw, ch);
          cx.globalCompositeOperation = 'source-over';
          cx.fillStyle = 'rgba(14,11,6,0.10)'; cx.fillRect(0, 0, cw, ch);
          const sheen = cx.createLinearGradient(0, 0, cw * 0.9, ch);
          sheen.addColorStop(0, 'rgba(255,248,236,0.16)');
          sheen.addColorStop(0.42, 'rgba(255,248,236,0.03)');
          sheen.addColorStop(1, 'rgba(18,12,6,0.14)');
          cx.fillStyle = sheen; cx.fillRect(0, 0, cw, ch);
          const tex = new THREE.CanvasTexture(c);
          tex.colorSpace = THREE.SRGBColorSpace;
          screenMat.map = tex; screenMat.color.set(0xffffff); screenMat.needsUpdate = true;
        }, undefined, () => {});
      }
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.955, h * 0.925), screenMat);
      screen.position.z = 0.028;
      m.add(screen);
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.3, 12), standMat);
      stand.position.set(0, -h / 2 - 0.14, -0.02);
      m.add(stand);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.022, 0.2), standMat);
      foot.position.set(0, -h / 2 - 0.29, 0.03);
      m.add(foot);
      return m;
    };


    /* ---------- the screens ---------- */
    const dashScreen = makeCanvasTex(720, 440);
    const signinScreen = makeCanvasTex(720, 440);

    const drawDashboard = () => {
      const { ctx, c } = dashScreen;
      ctx.fillStyle = '#101315'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = '#151a1d'; ctx.fillRect(0, 0, c.width, 34);
      ctx.font = '600 13px ui-sans-serif, system-ui, sans-serif';
      ctx.fillStyle = '#e8e2d6'; ctx.fillText('Operations', 18, 22);
      ctx.font = '10px ui-monospace, monospace'; ctx.fillStyle = '#7c8a86';
      ctx.fillText('REVENUE - ORDERS - STOCK', 300, 22);
      ctx.fillStyle = '#e8a94a'; ctx.fillRect(18, 40, 46, 3);
      const kpis = [['Revenue', '482,910', '+12.4%'], ['Orders', '1,286', '+3.1%'], ['Low stock', '37', '-8']];
      kpis.forEach((k, i) => {
        const x = 18 + i * 172;
        ctx.fillStyle = '#171d20'; ctx.fillRect(x, 56, 160, 74);
        ctx.strokeStyle = '#242c30'; ctx.strokeRect(x + 0.5, 56.5, 160, 74);
        ctx.font = '9px ui-monospace, monospace'; ctx.fillStyle = '#7c8a86';
        ctx.fillText(k[0].toUpperCase(), x + 12, 76);
        ctx.font = '600 21px ui-sans-serif, system-ui, sans-serif'; ctx.fillStyle = '#f0ece2';
        ctx.fillText(k[1], x + 12, 104);
        ctx.font = '10px ui-monospace, monospace'; ctx.fillStyle = i === 2 ? '#c2705a' : '#8fb08a';
        ctx.fillText(k[2], x + 12, 120);
      });
      const cx = 18, cy = 146, cw = 490, ch = 200;
      ctx.fillStyle = '#141a1d'; ctx.fillRect(cx, cy, cw, ch);
      ctx.strokeStyle = '#212a2e';
      for (let i = 0; i <= 4; i++) { const y = cy + (ch / 4) * i; ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx + cw, y); ctx.stroke(); }
      const pts = [0.62, 0.55, 0.68, 0.5, 0.58, 0.42, 0.46, 0.34, 0.4, 0.26, 0.3, 0.18];
      ctx.beginPath();
      pts.forEach((v, i) => {
        const x = cx + (cw / (pts.length - 1)) * i;
        const y = cy + ch - v * ch * 0.92 - 10;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      });
      ctx.strokeStyle = '#e8a94a'; ctx.lineWidth = 2; ctx.stroke();
      ctx.lineTo(cx + cw, cy + ch); ctx.lineTo(cx, cy + ch); ctx.closePath();
      ctx.fillStyle = 'rgba(232,169,74,0.13)'; ctx.fill();
      const dx = 570, dy = 200, dr = 44;
      let ang = -Math.PI / 2;
      [['#e8a94a', 0.52], ['#4f7f6a', 0.28], ['#33474f', 0.2]].forEach((pair) => {
        ctx.beginPath(); ctx.moveTo(dx, dy);
        ctx.arc(dx, dy, dr, ang, ang + pair[1] * Math.PI * 2);
        ctx.closePath(); ctx.fillStyle = pair[0]; ctx.fill();
        ang += pair[1] * Math.PI * 2;
      });
      ctx.beginPath(); ctx.arc(dx, dy, 24, 0, 7); ctx.fillStyle = '#101315'; ctx.fill();
      for (let i = 0; i < 6; i++) {
        const h = 12 + ((i * 37) % 46);
        ctx.fillStyle = i === 4 ? '#e8a94a' : '#2c3a3d';
        ctx.fillRect(536 + i * 26, 330 - h, 14, h);
      }
      dashScreen.tex.needsUpdate = true;
    };

    const drawSignin = () => {
      const { ctx, c } = signinScreen;
      const bg = ctx.createLinearGradient(0, 0, 0, c.height);
      bg.addColorStop(0, '#131110'); bg.addColorStop(1, '#0d0c0b');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, c.width, c.height);
      const cw = 300, chh = 300, cx = (c.width - cw) / 2, cy = (c.height - chh) / 2;
      ctx.fillStyle = '#191614'; ctx.fillRect(cx, cy, cw, chh);
      ctx.strokeStyle = '#2a2521'; ctx.strokeRect(cx + 0.5, cy + 0.5, cw, chh);
      ctx.fillStyle = '#e8a94a'; ctx.fillRect(cx + 26, cy + 30, 14, 14);
      ctx.font = '600 15px ui-sans-serif, system-ui, sans-serif'; ctx.fillStyle = '#f0e9dc';
      ctx.fillText('DEV-Squad', cx + 50, cy + 42);
      ctx.font = '600 17px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Sign in', cx + 26, cy + 86);
      ctx.font = '10px ui-monospace, monospace'; ctx.fillStyle = '#8a8175';
      ctx.fillText('TO YOUR WORKSPACE', cx + 26, cy + 104);
      const field = (label, y, value) => {
        ctx.font = '9px ui-monospace, monospace'; ctx.fillStyle = '#8a8175';
        ctx.fillText(label, cx + 26, y - 8);
        ctx.fillStyle = '#100e0d'; ctx.fillRect(cx + 26, y, cw - 52, 34);
        ctx.strokeStyle = '#2f2a26'; ctx.strokeRect(cx + 26.5, y + 0.5, cw - 53, 34);
        ctx.font = '11px ui-monospace, monospace'; ctx.fillStyle = '#cfc6b8';
        ctx.fillText(value, cx + 36, y + 22);
      };
      field('EMAIL', cy + 130, 'ahmed@devsquad.solutions');
      field('PASSWORD', cy + 186, '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022');
      ctx.fillStyle = '#e8a94a'; ctx.fillRect(cx + 26, cy + 240, cw - 52, 36);
      ctx.font = '600 11px ui-monospace, monospace'; ctx.fillStyle = '#171310';
      ctx.fillText('SIGN IN', cx + 120, cy + 263);
      ctx.font = '9px ui-monospace, monospace'; ctx.fillStyle = '#6f675d';
      ctx.fillText('forgot password?', cx + 26, cy + 292);
      ctx.fillStyle = '#e8a94a'; ctx.fillRect(0, 0, c.width, 3);
      signinScreen.tex.needsUpdate = true;
    };

    const codeScreen = makeCanvasTex(720, 440);
    const buildScreen = makeCanvasTex(720, 440);

    const MONO = '12px ui-monospace, SFMono-Regular, Menlo, monospace';
    const CODE = [
      ['c', "// orders.service.ts"],
      ['k', "import { Injectable } from '@nestjs/common';"],
      ['k', "import { InjectRepository } from '@nestjs/typeorm';"],
      ['k', "import { Repository, DataSource } from 'typeorm';"],
      ['', ""],
      ['k', "@Injectable()"],
      ['k', "export class OrdersService {"],
      ['p', "  constructor("],
      ['p', "    @InjectRepository(Order) private orders: Repository<Order>,"],
      ['p', "    private data: DataSource,"],
      ['p', "  ) {}"],
      ['', ""],
      ['k', "  async place(dto: PlaceOrderDto): Promise<Order> {"],
      ['p', "    return this.data.transaction(async (m) => {"],
      ['s', "      const stock = await m.findOne(Stock, {"],
      ['s', "        where: { sku: dto.sku }, lock: { mode: 'pessimistic_write' },"],
      ['s', "      });"],
      ['s', "      if (!stock || stock.qty < dto.qty) throw new ConflictException();"],
      ['s', "      stock.qty -= dto.qty;"],
      ['s', "      await m.save(stock);"],
      ['s', "      return m.save(m.create(Order, { ...dto, status: 'pending' }));"],
      ['p', "    });"],
      ['p', "  }"],
      ['', ""],
      ['k', "  async settle(id: string, paid: number) {"],
      ['p', "    const order = await this.orders.findOneByOrFail({ id });"],
      ['p', "    if (paid < order.total) throw new BadRequestException('short');"],
      ['p', "    order.status = 'paid';"],
      ['p', "    order.paidAt = new Date();"],
      ['p', "    return this.orders.save(order);"],
      ['p', "  }"],
      ['k', "}"],
      ['', ""],
      ['c', "// ledger.ts - double entry, one row per leg"],
      ['k', "export function postEntry(tx: Tx, lines: Leg[]) {"],
      ['p', "  const debit = lines.reduce((n, l) => n + l.debit, 0);"],
      ['p', "  const credit = lines.reduce((n, l) => n + l.credit, 0);"],
      ['p', "  if (debit !== credit) throw new Error('unbalanced entry');"],
      ['p', "  return tx.insert('journal_lines', lines);"],
      ['k', "}"],
      ['', ""],
      ['c', "// stock.guard.ts"],
      ['k', "export const reserve = async (sku: string, qty: number) => {"],
      ['p', "  const res = await db.query("],
      ['s', "    'update stock set qty = qty - $2 where sku = $1 and qty >= $2',"],
      ['s', "    [sku, qty],"],
      ['p', "  );"],
      ['p', "  if (res.rowCount === 0) throw new OutOfStock(sku);"],
      ['k', "};"],
      ['', ""],
      ['c', "// dashboard/chart.tsx"],
      ['k', "export function RevenueChart({ data }: Props) {"],
      ['p', "  const max = Math.max(...data.map((d) => d.value));"],
      ['p', "  const pts = data.map((d, i) => ["],
      ['s', "    (i / (data.length - 1)) * width,"],
      ['s', "    height - (d.value / max) * height,"],
      ['p', "  ]);"],
      ['p', "  return <svg viewBox={`0 0 ${width} ${height}`}>"],
      ['s', "    <path d={toPath(pts)} stroke=\"var(--accent)\" fill=\"none\" />"],
      ['p', "  </svg>;"],
      ['k', "}"],
      ['', ""],
      ['c', "// sql: aging report"],
      ['k', "select c.name, sum(i.total - i.paid) as due"],
      ['p', "from invoices i join clients c on c.id = i.client_id"],
      ['p', "where i.due_at < now() group by c.name order by due desc;"],
      ['', ""],
      ['c', "// stock.repo.cs"],
      ['k', "public async Task<Stock> ReserveAsync(string sku, int qty, CancellationToken ct)"],
      ['p', "{"],
      ['s', "    var row = await _db.Stock.FromSql($@\""],
      ['s', "        update stock set qty = qty - {qty}"],
      ['s', "        where sku = {sku} and qty >= {qty} returning *\")"],
      ['s', "        .SingleOrDefaultAsync(ct);"],
      ['s', "    return row ?? throw new OutOfStockException(sku);"],
      ['p', "}"],
      ['', ""],
      ['c', "// payments/webhook.ts"],
      ['k', "export async function onPaid(evt: StripeEvent) {"],
      ['p', "  const order = await orders.byId(evt.data.orderId);"],
      ['p', "  if (order.status === 'paid') return;"],
      ['p', "  await orders.settle(order.id, evt.data.amount);"],
      ['p', "  await mail.send(order.clientEmail, 'receipt', order);"],
      ['k', "}"],
      ['', ""]
    ];
    const CODE_COL = { c: '#8b8175', k: '#f4b552', p: '#efe6d6', s: '#a8c9a2' };
    const LINE_H = 18, CODE_TOP = 42, CODE_BOTTOM = 428;
    const VISIBLE = Math.floor((CODE_BOTTOM - CODE_TOP) / LINE_H);
    const CPS = 52;      /* characters per second: busy, still readable */
    const PREFILL = 1400; /* start with the editor already full, never an empty screen */

    /* the code stream is a pure function of time, so it never stops and never repeats a frame */
    const drawCode = (t) => {
      const { ctx, c } = codeScreen;
      ctx.fillStyle = '#131110'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = '#141210'; ctx.fillRect(0, 0, c.width, 26);
      ctx.fillStyle = '#3a3630';
      [10, 22, 34].forEach((x) => { ctx.beginPath(); ctx.arc(x, 13, 3, 0, 7); ctx.fill(); });
      ctx.font = MONO;
      const totalChars = CODE.reduce((n, l) => n + l[1].length + 1, 0);
      let budget = PREFILL + Math.max(0, t * CPS);
      let idx = Math.floor(budget / totalChars);
      let inLoop = budget % totalChars;
      let lineNo = idx * CODE.length;
      let current = 0, used = 0;
      for (let i = 0; i < CODE.length; i++) {
        const len = CODE[i][1].length + 1;
        if (used + len > inLoop) { current = i; break; }
        used += len;
        current = i;
      }
      const charsInLine = Math.max(0, inLoop - used);
      const first = Math.max(0, current - VISIBLE + 1);
      let y = CODE_TOP;
      /* the line being typed sits on a faint band, like a live editor */
      const bandTop = CODE_TOP + (current - first) * LINE_H - LINE_H + 5;
      ctx.fillStyle = 'rgba(255,235,205,0.045)';
      ctx.fillRect(0, bandTop, c.width, LINE_H);
      ctx.fillStyle = 'rgba(255,235,205,0.10)';
      ctx.fillRect(0, bandTop, 2, LINE_H);
      ctx.fillStyle = '#2b2721';
      ctx.fillRect(36, 34, 1, c.height - 34);
      for (let i = first; i <= current; i++) {
        const kind = CODE[i][0];
        const full = CODE[i][1];
        const shown = i === current ? full.slice(0, charsInLine) : full;
        ctx.fillStyle = '#2a2620';
        ctx.fillText(String(lineNo + i + 1).padStart(4, ' '), 6, y);
        ctx.fillStyle = CODE_COL[kind] || '#efe6d6';
        ctx.fillText(shown, 44, y);
        if (i === current && Math.floor(performance.now() / 420) % 2 === 0) {
          const wpx = ctx.measureText(shown).width;
          ctx.fillStyle = '#f4b552';
          ctx.fillRect(46 + wpx, y - 9, 6, 12);
        }
        y += LINE_H;
      }
      codeScreen.tex.needsUpdate = true;
    };

    const drawBuild = (p) => {
      const { ctx, c } = buildScreen;
      ctx.fillStyle = '#121416'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = '#141618'; ctx.fillRect(0, 0, c.width, 26);
      ctx.fillStyle = '#3a3630';
      [10, 22, 34].forEach((x) => { ctx.beginPath(); ctx.arc(x, 13, 3, 0, 7); ctx.fill(); });
      ctx.strokeStyle = '#2a2d31'; ctx.lineWidth = 1;
      ctx.strokeRect(16.5, 38.5, c.width - 33, c.height - 96);
      const steps = 6;
      const shown = Math.min(steps, Math.floor(p * steps * 1.25));
      const box = (x, y, w, h, fill) => {
        ctx.fillStyle = fill || '#1e2226';
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#3c4247';
        ctx.strokeRect(x + 0.5, y + 0.5, w, h);
      };
      if (shown > 0) box(30, 52, c.width - 60, 42, '#1b1f22');           /* top bar */
      if (shown > 1) box(30, 106, 260, 120);                              /* hero block */
      if (shown > 2) { box(304, 106, 150, 56); box(304, 170, 150, 56); }  /* two cards */
      if (shown > 3) { box(468, 106, c.width - 498, 56); box(468, 170, c.width - 498, 56); }
      if (shown > 4) { for (let i = 0; i < 4; i++) box(30, 240 + i * 26, c.width - 60, 18, '#15181b'); }
      if (shown > 5) { ctx.fillStyle = '#2a2f33'; ctx.fillRect(30, 356, c.width - 60, 6); }
      /* the progress bar and its label */
      const bar = Math.min(1, p * 1.15);
      ctx.fillStyle = '#1a1d20'; ctx.fillRect(30, c.height - 46, c.width - 60, 8);
      ctx.fillStyle = '#e8a94a'; ctx.fillRect(30, c.height - 46, (c.width - 60) * bar, 8);
      ctx.font = MONO; ctx.fillStyle = bar >= 1 ? '#8fb08a' : '#8a8175';
      ctx.fillText(bar >= 1 ? 'build complete  ·  1.9s' : 'building  ' + Math.round(bar * 100) + '%', 30, c.height - 22);
      buildScreen.tex.needsUpdate = true;
    };

    const centre = makeMonitor(2.05, 1.18, null, codeScreen);
    centre.position.set(0.05, 0.98, -0.22);
    centre.rotation.x = -0.045;
    group.add(centre);

    const left = makeMonitor(1.32, 0.82, './assets/shots/screen-erp-dash.jpg');
    left.position.set(-1.62, 0.82, 0.08);
    left.rotation.set(-0.05, 0.42, 0.02);
    group.add(left);

    const right = makeMonitor(1.32, 0.82, './assets/shots/screen-pharmacy.jpg');
    right.position.set(1.72, 0.82, 0.08);
    right.rotation.set(-0.05, -0.42, -0.02);
    group.add(right);

    /* ---------- phone on the desk, showing the Flutter app ---------- */
    const phoneScreen = makeCanvasTex(260, 520);
    const drawPhone = () => {
      const { ctx, c } = phoneScreen;
      const g = ctx.createLinearGradient(0, 0, 0, c.height);
      g.addColorStop(0, '#1c1916'); g.addColorStop(1, '#100e0d');
      ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = '#e8a94a'; ctx.fillRect(0, 0, c.width, 4);
      ctx.font = '600 20px ui-sans-serif, system-ui, sans-serif';
      ctx.fillStyle = '#f0e9dc'; ctx.fillText('FlowersApp', 18, 44);
      ctx.font = '10px ui-monospace, monospace'; ctx.fillStyle = '#8a8175';
      ctx.fillText('FLUTTER · CART · CHECKOUT', 18, 62);
      ctx.fillStyle = '#1a1815'; ctx.fillRect(18, 74, c.width - 36, 26);
      ctx.fillStyle = '#6b6257'; ctx.fillText('search flowers', 28, 91);
      const tiles = ['#3a2b1d', '#332619', '#41301f', '#2e2317'];
      for (let i = 0; i < 4; i++) {
        const x = 18 + (i % 2) * ((c.width - 36) / 2 + 6);
        const y = 116 + Math.floor(i / 2) * 120;
        const w = (c.width - 36) / 2 - 6;
        ctx.fillStyle = tiles[i]; ctx.fillRect(x, y, w, 104);
        ctx.strokeStyle = '#2c2620'; ctx.strokeRect(x + 0.5, y + 0.5, w, 104);
        ctx.fillStyle = '#e8a94a'; ctx.beginPath();
        ctx.arc(x + w / 2, y + 40, 13, 0, 7); ctx.fill();
        ctx.fillStyle = '#8a8175'; ctx.fillRect(x + 14, y + 70, w - 28, 5);
        ctx.fillStyle = '#5d564d'; ctx.fillRect(x + 14, y + 82, w - 50, 5);
      }
      ctx.fillStyle = '#171512'; ctx.fillRect(0, c.height - 54, c.width, 54);
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i === 0 ? '#e8a94a' : '#4a443b';
        ctx.beginPath(); ctx.arc(38 + i * ((c.width - 76) / 3), c.height - 27, 5, 0, 7); ctx.fill();
      }
      phoneScreen.tex.needsUpdate = true;
    };

    const phone = new THREE.Group();
    phone.position.set(1.05, 0.19, 0.62);
    phone.rotation.set(-1.28, -0.28, 0.06);
    group.add(phone);
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.84, 0.035),
      new THREE.MeshStandardMaterial({ color: 0x141418, roughness: 0.45, metalness: 0.6 })
    );
    phone.add(body);
    const pScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.375, 0.775),
      new THREE.MeshBasicMaterial({ map: phoneScreen.tex })
    );
    pScreen.position.z = 0.019;
    phone.add(pScreen);

    /* ---------- pendant lamp hanging over the desk ---------- */
    const metal = new THREE.MeshStandardMaterial({ color: 0x2a2f38, roughness: 0.34, metalness: 0.85 });
    const metalDark = new THREE.MeshStandardMaterial({ color: 0x171b22, roughness: 0.45, metalness: 0.7 });

    const PX = -1.52, PZ = 0.66;          /* where it hangs */
    const SHADE_Y = 1.92;                  /* middle of the shade */
    const CEIL_Y = 4.6;                    /* off the top of the frame */

    const pendant = new THREE.Group();
    group.add(pendant);

    /* the flex, from the ceiling down to the shade */
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, CEIL_Y - (SHADE_Y + 0.17), 10), metalDark);
    cord.position.set(PX, (CEIL_Y + SHADE_Y + 0.17) / 2, PZ);
    pendant.add(cord);
    const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.05, 20), metal);
    canopy.position.set(PX, CEIL_Y, PZ);
    pendant.add(canopy);

    /* the shade: a tapered cone with real thickness, opening downward */
    const shadeOuter = new THREE.MeshStandardMaterial({
      color: 0x1d232c, roughness: 0.38, metalness: 0.62, side: THREE.DoubleSide
    });
    const shadeInner = new THREE.MeshStandardMaterial({
      color: 0xf3e6d2, emissive: 0xffd9a8, emissiveIntensity: 0.6, roughness: 0.55, metalness: 0.1, side: THREE.BackSide
    });
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.37, 0.34, 56, 1, true), shadeOuter);
    shade.position.set(PX, SHADE_Y, PZ);
    pendant.add(shade);
    const shadeIn = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.358, 0.335, 56, 1, true), shadeInner);
    shadeIn.position.set(PX, SHADE_Y + 0.003, PZ);
    pendant.add(shadeIn);
    const shadeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.115, 0.055, 28), metal);
    shadeCap.position.set(PX, SHADE_Y + 0.19, PZ);
    pendant.add(shadeCap);
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(0.37, 0.011, 10, 56),
      new THREE.MeshStandardMaterial({ color: 0x9aa4b2, roughness: 0.28, metalness: 0.92 })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.set(PX, SHADE_Y - 0.17, PZ);
    pendant.add(rim);

    /* the bulb, sitting just inside the opening */
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.078, 24, 18), new THREE.MeshBasicMaterial({ color: 0xffe6c4 }));
    bulb.position.set(PX, SHADE_Y - 0.09, PZ);
    pendant.add(bulb);
    const filament = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.055, 10),
      new THREE.MeshBasicMaterial({ color: 0xfff3e0 })
    );
    filament.position.set(PX, SHADE_Y - 0.14, PZ);
    pendant.add(filament);
    const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 16), metalDark);
    socket.position.set(PX, SHADE_Y + 0.02, PZ);
    pendant.add(socket);

    /* its glow, and the light itself, carried with it */
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = glowCanvas.height = 128;
    const gctx = glowCanvas.getContext('2d');
    const grad = gctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255,236,210,1)');
    grad.addColorStop(0.25, 'rgba(255,199,140,0.5)');
    grad.addColorStop(0.6, 'rgba(255,186,120,0.14)');
    grad.addColorStop(1, 'rgba(255,186,120,0)');
    gctx.fillStyle = grad; gctx.fillRect(0, 0, 128, 128);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(glowCanvas), color: 0xffc98a, transparent: true,
      opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    glow.scale.set(1.9, 1.9, 1);
    glow.position.set(PX, SHADE_Y - 0.1, PZ);
    pendant.add(glow);
    lampLight.position.set(PX, SHADE_Y - 0.22, PZ);
    group.add(lampLight);

    /* the beam of light it throws down onto the desk */
    const beamCanvas = document.createElement('canvas');
    beamCanvas.width = 8; beamCanvas.height = 128;
    const bctx = beamCanvas.getContext('2d');
    const bgr = bctx.createLinearGradient(0, 0, 0, 128);
    bgr.addColorStop(0, 'rgba(255,224,186,0.85)');
    bgr.addColorStop(0.45, 'rgba(255,206,152,0.34)');
    bgr.addColorStop(1, 'rgba(255,196,140,0)');
    bctx.fillStyle = bgr; bctx.fillRect(0, 0, 8, 128);
    const beamMat = new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(beamCanvas), transparent: true, opacity: 0.14,
      depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.8, 1.7, 44, 1, true), beamMat);
    beam.position.set(PX, SHADE_Y - 0.17 - 0.85, PZ);
    pendant.add(beam);

    /* ---------- printer and scanner ---------- */
    const shellMat = new THREE.MeshStandardMaterial({ color: 0x1a1c1f, roughness: 0.55, metalness: 0.3 });
    const paperMat = new THREE.MeshStandardMaterial({ color: 0xd9d4c8, roughness: 0.9, metalness: 0 });

    const printer = new THREE.Group();
    printer.position.set(-1.02, 0, 0.62);
    printer.rotation.y = 0.12;
    group.add(printer);
    const pBody = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.24, 0.42), shellMat);
    pBody.position.y = 0.12;
    printer.add(pBody);
    const pTop = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.36), shellMat);
    pTop.position.set(0, 0.26, -0.02);
    printer.add(pTop);
    const pTray = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.015, 0.16), shellMat);
    pTray.position.set(0, 0.1, 0.24);
    printer.add(pTray);
    const pSheet = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.24), paperMat);
    pSheet.rotation.x = -Math.PI / 2 + 0.35;
    pSheet.position.set(0, 0.3, -0.06);
    printer.add(pSheet);
    const pLed = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), new THREE.MeshBasicMaterial({ color: ACCENT }));
    pLed.position.set(0.24, 0.2, 0.215);
    printer.add(pLed);

    const scanner = new THREE.Group();
    scanner.position.set(1.95, 0, 0.72);
    scanner.rotation.y = -0.18;
    group.add(scanner);
    const sBase = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.055, 0.38), shellMat);
    sBase.position.y = 0.028;
    scanner.add(sBase);
    const sGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.28), new THREE.MeshStandardMaterial({ color: 0x0c0f11, roughness: 0.2, metalness: 0.6 }));
    sGlass.rotation.x = -Math.PI / 2;
    sGlass.position.y = 0.058;
    scanner.add(sGlass);
    const sLid = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.03, 0.38), shellMat);
    sLid.position.set(0, 0.16, -0.15);
    sLid.rotation.x = -0.62;
    scanner.add(sLid);
    const sLine = new THREE.Mesh(
      new THREE.PlaneGeometry(0.44, 0.02),
      new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.75 })
    );
    sLine.rotation.x = -Math.PI / 2;
    sLine.position.set(0, 0.06, 0.04);
    scanner.add(sLine);

    /* the warm pool the lamp throws across the desk */
    const poolCanvas = document.createElement('canvas');
    poolCanvas.width = poolCanvas.height = 256;
    const pctx = poolCanvas.getContext('2d');
    const pg2 = pctx.createRadialGradient(128, 128, 4, 128, 128, 128);
    pg2.addColorStop(0, 'rgba(255,214,168,0.5)');
    pg2.addColorStop(0.35, 'rgba(255,196,140,0.18)');
    pg2.addColorStop(1, 'rgba(255,196,140,0)');
    pctx.fillStyle = pg2; pctx.fillRect(0, 0, 256, 256);
    const pool = new THREE.Mesh(
      new THREE.PlaneGeometry(2.9, 2.9),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(poolCanvas), transparent: true,
        opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(-1.5, 0.012, 0.78);
    group.add(pool);

    /* ---------- floating shapes for depth ---------- */
    const shapes = [
      new THREE.TetrahedronGeometry(0.13, 0),
      new THREE.OctahedronGeometry(0.12, 0),
      new THREE.IcosahedronGeometry(0.1, 0)
    ];
    const satMat = new THREE.MeshStandardMaterial({
      color: 0xa06f28, emissive: ACCENT, emissiveIntensity: 0.14,
      roughness: 0.55, metalness: 0.2, flatShading: true
    });
    const satellites = [];
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(shapes[i % shapes.length], satMat);
      const a = rnd() * Math.PI * 2;
      const r = 2.2 + rnd() * 2.1;
      m.position.set(Math.cos(a) * r + 0.9, 0.3 + rnd() * 1.8, Math.sin(a) * r * 0.45 - 0.4);
      m.rotation.set(rnd() * 3, rnd() * 3, 0);
      m.userData = { a, r, y: m.position.y, sp: 0.05 + rnd() * 0.12, rs: 0.3 + rnd() * 0.6 };
      group.add(m);
      satellites.push(m);
    }

    const N = 220;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (rnd() - 0.5) * 11;
      pos[i * 3 + 1] = rnd() * 4.4 - 0.4;
      pos[i * 3 + 2] = rnd() * 4 - 2.4;
    }
    const dust = new THREE.Points(
      new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3)),
      new THREE.PointsMaterial({ color: ACCENT, size: 0.03, transparent: true, opacity: 0.45, sizeAttenuation: true })
    );
    group.add(dust);

    /* amber on near-black, or amber on paper */
    const applyTheme = (light) => {
      ambient.intensity = light ? 0.9 : 0.34;
      key.intensity = light ? 0.5 : 0.55;
      screenLight.intensity = light ? 3 : 7;
      fill.intensity = light ? 3 : 6;
      wallMat.color.set(light ? 0xc4bbae : 0x0a0a0c);
      deskMat.color.set(light ? 0x8d8478 : 0x17130e);
      bezelMat.color.set(light ? 0x2a2a2e : 0x101013);
      wallHalo.material.opacity = light ? 0.1 : 0.9;
      pool.visible = !light;
      satMat.emissiveIntensity = light ? 0.08 : 0.14;
      dust.material.opacity = light ? 0.3 : 0.45;
    };
    const isLight = () => document.documentElement.dataset.theme === 'light';
    applyTheme(isLight());

    /* ---------- the lamp is the switch ---------- */
    const lampHit = [shade, shadeIn, bulb, rim, shadeCap, cord];
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const btn = document.getElementById('lamp-btn');
    const hint = document.getElementById('lamp-hint');

    /* the lamp dims rather than jumps: one mix value drives every part of it */
    let lampOn = window.__lampOn ? window.__lampOn() : true;
    let lampMix = lampOn ? 1 : 0;
    const darkShade = new THREE.Color(0x8d8375);
    const warmShade = new THREE.Color(0xf3e6d2);
    const darkBulb = new THREE.Color(0x2a2620);
    const warmBulb = new THREE.Color(0xffe6c4);
    const setLampState = (on) => {
      lampOn = !!on;
      if (btn) {
        btn.setAttribute('aria-pressed', String(lampOn));
        btn.setAttribute('aria-label', lampOn ? 'Turn the desk lamp off' : 'Turn the desk lamp on');
      }
    };
    setLampState(lampOn);

    window.addEventListener('ds-lamp', (e) => {
      if (!e.detail) return;
      setLampState(!!e.detail.on);
    });

    /* the button itself is wired in app.js so it works without the scene too */
    const toggleLamp = () => {
      if (hint) hint.classList.remove('on');
      if (btn) btn.click();
      else if (window.__setTheme) window.__setTheme(lampOn ? 'dark' : 'light');
    };

    /* pointer: click the shade or bulb, pointer cursor over the lamp */
    const hitLamp = (ev) => {
      const r = canvas.getBoundingClientRect();
      ndc.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
      ndc.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      return raycaster.intersectObjects(lampHit, false).length > 0;
    };
    let hoverCheck = 0;
    canvas.addEventListener('pointermove', (ev) => {
      const now2 = performance.now();
      if (now2 - hoverCheck < 90) return;
      hoverCheck = now2;
      canvas.style.cursor = hitLamp(ev) ? 'pointer' : 'default';
    }, { passive: true });
    canvas.addEventListener('click', (ev) => { if (hitLamp(ev)) toggleLamp(); });

    /* a small hint the first time, parked on the lamp itself */
    let hintUntil = 0;
    try { if (!sessionStorage.getItem('ds-lamp-hint')) { hintUntil = performance.now() + 7000; } } catch (e) {}
    if (hint && hintUntil) {
      hint.classList.add('on');
      try { sessionStorage.setItem('ds-lamp-hint', '1'); } catch (e) {}
    }
    window.addEventListener('ds-theme', (e) => { if (e.detail) applyTheme(e.detail.light); });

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

    let visible = true, raf = 0, lastStamp = -1, codeClock = 0, buildClock = 0, lastNow = performance.now();
    drawPhone();
    drawCode(0);
    drawBuild(0);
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
      const dt = Math.min(0.12, Math.max(0, (now - lastNow) / 1000));
      lastNow = now;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      dust.rotation.y = CINE ? (2 * Math.PI * t) / CYC : t * 0.02;
      const flicker = CINE
        ? 1 + Math.sin((2 * Math.PI * 3 * t) / CYC) * 0.035 + Math.sin((2 * Math.PI * 7 * t) / CYC) * 0.015
        : 1 + Math.sin(t * 2.1) * 0.03 + Math.sin(t * 5.3) * 0.015;
      const lampTarget = lampOn ? (isLight() ? 0.8 : 1) : 0;
      lampMix = CINE ? (lampOn ? lampTarget : 0) : lampMix + (lampTarget - lampMix) * Math.min(1, dt * 7);
      const lampPeak = isLight() ? 20 : 34;
      lampLight.intensity = lampPeak * lampMix * flicker;
      glow.material.opacity = 0.72 * lampMix * (CINE ? (0.95 + Math.sin((2 * Math.PI * 3 * t) / CYC) * 0.05) : (0.95 + Math.sin(t * 2.1) * 0.05));
      if (pool.visible) pool.material.opacity = 0.9 * lampMix;
      beam.material.opacity = 0.06 * lampMix;
      shadeInner.emissiveIntensity = 0.08 + 0.52 * lampMix;
      shadeInner.color.copy(darkShade).lerp(warmShade, lampMix);
      bulb.material.color.copy(darkBulb).lerp(warmBulb, lampMix);
      if (hint && hintUntil && now >= hintUntil) {
        hintUntil = 0;
        hint.classList.remove('on');
      }

      for (const m of satellites) {
        const d = m.userData;
        const a = d.a + (CINE ? t * (2 * Math.PI / CYC) * (1 + (d.sp > 0.11 ? 1 : 0)) : t * d.sp);
        m.position.set(Math.cos(a) * d.r + 0.9, d.y + Math.sin((CINE ? (2 * Math.PI * t) / CYC : t * 0.45) + d.a) * 0.18, Math.sin(a) * d.r * 0.45 - 0.4);
        m.rotation.x += 0.003 * d.rs;
        m.rotation.y += 0.004 * d.rs;
      }

      /* code types itself over ~6.5s then holds; the build runs over ~8s: they never peak together */
      let codeP, buildP;
      if (CINE) {
        /* one exact period per 12 s clip, so the loop seam is invisible */
        const tt = t % CYC;
        codeP = Math.min(1, tt / (CYC * 0.62));
        buildP = Math.min(1, tt / (CYC * 0.78));
      } else {
        codeClock = (codeClock + dt) % 9.5;
        buildClock = (buildClock + dt) % 10.5;
        codeP = Math.min(1, codeClock / 6.5);
        buildP = Math.min(1, buildClock / 8);
      }
      const stamp = Math.floor(t * 12);
      if (stamp !== lastStamp) {
        lastStamp = stamp;
        drawCode(CINE ? t : performance.now() / 1000);
        drawBuild(buildP);
      }

      if (CINE) {
        const ph = (2 * Math.PI * t) / CYC;
        group.rotation.y = 0.07 * Math.sin(ph);
        group.rotation.x = 0;
        group.position.x = sideX();
        camera.position.x = 0.42 * Math.sin(ph);
        camera.position.y = 1.6 + 0.05 * Math.cos(ph);
        camera.lookAt(group.position.x * 0.55, 0.98, 0);
      } else {
        group.rotation.y = pointer.x * 0.12;
        group.rotation.x = pointer.y * 0.04;
        group.position.x += (sideX() + pointer.x * 0.22 - group.position.x) * 0.08;
        camera.position.y = 1.62 - pointer.y * 0.12;
        camera.lookAt(group.position.x * 0.55, 0.95, 0);
      }

      renderer.render(scene, camera);
      if (visible && !document.hidden) raf = requestAnimationFrame(tick);
    }
    if (CINE) {
      /* the frame renderer calls this with an exact time, one frame at a time */
      window.__renderFrame = (t) => {
        const fakeNow = t0 + t * 1000;
        tick(fakeNow);
        cancelAnimationFrame(raf);
        raf = 0;
      };
      window.__sceneReady = true;
    } else {
      raf = requestAnimationFrame(tick);
    }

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
