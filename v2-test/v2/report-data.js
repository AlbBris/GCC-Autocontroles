// Map stored inputs to report rows. Never replace measurements with their verdict.
import { evaluateRecord, isNC, labels } from './engine.js?v=2.1';
export const norm = (v) =>
  String(v ?? '')
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
export const filled = (v) => v != null && String(v).trim() !== '';
export const num = (v) => filled(v) && Number.isFinite(Number(v));
export const fmt = (v, d = 3) =>
  num(v) ? Number(v).toLocaleString('fr-FR', { maximumFractionDigits: d }) : '—';
export const unit = (v, u = 'mm') => (num(v) ? fmt(v) + ' ' + u : '—');
export const signed = (v, u = 'mm') => (num(v) ? (Number(v) > 0 ? '+' : '') + unit(v, u) : '—');
export const ngf = (v) => (num(v) ? Number(v).toFixed(3).replace('.', ',') + ' m NGF' : '—');
export const stamp = (v) =>
  !v
    ? '—'
    : isNaN(Date.parse(v))
      ? String(v)
      : new Date(v).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
export const day = (v) => (/^\d{4}-\d\d-\d\d$/.test(v) ? v.split('-').reverse().join('/') : v);
export const join = (...xs) => xs.filter(filled).join('  ·  ');
export const verdict = (v) => (v === true ? 'ok' : v === false ? 'bad' : 'partial');
export const titleFor = (t) =>
  ({
    'Dalle Portée': 'Dalle portée',
    'dallage terre plein': 'Dallage terre-plein',
    'ELEMENTS PREFAS': 'Éléments préfabriqués',
    'Non Conformité': 'Non-conformité',
  })[t.name] || t.name;
const terms = {
  'nom du chantier': 'Chantier',
  'n° de logrines': 'N° de longrine',
  amature: 'Armature',
  "description de l'anomaile": 'Description de l’anomalie',
  'la conformite est-elle corrige ?': 'Non-conformité corrigée ?',
  'la mise en conformite est elle possible ?': 'Mise en conformité possible ?',
  'traitement de la non-conformite': 'Traitement de la non-conformité',
  'actions correctives proposees': 'Actions correctives proposées',
  "type d'element": 'Type d’élément',
  'observations eventuelles': 'Observations',
  beton: 'Béton',
  securite: 'Sécurité',
  'etat du reseau': 'État du réseau',
  'preparation plateforme': 'Préparation de la plateforme',
  reception: 'Réception',
  'reception a la livraison': 'Réception à la livraison',
  reservations: 'Réservations',
  'reservations cet': 'Réservations CET',
  'reservations mannequin': 'Réservations mannequin',
  'etalement au cone': 'Étalement au cône',
  'etat de surface apres coulage': 'État de surface après coulage',
  'localisation du reseaux ( file)': 'Localisation du réseau (file)',
  'localisation du voile (files)': 'Localisation du voile (files)',
  "plans d'etaiement n°": 'Plans d’étaiement n°',
  'armature de liaisons': 'Armatures de liaison',
  'si non conformite': 'Dimensions en cas de non-conformité',
  'n° du premur': 'N° du prémur',
  "n° de l'element": 'N° de l’élément',
};
const label = (s) => terms[norm(s)] || (s === s.toUpperCase() ? s.charAt(0) + s.slice(1).toLowerCase() : s);
const read = (r, re) => {
  const f = r.template.fields.find((x) => re.test(norm(x.label)) && x.type !== 'S');
  return f ? r.answers[f.id] : '';
};
function points(r) {
  let group = 'Identification',
    index = 0;
  const fields = [];
  for (const f of r.template.fields) {
    if (f.type === 'S') {
      if (f.id === 'r3' && String(r.templateId).startsWith('xlsx:') && !isNC(r.template)) continue;
      group = label(f.label);
      continue;
    }
    const raw = r.answers[f.id],
      value = norm(raw),
      note = r.pointNotes?.[f.id],
      choice = ['MC', 'C'].includes(f.type);
    if (norm(f.label).startsWith('observations eventuelles')) group = 'Observations et visa';
    const tested = !isNC(r.template) && choice && !norm(f.label).startsWith('ouverture');
    const mismatch = tested && filled(f.expected) && filled(raw) && norm(f.expected) !== value;
    let state = 'neutral';
    if (tested) {
      if (mismatch || value === 'non conforme') state = 'bad';
      else if (!value || value === 'non realise') state = 'partial';
      else if (['so', 's.o.', 'sans objet'].includes(value)) state = 'skip';
      else if (value === 'conforme' || filled(f.expected)) state = 'ok';
      else state = 'review';
    } else if (f.required && !value) state = 'partial';
    const display =
      f.type === 'D'
        ? day(raw)
        : f.type === 'DT' && raw
          ? stamp(raw)
          : state === 'skip'
            ? 'Sans objet'
            : value === 'non conforme'
              ? 'Non conforme'
              : raw;
    fields.push({
      f,
      group,
      label: label(f.label),
      raw,
      display,
      note,
      state,
      tested,
      n: tested ? ++index : 0,
    });
  }
  return fields;
}
export function formData(r, records) {
  const nc = isNC(r.template),
    fields = points(r),
    state = evaluateRecord(r).status;
  const checks = fields.filter((x) => x.tested);
  const issues = fields.filter((x) => x.state === 'bad'),
    pending = fields.filter((x) => x.state === 'partial');
  const parent = records.find((x) => x.id === r.linkedFrom),
    links = records.filter((x) => x.linkedFrom === r.id && isNC(x.template));
  const describe = (x) => read(x, /description|decrire l.anomalie/);
  const work = (x) => read(x, /action corrective/);
  const detail = issues.map((x) => join(x.group, x.label)).join(' / ');
  const finding = nc
    ? describe(r) || 'Anomalie à décrire'
    : detail ||
      (r.validation === 'bad'
        ? 'Non-conformité déclarée manuellement'
        : pending.length
          ? pending.length + ' point(s) à compléter'
          : state === 'review'
            ? 'Décision complémentaire attendue'
            : 'Aucun écart déclaré');
  const action = nc
    ? work(r)
    : links
        .map((x) => join(x.ref, labels[evaluateRecord(x).status], work(x), x.assignee, day(x.deadline)))
        .join('\n');
  return {
    r,
    title: titleFor(r.template),
    kind: nc ? 'nc' : 'form',
    state,
    fields,
    checks,
    issues,
    pending,
    parent,
    links,
    action,
    finding,
    describe,
    work,
    controller: read(r, /^responsable$/),
    date: day(read(r, /^date$/)),
  };
}
const direction = {
  out: 'Vers l’extérieur',
  in: 'Contre-pente',
  none: 'Pente absente',
  na: 'Non applicable',
};
function delta(v, u = 'mm') {
  const a = Math.abs(v);
  return (a > 0 && a < 0.001 ? '< 0,001' : fmt(a)) + ' ' + u;
}
export function thresholdData(r, t) {
  const { result: v, criteria: c, treatment, treatmentState } = t;
  const rule = v.transverseMethod === 'rule',
    limit = rule ? c.flatness : c.lateral;
  const low = num(c.low) && +c.low >= 0 ? -Number(c.low) : null,
    high = num(c.high) && +c.high >= 0 ? Number(c.high) : null;
  const interval = [
    num(low) ? 'min. ' + signed(low) : 'min. non défini',
    num(high) ? 'max. ' + signed(high) : 'max. non défini',
  ].join(' / ');
  function edge(side, val, pass) {
    const gap =
      num(val) && num(low) && val < low
        ? delta(low - val) + ' trop bas'
        : num(val) && num(high) && val > high
          ? delta(val - high) + ' trop haut'
          : '';
    return { label: side, value: signed(val), target: interval, pass, gap };
  }
  const trans = {
    label: rule ? 'Sous règle' : 'Bord à bord',
    value: unit(v.transverse),
    target: num(limit) ? 'Max. ' + unit(limit) : 'Maximum non défini',
    pass: v.lateral,
    gap: v.lateral === false ? delta(v.transverse - limit) + ' en excès' : '',
  };
  const visual = c.slopePolicy === 'visual',
    d = direction[r.slope] || 'Sens non saisi';
  const slope = {
    label: 'Pente',
    value: join(d, num(v.pct) ? signed(v.pct, '%') : ''),
    target:
      r.slope === 'na'
        ? 'Justification requise'
        : visual
          ? 'Sens extérieur'
          : 'Vers l’extérieur' +
            (num(c.minSlope) ? ', min. ' + unit(c.minSlope, '%') : ' · minimum non défini'),
    pass: v.slope,
    gap: '',
  };
  if (v.slope === false) {
    slope.gap =
      r.slope === 'in' ? 'Sens inversé' : r.slope === 'none' ? 'Pente absente' : 'Pente insuffisante';
    if (!visual && num(c.minSlope) && num(v.pct) && v.pct < c.minSlope)
      slope.gap +=
        (r.slope === 'out' ? ' de ' : ' · déficit de ') +
        delta(c.minSlope - v.pct, c.minSlope - v.pct >= 2 ? 'points' : 'point');
  }
  const checks = [
    edge('Bord gauche', v.left, v.altitudeLeft),
    edge('Bord droit', v.right, v.altitudeRight),
    trans,
    slope,
  ];
  const issues = checks.filter((q) => q.pass === false),
    pending = checks.filter((q) => q.pass == null);
  const finding =
    issues
      .map((x) => (x.label === 'Pente' && x.gap.startsWith('Pente') ? x.gap : x.label + ' : ' + x.gap))
      .join(' / ') ||
    (pending.length
      ? 'À préciser · ' + pending.map((x) => x.label).join(', ')
      : 'Mesures conformes aux critères saisis');
  const action = join(
    r.treatment ? treatment : v.technicalStatus === 'bad' ? 'Traitement à définir' : '',
    r.treatmentStatus && !v.acceptedWithoutRepair ? treatmentState : '',
    r.treatmentNote,
  );
  return {
    r,
    title: 'Seuil',
    kind: 'threshold',
    state: v.technicalStatus,
    v,
    c,
    checks,
    issues,
    pending,
    low,
    high,
    treatment,
    treatmentState,
    action,
    finding,
  };
}
export function prepare(project, rows, threshold) {
  return rows.map(({ r }, i) => {
    const data = r.template ? formData(r, project.controls) : thresholdData(r, threshold(r));
    const plan = project.plans.find((p) => p.id === r.planId);
    return { ...data, plan, no: i + 1 };
  });
}
export { labels };
