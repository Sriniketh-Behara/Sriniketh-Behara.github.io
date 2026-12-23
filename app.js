// Swap a still for its live 3D model, and back again.
for (const btn of document.querySelectorAll('.proj button')) {
  const view = btn.closest('.proj').querySelector('.view');
  const label = btn.textContent;
  let frame = null;
  btn.addEventListener('click', () => {
    const still = view.querySelector('.main');
    if (frame) {
      frame.remove(); frame = null; still.hidden = false; btn.textContent = label;
      return;
    }
    frame = document.createElement('iframe');
    frame.src = view.dataset.model;
    frame.title = '3D model: ' + view.dataset.name;
    still.hidden = true; if (still.pause) still.pause();
    view.prepend(frame);
    btn.textContent = 'Close the 3D model';
    view.scrollIntoView({ block: 'nearest' });
  });
}

// Nose landing gear, side view. Units are mm; +z is aft, +y is up, origin at the trunnion pin.
{
  const svg = document.getElementById('gear'), range = document.getElementById('ret'), out = document.getElementById('retv');
  const FRAME_PIN = [-300, 180], ACT_PIN = [300, 80], UPPER = 160, LOWER = 300;
  const INK = '#14202a', TUBE = '#4b515d', CORAL = '#e8503c', YEL = '#f3cf57', PALE = '#d9f0fb';
  const turn = ([z, y], a) => [z * Math.cos(a) + y * Math.sin(a), y * Math.cos(a) - z * Math.sin(a)];
  // Where the two drag-brace links meet: intersect a circle round each end pin.
  const knee = (a, b) => {
    const dz = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dz, dy);
    const m = (UPPER ** 2 - LOWER ** 2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, UPPER ** 2 - m * m));
    return [a[0] + (m * dz + h * dy) / d, a[1] + (m * dy - h * dz) / d];
  };
  const line = (a, b, w, c) => `<line x1="${a[0]}" y1="${-a[1]}" x2="${b[0]}" y2="${-b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const pin = p => `<circle cx="${p[0]}" cy="${-p[1]}" r="8" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
  const text = (x, y, s, a = 'start') => `<text x="${x}" y="${-y}" text-anchor="${a}">${s}</text>`;
  const pose = deg => {
    const a = deg * Math.PI / 180, T = p => turn(p, a);
    const horn = T([0, 80]), B = T([-45, -200]), K = knee(FRAME_PIN, B), hub = T([0, -607]);
    const c = T([55, -265]), f = T([55, -476]), k = T([112, -371]);
    const ua = [horn[0] - ACT_PIN[0], horn[1] - ACT_PIN[1]], L = Math.hypot(...ua), at = s => [ACT_PIN[0] + ua[0] * s / L, ACT_PIN[1] + ua[1] * s / L];
    return { horn, B, K, hub, L, svg:
      `<path d="M-720 40V-262H340V40H-720Z" fill="${PALE}" opacity=".45"/><path d="M-720 -250H340" stroke="${INK}" stroke-width="12"/>` +
      line(at(20), at(160), 40, YEL) + line(at(160), horn, 16, TUBE) +
      line(FRAME_PIN, K, 25, CORAL) + line(K, B, 25, CORAL) +
      line([0, 0], horn, 30, TUBE) + line(T([0, -200]), B, 24, TUBE) +
      line(T([0, -290]), T([0, -440]), 44, '#fff') + line(T([0, 0]), T([0, -285]), 60, TUBE) +
      line(T([0, -250]), c, 24, INK) + line(T([0, -470]), f, 24, INK) + line(c, k, 20, YEL) + line(k, f, 20, YEL) +
      `<circle cx="${hub[0]}" cy="${-hub[1]}" r="100" fill="${INK}"/><circle cx="${hub[0]}" cy="${-hub[1]}" r="62" fill="#aeb4be"/>` +
      line(T([0, -462]), T([0, -607]), 50, TUBE) +
      [[0, 0], horn, B, K, FRAME_PIN, ACT_PIN, c, f, k, hub].map(pin).join('') };
  };
  const draw = () => {
    const d = +range.value, p = pose(d);
    const tags = d === 0
      ? text(-300, 60, 'Drag brace', 'end') + text(150, 130, 'Actuator', 'middle') + text(60, -120, 'Strut') + text(140, -380, 'Torque links') + text(118, -600, 'Wheel')
      : '';
    svg.innerHTML = p.svg + `<g font-family="Barlow, sans-serif" font-weight="600" font-size="34" fill="${INK}">${tags}</g>`;
    out.textContent = d + '°, ' + (d === 0 ? 'down' : d === 90 ? 'up' : 'moving');
  };
  range.addEventListener('input', draw);
  draw();
  self.gearPose = pose; // handy for checking pin positions in the console
}

// Play each motion study only while it is on screen, unless the viewer prefers less motion.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !e.target.hidden) e.target.play().catch(() => {}); else e.target.pause();
  }), { threshold: .4 });
  document.querySelectorAll('video').forEach(v => seen.observe(v));
}
