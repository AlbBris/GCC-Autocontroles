// npm install --no-save playwright && npx playwright install chromium
// Dans v2-test, servir le dossier avec python3 -m http.server 8241
// Puis lancer node tests/terrain.mjs depuis le même dossier.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const url = process.env.TEST_URL || 'http://127.0.0.1:8241/';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
try {
  for (const width of [320, 390, 768, 1280]) {
    const context = await browser.newContext({
      viewport: { width, height: 850 },
      hasTouch: width < 1000,
      isMobile: width < 1000,
      locale: 'fr-FR',
    });
    const page = await context.newPage(),
      errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.setDefaultTimeout(7000);
    const el = (s) => page.locator(s).first();
    const click = (s) => el(s).click();
    const fit = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    await page.goto(url);
    await page.getByText('Accès hors connexion prêt').waitFor();
    assert(await fit());
    await click('#create');
    assert.equal(await page.locator('#catalog .link').count(), 14);
    await click('#library .close');
    await click('.shortcut');
    assert(await fit());
    await click('.fast button');
    await el('.guided input').fill('Revoir implantation');
    await click('.guided .bad');
    await click('.guided .ok');
    await click('.guided .modalTitle button');
    assert.equal(await el('.formState').innerText(), 'Non conforme');
    await el('#editor input[type=file]').setInputFiles('assets/logo-gcc-autocontroles.png');
    await el('.photo img').waitFor();
    await el('.signature canvas').click();
    await page.getByText('Ouvrir une non-conformité').click();
    assert((await el('#editor textarea').inputValue()).includes('Revoir implantation'));
    await click('[data-tab=nc]');
    assert.equal(await page.locator('#results .record').count(), 2);
    await click('[data-tab=plans]');
    await el('#files').setInputFiles('assets/logo-gcc-autocontroles.png');
    await page.getByText('Placer une fiche', { exact: true }).click();
    await page.locator('#catalog .link').filter({ hasText: 'Plancher' }).click();
    await click('#mapContent .sheet');
    await click('[data-tab=plans]');
    await page.getByRole('button',{name:'Seuils du plan'}).click();
    await click('#add');
    await click('#sheet');
    await el('#loc').fill('R+1');
    assert(await fit());
    await page.getByText('Enregistré sur cet appareil', { exact: true }).waitFor();
    await context.setOffline(true);
    await page.reload();
    await el('#recent .record').waitFor();
    assert.equal(await page.locator('#recent .record').count(), 4);
    await click('[data-tab=thresholds]');
    await click('#pdf');
    const [pdf] = await Promise.all([page.waitForEvent('download'), click('#pdfGenerate')]);
    assert.match(pdf.suggestedFilename(), /\.pdf$/);
    assert.deepEqual(errors, []);
    console.log('Validé', width);
    await context.close();
  }
} finally {
  await browser.close();
}
