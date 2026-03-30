import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { JSDOM } from 'jsdom';

async function setupDom() {
  const html = await fs.readFile(new URL('./../index.html', import.meta.url), 'utf8');
  const dom = new JSDOM(html, {
    url: 'http://127.0.0.1:4173/',
    pretendToBeVisual: true,
  });

  const { window } = dom;
  Object.defineProperty(window.navigator, 'language', { value: 'ko-KR', configurable: true });
  window.navigator.clipboard = {
    writes: [],
    async writeText(text) {
      this.writes.push(text);
    },
  };
  if (!window.HTMLDialogElement.prototype.showModal) {
    window.HTMLDialogElement.prototype.showModal = function showModal() {
      this.setAttribute('open', 'true');
    };
  }
  if (!window.HTMLDialogElement.prototype.close) {
    window.HTMLDialogElement.prototype.close = function close() {
      this.removeAttribute('open');
    };
  }

  globalThis.window = window;
  globalThis.document = window.document;
  Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true });
  globalThis.localStorage = window.localStorage;
  globalThis.HTMLElement = window.HTMLElement;
  globalThis.HTMLDialogElement = window.HTMLDialogElement;
  globalThis.CustomEvent = window.CustomEvent;
  globalThis.Event = window.Event;
  globalThis.FormData = window.FormData;
  globalThis.Node = window.Node;

  return dom;
}

test('QuoteWorkbench verifies one complete comparison flow with persistence', async () => {
  const dom = await setupDom();
  const { mountApp } = await import(new URL('./../app.js', import.meta.url));
  const app = mountApp({ window: dom.window, document: dom.window.document, storage: dom.window.localStorage, browserLocale: 'ko-KR' });

  const localeButtons = [...dom.window.document.querySelectorAll('.locale-btn')];
  assert.equal(localeButtons.find((button) => button.dataset.locale === 'ko')?.classList.contains('active'), true);

  dom.window.document.getElementById('load-sample-btn').click();
  assert.equal(dom.window.document.querySelectorAll('tbody tr').length, 4);
  assert.match(dom.window.document.getElementById('summary-card').textContent, /Shortlist|추천/);

  const qualityPreset = dom.window.document.querySelector('[data-preset="quality"]');
  qualityPreset.click();
  assert.match(dom.window.document.getElementById('preset-pill').textContent, /품질보증형/);

  const selectedVendor = dom.window.document.querySelector('input[name="selected-vendor"][value="delta-works"]');
  selectedVendor.click();
  selectedVendor.dispatchEvent(new dom.window.Event('change', { bubbles: true }));

  const customNote = dom.window.document.getElementById('custom-note');
  customNote.value = 'QC 문서와 SLA를 반드시 잠그기';
  customNote.dispatchEvent(new dom.window.Event('input', { bubbles: true }));

  const shortlistNote = dom.window.document.getElementById('shortlist-note');
  shortlistNote.value = '품질 중심 시나리오에서 Delta Works를 shortlist로 저장';
  shortlistNote.dispatchEvent(new dom.window.Event('input', { bubbles: true }));

  dom.window.document.getElementById('save-shortlist-btn').click();
  const stored = JSON.parse(dom.window.localStorage.getItem('quoteworkbench.v1'));
  assert.equal(stored.shortlist.vendorId, 'delta-works');
  assert.equal(stored.ui.customNote, 'QC 문서와 SLA를 반드시 잠그기');

  dom.window.document.getElementById('copy-summary-btn').click();
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.equal(dom.window.navigator.clipboard.writes.length, 1);
  assert.match(dom.window.navigator.clipboard.writes[0], /Delta Works/);

  const enButton = localeButtons.find((button) => button.dataset.locale === 'en');
  enButton.click();
  assert.equal(app.getState().locale, 'en');
  assert.match(dom.window.document.getElementById('hero-title').textContent, /Turn scattered quote PDFs/);

  const summaryText = dom.window.document.querySelector('.copy-block').textContent;
  assert.match(summaryText, /QuoteWorkbench/);
  assert.match(summaryText, /Saved at|저장 시각/);

  dom.window.close();
});
