// Run with the same local server and Playwright installation as terrain.mjs.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
try {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    locale: 'fr-FR',
  });
  const page = await ctx.newPage(),
    errors = [];
  page.setDefaultTimeout(8000);
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('dialog', (d) => d.accept());
  await page.goto(process.env.TEST_URL || 'http://127.0.0.1:8241/');
  await page.getByText('Accès hors connexion prêt').waitFor();
  const fixture = await page.evaluate(async () => {
    const { createRecord } = await import('./v2/engine.js?v=2.1');
    const { builtinTemplates } = await import('./v2/gcc-templates.js?v=2.1');
    const image = document.createElement('canvas').toDataURL();
    const project = 'Chantier fictif';
    const controls = builtinTemplates.map((t, i) => {
      const r = createRecord(t, { ref: 'AC-' + i, project, planId: 'p', x: 0.5, y: 0.5 }, 'f' + i);
      for (const f of t.fields) if (f.choices.length) r.answers[f.id] = f.choices[0];
      return r;
    });
    const wall = controls.find((r) => r.template.name === 'Voiles');
    wall.answers.r10 = 'Non Conforme';
    wall.pointNotes = { r10: 'Aplomb à vérifier' };
    wall.photos = [image];
    wall.answers.r40 = image;
    const nc = controls.find((r) => r.template.name === 'Non Conformité');
    nc.linkedFrom = wall.id;
    nc.assignee = 'Entreprise de test';
    nc.answers.r7 = nc.answers.r15 = 'Non';
    nc.answers.r12 = 'Recontrôle en attente';
    controls[0].pointNotes = { r7: 'Observation très longue. '.repeat(400) + 'FIN_DU_TEXTE' };
    const r = {
      id: 'a',
      ref: 'S-1',
      x: 0.25,
      y: 0.42,
      planId: 'p',
      altMode: 'relative',
      left: '8',
      right: '-5',
      transverse: '13',
      slope: 'out',
      drop: '10',
      depth: '1000',
    };
    return {
      version: 1,
      project,
      controls,
      plans: [{ id: 'p', name: 'Plan de test', image }],
      criteria: { low: '5', high: '5', lateral: '6', flatness: '3', minSlope: '1.5', slopePolicy: 'numeric' },
      points: [
        r,
        {
          ...r,
          id: 'b',
          ref: 'S-2',
          slope: 'in',
          treatment: 'none',
          transverseMethod: 'rule',
          tolFlatness: '5',
        },
        { ...r, id: 'c', ref: 'S-3', right: '', left: '', slope: '', transverse: '' },
      ],
    };
  });
  await page
    .locator('#restoreFile')
    .setInputFiles({
      name: 'test.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(fixture)),
    });
  await page.locator('#recent .record').first().waitFor();
  await ctx.setOffline(true);
  await page.reload();
  const click = (s) => page.locator(s).first().click();
  const pdf = async (selector) => {
    const [file] = await Promise.all([page.waitForEvent('download'), click(selector)]);
    const raw = (await readFile(await file.path())).toString('latin1');
    assert(raw.startsWith('%PDF-1.4'));
    assert(raw.includes('/Subtype /Link'));
    return [...raw.matchAll(/<([0-9a-f]+)> Tj/g)]
      .map(([, s]) => Buffer.from(s, 'hex').toString('latin1'))
      .join(' ');
  };
  await click('[data-tab=forms]');
  const all = await pdf('#printAll');
  for (const s of [
    'FIN_DU_TEXTE',
    'Aplomb',
    'Entreprise de test',
    '3 mm trop haut',
    'Contre-pente',
    'S-3',
    'Non conforme',
    'Sous règle',
    '8 mm en excès',
    '0,5 point',
    'Photo 1 sur 1',
  ])
    assert(all.includes(s), s);
  for (const r of fixture.controls) assert(all.includes(r.ref));
  await click('[data-tab=thresholds]');
  await click('#pdf');
  await page.selectOption('#pdfFilter', 'bad');
  const bad = await pdf('#pdfGenerate');
  assert(bad.includes('S-1') && bad.includes('S-2') && !bad.includes('S-3'));
  await page.selectOption('#pdfFilter', 'repair');
  const repair = await pdf('#pdfGenerate');
  assert(repair.includes('S-1') && !repair.includes('S-2'));
  await page.selectOption('#pdfFilter', 'partial');
  const partial = await pdf('#pdfGenerate');
  assert(partial.includes('S-3') && !partial.includes('S-1'));
  assert.deepEqual(errors, []);
  console.log('Rapports hors ligne, modèles GCC, textes longs, seuils et filtres validés');
} finally {
  await browser.close();
}
