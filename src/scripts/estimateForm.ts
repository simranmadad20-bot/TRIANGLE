import {
  buildEstimateEmailContent,
  buildGmailComposeUrl,
  buildMailtoUrl,
  createSubmissionFingerprint,
  validateEstimateForm,
  type EstimateFieldName,
  type EstimateFormValues,
  type PreferredContact,
  type PropertyType,
} from '../utils/gmailCompose';

const DUPLICATE_COOLDOWN_MS = 10_000;

export function initEstimateForm(): void {
  const form = document.getElementById('estimate-request-form') as HTMLFormElement | null;
  if (!form) return;

  const phoneDisplay = form.dataset.phoneDisplay ?? '414-336-2300';

  const errorSummary = document.getElementById('form-error-summary');
  const errorList = document.getElementById('form-error-list');
  const handoffPanel = document.getElementById('estimate-handoff-panel') as HTMLElement | null;
  const handoffHeading = document.getElementById('handoff-heading');
  const handoffDescription = document.getElementById('handoff-description');
  const handoffPopupNote = document.getElementById('handoff-popup-note') as HTMLElement | null;
  const handoffTruncatedNote = document.getElementById('handoff-truncated-note') as HTMLElement | null;
  const gmailFallbackLink = document.getElementById('handoff-gmail-link') as HTMLAnchorElement | null;
  const mailtoFallbackLink = document.getElementById('handoff-mailto-link') as HTMLAnchorElement | null;
  const copyDetailsBtn = document.getElementById('handoff-copy-btn') as HTMLButtonElement | null;
  const copyFeedback = document.getElementById('handoff-copy-feedback');
  const previewPre = document.getElementById('handoff-preview-text');
  const resetBtn = document.getElementById('handoff-edit-btn') as HTMLButtonElement | null;

  // Apply ?property=residential or ?property=commercial query prefill
  const params = new URLSearchParams(window.location.search);
  const queryProp = params.get('property')?.toLowerCase();
  if (queryProp === 'commercial' || queryProp === 'residential') {
    const targetValue = queryProp === 'commercial' ? 'Commercial' : 'Residential';
    const radio = form.querySelector<HTMLInputElement>(
      `input[name="propertyType"][value="${targetValue}"]`,
    );
    if (radio) radio.checked = true;
  }

  let lastFingerprint = '';
  let lastSubmittedAt = 0;
  let lastFormattedCopyText = '';

  const fieldNames: EstimateFieldName[] = [
    'fullName',
    'email',
    'phone',
    'propertyType',
    'serviceType',
    'preferredContact',
    'preferredTime',
    'serviceAddress',
    'message',
  ];

  const clearErrors = () => {
    if (errorSummary) errorSummary.classList.add('hidden');
    if (errorList) errorList.innerHTML = '';

    for (const name of fieldNames) {
      const errorEl = document.getElementById(`error-${name}`);
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }

      const controls = form.querySelectorAll<HTMLElement>(`[name="${name}"]`);
      controls.forEach((ctrl) => ctrl.removeAttribute('aria-invalid'));
    }
  };

  const readValues = (): EstimateFormValues => {
    const data = new FormData(form);
    const getStr = (key: string) => String(data.get(key) ?? '');
    return {
      fullName: getStr('fullName'),
      email: getStr('email'),
      phone: getStr('phone'),
      propertyType: getStr('propertyType') as PropertyType | '',
      serviceType: getStr('serviceType'),
      preferredContact: getStr('preferredContact') as PreferredContact | '',
      preferredTime: getStr('preferredTime'),
      serviceAddress: getStr('serviceAddress'),
      message: getStr('message'),
      companyWebsite: getStr('companyWebsite'),
    };
  };

  const showValidationErrors = (errors: Partial<Record<EstimateFieldName, string>>) => {
    if (!errorSummary || !errorList) return;
    errorList.innerHTML = '';

    let firstInvalidTarget: HTMLElement | null = null;

    for (const name of fieldNames) {
      const msg = errors[name];
      if (!msg) continue;

      const errorEl = document.getElementById(`error-${name}`);
      if (errorEl) {
        errorEl.textContent = msg;
        errorEl.classList.remove('hidden');
      }

      const controls = form.querySelectorAll<HTMLElement>(`[name="${name}"]`);
      controls.forEach((ctrl) => ctrl.setAttribute('aria-invalid', 'true'));

      const firstControl = controls[0] ?? null;
      if (!firstInvalidTarget && firstControl) {
        firstInvalidTarget = firstControl;
      }

      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${firstControl?.id || `field-${name}`}`;
      link.textContent = msg;
      link.className = 'underline font-medium text-[var(--color-error-text)]';
      link.addEventListener('click', (e) => {
        e.preventDefault();
        firstControl?.focus();
      });
      li.appendChild(link);
      errorList.appendChild(li);
    }

    errorSummary.classList.remove('hidden');
    firstInvalidTarget?.focus();
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    if (copyFeedback) copyFeedback.textContent = '';

    const values = readValues();
    const validation = validateEstimateForm(values);

    if (validation.isBotTrap) {
      // Silently ignore automated honeypot submissions
      return;
    }

    if (!validation.valid) {
      showValidationErrors(validation.errors);
      return;
    }

    const now = Date.now();
    const fingerprint = createSubmissionFingerprint(values);
    if (fingerprint === lastFingerprint && now - lastSubmittedAt < DUPLICATE_COOLDOWN_MS) {
      showValidationErrors({
        message: 'This estimate request was just prepared. Please review the details below or wait a few seconds before submitting again.',
      });
      return;
    }

    lastFingerprint = fingerprint;
    lastSubmittedAt = now;

    const { subject, body } = buildEstimateEmailContent(values);
    lastFormattedCopyText = `Subject: ${subject}\n\n${body}`;

    if (previewPre) {
      previewPre.textContent = lastFormattedCopyText;
    }

    const recipient = (form.dataset.contactEmail ?? '').trim();
    const emailConfigured = form.dataset.emailConfigured === 'true' && recipient.length > 0;

    if (emailConfigured) {
      const { url: gmailUrl, truncated } = buildGmailComposeUrl({
        recipient,
        subject,
        body,
      });
      const mailtoUrl = buildMailtoUrl({
        recipient,
        subject,
        body,
      });

      // Synchronous open inside user-initiated submit handler to minimize popup blocking
      const openedWindow = window.open(gmailUrl, '_blank', 'noopener,noreferrer');

      if (gmailFallbackLink) {
        gmailFallbackLink.href = gmailUrl;
        gmailFallbackLink.hidden = false;
      }
      if (mailtoFallbackLink) {
        mailtoFallbackLink.href = mailtoUrl;
        mailtoFallbackLink.hidden = false;
      }
      if (handoffHeading) {
        handoffHeading.textContent = 'Gmail Compose Ready — Press Send to Finish';
      }
      if (handoffDescription) {
        handoffDescription.textContent =
          'Your estimate details have been prepared in a new Gmail tab. Please review the message and click Send in Gmail—this website does not store or automatically transmit form submissions.';
      }
      if (handoffPopupNote) {
        handoffPopupNote.hidden = Boolean(openedWindow);
      }
      if (handoffTruncatedNote) {
        handoffTruncatedNote.hidden = !truncated;
      }
    } else {
      if (gmailFallbackLink) gmailFallbackLink.hidden = true;
      if (mailtoFallbackLink) mailtoFallbackLink.hidden = true;
      if (handoffPopupNote) handoffPopupNote.hidden = true;
      if (handoffTruncatedNote) handoffTruncatedNote.hidden = true;
      if (handoffHeading) {
        handoffHeading.textContent = 'Estimate Summary Prepared (Owner Email Not Configured Yet)';
      }
      if (handoffDescription) {
        handoffDescription.textContent = `This website's destination business email has not been configured by the owner yet, so online email delivery is not active. Please call ${phoneDisplay} directly to request your estimate, or copy your summary below.`;
      }
    }

    if (handoffPanel) {
      handoffPanel.hidden = false;
      handoffPanel.focus();
    }
  });

  copyDetailsBtn?.addEventListener('click', async () => {
    if (!lastFormattedCopyText) return;
    try {
      await navigator.clipboard.writeText(lastFormattedCopyText);
      if (copyFeedback) copyFeedback.textContent = 'Copied formatted request details to your clipboard.';
    } catch {
      if (copyFeedback) {
        copyFeedback.textContent = 'Clipboard access was blocked; please select and copy the summary text below.';
      }
    }
  });

  resetBtn?.addEventListener('click', () => {
    if (handoffPanel) handoffPanel.hidden = true;
    const firstInput = document.getElementById('field-fullName');
    firstInput?.focus();
  });
}
