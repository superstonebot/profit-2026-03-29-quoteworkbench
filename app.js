import {
  PRESETS,
  WEIGHT_FIELDS,
  CURRENCIES,
  translations,
  createSampleState,
  loadState,
  saveState,
  applyPreset,
  resetWorkspace,
  scoreQuotes,
  getRecommendation,
  getSummaryReasons,
  buildNegotiationPlan,
  summarizeHistory,
  formatCurrency,
  formatDate,
  createSummaryCard,
  createQuoteId,
  upsertQuote,
} from './core.js';

export function mountApp(options = {}) {
  const documentRef = options.document || document;
  const windowRef = options.window || window;
  const storage = options.storage || windowRef.localStorage;
  const browserLocale = options.browserLocale || windowRef.navigator?.language || 'en';

  let state = loadState(storage, browserLocale);
  let activeToastTimer = null;

  const elements = {
    eyebrow: documentRef.getElementById('eyebrow'),
    appTitle: documentRef.getElementById('app-title'),
    appSubtitle: documentRef.getElementById('app-subtitle'),
    heroKicker: documentRef.getElementById('hero-kicker'),
    heroTitle: documentRef.getElementById('hero-title'),
    heroDescription: documentRef.getElementById('hero-description'),
    loadSampleBtn: documentRef.getElementById('load-sample-btn'),
    resetBtn: documentRef.getElementById('reset-btn'),
    localeButtons: [...documentRef.querySelectorAll('.locale-btn')],
    statusCard: documentRef.getElementById('status-card'),
    settingsKicker: documentRef.getElementById('settings-kicker'),
    settingsTitle: documentRef.getElementById('settings-title'),
    presetPill: documentRef.getElementById('preset-pill'),
    presetGrid: documentRef.getElementById('preset-grid'),
    weightGrid: documentRef.getElementById('weight-grid'),
    currencyLabel: documentRef.getElementById('currency-label'),
    currencySelect: documentRef.getElementById('currency-select'),
    freshnessLabel: documentRef.getElementById('freshness-label'),
    freshnessInput: documentRef.getElementById('freshness-window-input'),
    settingsHelp: documentRef.getElementById('settings-help'),
    matrixKicker: documentRef.getElementById('matrix-kicker'),
    matrixTitle: documentRef.getElementById('matrix-title'),
    matrixContent: documentRef.getElementById('matrix-content'),
    addQuoteBtn: documentRef.getElementById('add-quote-btn'),
    summaryCard: documentRef.getElementById('summary-card'),
    notesCard: documentRef.getElementById('notes-card'),
    ledgerCard: documentRef.getElementById('ledger-card'),
    quoteDialog: documentRef.getElementById('quote-dialog'),
    quoteForm: documentRef.getElementById('quote-form'),
    closeDialogBtn: documentRef.getElementById('close-dialog-btn'),
    cancelDialogBtn: documentRef.getElementById('cancel-dialog-btn'),
    dialogKicker: documentRef.getElementById('dialog-kicker'),
    dialogTitle: documentRef.getElementById('dialog-title'),
    formVendorLabel: documentRef.getElementById('form-vendor-label'),
    formCategoryLabel: documentRef.getElementById('form-category-label'),
    formPriceLabel: documentRef.getElementById('form-price-label'),
    formLeadLabel: documentRef.getElementById('form-lead-label'),
    formQualityLabel: documentRef.getElementById('form-quality-label'),
    formRiskLabel: documentRef.getElementById('form-risk-label'),
    formUpdatedLabel: documentRef.getElementById('form-updated-label'),
    formValidLabel: documentRef.getElementById('form-valid-label'),
    formNotesLabel: documentRef.getElementById('form-notes-label'),
    formError: documentRef.getElementById('form-error'),
    saveQuoteBtn: documentRef.getElementById('save-quote-btn'),
  };

  function text() {
    return translations[state.locale];
  }

  function persist() {
    saveState(storage, state);
  }

  function setToast(message) {
    state.ui.toast = message;
    if (activeToastTimer) {
      windowRef.clearTimeout(activeToastTimer);
    }
    activeToastTimer = windowRef.setTimeout(() => {
      state.ui.toast = '';
      render();
    }, 2200);
  }

  function openDialog() {
    elements.formError.textContent = '';
    elements.quoteForm.reset();
    elements.quoteForm.vendor.focus?.();
    const defaults = {
      updatedAt: new Date().toISOString().slice(0, 10),
      validUntil: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
      quality: 80,
      risk: 25,
      leadTimeDays: 14,
    };
    Object.entries(defaults).forEach(([key, value]) => {
      if (elements.quoteForm[key]) {
        elements.quoteForm[key].value = value;
      }
    });
    if (typeof elements.quoteDialog.showModal === 'function') {
      elements.quoteDialog.showModal();
    } else {
      elements.quoteDialog.setAttribute('open', 'true');
    }
  }

  function closeDialog() {
    if (typeof elements.quoteDialog.close === 'function') {
      elements.quoteDialog.close();
    } else {
      elements.quoteDialog.removeAttribute('open');
    }
  }

  function loadSample() {
    const sample = createSampleState();
    state.quotes = sample.quotes;
    state.history = sample.history;
    state.ui.selectedVendorId = sample.quotes[0]?.id || null;
    state.ui.shortlistRationale = '';
    state.ui.customNote = '';
    state.ui.checklistState = {};
    state.shortlist = null;
    persist();
    setToast(text().sampleLoaded);
    render();
  }

  function resetAll() {
    state = resetWorkspace(storage, browserLocale);
    persist();
    setToast(text().workspaceReset);
    render();
  }

  function renderStaticText() {
    const t = text();
    elements.eyebrow.textContent = t.eyebrow;
    elements.appTitle.textContent = t.title;
    elements.appSubtitle.textContent = t.subtitle;
    elements.heroKicker.textContent = t.heroKicker;
    elements.heroTitle.textContent = t.heroTitle;
    elements.heroDescription.textContent = t.heroDescription;
    elements.loadSampleBtn.textContent = t.loadSample;
    elements.resetBtn.textContent = t.resetWorkspace;
    elements.settingsKicker.textContent = t.settingsKicker;
    elements.settingsTitle.textContent = t.settingsTitle;
    elements.currencyLabel.textContent = t.currency;
    elements.freshnessLabel.textContent = t.freshnessWindow;
    elements.settingsHelp.textContent = t.settingsHelp;
    elements.matrixKicker.textContent = t.matrixKicker;
    elements.matrixTitle.textContent = t.matrixTitle;
    elements.addQuoteBtn.textContent = t.addQuote;
    elements.dialogKicker.textContent = t.dialogKicker;
    elements.dialogTitle.textContent = t.dialogTitle;
    elements.formVendorLabel.textContent = t.formVendor;
    elements.formCategoryLabel.textContent = t.formCategory;
    elements.formPriceLabel.textContent = t.formPrice;
    elements.formLeadLabel.textContent = t.formLead;
    elements.formQualityLabel.textContent = t.formQuality;
    elements.formRiskLabel.textContent = t.formRisk;
    elements.formUpdatedLabel.textContent = t.formUpdated;
    elements.formValidLabel.textContent = t.formValid;
    elements.formNotesLabel.textContent = t.formNotes;
    elements.cancelDialogBtn.textContent = t.cancel;
    elements.saveQuoteBtn.textContent = t.saveQuote;
    elements.localeButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.locale === state.locale);
    });
  }

  function renderStatus(scoredQuotes) {
    const t = text();
    const warningCount = scoredQuotes.filter((quote) => quote.freshness.tone !== 'ok' || quote.expiry.tone !== 'ok').length;
    const metrics = [
      { label: t.statusQuotes, value: String(scoredQuotes.length) },
      { label: t.statusVendors, value: String(new Set(scoredQuotes.map((quote) => quote.vendor)).size) },
      { label: t.statusFreshness, value: String(warningCount) },
      { label: t.statusDecision, value: state.shortlist?.vendorName || t.unknown },
    ];
    const metricHtml = metrics
      .map(
        (metric) => `
          <div class="metric">
            <span class="metric-label">${metric.label}</span>
            <span class="metric-value">${metric.value}</span>
          </div>
        `
      )
      .join('');

    const toastHtml = state.ui.toast
      ? `<div class="metric toast-metric"><span class="metric-label">${state.locale === 'ko' ? '알림' : 'Notice'}</span><span class="metric-value toast-value">${state.ui.toast}</span></div>`
      : '';

    elements.statusCard.innerHTML = `${toastHtml}${metricHtml}`;
  }

  function renderPresets() {
    const t = text();
    const presetLabel = PRESETS[state.settings.preset]?.label?.[state.locale] || (state.locale === 'ko' ? '사용자 지정' : 'Custom');
    elements.presetPill.textContent = `${t.presetActive}: ${presetLabel}`;
    elements.presetGrid.innerHTML = Object.entries(PRESETS)
      .map(
        ([key, preset]) => `
          <button type="button" class="preset-btn ${state.settings.preset === key ? 'active' : ''}" data-preset="${key}">
            ${preset.label[state.locale]}
          </button>
        `
      )
      .join('');
  }

  function renderWeightInputs() {
    elements.weightGrid.innerHTML = WEIGHT_FIELDS.map((field) => {
      const value = state.settings.weights[field.key];
      return `
        <div class="weight-card">
          <div class="weight-head">
            <strong>${field.label[state.locale]}</strong>
            <span class="weight-value" data-weight-value="${field.key}">${value}</span>
          </div>
          <div class="weight-input-row">
            <input data-weight-input="${field.key}" type="range" min="0" max="100" step="1" value="${value}" />
          </div>
        </div>
      `;
    }).join('');

    elements.weightGrid.querySelectorAll('[data-weight-input]').forEach((input) => {
      input.addEventListener('input', (event) => {
        const { weightInput } = event.currentTarget.dataset;
        state.settings.weights[weightInput] = Number(event.currentTarget.value);
        state.settings.preset = 'custom';
        persist();
        render();
      });
    });
  }

  function renderCurrencyOptions() {
    elements.currencySelect.innerHTML = CURRENCIES.map(
      (currency) => `<option value="${currency}" ${currency === state.settings.currency ? 'selected' : ''}>${currency}</option>`
    ).join('');
    elements.freshnessInput.value = String(state.settings.freshnessWindowDays);
  }

  function renderMatrix(scoredQuotes) {
    const t = text();
    if (!scoredQuotes.length) {
      const template = documentRef.getElementById('empty-state-template');
      const node = template.content.firstElementChild.cloneNode(true);
      node.querySelector('[data-empty-title]').textContent = t.emptyTitle;
      node.querySelector('[data-empty-description]').textContent = t.emptyDescription;
      elements.matrixContent.innerHTML = '';
      elements.matrixContent.appendChild(node);
      return;
    }

    const rows = scoredQuotes
      .map((quote, index) => {
        const expiryText = quote.expiry.daysLeft < 0 ? t.expiredBy(quote.expiry.daysLeft) : t.expiresIn(quote.expiry.daysLeft);
        const alerts = [];
        if (quote.expiry.tone === 'danger') alerts.push(t.alerts.expired);
        if (quote.expiry.tone === 'warning') alerts.push(t.alerts.expiring);
        if (quote.freshness.tone === 'danger') alerts.push(t.alerts.stale);
        if (quote.risk >= 30) alerts.push(t.alerts.risky);
        return `
          <tr data-vendor-row="${quote.id}">
            <td>
              <label class="vendor-choice">
                <div>
                  <span class="vendor-name">${quote.vendor}</span>
                  <span class="vendor-meta">${quote.category}</span>
                  <p class="quote-note">${quote.notes || ''}</p>
                </div>
                ${index === 0 ? `<span class="score-badge">${t.recommended}</span>` : ''}
              </label>
            </td>
            <td>
              <div class="score-badge">${quote.totalScore}${t.scoreOutOf100}</div>
            </td>
            <td>${formatCurrency(quote.price, state.settings.currency, state.locale)}</td>
            <td>${quote.leadTimeDays} ${t.days}</td>
            <td>${quote.quality}</td>
            <td>${quote.risk}</td>
            <td>
              <div class="freshness-badge ${quote.freshness.tone}">${t[quote.freshness.labelKey]}</div>
              <div class="vendor-meta">${t.staleHint(quote.freshness.age)}</div>
            </td>
            <td>
              <div class="warning-badge ${quote.expiry.tone}">${t[quote.expiry.labelKey]}</div>
              <div class="vendor-meta">${expiryText}</div>
            </td>
            <td>
              <ul class="matrix-alerts">
                ${alerts.length ? alerts.map((item) => `<li>${item}</li>`).join('') : `<li>${quote.notes || ''}</li>`}
              </ul>
            </td>
            <td class="select-cell">
              <input type="radio" name="selected-vendor" value="${quote.id}" ${state.ui.selectedVendorId === quote.id ? 'checked' : ''} aria-label="${t.matrixSelect} ${quote.vendor}" />
            </td>
          </tr>
        `;
      })
      .join('');

    elements.matrixContent.innerHTML = `
      <div class="matrix-table-wrap">
        <table class="matrix-table">
          <thead>
            <tr>
              <th>${t.matrixVendor}</th>
              <th>${t.matrixScore}</th>
              <th>${t.matrixPrice}</th>
              <th>${t.matrixLead}</th>
              <th>${t.matrixQuality}</th>
              <th>${t.matrixRisk}</th>
              <th>${t.matrixFreshness}</th>
              <th>${t.matrixExpiry}</th>
              <th>${t.matrixAlerts}</th>
              <th>${t.matrixSelect}</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    elements.matrixContent.querySelectorAll('input[name="selected-vendor"]').forEach((input) => {
      input.addEventListener('change', (event) => {
        state.ui.selectedVendorId = event.currentTarget.value;
        persist();
        render();
      });
    });
  }

  function renderSummary(scoredQuotes) {
    const t = text();
    const recommendation = getRecommendation(scoredQuotes);
    if (!recommendation) {
      elements.summaryCard.innerHTML = `
        <div class="summary-card">
          <div>
            <p class="section-kicker">${t.summaryTitle}</p>
            <h3>${t.summaryTitle}</h3>
            <p class="card-subtitle">${t.recommendationFallback}</p>
          </div>
        </div>
      `;
      return;
    }

    const { top, margin } = recommendation;
    const { reasons, watchouts } = getSummaryReasons(recommendation, state.locale, scoredQuotes);
    const summaryText = createSummaryCard(state, scoredQuotes);
    const shortlistVendor = state.shortlist?.vendorId || top.id;
    const savedVendor = scoredQuotes.find((quote) => quote.id === shortlistVendor) || top;

    elements.summaryCard.innerHTML = `
      <div class="summary-card">
        <div>
          <p class="section-kicker">${t.summaryTitle}</p>
          <h3>${savedVendor.vendor}</h3>
          <p class="card-subtitle">${t.summarySubtitle}</p>
        </div>

        <div class="recommendation-card">
          <div class="recommendation-head">
            <div>
              <strong>${savedVendor.vendor}</strong>
              <p class="vendor-meta">${savedVendor.category}</p>
            </div>
            <div class="score-badge">${savedVendor.totalScore}${t.scoreOutOf100}</div>
          </div>
          <div class="summary-line">
            <span>${t.scoreDelta}</span>
            <strong>${margin}</strong>
          </div>
          <div class="summary-line">
            <span>${t.matrixPrice}</span>
            <strong>${formatCurrency(savedVendor.price, state.settings.currency, state.locale)}</strong>
          </div>
          <div class="summary-line">
            <span>${t.matrixLead}</span>
            <strong>${savedVendor.leadTimeDays} ${t.days}</strong>
          </div>
        </div>

        <div class="summary-section">
          <strong>${t.recommendationWhy}</strong>
          <ul class="summary-list">${reasons.map((reason) => `<li>${reason}</li>`).join('')}</ul>
        </div>

        <div class="summary-section">
          <strong>${t.recommendationWatch}</strong>
          <ul class="summary-list">${(watchouts.length ? watchouts : [state.locale === 'ko' ? '즉시 대응이 필요한 경고는 없습니다.' : 'No immediate blockers flagged.']).map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>

        <label class="field">
          <span>${t.shortlistRationale}</span>
          <textarea id="shortlist-note" rows="3" placeholder="${t.shortlistPlaceholder}">${state.ui.shortlistRationale || ''}</textarea>
        </label>

        <div class="summary-actions">
          <button type="button" class="primary-btn" id="save-shortlist-btn">${t.saveShortlist}</button>
          <button type="button" class="secondary-btn" id="copy-summary-btn">${t.copySummary}</button>
          ${state.shortlist ? `<span class="pill">${t.shortlistSaved}: ${state.shortlist.vendorName}</span>` : ''}
        </div>

        <div>
          <p class="section-kicker">${t.summaryExportTitle}</p>
          <pre class="copy-block">${summaryText}</pre>
        </div>
      </div>
    `;

    documentRef.getElementById('shortlist-note')?.addEventListener('input', (event) => {
      state.ui.shortlistRationale = event.currentTarget.value;
      persist();
    });

    documentRef.getElementById('save-shortlist-btn')?.addEventListener('click', () => {
      state.shortlist = {
        vendorId: state.ui.selectedVendorId || top.id,
        vendorName: (scoredQuotes.find((quote) => quote.id === (state.ui.selectedVendorId || top.id)) || top).vendor,
        savedAt: new Date().toISOString(),
        note: state.ui.shortlistRationale,
        summary: createSummaryCard(state, scoredQuotes),
      };
      persist();
      setToast(t.flowVerified);
      render();
    });

    documentRef.getElementById('copy-summary-btn')?.addEventListener('click', async () => {
      try {
        if (!windowRef.navigator?.clipboard?.writeText) {
          throw new Error('clipboard unavailable');
        }
        await windowRef.navigator.clipboard.writeText(summaryText);
        setToast(t.copied);
        render();
      } catch {
        setToast(t.noClipboard);
        render();
      }
    });
  }

  function renderNotes(scoredQuotes) {
    const t = text();
    const plan = buildNegotiationPlan(scoredQuotes, state.ui.selectedVendorId, state.locale, state.settings.currency);
    const vendorOptions = scoredQuotes
      .map(
        (quote) => `<button type="button" class="chip-btn ${plan.selected?.id === quote.id ? 'active' : ''}" data-select-vendor="${quote.id}">${quote.vendor}</button>`
      )
      .join('');

    elements.notesCard.innerHTML = `
      <div class="note-section">
        <div>
          <p class="section-kicker">${t.notesTitle}</p>
          <h3>${t.notesTitle}</h3>
          <p class="card-subtitle">${t.notesSubtitle}</p>
        </div>
        <div class="note-toolbar">
          <span>${t.chooseVendor}</span>
          <div>${vendorOptions || `<span class="muted">${t.unknown}</span>`}</div>
        </div>
        <div class="summary-section">
          <strong>${t.noteGenerated}</strong>
          ${plan.bullets.length ? `<ul class="note-list">${plan.bullets.map((item) => `<li>${item}</li>`).join('')}</ul>` : `<p class="muted">${t.recommendationFallback}</p>`}
        </div>
        <div class="summary-section">
          <strong>${t.checklistTitle}</strong>
          <ul class="checklist">
            ${plan.checklist
              .map(
                (item, index) => `
                <li>
                  <label class="note-check-row">
                    <input type="checkbox" data-check-item="${index}" ${state.ui.checklistState[index] ? 'checked' : ''} />
                    <span>${item}</span>
                  </label>
                </li>
              `
              )
              .join('')}
          </ul>
        </div>
        <label class="field">
          <span>${t.noteCustom}</span>
          <textarea id="custom-note" rows="4" placeholder="${t.notePlaceholder}">${state.ui.customNote || ''}</textarea>
        </label>
      </div>
    `;

    elements.notesCard.querySelectorAll('[data-select-vendor]').forEach((button) => {
      button.addEventListener('click', (event) => {
        state.ui.selectedVendorId = event.currentTarget.dataset.selectVendor;
        persist();
        render();
      });
    });

    elements.notesCard.querySelectorAll('[data-check-item]').forEach((checkbox) => {
      checkbox.addEventListener('change', (event) => {
        state.ui.checklistState[event.currentTarget.dataset.checkItem] = event.currentTarget.checked;
        persist();
      });
    });

    documentRef.getElementById('custom-note')?.addEventListener('input', (event) => {
      state.ui.customNote = event.currentTarget.value;
      persist();
    });
  }

  function renderLedger() {
    const t = text();
    const rows = summarizeHistory(state.quotes, state.history);
    elements.ledgerCard.innerHTML = `
      <div class="ledger-section">
        <div>
          <p class="section-kicker">${t.ledgerTitle}</p>
          <h3>${t.ledgerTitle}</h3>
          <p class="card-subtitle">${t.ledgerSubtitle}</p>
        </div>
        ${rows.length ? `<ul class="history-list">${rows
          .map((entry) => {
            const ageDays = Math.max(0, Math.round((Date.now() - new Date(entry.latestDate).getTime()) / 86400000));
            const tone = ageDays > state.settings.freshnessWindowDays ? 'danger' : ageDays > Math.round(state.settings.freshnessWindowDays * 0.6) ? 'warning' : 'ok';
            return `
              <li class="history-row">
                <div>
                  <strong>${entry.vendor}</strong>
                  <p class="vendor-meta">${entry.category}</p>
                </div>
                <div>
                  <div class="history-tag ${tone}">${t.ledgerQuotes}: ${entry.count}</div>
                  <p class="vendor-meta">${t.ledgerLatestPrice}: ${formatCurrency(entry.latestPrice, state.settings.currency, state.locale)}</p>
                  <p class="vendor-meta">${t.ledgerLastUpdate}: ${formatDate(entry.latestDate, state.locale)}</p>
                </div>
              </li>
            `;
          })
          .join('')}</ul>` : `<p class="muted">${t.emptyDescription}</p>`}
      </div>
    `;
  }

  function render() {
    renderStaticText();
    renderPresets();
    renderWeightInputs();
    renderCurrencyOptions();

    const scoredQuotes = scoreQuotes(state.quotes, state.settings.weights, state.settings.freshnessWindowDays);
    if (!state.ui.selectedVendorId && scoredQuotes[0]) {
      state.ui.selectedVendorId = scoredQuotes[0].id;
    }

    renderStatus(scoredQuotes);
    renderMatrix(scoredQuotes);
    renderSummary(scoredQuotes);
    renderNotes(scoredQuotes);
    renderLedger();
  }

  elements.loadSampleBtn.addEventListener('click', loadSample);
  elements.resetBtn.addEventListener('click', resetAll);
  elements.addQuoteBtn.addEventListener('click', openDialog);
  elements.closeDialogBtn.addEventListener('click', closeDialog);
  elements.cancelDialogBtn.addEventListener('click', closeDialog);

  elements.localeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      state.locale = button.dataset.locale;
      persist();
      render();
    });
  });

  elements.presetGrid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-preset]');
    if (!button) return;
    state = applyPreset(state, button.dataset.preset);
    persist();
    render();
  });

  elements.currencySelect.addEventListener('change', (event) => {
    state.settings.currency = event.currentTarget.value;
    persist();
    render();
  });

  elements.freshnessInput.addEventListener('change', (event) => {
    state.settings.freshnessWindowDays = Math.max(7, Number(event.currentTarget.value || 21));
    persist();
    render();
  });

  elements.quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(elements.quoteForm);
    const updatedAt = data.get('updatedAt');
    const validUntil = data.get('validUntil');
    if (new Date(validUntil) <= new Date(updatedAt)) {
      elements.formError.textContent = text().formError;
      return;
    }

    const quote = {
      id: createQuoteId(String(data.get('vendor'))),
      vendor: String(data.get('vendor')).trim(),
      category: String(data.get('category')).trim(),
      price: Number(data.get('price')),
      leadTimeDays: Number(data.get('leadTimeDays')),
      quality: Number(data.get('quality')),
      risk: Number(data.get('risk')),
      updatedAt: String(updatedAt),
      validUntil: String(validUntil),
      notes: String(data.get('notes')).trim(),
    };

    upsertQuote(state, quote);
    persist();
    closeDialog();
    render();
  });

  render();

  return {
    getState: () => state,
    loadSample,
    render,
  };
}
