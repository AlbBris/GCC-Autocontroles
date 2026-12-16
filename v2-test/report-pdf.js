// Offline, searchable vector PDF. Helvetica/WinAnsi with shared image resources.
import {
  prepare,
  labels,
  join,
  fmt,
  unit,
  signed,
  ngf,
  stamp,
  day,
  norm,
  num,
  filled,
  verdict,
  titleFor,
} from './v2/report-data.js?v=2.4';
import { evaluateRecord } from './v2/engine.js?v=2.1';
const C = {
  ink: '#20242b',
  yellow: '#ffda00',
  paper: '#f3f5f7',
  line: '#dce1e6',
  muted: '#536070',
  ok: '#08734e',
  bad: '#b3312c',
  partial: '#9a5800',
  neutral: '#475565',
  white: '#ffffff',
  mint: '#e3f5eb',
  rose: '#fce9e7',
  cream: '#fff2d6',
  skip: '#657581',
  blue: '#23577a',
};
const W = 595.28,
  H = 841.89,
  M = 32,
  A = W - 2 * M;
const tone = (s) =>
  ['bad', 'open'].includes(s)
    ? C.bad
    : s === 'ok'
      ? C.ok
      : ['partial', 'review'].includes(s)
        ? C.partial
        : ['corrected', 'accepted'].includes(s)
          ? C.blue
          : C.neutral;
const tint = (s) =>
  tone(s) === C.bad ? C.rose : tone(s) === C.ok ? C.mint : tone(s) === C.partial ? C.cream : C.paper;
const tag = (s) =>
  ({ accepted: 'Acceptation déclarée', corrected: 'Correction déclarée', open: 'NC ouverte' })[s] ||
  labels[s] ||
  s;
const plural = (n, t) => n + ' ' + t + (n > 1 ? 's' : '');
const checkedImage = (v) => typeof v === 'string' && /^data:image\/(png|jpeg|webp);base64,/.test(v);
const cp = {
  '€': 128,
  '’': 146,
  '‘': 145,
  '“': 147,
  '”': 148,
  '…': 133,
  '–': 150,
  '—': 151,
  œ: 156,
  Œ: 140,
  Ÿ: 159,
  '−': 45,
  '•': 149,
  '‰': 137,
  Š: 138,
  š: 154,
};
function clean(v) {
  return String(v ?? '')
    .normalize('NFC')
    .replaceAll('≤', '<=')
    .replaceAll('≥', '>=')
    .replaceAll('→', '->')
    .replaceAll('≈', '~')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u00a0\u202f]/g, ' ')
    .replace(/[^\n\x20-\xff€’‘“”…–—œŒŸ−•‰Šš]/gu, '?');
}
const hex = (v) =>
  Array.from(clean(v), (x) => (cp[x] ?? x.charCodeAt(0)).toString(16).padStart(2, '0')).join('');
const n = (v) => Number(v.toFixed(3));
const rgb = (c) => [1, 3, 5].map((i) => n(parseInt(c.slice(i, i + 2), 16) / 255)).join(' ');
const bytes = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0));
function writer() {
  const objects = [null];
  const reserve = () => objects.push(null) - 1;
  const set = (id, v) => {
    objects[id] = typeof v === 'string' ? bytes(v) : v;
  };
  const obj = (v) => {
    const id = reserve();
    set(id, v);
    return id;
  };
  const stream = (head, body) => {
    const a = bytes('<< ' + head + ' /Length ' + body.length + ' >>\nstream\n'),
      b = bytes('\nendstream'),
      out = new Uint8Array(a.length + body.length + b.length);
    out.set(a);
    out.set(body, a.length);
    out.set(b, a.length + body.length);
    return obj(out);
  };
  const root = reserve(),
    pages = reserve(),
    font = obj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),
    bold = obj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids = [];
  const addImage = (im) =>
    stream(
      '/Type /XObject /Subtype /Image /Width ' +
        im.w +
        ' /Height ' +
        im.h +
        ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode',
      im.bytes,
    );
  const page = (p, links) => {
    const contents = stream('', bytes(p.cmd.join('\n')));
    const ann = (p.links || []).map(
      (l) =>
        obj(
          '<< /Type /Annot /Subtype /Link /Rect [' +
            l.x +
            ' ' +
            (p.h - l.y - l.h) +
            ' ' +
            (l.x + l.w) +
            ' ' +
            (p.h - l.y) +
            '] /Border [0 0 0] /Dest [' +
            links[l.to - 1] +
            ' 0 R /Fit] >>',
        ) + ' 0 R',
    );
    kids.push(links[kids.length]);
    set(
      kids.at(-1),
      '<< /Type /Page /Annots [' +
        ann.join(' ') +
        '] /Parent ' +
        pages +
        ' 0 R /MediaBox [0 0 ' +
        p.w +
        ' ' +
        p.h +
        '] /Resources << /Font << /F1 ' +
        font +
        ' 0 R /F2 ' +
        bold +
        ' 0 R >> /XObject << ' +
        Object.entries(p.images)
          .map(([k, v]) => '/' + k + ' ' + v + ' 0 R')
          .join(' ') +
        ' >> >> /Contents ' +
        contents +
        ' 0 R >>',
    );
  };
  const finish = () => {
    set(root, '<< /Type /Catalog /Pages ' + pages + ' 0 R >>');
    set(
      pages,
      '<< /Type /Pages /Count ' + kids.length + ' /Kids [' + kids.map((x) => x + ' 0 R').join(' ') + '] >>',
    );
    let chunks = [bytes('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n')],
      len = chunks[0].length,
      offsets = [0];
    for (let i = 1; i < objects.length; i++) {
      offsets.push(len);
      for (const b of [bytes(i + ' 0 obj\n'), objects[i], bytes('\nendobj\n')]) {
        chunks.push(b);
        len += b.length;
      }
    }
    chunks.push(
      bytes(
        'xref\n0 ' +
          objects.length +
          '\n0000000000 65535 f \n' +
          offsets
            .slice(1)
            .map((x) => String(x).padStart(10, '0') + ' 00000 n \n')
            .join('') +
          'trailer\n<< /Size ' +
          objects.length +
          ' /Root ' +
          root +
          ' 0 R >>\nstartxref\n' +
          len +
          '\n%%EOF\n',
      ),
    );
    return new Blob(chunks, { type: 'application/pdf' });
  };
  return { addImage, page, finish, reserve };
}
function canvasJPEG(src, max = 3000) {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => {
      try {
        const scale = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)),
          cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(im.naturalWidth * scale));
        cv.height = Math.max(1, Math.round(im.naturalHeight * scale));
        const ctx = cv.getContext('2d');
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.drawImage(im, 0, 0, cv.width, cv.height);
        const data = cv.toDataURL('image/jpeg', 0.91).split(',')[1];
        resolve({ w: cv.width, h: cv.height, bytes: bytes(atob(data)) });
        cv.width = cv.height = 1;
      } catch (e) {
        reject(e);
      }
    };
    im.onerror = () => reject(Error('Image illisible'));
    im.src = src;
  });
}

export async function createReport(project, selection, threshold, opt = {}) {
  const rows = prepare(project, selection, threshold);
  if (!rows.length) throw Error('Aucun contrôle sélectionné');
  const doc = writer(),
    pages = [],
    ctx = document.createElement('canvas').getContext('2d'),
    pictures = new Map(),
    indexLinks = [];
  let p, y, continuation, logo;
  const date = stamp(new Date().toISOString());
  try {
    logo = doc.addImage(
      await canvasJPEG(new URL('./assets/logo-gcc-autocontroles.png', import.meta.url).href, 160),
    );
  } catch {}
  const width = (t, s = 10, b = false) => {
    ctx.font = (b ? 'bold ' : '') + s + 'px Arial';
    return ctx.measureText(clean(t)).width * 1.025;
  };
  function wrap(t, w, s = 10, b = false) {
    const lines = [];
    for (const para of clean(t).split('\n')) {
      let line = '';
      for (const word of para.split(/\s+/).filter(Boolean)) {
        if (width((line ? line + ' ' : '') + word, s, b) <= w) {
          line += (line ? ' ' : '') + word;
          continue;
        }
        if (line) {
          lines.push(line);
          line = '';
        }
        let part = '';
        for (const ch of word) {
          if (part && width(part + ch, s, b) > w) {
            lines.push(part);
            part = '';
          }
          part += ch;
        }
        line = part;
      }
      lines.push(line);
    }
    return lines.length ? lines : [''];
  }
  function rect(x, t, w, h, fill, stroke) {
    p.cmd.push(
      'q ' +
        (fill ? rgb(fill) + ' rg ' : '') +
        (stroke ? rgb(stroke) + ' RG .7 w ' : '') +
        n(x) +
        ' ' +
        n(p.h - t - h) +
        ' ' +
        n(w) +
        ' ' +
        n(h) +
        ' re ' +
        (fill && stroke ? 'B' : fill ? 'f' : 'S') +
        ' Q',
    );
  }
  function line(x, t, x2, t2, c = C.line, th = 0.7) {
    p.cmd.push(
      'q ' +
        rgb(c) +
        ' RG ' +
        th +
        ' w ' +
        n(x) +
        ' ' +
        n(p.h - t) +
        ' m ' +
        n(x2) +
        ' ' +
        n(p.h - t2) +
        ' l S Q',
    );
  }
  function text(t, x, top, s = 10, c = C.ink, b = false) {
    p.cmd.push(
      'BT /' +
        (b ? 'F2' : 'F1') +
        ' ' +
        s +
        ' Tf ' +
        rgb(c) +
        ' rg 1 0 0 1 ' +
        n(x) +
        ' ' +
        n(p.h - top - s) +
        ' Tm <' +
        hex(t) +
        '> Tj ET',
    );
  }
  function image(id, x, t, w, h) {
    const key = 'Im' + id;
    p.images[key] = id;
    p.cmd.push('q ' + n(w) + ' 0 0 ' + n(h) + ' ' + n(x) + ' ' + n(p.h - t - h) + ' cm /' + key + ' Do Q');
  }
  function trim(t, w, s = 10, b = false) {
    const a = wrap(t, w, s, b);
    if (a.length === 1) return a[0];
    let v = a[0];
    while (v && width(v + '…', s, b) > w) v = v.slice(0, -1);
    return v + '…';
  }
  const right = (s, x, y, sz = 10, c = C.ink, b = false) => text(s, x - width(s, sz, b), y, sz, c, b);
  const center = (s, x, y, sz = 10, c = C.ink, b = false) => text(s, x - width(s, sz, b) / 2, y, sz, c, b);
  const polygon = (points, fill, stroke = C.ink, th = 1) =>
    p.cmd.push(
      'q ' +
        rgb(fill) +
        ' rg ' +
        rgb(stroke) +
        ' RG ' +
        th +
        ' w ' +
        points.map(([x, t], i) => n(x) + ' ' + n(p.h - t) + (i ? ' l' : ' m')).join(' ') +
        ' h B Q',
    );
  const end = () => p.h - 46;
  function newPage(kicker, title, status = '', w = W, h = H) {
    p = { w, h, cmd: [], images: {}, links: [] };
    pages.push(p);
    rect(0, 0, w, 47, C.ink);
    rect(0, 47, w, 3, C.yellow);
    if (logo) image(logo, M, 7, 33, 33);
    else text('GCC', M, 15, 14, C.yellow, true);
    text('AUTOCONTRÔLES', M + 43, 9, 10, C.white, true);
    text(trim(project.project || 'Chantier sans nom', w - 249, 10), M + 43, 23, 10, C.white);
    right('QUALITÉ  /  CHANTIER', w - M, 10, 9, C.yellow, true);
    right(date, w - M, 24, 9, C.white);
    text(kicker.toUpperCase(), M, 65, 8.5, C.muted, true);
    let reserve = 0;
    if (status) {
      const s = tag(status),
        bw = width(s, 11, true) + 24;
      reserve = bw + 12;
      rect(w - M - bw, 74, bw, 28, tint(status));
      rect(w - M - bw, 74, 3, 28, tone(status));
      center(s, w - M - bw / 2, 81, 11, tone(status), true);
    }
    text(trim(title, w - 2 * M - reserve, 20, true), M, 78, 20, C.ink, true);
    y = 109;
  }
  const need = (h) => {
    if (y + h > end()) {
      continuation();
      return true;
    }
    return false;
  };
  function body(s, sz = 10, color = C.ink, bold = false) {
    const lines = wrap(s, p.w - 2 * M, sz, bold);
    for (const l of lines) {
      need(sz + 4);
      text(l, M, y, sz, color, bold);
      y += sz + 4;
    }
  }
  function section(s, min = 30) {
    need(min + 31);
    y += 9;
    rect(M, y, 4, 14, C.yellow);
    text(trim(s, A - 12, 12.5, true), M + 10, y - 2, 12.5, C.ink, true);
    y += 21;
  }
  function note(title, value, state = 'neutral') {
    const lines = wrap(value, A - 25, 10);
    let start = 0;
    while (start < lines.length) {
      need(44 + Math.min(3, lines.length - start) * 13);
      const take = Math.min(lines.length - start, Math.floor((end() - y - 31) / 13));
      const h = 30 + take * 13;
      rect(M, y, A, h, tint(state));
      rect(M, y, 3, h, tone(state));
      text(title + (start ? ' · suite' : ''), M + 11, y + 6, 9, tone(state), true);
      lines.slice(start, start + take).forEach((l, i) => text(l, M + 11, y + 19 + i * 13, 10));
      y += h + 5;
      start += take;
    }
  }
  // Repeated column headers and split cells keep long observations readable.
  function table(widths, headers, items, sz = 9.4) {
    const lead = sz + 3.1,
      total = widths.reduce((a, b) => a + b, 0);
    let prevGroup = null;
    function header() {
      rect(M, y, total, 21, C.ink);
      let x = M;
      headers.forEach((v, i) => {
        text(v, x + 6, y + 5, 8.5, C.white, true);
        x += widths[i];
      });
      y += 21;
    }
    function group(s) {
      if (!s) return;
      rect(M, y, total, 18, '#e7ebef');
      text(trim(s, total - 12, 9.3, true), M + 6, y + 3, 9.3, C.ink, true);
      y += 18;
    }
    if (!items.length) return;
    need(90);
    header();
    for (const [idx, item] of items.entries()) {
      const lines = item.cells.map((cell, i) =>
        wrap(cell ?? '—', widths[i] - 13, sz, item.bold?.includes(i)),
      );
      const max = Math.max(...lines.map((a) => a.length));
      let start = 0;
      while (start < max) {
        const changed = item.group && prevGroup !== item.group;
        if (y + Math.min(idx === 0 && !start ? 3 : 10, max - start) * lead + 8 + (changed ? 18 : 0) > end()) {
          continuation();
          header();
          group(item.group);
        } else if (changed) group(item.group);
        prevGroup = item.group;
        const take = Math.min(max - start, Math.max(1, Math.floor((end() - y - 8) / lead))),
          ht = 8 + take * lead;
        const bg = item.state === 'bad' || item.state === 'open' ? C.rose : idx % 2 ? C.paper : C.white;
        rect(M, y, total, ht, bg);
        if (item.state) rect(M, y, 2.4, ht, tone(item.state));
        let x = M;
        lines.forEach((ls, i) => {
          const chunk = ls.slice(start, start + take);
          if (!chunk.length && start && i === 0)
            chunk.push(trim(ls[0] + ' (suite)', widths[i] - 12, sz, true));
          chunk.forEach((l, j) =>
            text(l, x + 6, y + 3.2 + j * lead, sz, item.colors?.[i] || C.ink, item.bold?.includes(i)),
          );
          x += widths[i];
        });
        if (item.link && !start) indexLinks.push({ page: p, y, h: ht, row: item.link, w: total });
        y += ht;
        line(M, y, M + total, y);
        start += take;
      }
    }
    y += 4;
  }
  function pairs(items) {
    for (const [label, val] of items) {
      const lines = wrap(filled(val) ? val : '—', A - 155, 9.5);
      const keys = wrap(label, 132, 9.5, true);
      const size = Math.max(lines.length, keys.length);
      for (let i = 0; i < size; i++) {
        need(i ? 13 : Math.min(size, 3) * 13 + 6);
        if (keys[i]) text(keys[i], M + 4, y, 9.5, C.muted, true);
        if (lines[i]) text(lines[i], M + 149, y, 9.5);
        y += 13;
      }
      line(M, y + 1, M + A, y + 1);
      y += 6;
    }
  }
  async function picture(src) {
    if (!checkedImage(src)) return null;
    if (!pictures.has(src)) {
      try {
        const im = await canvasJPEG(src, 3400);
        pictures.set(src, { id: doc.addImage(im), w: im.w, h: im.h });
      } catch {
        pictures.set(src, null);
      }
    }
    return pictures.get(src);
  }
  function fitImage(im, x, t, w, h) {
    if (!im) {
      text('Image illisible', x + 5, t + 6, 9, C.bad);
      return;
    }
    const k = Math.min(w / im.w, h / im.h),
      iw = im.w * k,
      ih = im.h * k;
    const left = x + (w - iw) / 2,
      top = t + (h - ih) / 2;
    image(im.id, left, top, iw, ih);
    return { left, top, iw, ih };
  }
  function begin(d) {
    d.page = pages.length + 1;
    const head = join(
      'Fiche ' + String(d.no).padStart(2, '0'),
      d.kind === 'nc' ? 'Non-conformité' : d.kind === 'threshold' ? 'Relevé dimensionnel' : 'Autocontrôle',
      d.kind === 'form' ? 'Trame ' + String(d.r.template.version || 1).slice(0, 12) : '',
    );
    const title = d.title + '  /  ' + d.r.ref;
    continuation = () => newPage(head + '   •   suite', title, d.state);
    newPage(head, title, d.state);
    if (width(title, 20, true) > A - width(tag(d.state), 11, true) - 36) body(title, 11, C.ink, true);
    body(
      join(
        d.plan?.name || 'Sans plan',
        d.r.loc || 'Localisation non renseignée',
        d.plan && d.r.x == null ? 'Sans repère graphique' : '',
      ),
      10,
      C.ink,
      true,
    );
    body(
      join(
        d.date,
        d.controller,
        d.r.updated ? 'Mis à jour le ' + stamp(d.r.updated) : '',
        opt.author ? 'Rapport de ' + opt.author : '',
      ),
      9.2,
      C.muted,
    );
    y += 9;
  }
  function drawing(title, x, t) {
    const k = norm(title),
      point = ([a, b]) => [x + a, t + b];
    const poly = (ps, col) => polygon(ps.map(point), col, C.ink, 1.15);
    const stroke = (x1, y1, x2, y2, c = C.ink, w = 1) => line(x + x1, t + y1, x + x2, t + y2, c, w);
    const box = (a, b, w, h, c) => {
      const u = 8;
      poly(
        [
          [a, b],
          [a + u, b - 5],
          [a + w + u, b - 5],
          [a + w, b],
        ],
        '#ffffff',
      );
      poly(
        [
          [a + w, b],
          [a + w + u, b - 5],
          [a + w + u, b + h - 5],
          [a + w, b + h],
        ],
        '#bdc6ce',
      );
      poly(
        [
          [a, b],
          [a + w, b],
          [a + w, b + h],
          [a, b + h],
        ],
        c,
      );
    };
    if (/voile|premur|reservation/.test(k)) {
      box(8, 70, 102, 6, '#d7dee5');
      box(19, 16, 79, 54, C.yellow);
      if (/voile|reservation/.test(k)) {
        box(45, 34, 25, 24, '#fcfcff');
        stroke(45, 34, 70, 58, C.muted, 0.6);
        stroke(45, 58, 70, 34, C.muted, 0.6);
      } else {
        stroke(59, 16, 59, 70);
        stroke(63, 16, 63, 70);
      }
      for (let i = 0; i < 6; i++) stroke(24 + i * 14, 13, 24 + i * 14, 5);
    } else if (/pieux/.test(k)) {
      stroke(6, 33, 117, 33, C.muted);
      for (const a of [23, 73]) {
        box(a, 28, 16, 48, C.yellow);
        for (const q of [4, 12]) stroke(a + q, 24, a + q, 6);
      }
      if (k.includes('tete')) box(13, 16, 87, 14, '#e0e6ea');
    } else if (/reseau/.test(k)) {
      box(4, 17, 103, 7, '#ccd5df');
      const pipe = (a, b, c, d) => {
        stroke(a, b, c, d, C.ink, 11);
        stroke(a, b, c, d, C.yellow, 8);
      };
      pipe(25, 60, 106, 68);
      pipe(25, 65, 25, 7);
      pipe(64, 68, 64, 39);
      stroke(8, 78, 116, 78, C.muted);
    } else if (/longrine|poutre|prefab/.test(k)) {
      for (const a of [15, 85]) box(a, 40, 13, 31, '#ccd5df');
      box(6, 21, 101, 20, C.yellow);
      for (let i = 12; i < 105; i += 12) stroke(i, 21, i, 41, C.muted, 0.6);
      stroke(8, 25, 105, 25);
      stroke(8, 36, 105, 36);
    } else if (/dalle|dallage|plancher/.test(k)) {
      if (k.includes('dallage')) {
        for (let i = 8; i < 102; i += 9) stroke(i, 57, i + 9, 48, C.muted, 0.7);
      } else for (const a of [15, 85]) box(a, 44, 13, 24, '#ccd5df');
      poly(
        [
          [6, 36],
          [42, 14],
          [118, 24],
          [82, 46],
        ],
        C.yellow,
      );
      poly(
        [
          [6, 36],
          [82, 46],
          [82, 56],
          [6, 46],
        ],
        C.white,
      );
      poly(
        [
          [82, 46],
          [118, 24],
          [118, 34],
          [82, 56],
        ],
        '#bcc8d2',
      );
      for (let i = 1; i < 6; i++)
        stroke(6 + i * 12.7, 36 + i * 1.67, 42 + i * 12.7, 14 + i * 1.67, C.muted, 0.7);
      if (!k.includes('predalle'))
        for (let i = 1; i < 4; i++) stroke(6 + i * 9, 36 - i * 5.5, 82 + i * 9, 46 - i * 5.5, C.muted, 0.7);
    } else {
      box(38, 13, 43, 60, C.white);
      for (let i = 0; i < 3; i++) {
        stroke(55, 28 + i * 15, 74, 28 + i * 15);
        box(42, 25 + i * 15, 5, 5, C.yellow);
      }
    }
  }
  // A principle view names the affected check, without inferring the size or direction of the defect.
  function diagnostic(d, x, t) {
    const fault = d.issues.find((f) =>
      /aplomb|planeite|altimetrie|arase|enrobage|implantation|pente|reservation|recouvrement|ecartement/.test(
        norm(f.label),
      ),
    );
    if (!fault) return false;
    const k = norm(fault.label);
    const stroke = (a, b, c, e, color = C.ink, w = 1) => line(x + a, t + b, x + c, t + e, color, w);
    const dashed = (a, b, c, e) => {
      for (let i = 0; i < 10; i++)
        stroke(
          a + ((c - a) * i) / 10,
          b + ((e - b) * i) / 10,
          a + ((c - a) * (i + 0.55)) / 10,
          b + ((e - b) * (i + 0.55)) / 10,
          C.blue,
          1,
        );
    };
    const box = (a, b, w, h, col = C.white) => rect(x + a, t + b, w, h, col, C.ink);
    const gap = (a, b, c, e) => {
      stroke(a, b, c, e, C.bad, 1.8);
      for (const [u, v] of [
        [a, b],
        [c, e],
      ])
        a === c ? stroke(u - 4, v, u + 4, v, C.bad, 1.6) : stroke(u, v - 4, u, v + 4, C.bad, 1.6);
    };
    if (k.includes('aplomb')) {
      box(15, 69, 96, 6);
      polygon(
        [
          [x + 49, t + 68],
          [x + 65, t + 68],
          [x + 83, t + 18],
          [x + 67, t + 18],
        ],
        C.yellow,
      );
      dashed(49, 12, 49, 69);
      gap(49, 14, 67, 14);
      text('Écart', x + 76, t + 4, 8, C.bad, true);
      text('Axe', x + 26, t + 34, 8, C.blue, true);
    } else if (k.includes('enrobage')) {
      box(12, 13, 100, 61);
      box(37, 25, 61, 36, C.yellow);
      box(37, 25, 6, 6, C.ink);
      box(37, 55, 6, 6, C.ink);
      gap(12, 43, 37, 43);
      text('Enrobage', x + 44, t + 38, 8, C.ink, true);
    } else if (k.includes('pente')) {
      dashed(9, 24, 112, 24);
      stroke(9, 24, 112, 56, C.ink, 3);
      gap(106, 24, 106, 54);
      text('Dénivelé', x + 56, t + 60, 8, C.bad, true);
    } else if (k.includes('recouvrement') || k.includes('ecartement')) {
      stroke(5, 34, 81, 34, C.ink, 4);
      stroke(44, 48, 119, 48, C.ink, 4);
      if (k.includes('ecartement')) gap(63, 34, 63, 48);
      else {
        gap(44, 21, 81, 21);
        dashed(44, 23, 44, 48);
        dashed(81, 23, 81, 48);
      }
    } else if (k.includes('implantation') || k.includes('reservation')) {
      box(13, 10, 98, 63);
      box(48, 26, 38, 31, C.yellow);
      dashed(49, 9, 49, 74);
      stroke(67, 22, 67, 66, C.ink);
      gap(49, 18, 67, 18);
      text('Axe', x + 25, t + 33, 8, C.blue, true);
    } else {
      const flat = k.includes('planeite');
      if (flat) {
        stroke(10, 26, 114, 26, C.blue, 2);
        stroke(10, 28, 64, 46, C.ink, 2);
        stroke(64, 46, 114, 28, C.ink, 2);
        gap(64, 26, 64, 46);
      } else {
        box(10, 44, 104, 17, C.yellow);
        dashed(10, 24, 114, 24);
        gap(65, 24, 65, 44);
      }
      text(flat ? 'Règle' : 'Référence', x + 10, t + 11, 8, C.blue, true);
    }
    center('Principe   /   point ' + fault.n, x + 63, t + 82, 8.2, C.muted, true);
    return true;
  }
  function overview(d) {
    const checks = d.checks;
    const keys = [
      ['ok', 'Conformes'],
      ['bad', 'Écarts'],
      ['partial', 'À vérifier'],
      ['skip', 'Sans objet'],
      ['review', 'Autres choix'],
    ];
    const counts = keys.map(([s]) => checks.filter((f) => f.state === s).length);
    need(115);
    rect(M, y, A, 105, C.paper);
    if (!diagnostic(d, M + 5, y + 5)) {
      drawing(d.title, M + 5, y + 5);
      center('Schéma de principe', M + 68, y + 87, 8, C.muted);
    }
    line(M + 137, y + 11, M + 137, y + 93, C.line, 1);
    const x = M + 150,
      bw = A - 165;
    text(plural(checks.length, 'point') + ' de contrôle', x, y + 11, 12, C.ink, true);
    const step = bw / Math.max(1, checks.length);
    if (checks.length <= 80) {
      checks.forEach((f, i) => {
        const col = f.state === 'skip' ? '#d1d8dd' : f.state === 'review' ? C.blue : tone(f.state);
        rect(x + i * step, y + 33, step - 1.5, 20, col);
        if (step > 13)
          center(
            String(f.n),
            x + i * step + (step - 1.5) / 2,
            y + 38,
            8,
            f.state === 'skip' ? C.ink : C.white,
            true,
          );
      });
    } else {
      let pos = x;
      counts.forEach((n, i) => {
        const w = n * step;
        rect(pos, y + 33, w, 20, tone(keys[i][0]));
        pos += w;
      });
    }
    keys.forEach(([s, title], i) => {
      const a = x + i * (bw / 5);
      text(String(counts[i]), a, y + 59, 14, s === 'review' ? C.blue : tone(s), true);
      text(title, a, y + 78, 8.5, C.muted);
    });
    y += 112;
  }
  function actionItems(d) {
    const items = [];
    for (const x of d.links) {
      items.push(
        ['Fiche liée', join(x.ref, tag(evaluateRecord(x).status))],
        ['Anomalie', d.describe(x)],
        ['Action proposée', d.work(x) || 'À définir'],
        [
          'Chargé de la reprise',
          join(
            x.assignee || 'Non affecté',
            x.deadline ? 'Échéance ' + day(x.deadline) : 'Échéance non renseignée',
          ),
        ],
      );
      const comment = x.template.fields.find((f) => norm(f.label) === 'observation');
      if (x.answers[comment?.id]) items.push(['Contrôle interne', x.answers[comment.id]]);
    }
    return items;
  }
  async function signature(fields) {
    for (const f of fields.filter((x) => x.f.type === 'SIGN')) {
      const im = f.raw ? await picture(f.raw) : null;
      need(im ? 68 : 32);
      y += 6;
      line(M, y, M + A, y);
      text(trim(f.label, 200, 10, true), M, y + 9, 10, C.ink, true);
      if (im) {
        fitImage(im, M + 245, y + 3, 250, 52);
        y += 60;
      } else {
        text(f.raw ? 'Signature illisible' : 'Non signée', M + 149, y + 9, 10, C.muted);
        y += 26;
      }
    }
  }
  async function form(d) {
    begin(d);
    if (d.checks.length) overview(d);
    const r = d.r,
      obs = d.fields.filter((x) => norm(x.f.label).startsWith('observations eventuelles'));
    if (d.state === 'bad' || d.issues.length) {
      const lines = d.issues.map((x) =>
        join(
          'N° ' + x.n,
          x.group,
          x.label,
          x.f.expected ? 'Attendu ' + x.f.expected + ' / constaté ' + x.display : '',
          x.note,
        ),
      );
      if (r.validation === 'bad') lines.push('Décision manuelle de non-conformité.');
      note('ÉCARTS CONSTATÉS', lines.join('\n') || d.finding, 'bad');
    } else if (d.state === 'ok') {
      note(
        'RÉSULTAT DU CONTRÔLE',
        r.validation === 'ok'
          ? 'Choix complémentaires validés manuellement. Aucun point déclaré non conforme.'
          : 'Aucun écart déclaré parmi les points contrôlés.',
        'ok',
      );
    } else if (d.state === 'review')
      note(
        'DÉCISION ATTENDUE',
        'Les réponses ne permettent pas de conclure automatiquement. La décision technique reste à renseigner.',
        'review',
      );
    if (d.pending.length)
      note(
        'À VÉRIFIER',
        d.pending.map((x) => join(x.n ? 'N° ' + x.n : '', x.label, x.display)).join('  /  '),
        'partial',
      );
    if (d.links.length) {
      section('Suivi de la non-conformité', 60);
      pairs(actionItems(d));
    } else if (
      d.state === 'bad' ||
      d.fields.some((x) => norm(x.label).startsWith('ouverture') && norm(x.raw) === 'oui')
    ) {
      note(
        'REPRISE À PRÉCISER',
        'Aucune fiche de non-conformité liée. Vérifier les observations et préciser le traitement avant recontrôle.',
        'partial',
      );
    }
    for (const x of obs) if (filled(x.raw)) note('OBSERVATIONS', x.raw);
    const metadata = d.fields.filter(
      (x) => !x.tested && x.f.type !== 'SIGN' && x.f.type !== 'RM' && !obs.includes(x),
    );
    const values = metadata.map((x) => [x.label, join(x.display, x.note)]);
    if (r.validation)
      values.push([
        'Décision manuelle',
        r.validation === 'bad' ? 'Non conforme' : 'Validation des choix neutres',
      ]);
    if (!obs.some((f) => f.raw) && obs.length) values.push(['Observations', 'Aucune observation saisie']);
    if (r.created) values.push(['Fiche créée le', stamp(r.created)]);
    if (values.length) {
      section('Données de la fiche', 60);
      pairs(values);
    }
    await signature(d.fields);
    for (const f of d.fields.filter((x) => x.f.type === 'RM')) body(f.label, 9.5, C.muted);
    if (!d.checks.length) return;
    // Keep the checklist intact on a clean page when it will span the remaining space.
    const groups = new Set(d.checks.map((x) => x.group)).size;
    if (y + 62 + d.checks.length * 21 + groups * 18 > end()) continuation();
    section('Détail des points contrôlés', 93);
    const items = d.checks.map((x) => {
      const note = join(x.f.expected ? 'Attendu : ' + x.f.expected : '', x.note);
      const v = filled(x.display) ? x.display : 'Non renseigné';
      return {
        group: x.group,
        state: x.state,
        cells: [String(x.n), x.label, v, note || '—'],
        bold: [0, 2],
        colors: { 0: C.muted, 2: x.state === 'review' ? C.blue : tone(x.state) },
      };
    });
    table([33, 190, 103, A - 326], ['N°', 'Point contrôlé', 'Réponse', 'Attendu / observation'], items, 9.4);
    if (d.checks.some((x) => x.state === 'review'))
      body('Autres choix : réponses descriptives prises en compte dans la décision technique.', 9, C.muted);
  }
  async function nc(d) {
    begin(d);
    const { r, parent, fields } = d;
    const source = parent
      ? join(parent.ref, titleFor(parent.template), labels[evaluateRecord(parent).status])
      : r.linkedFrom
        ? 'Fiche d’origine indisponible'
        : 'Déclaration indépendante';
    note('ANOMALIE SIGNALÉE', d.describe(r) || 'Description à compléter.', d.state);
    section('Origine et affectation', 74);
    const meta = [
      ['Fiche d’origine', source],
      ['Chargé de la reprise', r.assignee || 'Non affecté'],
      ['Échéance', day(r.deadline) || 'Non renseignée'],
    ];
    if (parent) {
      const failed = parent.template.fields
        .filter((f) => norm(parent.answers[f.id]) === 'non conforme')
        .map((f) => join(f.label, parent.pointNotes?.[f.id]));
      if (failed.length) meta.splice(1, 0, ['Points signalés', failed.join('\n')]);
    }
    pairs(meta);
    note(
      'ACTION CORRECTIVE PROPOSÉE',
      d.work(r) || 'Aucune action renseignée.',
      d.work(r) ? 'neutral' : 'partial',
    );
    section('Traitement et contrôle interne', 90);
    const items = fields
      .filter(
        (x) =>
          x.f.type !== 'SIGN' &&
          !(
            /description|decrire l.action corrective/.test(norm(x.label)) &&
            filled(x.raw) &&
            [d.work(r), d.describe(r)].includes(x.raw)
          ),
      )
      .map((x) => ({
        cells: [x.label, join(x.display, x.note) || 'Non renseigné'],
        bold: [0],
        colors: { 1: filled(x.raw) ? C.ink : C.muted },
      }));
    table([218, A - 218], ['Rubrique', 'Réponse enregistrée'], items, 9.5);
    if (r.created) body('Fiche créée le ' + stamp(r.created), 9, C.muted);
    if (d.state !== 'open')
      body(
        'La décision déclarée sur cette fiche conserve le résultat initial du contrôle d’origine.',
        9,
        C.blue,
        true,
      );
    await signature(fields);
  }
  function thresholdDiagram(d) {
    const { v, r, low, high } = d;
    need(157);
    const x = M,
      t = y,
      split = x + 321;
    rect(x, t, A, 148, C.paper);
    line(split, t + 9, split, t + 139, C.line);
    text('01   Profil du seuil', x + 11, t + 9, 10, C.ink, true);
    text('02   Pente extérieure', split + 11, t + 9, 10, C.ink, true);
    const left = x + 44,
      rightEdge = x + 271,
      base = t + 82;
    const factor = 32 / Math.max(1, ...[low, high, v.left, v.right].filter(num).map(Math.abs));
    const h = (z) => base - z * factor;
    if (num(low) && num(high))
      rect(left - 9, h(high), rightEdge - left + 18, Math.max(1, h(low) - h(high)), '#cfeadb');
    for (const z of [low, high]) if (num(z)) line(left - 9, h(z), rightEdge + 9, h(z), C.ok, 0.65);
    for (let a = left - 12; a < rightEdge + 9; a += 7) line(a, base, a + 4, base, C.ink, 0.75);
    text('GO', x + 9, base - 5, 8.5, C.muted, true);
    if (num(v.left) && num(v.right)) line(left, h(v.left), rightEdge, h(v.right), C.ink, 2.4);
    for (const [a, q, side] of [
      [left, d.checks[0], 'G'],
      [rightEdge, d.checks[1], 'D'],
    ]) {
      const z = side === 'G' ? v.left : v.right,
        col = tone(verdict(q.pass));
      center(trim(side + '  ' + q.value, 82, 9.5, true), a + (side === 'G' ? 6 : -6), t + 29, 9.5, col, true);
      if (num(z)) {
        line(a, base, a, h(z), col, 1.3);
        rect(a - 4, h(z) - 4, 8, 8, col, C.white);
      } else center('?', a, base - 6, 11, C.partial, true);
    }
    center('Vue depuis l’intérieur  ·  Limites en vert  ·  Hors échelle', x + 160, t + 129, 8.6, C.muted);
    const col = tone(verdict(v.slope)),
      s = split + 22,
      e = x + A - 22;
    const dy = { out: 24, in: -24, none: 0 }[r.slope];
    center(directionLabel(r.slope), split + 104, t + 29, 10, col, true);
    if (dy != null) {
      const start = t + 77 - dy / 2,
        finish = t + 77 + dy / 2;
      line(s, start, e, finish, col, 2.6);
      line(s, start, s, t + 104, C.muted, 0.6);
      line(e, finish, e, t + 104, C.muted, 0.6);
      if (dy) {
        const toward = dy > 0 ? 1 : -1,
          tx = (s + e) / 2 + toward * 24,
          ty = t + 77 + (Math.abs(dy) * 24) / (e - s);
        polygon(
          [
            [tx, ty],
            [tx - toward * 11, ty - 7],
            [tx - toward * 11, ty + 4],
          ],
          col,
          col,
        );
      }
      text('Intérieur', s - 5, t + 106, 8.3, C.muted);
      right('Extérieur', e + 4, t + 106, 8.3, C.muted);
    } else center('Profil non représenté', split + 104, t + 73, 9, C.muted);
    center(
      num(v.pct) ? 'Pente mesurée  ' + signed(v.pct, '%') : 'Pente non chiffrée',
      split + 104,
      t + 128,
      9.4,
      col,
      true,
    );
    y += 154;
  }
  function directionLabel(k) {
    return (
      { out: 'Vers l’extérieur', in: 'Contre-pente', none: 'Pente absente', na: 'Non applicable' }[k] ||
      'Sens non saisi'
    );
  }
  function thresholdSheet(d) {
    begin(d);
    const { v, c, r } = d,
      rule = v.transverseMethod === 'rule';
    thresholdDiagram(d);
    section('Mesures et tolérances appliquées', 120);
    table(
      [92, 94, 134, 115, A - 435],
      ['Contrôle', 'Mesure', 'Critère saisi', 'Dépassement', 'Résultat'],
      d.checks.map((q) => {
        const state = verdict(q.pass);
        return {
          state,
          cells: [q.label, q.value, q.target, q.gap || (q.pass == null ? 'À vérifier' : 'Aucun'), tag(state)],
          bold: [0, 1, 4],
          colors: { 3: tone(state), 4: tone(state) },
        };
      }),
      9.4,
    );
    if (v.acceptedWithoutRepair)
      note(
        'DÉCISION MANUELLE  /  SANS REPRISE',
        'Seuil accepté sans reprise. Le résultat technique reste « ' + tag(d.state) + ' ».',
        d.state === 'ok' ? 'ok' : 'partial',
      );
    section('Traitement et recontrôle', 65);
    pairs([
      ['Traitement retenu', d.treatment],
      ['Avancement enregistré', d.treatmentState],
      ['Consignes', r.treatmentNote],
      ['Observations', r.note],
    ]);
    section('Références et mesures d’origine', 88);
    const mode =
      v.altMode === 'ngf'
        ? 'Cotes NGF'
        : v.altMode === 'finished'
          ? 'Écarts au sol fini'
          : 'Écarts au brut fini';
    const recorded =
      v.altMode === 'ngf'
        ? ngf(r.ngfLeft) + ' / ' + ngf(r.ngfRight)
        : v.altMode === 'finished'
          ? signed(r.finishedLeft) + ' / ' + signed(r.finishedRight)
          : signed(r.left) + ' / ' + signed(r.right);
    const local = [
      ['tolLow', 'bas'],
      ['tolHigh', 'haut'],
      ['tolLateral', 'bord à bord'],
      ['tolFlatness', 'sous règle'],
      ['tolSlope', 'pente'],
      ['tolPolicy', 'mode pente'],
    ]
      .filter(([key]) => filled(r[key]))
      .map(([, s]) => s);
    const items = [
      [
        'Brut fini GO',
        join(
          ngf(v.ngfTarget),
          v.referenceMode === 'derived'
            ? 'Sol fini ' + ngf(v.finishedNgf) + ' moins réservation ' + unit(v.reserveMm)
            : 'Référence directe',
        ),
      ],
      ['Saisie gauche / droite', join(mode, recorded)],
      ['Largeur / dévers', join(unit(r.width), signed(v.crossfall, '%'), 'Positif si bord droit plus haut')],
      [
        'Contrôle transversal',
        join(
          rule ? 'Sous règle' : 'Bord à bord',
          v.transverseSource === 'legacy'
            ? 'Calcul ancien'
            : v.transverseSource === 'manual'
              ? 'Mesure saisie'
              : 'Mesure manquante',
          'Dénivelé G/D ' + unit(v.delta),
        ),
      ],
      [
        'Pente extérieure',
        join(
          c.slopePolicy === 'visual' ? 'Sens uniquement' : 'Contrôle numérique',
          'Dénivelé ' + unit(r.drop),
          'Distance ' + unit(r.depth),
        ),
      ],
      [
        'Source des tolérances',
        local.length
          ? 'Réglages chantier avec valeurs propres au seuil pour ' + local.join(', ')
          : 'Réglages généraux du chantier',
      ],
    ];
    pairs(items);
    body(
      'Un écart de niveau négatif indique un bord sous le brut fini GO. Le dépassement correspond à la part hors tolérance. La différence de pente est exprimée en points de pourcentage.',
      9,
      C.muted,
    );
  }
  async function photos(d) {
    const sources = d.r.photos || [];
    if (!Array.isArray(sources) || !sources.length) return;
    for (let i = 0; i < sources.length; i += 2) {
      const count = Math.min(sources.length - i, 2),
        bw = count === 2 ? (A - 10) / 2 : A;
      const h = count === 2 ? 196 : end() - y < 305 ? 410 : Math.min(410, end() - y - 76);
      section('Photographies  /  ' + d.r.ref, h + 30);
      for (let j = 0; j < count; j++) {
        const x = M + j * (bw + 10),
          im = await picture(sources[i + j]);
        rect(x, y, bw, h, C.paper);
        fitImage(im, x + 3, y + 3, bw - 6, h - 6);
        text('Photo ' + (i + j + 1) + ' sur ' + sources.length, x, y + h + 5, 9, C.muted, true);
      }
      y += h + 24;
    }
  }
  function summary() {
    const title = opt.title || 'Synthèse des autocontrôles';
    continuation = () => newPage('Registre  /  suite', title);
    newPage('Rapport de chantier', title);
    body(
      join(opt.scopeLabel, plural(rows.length, 'fiche'), opt.author ? 'Rapport de ' + opt.author : ''),
      10,
      C.muted,
    );
    y += 12;
    const types = [
      ['Conformes', ['ok'], C.ok],
      ['Non conformes', ['bad'], C.bad],
      ['À vérifier', ['partial', 'review'], C.partial],
      ['NC ouvertes', ['open'], C.bad],
      ['NC traitées*', ['accepted', 'corrected'], C.blue],
    ];
    if (opt.thresholdsOnly) types.splice(3, 2, ['Sans reprise*', [], C.blue]);
    const bw = (A - 5 * (types.length - 1)) / types.length;
    need(95);
    types.forEach(([s, states, col], i) => {
      const x = M + i * (bw + 5);
      rect(x, y, bw, 57, C.paper);
      rect(x, y, bw, 3, col);
      text(
        String(
          rows.filter((d) => (states.length ? states.includes(d.state) : d.v?.acceptedWithoutRepair)).length,
        ),
        x + 8,
        y + 7,
        20,
        col,
        true,
      );
      text(s, x + 8, y + 35, 9.3, C.ink, true);
    });
    y += 65;
    if (opt.thresholdsOnly)
      body(
        '* Les trois premiers compteurs indiquent les résultats techniques. Les acceptations sans reprise sont des décisions de suivi et ne modifient pas ces résultats.',
        9,
        C.muted,
      );
    else
      body(
        '* Les fiches de non-conformité (NC) sont comptées séparément des ouvrages. Une NC traitée correspond à une acceptation ou une correction déclarée. Le contrôle d’origine conserve son résultat.',
        9,
        C.muted,
      );
    const waived = rows.filter((d) => d.v?.acceptedWithoutRepair);
    if (waived.length)
      body(
        'Seuils acceptés sans reprise : ' +
          waived.length +
          '. Parmi eux, ' +
          waived.filter((d) => d.state === 'bad').length +
          ' restent classés en non-conformité technique.',
        9.5,
        C.partial,
        true,
      );
    section('Repères et décisions', 100);
    const items = rows.map((d) => {
      const linked = d.parent ? 'Origine ' + d.parent.ref : '';
      const details = join(
        d.finding,
        d.pending.length && d.issues.length ? 'Également ' + d.pending.length + ' à vérifier' : '',
      );
      const action =
        d.kind === 'nc'
          ? join(d.action || 'Action non précisée', d.r.assignee, day(d.r.deadline))
          : d.action || (d.state === 'bad' ? 'Traitement à préciser' : '—');
      return {
        link: opt.details === false ? null : d,
        state: d.state,
        cells: [
          d.no + '   ' + d.r.ref + '\n' + d.title,
          join(d.plan?.name, d.r.loc, linked) || '—',
          tag(d.state),
          details + '\n' + action,
          '',
        ],
        bold: [0, 2],
        colors: { 2: tone(d.state) },
      };
    });
    table(
      [97, 110, 86, A - 327, 34],
      ['N°  /  Repère', 'Plan et zone', 'Résultat', 'Constat et suivi', opt.details === false ? '' : 'Page'],
      items,
      9.2,
    );
    if (opt.details !== false && y + 28 < end())
      body(
        'Sélectionner une ligne pour ouvrir la fiche correspondante. Les numéros correspondent aux repères sur les plans.',
        9,
        C.muted,
      );
  }
  function thresholdTable(items, plan) {
    const w = H - 2 * M;
    continuation = () => {
      newPage('Tableau comparatif  /  seuils', 'Relevés et reprises', '', H, W);
      body(plan?.name || 'Sans plan', 11, C.ink, true);
      y += 8;
    };
    continuation();
    const data = items.map((d) => {
      const { r, v } = d;
      const result = (i) => join(d.checks[i].value, d.checks[i].gap || tag(verdict(d.checks[i].pass)));
      return {
        state: d.state,
        link: opt.details === false ? null : d,
        cells: [
          join(String(d.no), r.ref) + '\n' + join(r.loc, unit(r.width)),
          ngf(v.ngfTarget) + '\n' + d.checks[0].target,
          result(0),
          result(1),
          d.checks[2].label + '\n' + result(2) + '\n' + d.checks[2].target,
          result(3) + '\n' + d.checks[3].target,
          tag(d.state) + '\n' + join(d.action, r.note),
          '',
        ],
        bold: [0, 2, 3],
        colors: {
          2: tone(verdict(v.altitudeLeft)),
          3: tone(verdict(v.altitudeRight)),
          4: tone(verdict(v.lateral)),
          5: tone(verdict(v.slope)),
          6: tone(d.state),
        },
      };
    });
    table(
      [97, 111, 85, 85, 107, 111, w - 630, 34],
      [
        'N° / Zone / Larg.',
        'Brut fini / limites',
        'Gauche',
        'Droite',
        'Transversal',
        'Pente',
        'Résultat / suivi',
        opt.details === false ? '' : 'Page',
      ],
      data,
      9.2,
    );
    body(
      'Écarts en mm par rapport au brut fini GO, vus depuis l’intérieur. « Trop haut » ou « trop bas » indique la part hors tolérance. Résultats techniques indépendants des décisions de reprise.',
      9,
      C.muted,
    );
  }
  async function planPage(plan, items) {
    const large = opt.planSize === 'a3';
    const located = items.filter((d) => num(d.r.x) && num(d.r.y));
    if (!located.length) return;
    // Split dense plans and keep every marker legible with a leader line.
    for (let k = 0; k < located.length; k += 40) {
      const part = located.slice(k, k + 40);
      newPage(
        'Implantation  /  ' +
          plural(part.length, 'repère') +
          (located.length > 40
            ? '   •   feuille ' + (k / 40 + 1) + ' sur ' + Math.ceil(located.length / 40)
            : ''),
        plan.name,
        '',
        large ? 1190.55 : H,
        large ? H : W,
      );
      const im = await picture(plan.image);
      if (!im) {
        body('Plan illisible. Se reporter aux localisations indiquées sur les fiches.', 10, C.bad, true);
        continue;
      }
      const columns = large ? 6 : 4,
        span = p.w - 2 * M;
      const floor = end() - 51 - 17 * Math.ceil(part.length / columns);
      const { left, top, iw, ih } = fitImage(im, M, y, span, floor - y);
      rect(left, top, iw, ih, null, C.line);
      const pins = [];
      for (const d of part) {
        const px = left + d.r.x * iw,
          py = top + d.r.y * ih,
          label = String(d.no),
          w = Math.max(23, width(label, 10, true) + 11);
        let pos;
        for (let i = 0; i < 60 && !pos; i++) {
          for (let j = 0; j < Math.max(1, i * 8); j++) {
            const a = (j * Math.PI) / (i * 4 || 1);
            const x = Math.min(p.w - M - w, Math.max(M, px - w / 2 + Math.cos(a) * i * 28));
            const t = Math.min(floor - 20, Math.max(y, py - 10 + Math.sin(a) * i * 24));
            if (pins.every((z) => x + w + 2 <= z.x || x >= z.x + z.w + 2 || Math.abs(t - z.t) >= 22)) {
              pos = { d, x, t, w, px, py, label };
              break;
            }
          }
        }
        if (pos) pins.push(pos);
      }
      for (const z of pins) {
        line(z.px, z.py, z.x + z.w / 2, z.t + 10, C.white, 3);
        line(z.px, z.py, z.x + z.w / 2, z.t + 10, tone(z.d.state), 1.2);
        rect(z.px - 2, z.py - 2, 4, 4, tone(z.d.state), C.white);
      }
      for (const z of pins) {
        rect(z.x, z.t, z.w, 20, tone(z.d.state), C.white);
        center(z.label, z.x + z.w / 2, z.t + 4, 10, C.white, true);
        if (z.d.page) p.links.push({ x: z.x, y: z.t, w: z.w, h: 20, to: z.d.page });
      }
      let x = M;
      for (const [state, t] of [
        ['ok', 'Conforme'],
        ['bad', 'Non conforme / NC ouverte'],
        ['partial', 'À vérifier'],
        ['corrected', 'NC traitée'],
      ]) {
        rect(x, floor + 11, 8, 8, tone(state));
        text(t, x + 13, floor + 10, 9, C.ink, true);
        x += width(t, 9, true) + 36;
      }
      text(
        'Hors échelle. Numéros identiques aux repères du rapport.' +
          (items.length > located.length
            ? ' Sans repère graphique sur ce plan : ' + (items.length - located.length) + '.'
            : ''),
        M,
        floor + 26,
        9,
        C.muted,
      );
      part.forEach((d, i) => {
        const a = M + ((i % columns) * span) / columns,
          b = floor + 45 + Math.floor(i / columns) * 17;
        text(
          trim(join(d.no + ' / ' + d.r.ref, d.title), span / columns - 6, 9, true),
          a,
          b,
          9,
          tone(d.state),
          true,
        );
        if (d.page) p.links.push({ x: a, y: b, w: span / columns - 4, h: 13, to: d.page });
      });
    }
  }
  const grouped = rows.length > 1 || opt.grouped;
  if (grouped) summary();
  const planGroups = new Map();
  for (const d of rows) {
    if (!planGroups.has(d.plan)) planGroups.set(d.plan, []);
    planGroups.get(d.plan).push(d);
  }
  if (grouped)
    for (const [pl, items] of planGroups) {
      const ts = items.filter((d) => d.kind === 'threshold');
      if (ts.length && (ts.length > 1 || opt.details === false || opt.thresholdsOnly)) thresholdTable(ts, pl);
    }
  if (opt.details !== false)
    for (const d of rows) {
      if (d.kind === 'threshold') thresholdSheet(d);
      else if (d.kind === 'nc') await nc(d);
      else await form(d);
      await photos(d);
    }
  if (opt.plans !== false) for (const [pl, items] of planGroups) if (pl) await planPage(pl, items);
  for (const q of indexLinks) {
    if (!q.row.page) continue;
    p = q.page;
    right(String(q.row.page), M + q.w - 8, q.y + 4, 9.4, C.blue, true);
    p.links.push({ x: M, y: q.y, w: q.w, h: q.h, to: q.row.page });
  }
  const ids = pages.map(() => doc.reserve());
  for (const [i, page] of pages.entries()) {
    p = page;
    line(M, p.h - 35, p.w - M, p.h - 35);
    const label = grouped && i ? 'Retour à la synthèse' : 'GCC   /   Autocontrôles';
    text(label, M, p.h - 26, 9, i && grouped ? C.blue : C.muted, true);
    if (i && grouped) p.links.push({ x: M, y: p.h - 32, w: 118, h: 24, to: 1 });
    center(trim(project.project || 'Chantier', p.w - 335, 8.5), p.w / 2, p.h - 26, 8.5, C.muted);
    right('Page ' + (i + 1) + ' / ' + pages.length, p.w - M, p.h - 26, 9, C.ink, true);
    doc.page(p, ids);
  }
  return doc.finish();
}
