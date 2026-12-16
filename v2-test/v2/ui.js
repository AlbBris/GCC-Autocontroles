import {
  family,
  isNC,
  evaluateRecord,
  createRecord,
  labels,
  statusClass,
  mergeTemplates,
} from './engine.js?v=2.1';
import { icon, sketch } from './icons.js?v=2.3';
const $ = (id) => document.getElementById(id);
const norm = (v) =>
  String(v ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
const count = (n, label) => n + ' ' + label + (n > 1 ? 's' : '');
const date = (v) =>
  v && !isNaN(Date.parse(v))
    ? new Date(v).toLocaleString('fr-FR', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';
const name = (t) =>
  ({
    'Dalle Portée': 'Dalle portée',
    'dallage terre plein': 'Dallage terre-plein',
    'ELEMENTS PREFAS': 'Éléments préfabriqués',
    'Non Conformité': 'Non-conformité',
  })[t.name] || t.name;
const textLabel = (s) => {
  const fixes = {
    'TRAITEMENT DE LA NON-CONFORMITE': 'Traitement de la non-conformité',
    'ACTIONS CORRECTIVES PROPOSEES': 'Actions correctives proposées',
    "Type D'ELEMENT": 'Type d’élément',
    'La mise en conformité est elle possible ?': 'La mise en conformité est-elle possible ?',
    AMATURE: 'Armature',
    'N° DE LOGRINES': 'N° de longrine',
    "Description de l'anomaile": 'Description de l’anomalie',
    'La conformité est-elle corrigé ?': 'La non-conformité est-elle corrigée ?',
    BETON: 'Béton',
    SECURITE: 'Sécurité',
    'OBSERVATIONS EVENTUELLES': 'Observations éventuelles',
    'PREPARATION PLATEFORME': 'Préparation de la plateforme',
    'RESERVATIONS CET': 'Réservations CET',
    'RESERVATIONS MANNEQUIN': 'Réservations mannequin',
    'NOM DU CHANTIER': 'Nom du chantier',
    RECEPTION: 'Réception',
  };
  return fixes[s] || (s === s.toUpperCase() ? s.charAt(0) + s.slice(1).toLowerCase() : s);
};
function el(tag, txt, cls) {
  const n = document.createElement(tag);
  if (txt != null) n.textContent = txt;
  if (cls) n.className = cls;
  return n;
}
function block(cls, ...nodes) {
  const n = el('div', null, cls);
  n.append(...nodes);
  return n;
}
function btn(label, fn, cls = '', glyph) {
  const b = el('button', label, cls);
  b.type = 'button';
  b.onclick = fn;
  if (glyph) b.prepend(icon(glyph));
  return b;
}
function tool(label, fn, glyph) {
  const b = btn('', fn, 'icon', glyph);
  b.title = label;
  b.setAttribute('aria-label', label);
  return b;
}
function field(label, input) {
  const n = el('label', label, 'field2');
  n.append(input);
  return n;
}
function input(value, placeholder, change, type = 'text') {
  const i = el('input');
  i.type = type;
  i.value = value ?? '';
  i.placeholder = placeholder;
  i.oninput = () => change(i.value);
  return i;
}
function setOptions(node, rows, v) {
  node.replaceChildren(...rows.map(([key, label]) => new Option(label, key)));
  if (rows.some(([key]) => key === v)) node.value = v;
}
function status(s) {
  return el('span', labels[s] || s, 'badge ' + statusClass(s));
}
function empty(glyph, title, body, action) {
  const div = block('blank', icon(glyph), el('strong', title), el('p', body));
  if (action) div.append(action);
  return div;
}
function thumb(src, alt) {
  const im = el('img');
  im.alt = alt;
  im.src = src;
  return im;
}
const validPhoto = (url) => typeof url === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(url);
const photos = (r) => (Array.isArray(r.photos) ? r.photos.filter(validPhoto) : []);
const checks = (r) =>
  r.template.fields.filter(
    (f) => (['MC', 'C'].includes(f.type) && !norm(f.label).startsWith('ouverture')) || f.required,
  );
const missing = (r, f) => !norm(r.answers[f.id]) || norm(r.answers[f.id]) === 'non realise';
const progress = (r) => {
  const list = checks(r);
  return list.length
    ? { total: list.length, done: list.filter((f) => !missing(r, f)).length }
    : evaluateRecord(r);
};
const states = {
  all: 'Tous les statuts',
  todo: 'À compléter ou valider',
  issue: 'Écarts à traiter',
  clear: 'Conformes ou acceptés',
  ...labels,
};
const matchState = (s, v) =>
  v === 'all' ||
  s === v ||
  (
    { todo: ['partial', 'review'], issue: ['bad', 'open'], clear: ['ok', 'corrected', 'accepted'] }[v] || []
  ).includes(s);

export function mountQuality(api) {
  const project = api.project,
    templates = api.templates,
    records = () => project().controls,
    plans = () => project().plans;
  const findPlan = (id) => plans().find((p) => p.id === id);
  const nc = () => templates().find(isNC);
  const activeRecord = (r) => records().includes(r);
  let view = '',
    previous = 'dashboard',
    current = null,
    planId = '',
    placing = null,
    scale = 100;
  const modules = [
    ['dashboard', 'Accueil', 'home'],
    ['forms', 'Fiches', 'forms'],
    ['plans', 'Plans', 'plans'],
    ['thresholds', 'Seuils', 'thresholds'],
    ['nc', 'Écarts', 'nc'],
  ];
  for (const [key, title, glyph] of modules) {
    const b = btn(title, () => show(key), '', glyph);
    b.dataset.tab = key;
    $('tabs').append(b);
  }
  document.querySelectorAll('[data-icon]').forEach((n) => n.prepend(icon(n.dataset.icon)));
  document.querySelectorAll('[data-go]').forEach((n) => (n.onclick = () => show(n.dataset.go)));
  document.querySelectorAll('dialog .close').forEach((n) => (n.onclick = () => n.closest('dialog').close()));
  $('today').textContent = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  $('settings').onclick = () => {
    $('responsible').value = project().responsible || '';
    $('preferences').showModal();
  };
  $('renameSite').onclick = () => {
    $('settings').click();
    $('project').select();
  };
  $('responsible').oninput = (e) => {
    project().responsible = e.target.value;
    api.save();
  };
  $('preferences').onclose = () => {
    if (view === 'dashboard') dashboard();
  };
  for (const id of ['newProject', 'restore', 'workspaceRestore', 'importTemplates'])
    $(id).addEventListener('click', () => $('preferences').close());
  $('emergency').onclick = () => $('workspaceBackup').click();
  $('importTemplates').onclick = () => $('templatesFile').click();
  $('templatesFile').onchange = async (e) => {
    try {
      const file = e.target.files[0];
      if (!file) return;
      const merged = mergeTemplates(templates(), JSON.parse(await file.text()));
      if (merged.length > 100) throw Error('100 modèles au maximum par bibliothèque.');
      api.setTemplates(merged);
      refresh();
      api.notice(count(templates().length, 'modèle') + ' disponibles.');
    } catch (err) {
      api.notice('Import impossible · ' + err.message);
    } finally {
      e.target.value = '';
    }
  };
  for (const id of ['upload', 'uploadMap', 'addPlan']) $(id).onclick = () => $('import').click();
  $('allModels').onclick = $('create').onclick = () => library();
  function activate(key) {
    view = key;
    for (const [id, visible] of Object.entries({
      dashboard: key === 'dashboard',
      thresholdView: key === 'thresholds',
      register: ['forms', 'nc'].includes(key),
      mapView: key === 'plans',
      editor: key === 'editor',
    }))
      $(id).hidden = !visible;
    const tab = key === 'editor' ? (isNC(current.template) ? 'nc' : 'forms') : key;
    for (const b of $('tabs').children) {
      if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    }
    window.scrollTo(0, 0);
  }
  function show(key, filter = 'all', keep = false) {
    placing = null;
    current = null;
    activate(key);
    if (key === 'dashboard') dashboard();
    if (key === 'forms' || key === 'nc') {
      if (!keep) {
        $('search').value = '';
        fillFilters(filter);
      }
      list();
    }
    if (key === 'plans') map();
  }
  function refresh() {
    if (!findPlan(planId)) planId = plans()[0]?.id || '';
    if (view === 'dashboard') dashboard();
    if (view === 'plans') map();
    if (view === 'forms' || view === 'nc') {
      fillFilters($('stateFilter').value);
      list();
    }
  }
  function summary() {
    if (view === 'dashboard') dashboard();
  }
  function entries() {
    const rows = records().map((r) => ({
      r,
      s: evaluateRecord(r).status,
      title: name(r.template),
      kind: isNC(r.template) ? 'nc' : 'forms',
    }));
    for (const r of project().points)
      rows.push({ r, s: api.threshold(r).status, title: 'Seuil', kind: 'thresholds' });
    return rows.sort((a, b) => String(b.r.updated || '').localeCompare(String(a.r.updated || '')));
  }
  function open(item) {
    if (item.kind === 'thresholds') {
      show('thresholds');
      api.openPoint(item.r.id);
    } else edit(item.r);
  }
  function row(item) {
    const { r, title, s, kind } = item;
    const b = btn('', () => open(item), 'record');
    const due = r.deadline && s === 'open' ? new Date(r.deadline + 'T00:00:00') : null;
    const late = due && due < new Date(new Date().setHours(0, 0, 0, 0));
    const desc = [
      r.loc,
      r.assignee,
      due && (late ? 'En retard · ' : 'Échéance ') + due.toLocaleDateString('fr-FR'),
      findPlan(r.planId)?.name,
      date(r.updated),
    ]
      .filter(Boolean)
      .join(' · ');
    if (late) b.classList.add('late');
    b.append(
      block('tile ' + statusClass(s), icon(kind)),
      block('grow', el('strong', title + ' · ' + r.ref), el('small', desc || 'Sans plan')),
      status(s),
      icon('right'),
    );
    return b;
  }
  function favorites() {
    const ids = Array.isArray(project().favorites)
      ? project().favorites
      : ['xlsx:Voiles', 'xlsx:Plancher', 'xlsx:Dalle Portée', 'xlsx:Longrines'];
    return ids.map((id) => templates().find((t) => t.id === id)).filter(Boolean);
  }
  function dashboard() {
    $('siteName').textContent = project().project || 'Mon chantier';
    const all = entries(),
      metrics = $('metrics');
    metrics.replaceChildren();
    for (const [key, title, glyph] of [
      ['all', 'Contrôles', 'forms'],
      ['todo', 'À compléter', 'clock'],
      ['issue', 'Écarts à traiter', 'nc'],
      ['clear', 'Conformes / acceptés', 'ok'],
    ]) {
      const n = all.filter((x) => matchState(x.s, key)).length;
      const b = btn('', () => show('forms', key), 'metric ' + key);
      b.append(block('tile', icon(glyph)), block('metricText', el('b', n), el('span', title)), icon('right'));
      metrics.append(b);
    }
    const quick = $('quick');
    quick.replaceChildren();
    for (const t of favorites()) {
      const b = btn('', () => start(t), 'shortcut');
      b.append(
        sketch(t.name),
        block('grow', el('strong', name(t)), el('small', count(checks({ template: t }).length, 'point'))),
        icon('plus'),
      );
      quick.append(b);
    }
    if (!quick.childElementCount)
      quick.append(btn('Ajouter des favoris', () => library(), 'shortcut', 'star'));
    const recent = $('recent');
    recent.replaceChildren(...all.slice(0, 5).map(row));
    if (!all.length)
      recent.append(
        empty(
          'forms',
          'Aucun contrôle pour le moment',
          'Tes dernières fiches et tes relevés apparaîtront ici.',
        ),
      );
    const p = $('recentPlans');
    p.replaceChildren();
    for (const pl of plans().slice(-3).reverse()) {
      const b = btn(
        '',
        () => {
          planId = pl.id;
          scale = 100;
          show('plans');
        },
        'record planrow',
      );
      b.append(
        thumb(pl.image, ''),
        block(
          'grow',
          el('strong', pl.name),
          el('small', count(all.filter((x) => x.r.planId === pl.id).length, 'contrôle')),
        ),
        icon('right'),
      );
      p.append(b);
    }
    if (!plans().length)
      p.append(
        empty(
          'plans',
          'Aucun plan importé',
          'PDF, PNG, JPEG ou WebP',
          btn('Ajouter un plan', () => $('import').click(), 'link', 'plus'),
        ),
      );
  }
  function library(onSelect = start) {
    const search = $('findTemplate');
    search.value = '';
    function render() {
      const q = norm(search.value),
        host = $('catalog');
      host.replaceChildren();
      const groups = new Map();
      for (const t of templates()) {
        const k = family(t);
        if (!norm(name(t) + ' ' + k).includes(q)) continue;
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(t);
      }
      for (const [k, ts] of groups) {
        host.append(el('h3', k));
        for (const t of ts) {
          const b = btn(
            name(t),
            () => {
              $('library').close();
              onSelect(t);
            },
            'link grow',
          );
          const fav = favorites().includes(t);
          const star = tool(
            (fav ? 'Retirer des favoris · ' : 'Ajouter aux favoris · ') + name(t),
            () => {
              project().favorites = fav
                ? favorites()
                    .filter((x) => x !== t)
                    .map((x) => x.id)
                : [...favorites().map((x) => x.id), t.id];
              api.save();
              summary();
              render();
            },
            'star',
          );
          star.setAttribute('aria-pressed', String(fav));
          host.append(block('catalogRow', b, star));
        }
      }
      if (!groups.size) host.append(el('p', 'Aucun modèle correspondant.'));
    }
    search.oninput = render;
    render();
    $('library').showModal();
    if (matchMedia('(pointer:coarse)').matches) search.blur();
  }
  function fillFilters(v) {
    const isIssue = view === 'nc';
    $('listTitle').textContent = isIssue ? 'Écarts à traiter' : 'Toutes les fiches';
    $('addRecord').lastChild.textContent = isIssue ? 'Nouvelle NC' : 'Nouvelle fiche';
    $('addRecord').onclick = () => (isIssue && nc() ? start(nc()) : library());
    const types = new Map(templates().map((t) => [t.id, name(t)]));
    for (const r of records()) types.set(r.templateId, name(r.template));
    setOptions($('typeFilter'), [['', 'Tous les types'], ['@threshold', 'Seuils'], ...types], '');
    setOptions(
      $('stateFilter'),
      Object.entries(states).filter(
        ([id]) => !isIssue || ['all', 'issue', 'bad', 'open', 'corrected', 'accepted'].includes(id),
      ),
      isIssue ? 'issue' : v,
    );
    setOptions(
      $('planFilter'),
      [['', 'Tous les plans'], ['@none', 'Sans plan'], ...plans().map((p) => [p.id, p.name])],
      '',
    );
  }
  function filtered() {
    const t = $('typeFilter').value,
      s = $('stateFilter').value,
      p = $('planFilter').value,
      q = norm($('search').value);
    return entries().filter(({ r, kind, title, s: st }) => {
      if (view === 'nc' && kind !== 'nc' && st !== 'bad') return false;
      if (
        (t && t !== (r.templateId || '@threshold')) ||
        !matchState(st, s) ||
        (p && p !== (r.planId || '@none'))
      )
        return false;
      return (
        !q ||
        norm(
          [
            title,
            r.ref,
            r.loc,
            r.note,
            r.assignee,
            ...Object.values(r.pointNotes || {}),
            findPlan(r.planId)?.name,
            ...Object.values(r.answers || {}).filter((x) => !String(x).startsWith('data:')),
          ].join(' '),
        ).includes(q)
      );
    });
  }
  function list() {
    const rows = filtered(),
      host = $('results');
    host.replaceChildren(...rows.map(row));
    $('listCount').textContent = count(rows.length, 'résultat');
    $('printAll').disabled = $('exportList').disabled = !rows.length;
    if (!rows.length)
      host.append(
        empty(
          'search',
          'Aucun résultat',
          'Modifie les filtres ou crée une nouvelle fiche.',
          btn('Tous les contrôles', () => show('forms'), 'link', 'forms'),
        ),
      );
  }
  $('search').oninput = list;
  for (const id of ['typeFilter', 'stateFilter', 'planFilter'])
    $(id).onchange = () => {
      if (view === 'nc')
        $('listTitle').textContent =
          $('stateFilter').value === 'issue' ? 'Écarts à traiter' : 'Suivi des écarts';
      list();
    };
  $('printAll').onclick = () => printRows(filtered());
  $('exportList').onclick = () => {
    const rows = [
      [
        'Chantier',
        'Repère',
        'Type',
        'Plan',
        'Zone',
        'Statut',
        'Mise à jour',
        'Fiche source',
        'Chargé de la reprise',
        'Échéance',
        'Détail',
      ],
    ];
    for (const { r, title, s } of filtered()) {
      const detail = r.template
        ? r.template.fields
            .filter((f) => !['SIGN', 'RM', 'S'].includes(f.type))
            .map(
              (f) =>
                f.label +
                ' : ' +
                (r.answers[f.id] || '—') +
                (r.pointNotes?.[f.id] ? ' · ' + r.pointNotes[f.id] : ''),
            )
            .join('\n')
        : r.note;
      rows.push([
        project().project,
        r.ref,
        title,
        findPlan(r.planId)?.name,
        r.loc,
        labels[s],
        r.updated,
        records().find((x) => x.id === r.linkedFrom)?.ref,
        r.assignee,
        r.deadline,
        detail,
      ]);
    }
    api.download(
      'GCC-controles.csv',
      '\ufeff' + rows.map((line) => line.map(api.safeCSV).join(';')).join('\r\n'),
      'text/csv;charset=utf-8',
    );
  };
  function draft(t, plan = '', linked = null) {
    let n = 1;
    const refs = new Set(records().map((r) => r.ref));
    while (refs.has('AC-' + String(n).padStart(3, '0'))) n++;
    const r = createRecord(
      t,
      {
        project: project().project,
        planId: plan,
        plan: findPlan(plan)?.name,
        responsible: project().responsible,
        ref: 'AC-' + String(n).padStart(3, '0'),
        linkedFrom: linked?.id,
        x: linked?.x,
        y: linked?.y,
      },
      api.uid(),
    );
    if (linked) {
      r.loc = linked.loc;
      const field = t.fields.find((f) => norm(f.label).includes('description'));
      const issues = checks(linked)
        .filter((f) => norm(linked.answers[f.id]) === 'non conforme')
        .map((f) => f.label + (linked.pointNotes?.[f.id] ? ' · ' + linked.pointNotes[f.id] : ''));
      if (field && issues.length) r.answers[field.id] = name(linked.template) + ' · ' + issues.join(', ');
    }
    return r;
  }
  function start(t) {
    edit(draft(t));
  }
  function save(r) {
    if (!activeRecord(r)) records().push(r);
    r.updated = new Date().toISOString();
    api.save();
  }
  function locate(r, id, x = null, y = null) {
    const old = findPlan(r.planId)?.name;
    r.planId = id;
    r.x = x;
    r.y = y;
    for (const f of r.template.fields)
      if (f.defaultValue === '%MAPNAME%' && (!r.answers[f.id] || r.answers[f.id] === old))
        r.answers[f.id] = findPlan(id)?.name || '';
    save(r);
  }
  function map() {
    const host = $('mapContent');
    host.replaceChildren();
    if (!findPlan(planId)) planId = plans()[0]?.id || '';
    const p = findPlan(planId);
    if (!p) {
      host.append(
        empty(
          'plans',
          'Ajoute un plan pour commencer',
          'Les plans sont partagés entre les fiches et les seuils de ce chantier.',
          btn('Importer un plan', () => $('import').click(), 'primary', 'upload'),
        ),
      );
      return;
    }
    const select = el('select');
    select.setAttribute('aria-label', 'Plan affiché');
    setOptions(
      select,
      plans().map((x) => [x.id, x.name]),
      p.id,
    );
    select.onchange = () => {
      planId = select.value;
      scale = 100;
      map();
    };
    const add = btn(
      'Placer une fiche',
      () =>
        library((t) => {
          placing = draft(t);
          map();
        }),
      'primary',
      'pin',
    );
    const thresholds = btn(
      'Seuils du plan',
      () => {
        show('thresholds');
        api.openPlan(planId);
      },
      '',
      'thresholds',
    );
    const cancel = btn('Annuler', () => {
      const r = placing;
      placing = null;
      if (current === r) edit(r);
      else map();
    });
    const image = thumb(p.image, p.name),
      sheet = block('sheet', image),
      viewport = block('viewport', sheet);
    const zoom = (d) => {
      scale = d ? Math.min(500, Math.max(100, scale + d)) : 100;
      sheet.style.width = scale + '%';
      meter.textContent = scale + ' %';
    };
    const meter = btn('', () => zoom(0));
    meter.title = 'Ajuster';
    zoom(0);
    host.append(block('bar mapbar', select, ...(placing ? [cancel] : [add, thresholds])));
    const caption = placing
      ? 'Touche le plan pour placer ' + name(placing.template) + ' · ' + placing.ref
      : 'Sélectionne un repère pour ouvrir sa fiche.';
    const group = block(
      'bar',
      tool('Réduire', () => zoom(-50), 'minus'),
      meter,
      tool('Agrandir', () => zoom(50), 'plus'),
    );
    const rows = entries().filter((x) => x.r.planId === p.id);
    host.append(
      block(
        'surface mapCard',
        block('heading', el('strong', caption, placing ? 'placing' : ''), group),
        viewport,
      ),
    );
    if (placing) {
      sheet.style.cursor = 'crosshair';
      sheet.onclick = (e) => {
        const rect = image.getBoundingClientRect(),
          x = (e.clientX - rect.left) / rect.width,
          y = (e.clientY - rect.top) / rect.height;
        if (!(x >= 0 && y >= 0 && x <= 1 && y <= 1)) return;
        const r = placing;
        placing = null;
        locate(r, p.id, x, y);
        edit(r);
      };
    }
    const groups = new Map();
    for (const item of rows) {
      const { r } = item;
      if (r.x == null || r.y == null || r === placing) continue;
      const key = r.x + '|' + r.y;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    for (const stack of groups.values()) {
      const item = stack.find((x) => ['bad', 'open'].includes(x.s)) || stack[0];
      const { r, s } = item;
      if (stack.length > 1) {
        const pin = btn(
          stack.length + ' fiches',
          () => {
            const d = el('dialog');
            document.body.append(d);
            d.append(
              block(
                'modalTitle',
                el('h2', 'Fiches à ce repère'),
                tool('Fermer', () => d.close(), 'close'),
              ),
            );
            for (const x of stack) {
              const b = row(x);
              b.onclick = () => {
                d.close();
                open(x);
              };
              d.append(b);
            }
            d.onclose = () => d.remove();
            d.showModal();
          },
          'pin ' + statusClass(s),
        );
        pin.style.left = r.x * 100 + '%';
        pin.style.top = r.y * 100 + '%';
        if (placing) pin.style.pointerEvents = 'none';
        sheet.append(pin);
        continue;
      }
      const b = btn(r.ref, () => open(item), 'pin ' + statusClass(s));
      b.title = item.title + ' · ' + r.ref + ' · ' + labels[s];
      b.style.left = r.x * 100 + '%';
      b.style.top = r.y * 100 + '%';
      if (placing) b.style.pointerEvents = 'none';
      sheet.append(b);
    }
    if (!placing)
      host.append(
        el('h3', count(rows.length, 'contrôle') + ' sur ce plan'),
        block('surface', ...rows.map(row)),
      );
  }

  // Guided entry uses the same answer buttons as the full sheet.
  function guided(r, items, fields, finish) {
    const dialog = el('dialog', null, 'guided');
    const title = el('h2', 'Saisie terrain'),
      header = block(
        'modalTitle',
        title,
        tool('Fermer', () => dialog.close(), 'close'),
      );
    dialog.setAttribute('aria-label', 'Saisie terrain');
    const content = block('stack');
    dialog.append(header, content);
    document.body.append(dialog);
    let index = Math.max(
      0,
      items.findIndex((f) => missing(r, f)),
    );
    function step() {
      const f = items[index],
        row = fields.get(f.id);
      const section = row.closest('.group').querySelector('h2').textContent;
      const meter = el('progress');
      meter.value = index + 1;
      meter.max = items.length;
      const answers = block('answers');
      for (const [i, b] of [...row.querySelectorAll('.options button')].entries()) {
        const copy = b.cloneNode(true);
        copy.onclick = () => {
          if (r.answers[f.id] !== f.choices[i]) b.click();
          if (index === items.length - 1) {
            dialog.close();
            finish();
            return;
          }
          index++;
          step();
        };
        answers.append(copy);
      }
      const prev = btn(
        'Précédent',
        () => {
          index--;
          step();
        },
        '',
        'left',
      );
      prev.disabled = !index;
      const skip = btn(index === items.length - 1 ? 'Synthèse' : 'Passer', () => {
        if (index === items.length - 1) {
          dialog.close();
          finish();
          return;
        }
        index++;
        step();
      });
      const note = input(r.pointNotes?.[f.id], 'Observation sur ce point…', (v) => {
        r.pointNotes = { ...r.pointNotes, [f.id]: v };
        save(r);
        const line = row.querySelector('.pointNote');
        line.textContent = v;
        line.hidden = !v;
      });
      note.setAttribute('aria-label', 'Observation sur ce point');
      content.replaceChildren(
        block('sectionTitle', el('strong', section), el('span', index + 1 + ' / ' + items.length)),
        meter,
        el('h2', textLabel(f.label)),
        note,
        answers,
        block('pair', prev, skip),
      );
      dialog.scrollTop = 0;
    }
    dialog.onclose = () => dialog.remove();
    step();
    dialog.showModal();
  }
  for (const id of ['left', 'right', 'finishedLeft', 'finishedRight']) {
    const n = $(id);
    const flip = btn('±', () => {
      if (!n.value) {
        n.focus();
        api.notice('Saisis une valeur avant de changer son signe.');
        return;
      }
      n.value = String(-Number(n.value));
      n.dispatchEvent(new Event('input', { bubbles: true }));
    });
    flip.setAttribute(
      'aria-label',
      'Inverser le signe de la mesure ' + (norm(id).includes('left') ? 'gauche' : 'droite'),
    );
    n.after(flip);
    n.parentNode.classList.add('signedField');
  }
  function edit(r) {
    if (view !== 'editor' && !current) previous = view;
    current = r;
    placing = null;
    activate('editor');
    const host = $('editor'),
      isIssue = isNC(r.template),
      indices = [],
      tracked = checks(r);
    host.replaceChildren();
    const back = () => show(previous, 'all', ['forms', 'nc'].includes(previous));
    const preview = block('formState'),
      meter = el('progress'),
      title = el('strong'),
      counter = el('span');
    const next = btn('À suivre', jump, 'primary', 'down');
    const bar = block(
      'editbar',
      tool('Retour', back, 'left'),
      block('grow', title, block('progress', meter, counter)),
      preview,
      next,
    );
    const sections = block('sections'),
      aside = block('aside'),
      nav = block('surface toc', el('h3', 'Dans cette fiche'));
    host.append(bar, block('editLayout', aside, sections));
    aside.append(nav);
    const jumpSelect = el('select');
    jumpSelect.setAttribute('aria-label', 'Aller à une rubrique');
    jumpSelect.append(new Option('Aller à une rubrique…', ''));
    jumpSelect.onchange = () => {
      if (jumpSelect.value) go(indices[Number(jumpSelect.value)].section);
      jumpSelect.value = '';
    };
    sections.append(jumpSelect);
    function go(node) {
      node.scrollIntoView({ block: 'start' });
      node.classList.remove('focusRow');
      void node.offsetWidth;
      node.classList.add('focusRow');
    }
    const fields = new Map();
    function jump() {
      const target = tracked.find((f) => !norm(r.answers[f.id])) || tracked.find((f) => missing(r, f));
      if (target) go(fields.get(target.id));
      else go(conclusion);
    }
    function section(label) {
      const count = el('small'),
        box = block('surface group', block('sectionTitle', el('h2', label), count));
      const b = btn(label, () => go(box), 'link');
      nav.append(b);
      jumpSelect.append(new Option(label, indices.length));
      sections.append(box);
      indices.push({ section: box, count, fields: [] });
      return box;
    }
    const info = section('Identification'),
      grid = block('grid');
    const ref = input(r.ref, 'Repère', (v) => {
      if (v.trim()) {
        r.ref = v.trim();
        update();
      }
    });
    ref.onblur = () => (ref.value = r.ref);
    const loc = input(r.loc, 'Ex. Bât. B, R+1, file 4', (v) => {
      r.loc = v;
      update();
    });
    grid.append(field('Repère', ref), field('Localisation', loc));
    const plan = el('select');
    setOptions(plan, [['', 'Sans plan'], ...plans().map((p) => [p.id, p.name])], r.planId);
    plan.onchange = () => {
      if (r.x != null && !confirm('Changer de plan et retirer le repère actuel ?')) {
        plan.value = r.planId;
        return;
      }
      locate(r, plan.value);
      edit(r);
    };
    const place = btn(
      r.x != null ? 'Déplacer' : 'Placer sur plan',
      () => {
        planId = r.planId || planId;
        scale = 100;
        placing = r;
        activate('plans');
        map();
      },
      '',
      'pin',
    );
    const importPlan = btn('Importer un plan', () => $('import').click(), '', 'upload');
    grid.append(field('Plan associé', plan), plans().length ? place : importPlan);
    info.append(grid);
    const source = records().find((x) => x.id === r.linkedFrom);
    if (isIssue) {
      const action = input(r.assignee, 'Entreprise ou personne', (v) => {
        r.assignee = v;
        update();
      });
      const deadline = input(
        r.deadline,
        '',
        (v) => {
          r.deadline = v;
          update();
        },
        'date',
      );
      grid.append(field('Chargé de la reprise', action), field('Échéance', deadline));
    }
    if (source) info.append(btn('Fiche d’origine · ' + source.ref, () => edit(source), 'link', 'left'));
    let box = grid,
      first = true,
      end = false;
    for (const f of r.template.fields) {
      if (f.type === 'S') {
        if (first && f.id === 'r3' && String(r.templateId).startsWith('xlsx:') && !isIssue) {
          first = false;
          continue;
        }
        first = false;
        box = section(textLabel(f.label));
        continue;
      }
      if (!end && !isIssue && norm(f.label).startsWith('observations')) {
        box = section('Observations et visa');
        end = true;
      }
      const node = makeField(f, r, update);
      if (box === grid && ['MC', 'C', 'TA', 'SIGN', 'RM'].includes(f.type)) box = info;
      box.append(node);
      fields.set(f.id, node);
      if (tracked.includes(f)) indices.at(-1).fields.push(f);
    }
    const rapid = tracked.filter((f) => ['MC', 'C'].includes(f.type) && f.choices.length);
    if (rapid.length && !isIssue) {
      const start = btn('Saisie terrain', () => guided(r, rapid, fields, () => go(conclusion)), '', 'forms');
      sections.prepend(
        block(
          'surface fast',
          block('grow', el('strong', 'Point par point'), el('small', 'Une réponse suffit pour avancer.')),
          start,
        ),
      );
    }
    const evidence = section('Photos');
    const album = block('album');
    function gallery() {
      album.replaceChildren();
      photos(r).forEach((url, i) => {
        const preview = btn('', () => {
          $('lightbox').querySelector('img').src = url;
          $('lightbox').showModal();
        });
        preview.append(thumb(url, 'Photo ' + (i + 1)));
        album.append(
          block(
            'photo',
            preview,
            tool(
              'Retirer la photo',
              () => {
                if (!confirm('Retirer cette photo ?')) return;
                r.photos = photos(r).filter((_, j) => j !== i);
                update();
                gallery();
              },
              'trash',
            ),
          ),
        );
      });
    }
    const choose = el('input');
    choose.type = 'file';
    choose.accept = 'image/*';
    choose.multiple = true;
    choose.hidden = true;
    const photo = btn('Ajouter des photos', () => choose.click(), '', 'camera'),
      msg = el('p', 'Images réduites et enregistrées sur cet appareil.', 'hint');
    choose.onchange = async () => {
      const owner = project();
      photo.disabled = true;
      msg.textContent = 'Préparation des photos…';
      try {
        for (const file of choose.files) {
          const result = await compress(file);
          if (current !== r || project() !== owner) {
            api.notice('Ajout de photo interrompu. Rouvre la fiche.');
            break;
          }
          r.photos = [...photos(r), result];
          update();
          gallery();
        }
      } catch {
        api.notice('Image illisible. Essaie une photo JPEG ou PNG.');
      } finally {
        choose.value = '';
        photo.disabled = false;
        msg.textContent = count(photos(r).length, 'photo') + ' sur cet appareil.';
      }
    };
    gallery();
    evidence.append(album, choose, photo, msg);
    const conclusion = section(isIssue ? 'Suivi' : 'Décision et suivi');
    const result = block('decision');
    conclusion.append(result);
    let link;
    if (!isIssue) {
      const v = el('select');
      setOptions(
        v,
        [
          ['', 'Évaluation automatique'],
          ['ok', 'Valider les choix neutres'],
          ['bad', 'Déclarer non conforme'],
        ],
        r.validation,
      );
      v.onchange = () => {
        r.validation = v.value;
        update();
      };
      conclusion.append(
        field('Décision technique complémentaire', v),
        el('p', 'Un point non conforme ou incomplet reste signalé après validation.', 'hint'),
      );
      const related = records().find((x) => x.linkedFrom === r.id && isNC(x.template));
      link = btn(
        related ? 'Consulter la NC · ' + related.ref : 'Ouvrir une non-conformité',
        () => {
          if (related) return edit(related);
          const question = r.template.fields.find(
            (f) => norm(f.label).startsWith('ouverture') && f.choices.includes('Oui'),
          );
          if (question) r.answers[question.id] = 'Oui';
          save(r);
          const child = draft(nc(), r.planId, r);
          save(child);
          edit(child);
        },
        '',
        'nc',
      );
      link.disabled = !related && !nc();
      conclusion.append(link);
    }
    const done = btn(
      'Terminer la saisie',
      () => {
        save(r);
        back();
      },
      'primary',
      'check',
    );
    const again = btn(
      'Nouvelle fiche du même type',
      () => {
        save(r);
        edit(draft(templates().find((t) => t.id === r.templateId) || r.template, r.planId));
      },
      '',
      'plus',
    );
    const remove = btn(
      'Supprimer',
      () => {
        if (records().some((x) => x.linkedFrom === r.id)) {
          api.notice('Supprime d’abord la non-conformité liée.');
          return;
        }
        if (!confirm('Supprimer la fiche ' + r.ref + ' et ses photos ?')) return;
        project().controls = records().filter((x) => x !== r);
        api.save();
        back();
      },
      'danger',
      'trash',
    );
    const print = btn(
      'Imprimer / PDF',
      () => printRows([{ r, s: evaluateRecord(r).status, title: name(r.template), kind: 'forms' }]),
      '',
      'print',
    );
    conclusion.append(block('bar finish', done, again), block('bar', print, remove));
    const stateHint = el('p', null, 'hint');
    aside.append(
      block(
        'surface note',
        stateHint,
        btn('Photos', () => go(evidence), 'link', 'camera'),
        btn('Fin de fiche', () => go(conclusion), 'link', 'arrow'),
      ),
    );
    function paint() {
      const s = evaluateRecord(r).status,
        p = progress(r),
        todo = tracked.filter((f) => missing(r, f));
      title.textContent = name(r.template) + ' · ' + r.ref;
      meter.max = p.total || 1;
      meter.value = p.done;
      counter.textContent = p.done + '/' + p.total;
      meter.setAttribute('aria-label', tracked.length ? 'Points renseignés' : 'Champs renseignés');
      preview.replaceChildren(status(s));
      result.replaceChildren(
        status(s),
        el(
          'p',
          todo.length
            ? count(todo.length, 'point') + ' à renseigner ou à vérifier.'
            : 'Vérifie les réponses et le visa avant diffusion.',
        ),
      );
      next.lastChild.textContent = todo.length ? 'Point suivant' : 'Synthèse';
      next.title = todo.length ? 'Aller au premier point restant' : 'Décision et suivi';
      remove.hidden = !activeRecord(r);
      stateHint.textContent = activeRecord(r)
        ? 'Sauvegarde automatique sur cet appareil.'
        : 'La première saisie crée la fiche.';
      for (const g of indices)
        g.count.textContent = g.fields.length
          ? g.fields.filter((f) => !missing(r, f)).length + ' / ' + g.fields.length
          : '';
    }
    function update() {
      save(r);
      paint();
    }
    paint();
  }
  function makeField(f, r, update) {
    const label = textLabel(f.label) + (f.required ? ' *' : '');
    if (f.type === 'RM') return el('p', label, 'hint');
    if (f.type === 'SIGN') return block('sign', el('strong', label), signature(f, r, update));
    if (['MC', 'C'].includes(f.type)) {
      const group = block('options');
      group.setAttribute('aria-label', label);
      group.setAttribute('role', 'group');
      const options = f.choices.map((value) => {
        const v = norm(value),
          key = v === 'conforme' ? 'ok' : v === 'non conforme' ? 'bad' : '';
        const b = btn(
          v === 'so' ? 'S.O.' : v === 'non conforme' ? 'Non conforme' : value,
          () => {
            r.answers[f.id] = r.answers[f.id] === value ? '' : value;
            paint();
            update();
          },
          key,
          key === 'ok' ? 'check' : key === 'bad' ? 'close' : '',
        );
        if (v === 'so') {
          b.title = 'Sans objet';
          b.setAttribute('aria-label', 'Sans objet');
        }
        group.append(b);
        return [value, b];
      });
      function paint() {
        for (const [v, b] of options) b.setAttribute('aria-pressed', String(r.answers[f.id] === v));
      }
      const note = el('small', r.pointNotes?.[f.id], 'pointNote');
      note.hidden = !note.textContent;
      paint();
      return block('choice', el('strong', label), group, note);
    }
    const type = { D: 'date', DT: 'datetime-local', N: 'number', B: 'checkbox' }[f.type] || 'text';
    const value = r.answers[f.id] ?? '';
    const onChange = (v) => {
      r.answers[f.id] = v;
      update();
    };
    let node;
    if (f.type === 'TA' || /observation|description|decrire|consigne/.test(norm(label))) {
      node = el('textarea');
      node.rows = 2;
      node.value = value;
      node.oninput = () => onChange(node.value);
    } else {
      node = input(value, '', onChange, type);
      if (type === 'checkbox') {
        node.checked = value === 'Oui';
        node.oninput = () => onChange(node.checked ? 'Oui' : 'Non');
      }
      if (type === 'number') {
        node.step = 'any';
        node.inputMode = 'decimal';
      }
    }
    return field(label, node);
  }
  function signature(f, r, update) {
    const c = el('canvas');
    c.width = 800;
    c.height = 200;
    c.setAttribute('aria-label', 'Signature manuscrite');
    const ctx = c.getContext('2d');
    let drawing = false,
      dirty = false;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#222';
    const old = r.answers[f.id];
    if (validPhoto(old)) {
      const im = new Image();
      im.onload = () => {
        if (!dirty) ctx.drawImage(im, 0, 0, c.width, c.height);
      };
      im.src = old;
    }
    const pos = (e) => {
      const b = c.getBoundingClientRect();
      return [((e.clientX - b.left) * c.width) / b.width, ((e.clientY - b.top) * c.height) / b.height];
    };
    c.onpointerdown = (e) => {
      if (!e.isPrimary) return;
      c.setPointerCapture(e.pointerId);
      dirty = drawing = true;
      ctx.beginPath();
      const [x, y] = pos(e);
      ctx.moveTo(x, y);
      ctx.lineTo(x + 0.1, y + 0.1);
      ctx.stroke();
    };
    c.onpointermove = (e) => {
      if (drawing && e.isPrimary) {
        ctx.lineTo(...pos(e));
        ctx.stroke();
      }
    };
    c.onpointerup =
      c.onpointercancel =
      c.onlostpointercapture =
        () => {
          if (drawing) {
            drawing = false;
            r.answers[f.id] = c.toDataURL();
            update();
          }
        };
    return block(
      'signature',
      c,
      btn(
        'Effacer la signature',
        () => {
          dirty = true;
          ctx.clearRect(0, 0, c.width, c.height);
          r.answers[f.id] = '';
          update();
        },
        'link',
      ),
    );
  }
  async function compress(file) {
    const url = URL.createObjectURL(file);
    try {
      const im = thumb(url, '');
      await im.decode();
      const factor = Math.min(1, 1440 / Math.max(im.naturalHeight, im.naturalWidth)),
        c = el('canvas');
      c.width = Math.max(1, Math.round(im.naturalWidth * factor));
      c.height = Math.max(1, Math.round(im.naturalHeight * factor));
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(im, 0, 0, c.width, c.height);
      const result = c.toDataURL('image/jpeg', 0.78);
      if (!validPhoto(result)) throw Error();
      return result;
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  async function printRows(rows) {
    const area = $('qualityPrint');
    area.replaceChildren();
    for (const { r, s, title, kind } of rows) {
      const plan = findPlan(r.planId);
      const page = el('article');
      page.append(
        el('h1', 'GCC  /  ' + title + ' · ' + r.ref),
        el('p', [project().project, plan?.name, r.loc, date(r.updated)].filter(Boolean).join(' · ')),
        status(s),
      );
      const line = (label, value) =>
        page.append(
          block(
            'printRow',
            el('strong', label),
            value instanceof HTMLElement ? value : el('span', value || '—'),
          ),
        );
      if (kind === 'thresholds') {
        const v = api.threshold(r);
        line('Résultat technique', labels[v.technicalStatus]);
        line('Accepté sans reprise', v.acceptedWithoutRepair ? 'Oui' : 'Non');
        line('Écart gauche / droite (mm)', [v.left ?? '—', v.right ?? '—'].join(' / '));
        line('Écart transversal (mm)', String(v.transverse ?? '—'));
        line('Pente (%)', v.pct == null ? '—' : v.pct.toFixed(2));
        line('Observations', r.note);
        line('Consignes', r.treatmentNote);
      } else {
        if (r.assignee) line('Chargé de la reprise', r.assignee);
        if (r.deadline) line('Échéance', r.deadline);
        if (r.linkedFrom) line('Fiche d’origine', records().find((x) => x.id === r.linkedFrom)?.ref);
        for (const f of r.template.fields) {
          if (
            f.type === 'S' &&
            f.id === 'r3' &&
            String(r.templateId).startsWith('xlsx:') &&
            !isNC(r.template)
          )
            continue;
          if (f.type === 'S') {
            page.append(el('h2', textLabel(f.label)));
            continue;
          }
          if (f.type === 'RM') {
            page.append(el('p', f.label));
            continue;
          }
          const v = r.answers[f.id];
          line(
            textLabel(f.label),
            f.type === 'SIGN' ? (validPhoto(v) ? thumb(v, 'Signature') : 'Non signée') : v,
          );
          if (r.pointNotes?.[f.id]) line('Observation', r.pointNotes[f.id]);
        }
        if (r.validation)
          line(
            'Décision complémentaire',
            r.validation === 'bad' ? 'Non conforme' : 'Validation des choix neutres',
          );
        page.append(block('printPhotos', ...photos(r).map((url) => thumb(url, 'Photo'))));
      }
      if (plan && r.x != null) {
        const pin = el('b', '+', 'printPin');
        pin.style.left = r.x * 100 + '%';
        pin.style.top = r.y * 100 + '%';
        page.append(block('printPlan', thumb(plan.image, plan.name), pin));
      }
      area.append(page);
    }
    await Promise.all([...area.querySelectorAll('img')].map((im) => im.decode().catch(() => {})));
    document.body.classList.add('printing');
    window.print();
  }
  window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing');
    $('qualityPrint').replaceChildren();
  });
  return {
    show,
    refresh,
    summary,
    reset() {
      planId = '';
      scale = 100;
      show('dashboard');
    },
    imported(id) {
      planId = id;
      scale = 100;
      if (view === 'thresholds') return;
      if (view === 'editor') {
        placing = current;
        activate('plans');
        map();
      } else if (view === 'plans') map();
      else show('plans');
    },
  };
}
