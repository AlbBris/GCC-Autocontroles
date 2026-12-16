const paths = {
  home: 'M3 10 12 3l9 7v10H15v-7H9v7H3z',
  forms: 'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 13l3 3 5-5',
  plans: 'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15',
  thresholds: 'M2 8h20v9H2zM6 8v5m4-5v3m4-3v5m4-5v3',
  nc: 'M10.4 4.3a1.8 1.8 0 0 1 3.2 0l8 14a1.8 1.8 0 0 1-1.6 2.7H4a1.8 1.8 0 0 1-1.6-2.7zM12 9v4m0 4h.01',
  settings:
    'M9.6 3l.6-1h3.6l.8 2.6 2 .9 2.5-1.2 2.2 3.3-1.8 2 .4 2.4 2 1.6-1.3 3.6-2.7.1-1.7 1.5-.3 2.6-3.9.6-1.3-2.3-2.2-.6-2.3 1.2-2.7-2.8 1.3-2.3-.7-2.1L2 12l.6-3.9 2.6-.4 1.5-1.8.2-2.5zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
  building: 'M3 21h18M5 21V4h10v17M15 10h5v11M8 8h.5m3 0h.5M8 12h.5m3 0h.5M9 21v-5h2v5',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  up: 'M6 14l6-6 6 6',
  down: 'M6 10l6 6 6-6',
  right: 'M9 6l6 6-6 6',
  left: 'M15 6l-6 6 6 6',
  close: 'M6 6l12 12M6 18 18 6',
  download: 'M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5',
  upload: 'M4 16v4h16v-4M12 15V3m-5 5 5-5 5 5',
  calendar: 'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M8 14h2m4 0h2m-8 3h2',
  edit: 'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
  check: 'M5 12l4 4 10-10',
  ok: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M7 12l3 3 7-7',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
  star: 'M12 2l3.1 6.4 7 1-5.1 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-5 7-1z',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  print: 'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  layers: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  trash: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
};
export function icon(name) {
  const ns = 'http://www.w3.org/2000/svg',
    svg = document.createElementNS(ns, 'svg'),
    path = document.createElementNS(ns, 'path');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('glyph');
  path.setAttribute('d', paths[name]);
  svg.append(path);
  return svg;
}
// Small axonometric illustrations for the concrete elements.
export function sketch(name) {
  const wall =
    '<path fill="#fff" d="M10 50V20L49 4l12 5v30L22 56Z"/><path fill="#ffd800" d="M22 56V25L61 9v30Z"/><path d="M10 20l12 5m10 11v1m17-8v1M32 46v1m17-8v1"/>';
  const slab =
    '<path fill="#fff" d="M3 30 39 15l30 13v9L33 52 3 39Z"/><path fill="#ffd800" d="M3 30 39 15l30 13-36 15Z"/><path d="M33 43v9"/>';
  const beam =
    '<path fill="white" d="M5 37 53 16l14 6v13L19 56 5 50Z"/><path fill="#ffd800" d="M19 56V43l48-21v13Z"/><path d="M5 37l14 6M16 32V21l5 2v10m9-7V15l5 2v10m9-7V9l5 2v10"/>';
  let content = wall;
  if (/plancher|dalle|dallage|réservation/i.test(name)) {
    content =
      slab +
      (/plancher/i.test(name)
        ? '<path d="M12 26l30 13M21 22l30 13M30 19l30 13M12 34l36-15M23 39l36-15"/>'
        : '<path d="M13 44v9l6 3v-9M48 46v9l6-3v-9M27 13l6-3 6 3m-6-3v9"/>');
  } else if (/longrine|poutre|réseaux/i.test(name)) content = beam;
  else if (/pieux/i.test(name))
    content =
      '<path fill="#ffd800" d="M14 22v28q8 8 16 0V22M42 13v28q8 8 16 0V13"/><ellipse fill="white" cx="22" cy="22" rx="8" ry="4"/><ellipse fill="white" cx="50" cy="13" rx="8" ry="4"/><path d="M18 22V10m5 13V11m4 10V9M46 13V3m5 11V4m3 8V2"/>';
  const wrap = document.createElement('span');
  wrap.innerHTML =
    '<svg viewBox="0 0 72 62" fill="none" stroke="#292a2d" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">' +
    content +
    '</svg>';
  return wrap.firstChild;
}
