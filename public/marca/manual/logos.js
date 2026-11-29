// UIAP — generadores de las 3 propuestas de símbolo. Devuelven SVG como texto.
// mode: "color" | "mono" (usa currentColor) | "neg" (para fondos oscuros)
(function (root) {
  const C = {
    unam: "#002B7A", metal: "#3A64A8", teal: "#22B5C4", gold: "#D59F0F",
    i900: "#161A1F", i700: "#3C434C", i500: "#6B7581", i300: "#AEB6C0", i100: "#E6EAEE",
  };
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => "#" + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, "0")).join("");
  const ramp = (t, stops) => { // interpolación por tramos
    const s = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1)));
    return mix(stops[s], stops[s + 1], t * (stops.length - 1) - s);
  };
  const f = (n) => +n.toFixed(2);
  const svg = (body, label) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${label}">${body}</svg>`;

  // A · Amonite neuronal: espiral logarítmica con dos hileras de nodos (borde externo e interno de la vuelta)
  // unidas por costillas y diagonales = red neuronal; los últimos nodos se desprenden como vóxeles.
  function ammonite(mode = "color") {
    const b = 0.125, out = 6, rot = 2.4;
    const stops = mode === "neg" ? ["#A9C0E6", C.metal, C.teal] : [C.unam, C.metal, C.teal];
    const col = (t) => (mode === "mono" ? "currentColor" : ramp(t, stops));
    const line = mode === "mono" ? "currentColor" : mode === "neg" ? C.i300 : C.i500;
    const P = (r, th) => ({ x: r * Math.cos(th + rot), y: r * Math.sin(th + rot), r });
    const o = [], n = [];
    for (let th = 0; ; ) { // paso angular ~ longitud de arco constante
      const r = 5 * Math.exp(b * th);
      if (r > 80) break;
      o.push(P(r, th)); n.push(P(r * 0.56, th));
      th += Math.min(0.55, 8.5 / r);
    }
    const N = o.length;
    // centrar en el lienzo 200×200
    const all = o.slice(0, N - out), xs = all.map((p) => p.x), ys = all.map((p) => p.y);
    const dx = 100 - (Math.max(...xs) + Math.min(...xs)) / 2 - 6, dy = 100 - (Math.max(...ys) + Math.min(...ys)) / 2 + 6;
    const X = (p) => f(p.x + dx), Y = (p) => f(p.y + dy);
    const seg = (p, q) => `M${X(p)} ${Y(p)}L${X(q)} ${Y(q)}`;
    let edges = "", nodes = "";
    for (let i = 0; i < N - out; i++) {
      edges += seg(o[i], n[i]);
      if (i + 1 < N - out) edges += seg(o[i], o[i + 1]) + seg(n[i], n[i + 1]) + (i % 2 ? seg(o[i], n[i + 1]) : "");
      const t = i / N, rr = (p) => f(0.9 + p.r * 0.042);
      nodes += `<circle cx="${X(o[i])}" cy="${Y(o[i])}" r="${rr(o[i])}" fill="${col(t)}"/>`;
      if (n[i].r > 6) nodes += `<circle cx="${X(n[i])}" cy="${Y(n[i])}" r="${rr(n[i])}" fill="${col(Math.max(0, t - 0.08))}"/>`;
    }
    for (let k = 0; k < out; k++) { // vóxeles que se desprenden (eco de PaleoVoxPy)
      const p = o[N - out + k], d = 1 + k * 0.05, s = f(8.5 - k * 1.05);
      const x = p.x * d + dx, y = p.y * d + dy;
      nodes += `<rect x="${f(x - s / 2)}" y="${f(y - s / 2)}" width="${s}" height="${s}" rx="1" fill="${col(0.8 + k * 0.03)}" transform="rotate(${14 * k} ${f(x)} ${f(y)})"/>`;
    }
    return svg(`<path d="${edges}" stroke="${line}" stroke-width="0.8" stroke-linecap="round" opacity="${mode === "neg" ? 0.5 : 0.4}" fill="none"/>${nodes}`, "UIAP — Amonite neuronal");
  }

  // B · Trilobite de datos: céfalo en vóxeles, tórax en segmentos (pleuras + raquis metálico), pigidio en vóxeles;
  // las pleuras del flanco derecho se disgregan en datos.
  function trilobite(mode = "color") {
    const cx = 100, g = 9.5, s = 7.6;
    const axis = mode === "mono" ? "currentColor" : C.metal;
    const accent = mode === "mono" ? "currentColor" : C.teal;
    const steel = mode === "mono" ? "currentColor" : mode === "neg" ? C.i300 : C.i700;
    const steel2 = mode === "mono" ? "currentColor" : mode === "neg" ? C.i100 : C.i500;
    let body = "";
    const sq = (x, y, fill, z = s, extra = "") => (body += `<rect x="${f(x - z / 2)}" y="${f(y - z / 2)}" width="${f(z)}" height="${f(z)}" rx="1.2" fill="${fill}"${extra}/>`);
    const bar = (x1, x2, y, fill, h = 6.4) => (body += `<rect x="${f(x1)}" y="${f(y - h / 2)}" width="${f(x2 - x1)}" height="${h}" rx="${h / 2}" fill="${fill}"/>`);
    let y = 16;
    for (let r = 0; r < 5; r++, y += g) { // céfalo semicircular
      const k = Math.round(Math.sqrt(1 - ((4.6 - r) / 5.2) ** 2) * 7.4), gl = r < 4 ? 1 + (r > 0) : 1;
      for (let j = -k; j <= k; j++) sq(cx + j * g, y, r === 3 && Math.abs(j) === 3 ? accent : Math.abs(j) <= gl ? axis : steel);
    }
    const yc = y - g;
    [0, 1, 2].forEach((j) => [-1, 1].forEach((sd) => sq(cx + sd * (7.4 + j * 0.25) * g, yc + (j + 1) * g, steel, s - j * 1.8))); // espinas genales
    y += 3;
    for (let r = 0; r < 9; r++, y += g) { // tórax: 9 segmentos
      const hw = 58 - r * 2.6, cut = r % 3 === 1 ? 0.45 : 1, fill = r % 2 ? steel2 : steel;
      bar(cx - hw, cx - 13, y, fill);
      bar(cx + 13, cx + 13 + (hw - 13) * cut, y, fill);
      bar(cx - 10, cx + 10, y, axis, 7.6);
      if (cut < 1) [0, 1, 2].forEach((j) => sq(cx + 13 + (hw - 13) * cut + 8 + j * 10.5, y - j * 1.5, j ? accent : fill, 6.2 - j * 1.6));
    }
    y += 2;
    [3, 2, 1].forEach((k, r) => { for (let j = -k; j <= k; j++) sq(cx + j * g, y + r * g, Math.abs(j) < 1 ? axis : steel, s - r * 0.6, Math.abs(j) < 1 ? ` data-pyg="${steel}"` : ""); }); // pigidio; data-pyg = color para cerrar la «U» (paleta Negro Carbón)
    return svg(body, "UIAP — Trilobite de datos");
  }

  // C · Monograma: U·I / A·P en placa de acero; la diagonal I–A (IA) en azul metálico; esquina que se pixela.
  function monogram(mode = "color") {
    const plate = mode === "mono" ? "none" : mode === "neg" ? "#232A33" : "url(#inox)";
    const ink = mode === "mono" ? "currentColor" : mode === "neg" ? C.i100 : C.i900;
    const ia = mode === "mono" ? "currentColor" : mode === "neg" ? "#8AA9DA" : C.metal;
    const stroke = mode === "mono" ? `stroke="currentColor" stroke-width="5"` : mode === "neg" ? `stroke="#3C434C" stroke-width="1.5"` : `stroke="${C.i300}" stroke-width="1.5"`;
    const t = (x, y, s, fill) => `<text x="${x}" y="${y}" fill="${fill}" font-family="Sora, 'Avenir Next', sans-serif" font-weight="800" font-size="74" text-anchor="middle">${s}</text>`;
    let vox = "";
    [[168, 150, 10], [182, 168, 8], [160, 176, 7], [190, 186, 5], [176, 193, 4]].forEach(([x, y, s], i) =>
      (vox += `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="1" fill="${mode === "mono" ? "currentColor" : i % 2 ? C.teal : ia}"/>`));
    const defs = `<defs><linearGradient id="inox" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7F9FB"/><stop offset=".45" stop-color="#D5DBE1"/><stop offset=".55" stop-color="#E9EDF1"/><stop offset="1" stop-color="#BFC7D0"/></linearGradient></defs>`;
    // placa con la esquina inferior derecha recortada (se "desintegra" en vóxeles)
    const shape = `M36 8H164A28 28 0 0 1 192 36V138L138 192H36A28 28 0 0 1 8 164V36A28 28 0 0 1 36 8Z`;
    return svg(`${defs}<path d="${shape}" fill="${plate}" ${stroke}/>${t(62, 94, "U", ink)}${t(138, 94, "I", ia)}${t(62, 170, "A", ia)}${t(132, 170, "P", ink)}${vox}`, "UIAP — Monograma");
  }

  // ── Ronda 2 ──────────────────────────────────────────────────────────────
  const pal = (mode) => ({ // tintas por modo
    ink: mode === "mono" ? "currentColor" : mode === "neg" ? C.i100 : C.i900,
    metal: mode === "mono" ? "currentColor" : mode === "neg" ? "#8AA9DA" : C.metal,
    deep: mode === "mono" ? "currentColor" : mode === "neg" ? "#A9C0E6" : C.unam,
    teal: mode === "mono" ? "currentColor" : C.teal,
    steel: mode === "mono" ? "currentColor" : mode === "neg" ? C.i300 : C.i500,
    steel2: mode === "mono" ? "currentColor" : mode === "neg" ? C.i500 : C.i300,
  });
  let rs = 1; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);

  // D · Estrato: disco de capas sedimentarias que, hacia la derecha, se vuelven vóxeles.
  function strata(mode = "color") {
    const p = pal(mode); rs = 11;
    const cols = [p.deep, p.steel2, p.metal, p.steel, p.teal, p.deep];
    const id = "stc-" + mode;
    let body = `<defs><clipPath id="${id}"><circle cx="100" cy="100" r="84"/></clipPath></defs><g clip-path="url(#${id})">`;
    let y = 16;
    cols.forEach((c, i) => {
      const th = 24 + (i % 3) * 3, edge = 104 + Math.sin(i * 1.7) * 16;
      body += `<path d="M10 ${f(y + Math.sin(i) * 2)} Q 50 ${f(y - 4 + (i % 2) * 8)} ${f(edge)} ${f(y)} V ${f(y + th)} Q 50 ${f(y + th - 4 + (i % 2) * 8)} 10 ${f(y + th + Math.sin(i) * 2)} Z" fill="${c}"/>`;
      for (let x = edge + 3; x < 190; x += 11) {
        const keep = 1 - (x - edge) / (190 - edge);
        for (let yy = y; yy < y + th - 4; yy += 11) if (rnd() < keep * 0.9) body += `<rect x="${f(x)}" y="${f(yy)}" width="9" height="9" rx="1" fill="${c}"/>`;
      }
      y += th + 3;
    });
    return svg(body + `</g><circle cx="100" cy="100" r="88" fill="none" stroke="${p.steel}" stroke-width="2"/>`, "UIAP — Estrato");
  }

  // E · Huella neuronal: icnita tridáctila de dinosaurio cuyos dedos son capas de una red.
  function footprint(mode = "color") {
    const p = pal(mode);
    const heel = [100, 152];
    const toes = [[[72, 118], [50, 92], [30, 66]], [[100, 108], [100, 74], [100, 38]], [[128, 118], [150, 92], [170, 66]]];
    let edges = "", nodes = "";
    const L = (a, b) => (edges += `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`);
    toes.forEach((t) => { L(heel, t[0]); L(t[0], t[1]); L(t[1], t[2]); });
    [0, 1].forEach((j) => { L(toes[0][j], toes[1][j + 1]); L(toes[2][j], toes[1][j + 1]); L(toes[0][j], toes[1][j]); L(toes[2][j], toes[1][j]); }); // conexiones entre capas
    nodes += `<ellipse cx="${heel[0]}" cy="${heel[1]}" rx="34" ry="26" fill="${p.deep}"/>`;
    toes.forEach((t) => t.forEach((n, j) => {
      const r = 13 - j * 2.5, c = j === 0 ? p.deep : j === 1 ? p.metal : p.teal;
      nodes += j < 2 ? `<circle cx="${n[0]}" cy="${n[1]}" r="${r}" fill="${c}"/>` : `<rect x="${n[0] - 6}" y="${n[1] - 6}" width="12" height="12" rx="1.5" fill="${c}" transform="rotate(45 ${n[0]} ${n[1]})"/>`;
    }));
    return svg(`<path d="${edges}" stroke="${p.steel}" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>${nodes}`, "UIAP — Huella neuronal");
  }

  // F · Diente facetado: diente de tiburón fósil en facetas de acero; un borde se desprende en vóxeles.
  function tooth(mode = "color") {
    const p = pal(mode);
    const sh = mode === "mono" ? ["currentColor"] : mode === "neg"
      ? ["#A9C0E6", "#8AA9DA", "#6F8FC6", "#55739F", "#C3D3EC", "#3A5583"]
      : ["#6F93CF", C.metal, "#2C4F8C", C.unam, "#9DB6DE", "#1D3E73"];
    const v = { tip: [100, 190], l: [38, 70], r: [162, 70], top: [100, 70], c: [100, 112], ml: [66, 132], mr: [134, 132] };
    const edge = mode === "mono" ? "none" : mode === "neg" ? "#12161B" : "#F3F5F7";
    const tri = (a, b, c, i) => `<path d="M${v[a]}L${v[b]}L${v[c]}Z" fill="${sh[i % sh.length]}" stroke="${edge}" stroke-width="1.2" stroke-linejoin="round"/>`;
    // raíz (gris acero, con la escotadura típica) + corona de esmalte en facetas azules
    let body = `<path d="M36 66L52 30Q100 52 148 30L164 66Z" fill="${mode === "mono" ? "currentColor" : mode === "neg" ? C.i300 : C.i500}"/>`
      + [["l", "top", "c", 4], ["top", "r", "c", 0], ["l", "c", "ml", 1], ["c", "r", "mr", 2], ["ml", "c", "tip", 3], ["c", "mr", "tip", 5]].map(([a, b, c, i]) => tri(a, b, c, i)).join("");
    [[176, 92, 10], [184, 112, 8], [172, 128, 6], [186, 140, 4]].forEach(([x, y, s], i) => (body += `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="1" fill="${i % 2 ? p.teal : p.metal}"/>`));
    return svg(body, "UIAP — Diente facetado");
  }

  // G · Vóxel fósil: un cubo isométrico (la muestra digitalizada) con un amonite grabado en la cara superior.
  function voxelfossil(mode = "color") {
    const p = pal(mode);
    const top = mode === "mono" ? "none" : p.metal, left = mode === "mono" ? "none" : mode === "neg" ? "#3C434C" : C.i300, right = mode === "mono" ? "none" : mode === "neg" ? "#262C33" : C.i500;
    const st = mode === "mono" ? `stroke="currentColor" stroke-width="4" stroke-linejoin="round"` : "";
    const cx = 92, cy = 62, a = 62, h = 0.577 * a; // cara superior: rombo
    let body = `<path d="M${cx} ${cy - h}L${cx + a} ${cy}L${cx} ${cy + h}L${cx - a} ${cy}Z" fill="${top}" ${st}/>`
      + `<path d="M${cx - a} ${cy}L${cx} ${cy + h}V${f(cy + h + 76)}L${cx - a} ${cy + 76}Z" fill="${left}" ${st}/>`
      + `<path d="M${cx + a} ${cy}L${cx} ${cy + h}V${f(cy + h + 76)}L${cx + a} ${cy + 76}Z" fill="${right}" ${st}/>`;
    // espiral proyectada en isométrico sobre la cara superior
    let d = "";
    for (let th = 0; th < 3.0 * Math.PI; th += 0.12) {
      const r = 2.2 * Math.exp(0.24 * th), x = r * Math.cos(th), y = r * Math.sin(th);
      d += (d ? "L" : "M") + f(cx + (x - y) * 0.86 * 1.2) + " " + f(cy + (x + y) * 0.5 * 1.2);
    }
    body += `<path d="${d}" fill="none" stroke="${mode === "mono" ? "currentColor" : "#fff"}" stroke-width="4.5" stroke-linecap="round"/>`;
    [[166, 40, 14], [182, 18, 10], [190, 52, 8], [172, 4 + 2, 6]].forEach(([x, y, s], i) =>
      (body += `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="1.2" fill="${i % 2 ? p.teal : p.metal}" transform="rotate(45 ${x} ${y}) scale(1)"/>`));
    return svg(body, "UIAP — Vóxel fósil");
  }

  // H · Ojo compuesto: lentes hexagonales del ojo de un trilobite = sensor de visión artificial.
  function eye(mode = "color") {
    const p = pal(mode); rs = 5;
    const R = 11, w = Math.sqrt(3) * R;
    const hex = (x, y, r) => "M" + [0, 1, 2, 3, 4, 5].map((k) => { const a = Math.PI / 3 * k + Math.PI / 6; return f(x + r * Math.cos(a)) + " " + f(y + r * Math.sin(a)); }).join("L") + "Z";
    const stops = mode === "neg" ? ["#A9C0E6", "#8AA9DA", C.teal] : [C.unam, C.metal, C.teal];
    let body = "";
    for (let row = -6; row <= 6; row++) for (let col = -6; col <= 6; col++) {
      const x = 100 + col * w + (row % 2 ? w / 2 : 0), y = 100 + row * R * 1.5;
      const ex = (x - 100) / 86, ey = (y - 100) / 62; // contorno arriñonado: elipse con escotadura abajo
      if (ex * ex + ey * ey > 1) continue;
      const t = Math.min(1, Math.max(0, (x - 18) / 164));
      const fill = mode === "mono" ? "currentColor" : ramp(t, stops);
      body += `<path d="${hex(x, y, R - 1.6)}" fill="${fill}"${rnd() < 0.18 ? ` opacity=".45"` : ""}/>`;
    }
    return svg(body, "UIAP — Ojo compuesto");
  }

  // I · Sutura: la línea de sutura de un amonite leída como señal; a la derecha se cuantiza (analógico → digital).
  function suture(mode = "color") {
    const p = pal(mode);
    const yv = (x) => 100 + 26 * Math.sin((x - 22) / 22) + 9 * Math.sin((x - 22) / 6.5) * (Math.sin((x - 22) / 22) > 0 ? 1 : 0.2);
    let d = "";
    for (let x = 22; x <= 104; x += 1.5) d += (d ? "L" : "M") + f(x) + " " + f(yv(x));
    let q = `M104 ${f(yv(104))}`; // tramo digital: escalones de 10 px
    for (let x = 104; x < 178; x += 10) { const yy = Math.round(yv(x + 5) / 10) * 10; q += `V${yy}H${x + 10}`; }
    const ring = mode === "mono" ? "currentColor" : `url(#rg-${mode})`;
    const defs = mode === "mono" ? "" : `<defs><linearGradient id="rg-${mode}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mode === "neg" ? "#AEB6C0" : "#8A94A0"}"/><stop offset=".5" stop-color="${mode === "neg" ? "#E6EAEE" : "#CDD3DA"}"/><stop offset="1" stop-color="${mode === "neg" ? "#6B7581" : "#525B66"}"/></linearGradient></defs>`;
    return svg(`${defs}<circle cx="100" cy="100" r="82" fill="none" stroke="${ring}" stroke-width="12"/><circle cx="100" cy="100" r="62" fill="none" stroke="${p.steel2}" stroke-width="1.5" stroke-dasharray="2 5"/>`
      + `<path d="${d}" fill="none" stroke="${p.deep}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
      + `<path d="${q}" fill="none" stroke="${p.metal}" stroke-width="6" stroke-linecap="square" stroke-linejoin="miter"/>`
      + `<rect x="174" y="${f(Math.round(yv(183) / 10) * 10 - 5)}" width="10" height="10" fill="${p.teal}"/>`, "UIAP — Sutura");
  }

  // ── Ronda 3: variaciones del amonite (A) ─────────────────────────────────
  // Espiral logarítmica común: cada vuelta crece ×2.2 (ammonoideo evoluto típico); la abertura apunta arriba a la derecha.
  const SB = Math.log(2.2) / (2 * Math.PI), TMAX = 5 * Math.PI, RMAX = 82;
  const A0 = RMAX / Math.exp(SB * TMAX), K = Math.exp(-2 * Math.PI * SB), ROT = -0.75 - TMAX;
  const rad = (th) => A0 * Math.exp(SB * th);
  const shell = (() => { // desplazamiento para centrar la concha en el lienzo
    const xs = [], ys = [];
    for (let th = TMAX - 2 * Math.PI; th <= TMAX; th += 0.05) { xs.push(rad(th) * Math.cos(th + ROT)); ys.push(rad(th) * Math.sin(th + ROT)); }
    return { dx: 100 - (Math.max(...xs) + Math.min(...xs)) / 2 - 5, dy: 100 - (Math.max(...ys) + Math.min(...ys)) / 2 + 5 };
  })();
  const SP = (r, th) => [f(r * Math.cos(th + ROT) + shell.dx), f(r * Math.sin(th + ROT) + shell.dy)];
  const stopsFor = (mode) => (mode === "neg" ? ["#A9C0E6", "#8AA9DA", C.teal] : [C.unam, C.metal, C.teal]);
  const colFor = (mode) => (t) => (mode === "mono" ? "currentColor" : ramp(Math.min(1, Math.max(0, t)), stopsFor(mode)));
  const sqAt = ([x, y], s, fill, ang = 0) => `<rect x="${f(x - s / 2)}" y="${f(y - s / 2)}" width="${f(s)}" height="${f(s)}" rx="${f(s * 0.14)}" fill="${fill}" transform="rotate(${f(ang)} ${x} ${y})"/>`;
  const tail = (mode, n = 5, k0 = 0.5) => { // vóxeles que continúan la espiral más allá de la abertura
    const col = colFor(mode); let s = "";
    for (let j = 1; j <= n; j++) { const th = TMAX + j * 0.2, r = rad(th) * (1 + K) / 2 * (1 + j * 0.03); s += sqAt(SP(r, th), 11 - j * 1.7, col(0.85 + j * 0.03), j * 17); }
    return s;
  };

  // A1 · Vóxeles en red: la espiral de dos hileras, ahora con vóxeles orientados en la tangente (más cerca de PaleoVoxPy).
  function amVox(mode = "color") {
    const col = colFor(mode), line = mode === "mono" ? "currentColor" : mode === "neg" ? C.i300 : C.i500;
    let e = "", n = "";
    let prev = null;
    for (let th = TMAX - 4.2 * Math.PI; th <= TMAX; ) {
      const r = rad(th), o = SP(r * 0.93, th), i = SP(r * (K + 0.07), th), t = (th - (TMAX - 4.2 * Math.PI)) / (4.2 * Math.PI);
      const s = Math.max(2.6, r * 0.15), ang = (th + ROT) * 180 / Math.PI;
      e += `M${o}L${i}` + (prev ? `M${prev[0]}L${o}M${prev[1]}L${i}` : "");
      n += sqAt(o, s, col(t), ang) + sqAt(i, s * 0.8, col(t - 0.1), ang);
      prev = [o, i]; th += Math.min(0.5, 9 / r);
    }
    return svg(`<path d="${e}" stroke="${line}" stroke-width=".8" opacity=".45" fill="none"/>${n}${tail(mode)}`, "UIAP — Amonite de vóxeles");
  }

  // A2 · Amonite macizo: silueta sólida en degradado metálico; la red neuronal está calada en negativo sobre la última vuelta.
  function amSolid(mode = "color") {
    let d = "";
    for (let th = 0; th <= TMAX; th += 0.05) d += (d ? "L" : "M") + SP(rad(th), th);
    for (let th = TMAX; th >= 0; th -= 0.05) d += "L" + SP(rad(th) * K, th);
    d += "Z";
    const gid = "am2g-" + mode, mid = "am2m-" + mode, st = stopsFor(mode);
    let net = "", prevO = null, prevI = null;
    for (let th = TMAX - 2 * Math.PI; th <= TMAX - 0.25; th += 0.36) {
      const r = rad(th), o = SP(r * 0.86, th), i = SP(r * (K * 1.16), th);
      net += `<path d="M${o}L${i}${prevO ? `M${prevO}L${o}M${prevI}L${i}M${prevO}L${i}` : ""}" stroke="#000" stroke-width="1.6" stroke-linecap="round"/>`;
      net += `<circle cx="${o[0]}" cy="${o[1]}" r="${f(1.6 + r * 0.03)}" fill="#000"/><circle cx="${i[0]}" cy="${i[1]}" r="${f(1.2 + r * 0.02)}" fill="#000"/>`;
      prevO = o; prevI = i;
    }
    const fill = mode === "mono" ? "currentColor" : `url(#${gid})`;
    const defs = `<defs><linearGradient id="${gid}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${st[0]}"/><stop offset=".55" stop-color="${st[1]}"/><stop offset=".7" stop-color="${mode === "neg" ? "#C9D7EE" : "#6F93CF"}"/><stop offset="1" stop-color="${st[1]}"/></linearGradient>`
      + `<mask id="${mid}"><rect width="200" height="200" fill="#fff"/>${net}</mask></defs>`;
    return svg(`${defs}<path d="${d}" fill="${fill}" mask="url(#${mid})"/>${tail(mode, 4)}`, "UIAP — Amonite macizo");
  }

  // A3 · Monolínea: un solo trazo en espiral; las costillas de la última vuelta terminan en nodos. Funciona a 16 px.
  function amLine(mode = "color") {
    const col = colFor(mode), stroke = mode === "mono" ? "currentColor" : mode === "neg" ? "#8AA9DA" : C.metal;
    let d = "";
    for (let th = 1.2 * Math.PI; th <= TMAX; th += 0.05) d += (d ? "L" : "M") + SP(rad(th), th);
    let ribs = "", nodes = "";
    for (let th = TMAX - 2 * Math.PI + 0.3; th <= TMAX - 0.1; th += 0.42) {
      const r = rad(th), o = SP(r, th), i = SP(r * K, th), t = (th - TMAX + 2 * Math.PI) / (2 * Math.PI);
      ribs += `M${o}L${i}`;
      nodes += `<circle cx="${o[0]}" cy="${o[1]}" r="${f(3 + t * 3)}" fill="${col(0.3 + t * 0.6)}"/>`;
    }
    return svg(`<path d="${d}" stroke="${stroke}" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="${ribs}" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>${nodes}${tail(mode, 3)}`, "UIAP — Amonite monolínea");
  }

  // A4 · Cámaras: corte del fragmocono; cada cámara (entre dos septos) es una capa, del azul UNAM al teal.
  function amChamber(mode = "color") {
    const col = colFor(mode), step = 0.5;
    let body = "";
    const ths = []; for (let th = TMAX - 0.9; th > 0.6; th -= step) ths.push(th);
    ths.forEach((th1) => {
      const th0 = th1 - step, g = 0.05, t = th1 / TMAX;
      let d = "";
      for (let th = th0 + g; th <= th1 - g + 1e-6; th += 0.05) d += (d ? "L" : "M") + SP(rad(th) * 0.97, th);
      for (let th = th1 - g; th >= th0 + g - 1e-6; th -= 0.05) d += "L" + SP(rad(th) * K * 1.06, th);
      body += `<path d="${d}Z" fill="${col(t)}"/>`;
    });
    // cámara habitación: abierta, se disgrega en vóxeles
    for (let j = 0; j < 4; j++) for (let k = 0; k < 2; k++) {
      const th = TMAX - 0.75 + j * 0.24, r = rad(th) * (K + (1 - K) * (0.32 + k * 0.4));
      if (j + k < 4) body += sqAt(SP(r, th), 9 - j * 1.6, col(0.9), j * 15);
    }
    return svg(body, "UIAP — Amonite de cámaras");
  }

  // A5 · Sello: el amonite monolínea dentro de un sello circular con el nombre completo; versión institucional.
  function amSeal(mode = "color") {
    const ink = mode === "mono" ? "currentColor" : mode === "neg" ? C.i100 : C.i900;
    const ring = mode === "mono" ? "currentColor" : mode === "neg" ? "#8AA9DA" : C.metal;
    const inner = amLine(mode).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
    const id = "am5p-" + mode;
    return svg(`<defs><path id="${id}" d="M100 100m-77 0a77 77 0 1 1 154 0a77 77 0 1 1 -154 0"/></defs>`
      + `<circle cx="100" cy="100" r="95" fill="none" stroke="${ring}" stroke-width="3"/><circle cx="100" cy="100" r="64" fill="none" stroke="${ring}" stroke-width="1.2"/>`
      + `<text fill="${ink}" font-family="Sora, 'Avenir Next', sans-serif" font-weight="600" font-size="11.5"><textPath href="#${id}" startOffset="0" textLength="476" lengthAdjust="spacing">UNIDAD DE INTELIGENCIA ARTIFICIAL · PALEONTOLOGÍA · UNAM ·</textPath></text>`
      + `<g transform="translate(100 100) scale(.58) translate(-100 -100)">${inner}</g>`, "UIAP — Sello amonite");
  }

  // A6 · Semitono: la concha como retícula de puntos cuyo tamaño dibuja las vueltas; en la abertura los puntos se vuelven vóxeles.
  function amDots(mode = "color") {
    const col = colFor(mode); rs = 3;
    let body = "";
    const st = 6.2;
    for (let gy = 4; gy < 200; gy += st) for (let gx = 4; gx < 200; gx += st) {
      const x = gx - shell.dx, y = gy - shell.dy, rho = Math.hypot(x, y);
      if (rho < 3) continue;
      const phi = Math.atan2(y, x) - ROT, th0 = Math.log(rho / A0) / SB;
      const th = th0 + ((((phi - th0) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI));
      const over = th - TMAX;
      if (over > 0.9 || (over > 0 && rnd() > 1 - over / 0.9)) continue;
      const u = (Math.log(rho) - Math.log(rad(th) * K)) / (2 * Math.PI * SB);
      const r = 3.2 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.6) * (0.55 + 0.45 * Math.min(1, th / TMAX));
      if (r < 0.5) continue;
      body += over > -0.5 ? sqAt([f(gx), f(gy)], r * 1.9, col(0.95)) : `<circle cx="${f(gx)}" cy="${f(gy)}" r="${f(r)}" fill="${col(Math.pow(Math.max(0, th / TMAX), 2.2))}"/>`;
    }
    return svg(body, "UIAP — Amonite semitono");
  }

  // ── Ronda 4: variaciones del trilobite (B) ───────────────────────────────
  // Anatomía común: céfalo (v 0–.3), tórax de 9 segmentos (.3–.76), pigidio (.76–1); eje x=100, de y=TY a TY+TL.
  const TY = 14, TL = 176, TW = 60;
  const tHalf = (v) =>
    v < 0.26 ? TW * Math.sqrt(Math.max(0, 1 - ((0.26 - v) / 0.26) ** 2)) :
    v < 0.8 ? TW * (1 - (v - 0.26) * 0.8) :
    TW * 0.568 * Math.sqrt(Math.max(0, 1 - ((v - 0.8) / 0.2) ** 2));
  const tY = (v) => TY + v * TL;
  const segV = (i, n = 9) => 0.26 + (i + 0.5) * (0.54 / n); // centro del segmento torácico i
  const outline = () => { // contorno derecho con espina genal, reflejado para el lado izquierdo
    const R = [];
    for (let k = 0; k <= 100; k++) {
      const v = k / 100; R.push([100 + tHalf(v), tY(v)]);
      if (k === 26) R.push([100 + TW * 1.08, tY(0.5)], [100 + TW * 0.88, tY(0.31)]);
    }
    const pts = [...R, ...R.map(([x, y]) => [200 - x, y]).reverse()];
    return "M" + pts.map(([x, y]) => f(x) + " " + f(y)).join("L") + "Z";
  };
  const axisW = (v) => (v < 0.26 ? 13 + (0.26 - v) * 26 : 11 - (v - 0.26) * 8);

  // B1 · Trilobite macizo: silueta sólida en degradado metálico; surcos, ojos y una red axial calados en negativo.
  function triSolid(mode = "color") {
    const gid = "tb1g-" + mode, mid = "tb1m-" + mode, st = stopsFor(mode);
    let cut = "";
    for (let i = 0; i <= 9; i++) { const y = f(tY(0.26 + i * 0.54 / 9)); cut += `<path d="M10 ${y}H${f(100 - axisW(0.5) - 3)}M${f(100 + axisW(0.5) + 3)} ${y}H190" stroke="#000" stroke-width="2.6"/>`; }
    let fl = "", fr = "";
    for (let v = 0.08; v <= 0.92; v += 0.02) { fl += (fl ? "L" : "M") + f(100 - axisW(v) - 2) + " " + f(tY(v)); fr += (fr ? "L" : "M") + f(100 + axisW(v) + 2) + " " + f(tY(v)); }
    cut += `<path d="${fl}M${fr.slice(1)}" stroke="#000" stroke-width="2.6" fill="none"/>`;
    const nodes = [0.16, ...Array.from({ length: 9 }, (_, i) => segV(i)), 0.86].map((v) => [100, f(tY(v))]);
    cut += `<path d="M${nodes.join("L")}" stroke="#000" stroke-width="2"/>` + nodes.map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="${k === 0 ? 7 : 3.4}" fill="#000"/>`).join("");
    cut += [-1, 1].map((s) => `<circle cx="${f(100 + s * 32)}" cy="${f(tY(0.17))}" r="4.5" fill="#000"/>`).join("");
    const fill = mode === "mono" ? "currentColor" : `url(#${gid})`;
    const defs = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mode === "neg" ? "#C9D7EE" : "#6F93CF"}"/><stop offset=".45" stop-color="${st[1]}"/><stop offset="1" stop-color="${st[0]}"/></linearGradient><mask id="${mid}"><rect width="200" height="200" fill="#fff"/>${cut}</mask></defs>`;
    let vox = "";
    [4, 6].forEach((i, k) => { const y = tY(segV(i)), x = 100 + tHalf(segV(i)); [0, 1, 2].forEach((j) => (vox += sqAt([f(x + 8 + j * 9), f(y - j * 1.5)], 6.5 - j * 1.8, mode === "mono" ? "currentColor" : j ? C.teal : st[1]))); });
    return svg(`${defs}<path d="${outline()}" fill="${fill}" mask="url(#${mid})"/>${vox}`, "UIAP — Trilobite macizo");
  }

  // B2 · Trilobite monolínea: contorno y segmentos de un solo grosor; las puntas pleurales son nodos.
  function triLine(mode = "color") {
    const col = colFor(mode), stroke = mode === "mono" ? "currentColor" : mode === "neg" ? "#8AA9DA" : C.metal;
    let segs = "", nodes = "";
    for (let i = 0; i < 9; i++) {
      const v = segV(i), y = f(tY(v)), w = tHalf(v), a = axisW(v) + 3;
      segs += `M${f(100 - a)} ${y}L${f(100 - w + 9)} ${y}M${f(100 + a)} ${y}L${f(100 + w - 9)} ${y}`;
      nodes += `<circle cx="${f(100 - w + 9)}" cy="${y}" r="2.8" fill="${col(i / 9)}"/><circle cx="${f(100 + w - 9)}" cy="${y}" r="2.8" fill="${col(i / 9)}"/>`;
    }
    let ax = "";
    for (const s of [-1, 1]) { let d = ""; for (let v = 0.06; v <= 0.9; v += 0.02) d += (d ? "L" : "M") + f(100 + s * axisW(v)) + " " + f(tY(v)); ax += d; }
    nodes += [-1, 1].map((s) => `<circle cx="${f(100 + s * 32)}" cy="${f(tY(0.17))}" r="4.2" fill="${mode === "mono" ? "currentColor" : C.teal}"/>`).join("");
    return svg(`<path d="${outline()}" fill="none" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/><path d="${ax}${segs}" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>${nodes}`, "UIAP — Trilobite monolínea");
  }

  // B3 · Tres lóbulos, tres capas: trilo-bite = lóbulo izquierdo, axial y derecho = capa de entrada, oculta y salida.
  // Geometría de la red de tres lóbulos: n segmentos; nodos [x, y, r, lóbulo] con lóbulo 0 izq · 1 axial · 2 der.
  const lobeNet = (n = 6, k = 1) => {
    const rows = Array.from({ length: n }, (_, i) => { const v = segV(i, n), y = f(tY(v)), w = tHalf(v); return [[f(100 - w * 0.62), y], [100, y], [f(100 + w * 0.62), y]]; });
    const head = [100, f(tY(0.12))], eyes = [[f(100 - 32), f(tY(0.17))], [f(100 + 32), f(tY(0.17))]], tailN = [100, f(tY(0.9))];
    let e = "";
    const L = (a, b) => (e += `M${a}L${b}`);
    eyes.forEach((p) => L(p, head)); L(head, rows[0][1]); eyes.forEach((p, s) => L(p, rows[0][s * 2]));
    rows.forEach((r, i) => { L(r[0], r[1]); L(r[1], r[2]); if (rows[i + 1]) { L(r[0], rows[i + 1][1]); L(r[2], rows[i + 1][1]); L(r[1], rows[i + 1][0]); L(r[1], rows[i + 1][2]); } });
    rows[n - 1].forEach((p) => L(p, tailN));
    const nodes = [[...head, 11 * k, 1], ...eyes.map((p) => [...p, 5.5 * k, 2])];
    rows.forEach((r) => nodes.push([...r[0], 4.6 * k, 0], [...r[1], 5.6 * k, 1], [...r[2], 4.6 * k, 2]));
    nodes.push([...tailN, 8 * k, 1]);
    return { e, nodes };
  };
  const lobeCols = (mode) => [mode === "mono" ? "currentColor" : mode === "neg" ? "#A9C0E6" : C.unam, mode === "mono" ? "currentColor" : mode === "neg" ? "#8AA9DA" : C.metal, mode === "mono" ? "currentColor" : C.teal];

  // B3 · Tres lóbulos, tres capas: trilo-bite = lóbulo izquierdo, axial y derecho = capa de entrada, oculta y salida.
  function triLayers(mode = "color") {
    const line = mode === "mono" ? "currentColor" : mode === "neg" ? C.i300 : C.i500, c = lobeCols(mode), { e, nodes } = lobeNet(6);
    const n = nodes.map(([x, y, r, l]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c[l]}"/>`).join("");
    return svg(`<path d="${outline()}" fill="none" stroke="${line}" stroke-width="2" opacity=".55"/><path d="${e}" stroke="${line}" stroke-width="1.4" opacity=".6"/>${n}`, "UIAP — Trilobite de tres capas");
  }

  // B3a · Tres capas macizo: silueta sólida metálica con la red de tres lóbulos calada en negativo.
  function triLayersSolid(mode = "color") {
    const gid = "b3ag-" + mode, mid = "b3am-" + mode, st = stopsFor(mode), { e, nodes } = lobeNet(6, 0.95);
    const cut = `<path d="${e}" stroke="#000" stroke-width="2.2"/>` + nodes.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#000"/>`).join("");
    const fill = mode === "mono" ? "currentColor" : `url(#${gid})`;
    const defs = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mode === "neg" ? "#C9D7EE" : "#6F93CF"}"/><stop offset=".5" stop-color="${st[1]}"/><stop offset="1" stop-color="${st[0]}"/></linearGradient><mask id="${mid}"><rect width="200" height="200" fill="#fff"/>${cut}</mask></defs>`;
    // los nodos del lóbulo derecho (salida) se iluminan en teal dentro de su calado
    const lit = mode === "mono" ? "" : nodes.filter((n) => n[3] === 2).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${f(r * 0.55)}" fill="${C.teal}"/>`).join("");
    return svg(`${defs}<path d="${outline()}" fill="${fill}" mask="url(#${mid})"/>${lit}`, "UIAP — Tres capas macizo");
  }

  // B3b · Tres capas compacto: sin contorno; cuatro segmentos y nodos grandes. La red misma dibuja la silueta.
  function triLayersCompact(mode = "color") {
    const line = mode === "mono" ? "currentColor" : mode === "neg" ? C.i300 : C.i500, c = lobeCols(mode), { e, nodes } = lobeNet(4, 1.55);
    const n = nodes.map(([x, y, r, l]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c[l]}"/>`).join("");
    // espinas genales como dos nodos-vóxel
    const sp = [-1, 1].map((s) => sqAt([f(100 + s * TW * 0.95), f(tY(0.42))], 9, c[s < 0 ? 0 : 2], 45)).join("");
    return svg(`<path d="${e}" stroke="${line}" stroke-width="3" stroke-linecap="round" opacity=".7"/>${n}${sp}`, "UIAP — Tres capas compacto");
  }

  // B3c · Tres lóbulos en color: el cuerpo dividido en sus tres lóbulos macizos (entrada · oculta · salida) con nodos calados en cada segmento.
  function triLobes(mode = "color") {
    const c = lobeCols(mode), mid = "b3cm-" + mode, g = 2.2;
    const side = (s) => { // lóbulo pleural: del contorno al surco axial
      let d = ""; for (let k = 0; k <= 100; k++) { const v = k / 100; d += (d ? "L" : "M") + f(100 + s * tHalf(v)) + " " + f(tY(v)); }
      for (let k = 92; k >= 4; k--) { const v = k / 100; d += "L" + f(100 + s * (axisW(v) + g + 1)) + " " + f(tY(v)); }
      return d + "Z";
    };
    let ax = ""; for (let k = 4; k <= 92; k++) ax += (ax ? "L" : "M") + f(100 - axisW(k / 100) + g) + " " + f(tY(k / 100));
    for (let k = 92; k >= 4; k--) ax += "L" + f(100 + axisW(k / 100) - g) + " " + f(tY(k / 100));
    let cut = "";
    for (let i = 0; i < 6; i++) { const v = segV(i, 6), y = f(tY(v)), w = tHalf(v); cut += [-0.62, 0, 0.62].map((t) => `<circle cx="${f(100 + t * w)}" cy="${y}" r="${t ? 4.2 : 4.8}" fill="#000"/>`).join(""); }
    cut += [-1, 1].map((s) => `<circle cx="${f(100 + s * 32)}" cy="${f(tY(0.17))}" r="5" fill="#000"/>`).join("");
    for (let i = 0; i <= 6; i++) { const y = f(tY(0.26 + i * 0.54 / 6)); cut += `<path d="M10 ${y}H${f(100 - axisW(0.5) - 4)}M${f(100 + axisW(0.5) + 4)} ${y}H190" stroke="#000" stroke-width="2.4"/>`; } // surcos entre segmentos
    const defs = `<defs><mask id="${mid}"><rect width="200" height="200" fill="#fff"/>${cut}</mask></defs>`;
    return svg(`${defs}<g mask="url(#${mid})"><path d="${side(-1)}" fill="${c[0]}"/><path d="${ax}Z" fill="${c[1]}"/><path d="${side(1)}" fill="${c[2]}"/></g>`, "UIAP — Tres lóbulos");
  }

  // B4 · Hexágono: el trilobite dentro de una lente hexagonal (unidad del ojo compuesto y de las retículas de datos).
  function triHex(mode = "color") {
    const st = stopsFor(mode), gid = "tb4g-" + mode;
    const hex = "M" + [0, 1, 2, 3, 4, 5].map((k) => { const a = Math.PI / 3 * k - Math.PI / 2; return f(100 + 94 * Math.cos(a)) + " " + f(100 + 94 * Math.sin(a)); }).join("L") + "Z";
    const plate = mode === "mono" ? "currentColor" : `url(#${gid})`;
    const inner = triLine("mono").replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "").replaceAll("currentColor", "#fff");
    const defs = mode === "mono" ? "" : `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mode === "neg" ? "#55739F" : "#6F93CF"}"/><stop offset=".5" stop-color="${mode === "neg" ? "#2C4F8C" : st[1]}"/><stop offset="1" stop-color="${mode === "neg" ? "#1D3E73" : st[0]}"/></linearGradient></defs>`;
    return svg(`${defs}<path d="${hex}" fill="${plate}"/><g transform="translate(100 102) scale(.66) translate(-100 -100)" style="color:#fff">${inner}</g>`, "UIAP — Trilobite hexagonal");
  }

  // B5 · Trilobite facetado: malla de triángulos en acero y azul, como un modelo 3D de baja poligonización.
  function triFacet(mode = "color") {
    const sh = mode === "mono" ? ["currentColor"] : mode === "neg"
      ? ["#C9D7EE", "#A9C0E6", "#8AA9DA", "#6F8FC6", "#AEB6C0", "#6B7581"]
      : ["#9DB6DE", "#6F93CF", C.metal, "#2C4F8C", C.i300, C.i500];
    const edge = mode === "mono" ? "#fff" : mode === "neg" ? "#12161B" : "#F3F5F7";
    let tris = "";
    const T = (a, b, c, i) => (tris += `<path d="M${a}L${b}L${c}Z" fill="${sh[i % sh.length]}" stroke="${edge}" stroke-width="${mode === "mono" ? 2 : 1.3}" stroke-linejoin="round"/>`);
    const vs = [0.26, ...Array.from({ length: 6 }, (_, i) => 0.26 + (i + 1) * 0.54 / 6), 0.9, 0.995];
    const P = (v, s, k) => [f(100 + s * (k === "axis" ? axisW(v) : tHalf(v))), f(tY(v))];
    // céfalo: abanico desde la glabela
    const g = [100, f(tY(0.15))];
    const rim = [0.26, 0.15, 0.05, 0];
    const ring = [...rim.map((v) => P(v, -1)), ...rim.slice().reverse().slice(1).map((v) => P(v, 1))];
    ring.forEach((p, k) => { if (ring[k + 1]) T(g, p, ring[k + 1], k + (k > 3 ? 1 : 0)); });
    [-1, 1].forEach((s) => T(P(0.26, s), [f(100 + s * TW * 1.08), f(tY(0.5))], [f(100 + s * TW * 0.88), f(tY(0.31))], 5)); // espinas
    for (let k = 0; k < vs.length - 1; k++) {
      const a = vs[k], b = vs[k + 1];
      [-1, 1].forEach((s) => {
        const o0 = P(a, s), o1 = P(b, s), x0 = P(a, s, "axis"), x1 = P(b, s, "axis");
        T(x0, o0, o1, k % 2 ? 1 : 3); T(x0, o1, x1, k % 2 ? 0 : 2);
      });
      T(P(a, -1, "axis"), P(a, 1, "axis"), P(b, 1, "axis"), 3 - (k % 2)); T(P(a, -1, "axis"), P(b, 1, "axis"), P(b, -1, "axis"), 2 + (k % 2));
    }
    let vox = ""; [[160, tY(0.52), 9], [172, tY(0.58), 7], [164, tY(0.64), 5]].forEach(([x, y, s], j) => (vox += sqAt([x, f(y)], s, mode === "mono" ? "currentColor" : j % 2 ? C.teal : C.metal, 0)));
    return svg(tris + vox, "UIAP — Trilobite facetado");
  }

  // B6 · Trilobite píxel: retícula de 9 × 10 de píxeles gruesos; pensado para favicon e iconos.
  function triPixel(mode = "color") {
    const map = ["..XXXXX..", ".XXAAAXX.", "XXOAAAOXX", "XXXXAXXXX", "X.XXAXX.X", "X.XXAXX.X", "..XXAXX..", "..XXAXX..", "...XAX...", "....A...."];
    const c = { X: mode === "mono" ? "currentColor" : mode === "neg" ? C.i300 : C.i700, A: mode === "mono" ? "currentColor" : mode === "neg" ? "#8AA9DA" : C.metal, O: mode === "mono" ? "currentColor" : C.teal };
    const u = 17.5, ox = 100 - 4.5 * u, oy = 100 - 5 * u;
    let body = "";
    map.forEach((row, r) => [...row].forEach((ch, k) => { if (c[ch]) body += `<rect x="${f(ox + k * u + 1)}" y="${f(oy + r * u + 1)}" width="${f(u - 2)}" height="${f(u - 2)}" rx="2" fill="${c[ch]}"/>`; }));
    [[9.4, 5.2, 0.62], [10.3, 4.5, 0.4]].forEach(([k, r, s]) => (body += `<rect x="${f(ox + k * u)}" y="${f(oy + r * u)}" width="${f(u * s)}" height="${f(u * s)}" rx="1.5" fill="${c.O}"/>`));
    return svg(body, "UIAP — Trilobite píxel");
  }

  // ── Ronda 4b: variaciones del estrato (I) ────────────────────────────────
  const layerCols = (mode) => { const p = pal(mode); return [p.deep, p.steel2, p.metal, p.steel, p.teal, p.deep, p.metal]; };
  const pixelate = (x0, x1, y, th, c, seed, px = 9, gap = 2.2) => { // banda que se disgrega en vóxeles hacia la derecha
    rs = seed; let o = "";
    for (let x = x0; x < x1; x += px + gap) {
      const keep = 1 - (x - x0) / (x1 - x0);
      for (let yy = y; yy + px <= y + th + 0.5; yy += px + gap) if (rnd() < 0.15 + keep * 0.85) o += `<rect x="${f(x)}" y="${f(yy)}" width="${px}" height="${px}" rx="1" fill="${c}"/>`;
    }
    return o;
  };

  // I1 · Estrato en placa: cinco capas rectas en una placa cuadrada; la mitad derecha se vuelve vóxeles.
  function stPlate(mode = "color") {
    const cols = layerCols(mode), id = "st1-" + mode;
    let body = `<defs><clipPath id="${id}"><rect x="14" y="14" width="172" height="172" rx="26"/></clipPath></defs><g clip-path="url(#${id})">`;
    let y = 14;
    [30, 40, 26, 44, 32].forEach((th, i) => {
      const edge = 96 + [10, -8, 18, 0, -14][i];
      body += `<path d="M10 ${y}H${edge}V${y + th - 3}H10Z" fill="${cols[i]}"/>` + pixelate(edge + 3, 190, y, th - 3, cols[i], 9 + i, 9.5, 2.2);
      y += th;
    });
    return svg(body + "</g>", "UIAP — Estrato en placa");
  }

  // I2 · Columna estratigráfica: el registro litológico; el ancho de cada capa (tamaño de grano) es también una gráfica de barras.
  function stColumn(mode = "color") {
    const cols = layerCols(mode), p = pal(mode);
    const L = [[22, 80, 0], [14, 120, 1], [26, 96, 2], [12, 140, 3], [20, 110, 2], [16, 150, 4], [24, 100, 0]]; // [espesor, ancho, color]
    let y = 186, body = "";
    L.forEach(([th, w, c], i) => {
      y -= th + 3;
      if (i < 5) body += `<rect x="30" y="${y}" width="${w}" height="${th}" rx="2" fill="${cols[c]}"/>`;
      else body += pixelate(30, 30 + w, y, th, cols[c], 21 + i, 7, 2);
    });
    body += `<path d="M24 22V188H182" stroke="${p.steel}" stroke-width="2.5" fill="none"/>`;
    [44, 70, 96].forEach((t) => (body += `<path d="M20 ${t * 2 - 20}H24" stroke="${p.steel}" stroke-width="2"/>`));
    return svg(body, "UIAP — Columna estratigráfica");
  }

  // I3 · Núcleo: un núcleo de perforación con capas; la parte superior del cilindro se vuelve vóxeles.
  function stCore(mode = "color") {
    const cols = layerCols(mode), p = pal(mode), cx = 100, rx = 52, ry = 14;
    let body = "", y = 70;
    [26, 18, 30, 22, 28].forEach((th, i) => {
      body += `<path d="M${cx - rx} ${y}A${rx} ${ry} 0 0 0 ${cx + rx} ${y}V${y + th}A${rx} ${ry} 0 0 1 ${cx - rx} ${y + th}Z" fill="${cols[i]}"/>`;
      y += th;
    });
    body += `<ellipse cx="${cx}" cy="70" rx="${rx}" ry="${ry}" fill="${mode === "mono" ? "none" : mode === "neg" ? "#262C33" : C.i100}" stroke="${p.steel}" stroke-width="2"/>`;
    rs = 4;
    for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) {
      const x = cx - rx + 6 + k * 17, yy = 50 - r * 11 - (k % 2) * 3;
      if (rnd() < 0.85 - r * 0.17) body += `<rect x="${x}" y="${yy}" width="${9 - r}" height="${9 - r}" rx="1" fill="${cols[(k + r) % 5]}"/>`;
    }
    return svg(body, "UIAP — Núcleo de perforación");
  }

  // I4 · Fósil en el estrato: un amonite incrustado en una capa del disco; las capas se disgregan en vóxeles.
  function stFossil(mode = "color") {
    const cols = layerCols(mode), id = "st4-" + mode, p = pal(mode);
    let body = `<defs><clipPath id="${id}"><circle cx="100" cy="100" r="86"/></clipPath></defs><g clip-path="url(#${id})">`;
    let y = 14;
    [28, 34, 52, 30, 30].forEach((th, i) => {
      const edge = 110 + [6, -10, 14, -4, 8][i];
      body += `<path d="M10 ${y}Q60 ${y + (i % 2 ? 5 : -5)} ${edge} ${y}V${y + th - 3}Q60 ${y + th - 3 + (i % 2 ? 5 : -5)} 10 ${y + th - 3}Z" fill="${cols[[0, 1, 2, 3, 5][i]]}"/>` + pixelate(edge + 3, 190, y, th - 3, cols[[0, 1, 2, 3, 5][i]], 31 + i, 9, 2.2);
      y += th;
    });
    let d = ""; // amonite en la capa central
    for (let th = 0; th < 3.4 * Math.PI; th += 0.1) { const r = 1.6 * Math.exp(0.2 * th); d += (d ? "L" : "M") + f(68 + r * Math.cos(th)) + " " + f(102 + r * Math.sin(th)); }
    body += `<path d="${d}" fill="none" stroke="${mode === "mono" ? "#fff" : mode === "neg" ? "#12161B" : "#F3F5F7"}" stroke-width="4.2" stroke-linecap="round"/>`;
    return svg(body + `</g><circle cx="100" cy="100" r="90" fill="none" stroke="${p.steel}" stroke-width="2"/>`, "UIAP — Fósil en el estrato");
  }

  // I4a · Fósil macizo en el estrato: el disco de capas con el amonite sólido (A2) incrustado en la capa central.
  function stFossilSolid(mode = "color") {
    const cols = layerCols(mode), id = "i4a-" + mode, p = pal(mode), bg = mode === "neg" ? "#12161B" : "#F3F5F7";
    let body = `<defs><clipPath id="${id}"><circle cx="100" cy="100" r="86"/></clipPath></defs><g clip-path="url(#${id})">`;
    let y = 14;
    [30, 30, 60, 30, 30].forEach((th, i) => {
      const edge = 122 + [4, -8, 10, -4, 6][i], c = cols[[0, 1, 2, 3, 5][i]];
      body += `<path d="M10 ${y}H${edge}V${y + th - 3}H10Z" fill="${c}"/>` + pixelate(edge + 3, 190, y, th - 3, c, 41 + i, 9, 2.2);
      y += th;
    });
    const am = amSolid("mono").replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "").replaceAll("currentColor", mode === "mono" ? "#fff" : bg);
    body += `<g transform="translate(70 100) scale(.4) translate(-100 -100)">${am}</g>`;
    return svg(body + `</g><circle cx="100" cy="100" r="90" fill="none" stroke="${p.steel}" stroke-width="2"/>`, "UIAP — Fósil macizo en el estrato");
  }

  // I4b · Fósil en placa: capas rectas en una placa cuadrada; el amonite atraviesa dos capas, como en un afloramiento.
  function stFossilPlate(mode = "color") {
    const cols = layerCols(mode), id = "i4b-" + mode, bg = mode === "neg" ? "#12161B" : "#F3F5F7";
    let body = `<defs><clipPath id="${id}"><rect x="12" y="12" width="176" height="176" rx="28"/></clipPath></defs><g clip-path="url(#${id})">`;
    let y = 12;
    [34, 30, 38, 40, 34].forEach((th, i) => {
      const edge = 128 + [0, -10, 8, -6, 4][i];
      body += `<path d="M10 ${y}H${edge}V${y + th - 3}H10Z" fill="${cols[i]}"/>` + pixelate(edge + 3, 190, y, th - 3, cols[i], 51 + i, 9.5, 2.2);
      y += th;
    });
    const am = amLine("mono").replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "").replaceAll("currentColor", mode === "mono" ? "#fff" : bg);
    body += `<g transform="translate(66 96) scale(.5) translate(-100 -100)">${am}</g>`;
    return svg(body + "</g>", "UIAP — Fósil en placa");
  }

  // I4c · Sedimento sobre el fósil: las láminas se curvan alrededor del amonite, como el sedimento que lo sepultó; a la derecha se vuelven datos.
  function stDrape(mode = "color") {
    const col = colFor(mode), cx = 74, cy = 108, R = 36;
    let body = "";
    for (let i = 0; i < 8; i++) {
      const y0 = 38 + i * 20, d0 = y0 - cy, c = col(i / 8);
      const yy = (x) => { const dx = x - cx, bump = Math.sqrt(Math.max(0, R * R - dx * dx)); return cy + Math.sign(d0) * (Math.abs(d0) + bump * Math.exp(-Math.abs(d0) / 34) * 0.95) + 3 * Math.sin(x / 26 + i); };
      let d = ""; const end = 120 + 12 * Math.sin(i * 1.7);
      for (let x = 16; x <= end; x += 2) d += (d ? "L" : "M") + f(x) + " " + f(yy(x));
      body += `<path d="${d}" fill="none" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>`;
      for (let x = end + 11, k = 0; x < 190; x += 11 + k, k++) body += sqAt([f(x), f(yy(x))], Math.max(2, 6 - k * 0.6), c);
    }
    const am = amLine(mode).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
    body += `<g transform="translate(${cx} ${cy}) scale(.44) translate(-100 -100)">${am}</g>`;
    return svg(body, "UIAP — Sedimento sobre el fósil");
  }

  // I5 · Estrato monolínea: líneas de estratificación ondulantes que se vuelven puntos de datos a la derecha.
  function stLine(mode = "color") {
    const col = colFor(mode), p = pal(mode);
    let body = "";
    for (let i = 0; i < 7; i++) {
      const y0 = 40 + i * 20, c = col(i / 7);
      const yy = (x) => y0 + 7 * Math.sin(x / 30 + i * 0.7) * Math.cos((x - 100) / 140);
      let d = ""; const end = 96 + 14 * Math.sin(i * 1.9);
      for (let x = 20; x <= end; x += 3) d += (d ? "L" : "M") + f(x) + " " + f(yy(x));
      body += `<path d="${d}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`;
      for (let x = end + 12, k = 0; x < 186; x += 12 + k * 1.2, k++) body += `<circle cx="${f(x)}" cy="${f(yy(x))}" r="${f(Math.max(1, 3.2 - k * 0.32))}" fill="${c}"/>`;
    }
    return svg(body, "UIAP — Estrato monolínea");
  }

  // I6 · Estrato-tensor: losas isométricas apiladas que son a la vez capas de roca y mapas de activación de una red.
  function stTensor(mode = "color") {
    const cols = layerCols(mode), edge = mode === "mono" ? "#fff" : mode === "neg" ? "#12161B" : "#F3F5F7";
    const iso = (x, y, z) => [f(100 + (x - y) * 0.87), f(140 + (x + y) * 0.5 - z)];
    const W = 48, H = 11;
    let body = "";
    [0, 1, 2, 3, 4].forEach((k) => {
      const z = k * (H + 4), c = cols[[0, 1, 2, 3, 4][k]];
      const top = [iso(-W, -W, z + H), iso(W, -W, z + H), iso(W, W, z + H), iso(-W, W, z + H)];
      const left = [iso(-W, W, z + H), iso(W, W, z + H), iso(W, W, z), iso(-W, W, z)];
      const right = [iso(W, -W, z + H), iso(W, W, z + H), iso(W, W, z), iso(W, -W, z)];
      const poly = (pts, fill, op = 1) => `<path d="M${pts.join("L")}Z" fill="${fill}" stroke="${edge}" stroke-width="1.4" stroke-linejoin="round"${op < 1 ? ` opacity="${op}"` : ""}/>`;
      if (k < 4) body += poly(left, c, 0.78) + poly(right, c, 0.6) + poly(top, c);
      else { // la losa superior se descompone en vóxeles (retícula de la red)
        rs = 17;
        for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (rnd() < 0.72) {
          const x0 = -W + i * (2 * W / 5) + 3, y0 = -W + j * (2 * W / 5) + 3, s = 2 * W / 5 - 6, zz = z + H + (rnd() < 0.3 ? 8 : 0);
          body += poly([iso(x0, y0, zz), iso(x0 + s, y0, zz), iso(x0 + s, y0 + s, zz), iso(x0, y0 + s, zz)], cols[(i + j) % 2 ? 4 : 2]);
        }
      }
    });
    return svg(body, "UIAP — Estrato-tensor");
  }

  const api = { triLayersSolid, triLayersCompact, triLobes, stFossilSolid, stFossilPlate, stDrape, stPlate, stColumn, stCore, stFossil, stLine, stTensor, triSolid, triLine, triLayers, triHex, triFacet, triPixel, ammonite, trilobite, monogram, strata, footprint, tooth, voxelfossil, eye, suture, amVox, amSolid, amLine, amChamber, amSeal, amDots, C };
  if (typeof module !== "undefined") module.exports = api; else root.UIAPLogos = api;
})(this);
