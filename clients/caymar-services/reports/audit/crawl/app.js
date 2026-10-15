(() => {
    'use strict';

    const form = document.querySelector('#lead-form');

    if (!form) {
        return;
    }

    const division = document.querySelector('#lead-division');
    const roofingFields = document.querySelector('#roofing-extra-fields');

    const syncRoofingFields = () => {
        if (!division || !roofingFields) {
            return;
        }

        const visible = division.value === 'roofing';
        roofingFields.classList.toggle('is-visible', visible);
        roofingFields.setAttribute('aria-hidden', visible ? 'false' : 'true');

        roofingFields.querySelectorAll('input, select, textarea').forEach(field => {
            field.disabled = !visible;
        });
    };

    if (division && roofingFields) {
        division.addEventListener('change', syncRoofingFields);
        syncRoofingFields();
    }

    const enabled = form.dataset.enabled === '1';
    const status = document.querySelector('#lead-form-status');
    const roofingPhoneDisplay = document.body.dataset.phoneRoofingDisplay || '407-272-9966';
    const roofingPhoneTel = document.body.dataset.phoneRoofingTel || '+14072729966';

    const trackingFields = [
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'utm_content',
        'utm_term',
        'gclid',
        'fbclid',
        'campaign_type',
        'campaign_key',
        'target_zip',
    ];

    const params = new URLSearchParams(window.location.search);

    trackingFields.forEach(name => {
        const input = form.elements.namedItem(name);
        if (input && params.has(name)) {
            input.value = params.get(name) || '';
        }
    });

    const campaignType = form.elements.namedItem('campaign_type');
    const campaignKey = form.elements.namedItem('campaign_key');
    const utmCampaign = form.elements.namedItem('utm_campaign');

    if (
        campaignType &&
        !campaignType.value &&
        utmCampaign &&
        /^hot[-_]?zone(?:[-_]|$)/i.test(String(utmCampaign.value || ''))
    ) {
        campaignType.value = 'hot_zone';
    }

    if (
        campaignKey &&
        !campaignKey.value &&
        campaignType &&
        campaignType.value === 'hot_zone' &&
        utmCampaign
    ) {
        campaignKey.value = String(utmCampaign.value || '');
    }

    const landing = form.elements.namedItem('landing_page');
    const referrer = form.elements.namedItem('referrer');

    if (landing) {
        landing.value = window.location.href;
    }

    if (referrer) {
        referrer.value = document.referrer || '';
    }

    if (!enabled) {
        return;
    }

    const getLanguage = () => (
        (document.body.dataset.language || document.documentElement.lang || 'en').toLowerCase() === 'es'
            ? 'es'
            : 'en'
    );

    const copy = {
        en: {
            sendingStatus: 'Sending your request...',
            sendingButton: 'Sending...',
            genericError: 'We could not submit your request. Please try again or call Caymar directly.',
            successEyebrow: 'REQUEST RECEIVED',
            successTitle: 'Thank you. Your request was submitted successfully.',
            successBody: 'A Caymar team member will review your information and contact you shortly.',
            recorded: 'Your information has been securely recorded.',
            reference: 'Request reference',
            help: 'Need immediate assistance?',
            call: 'Call Caymar Roofing',
        },
        es: {
            sendingStatus: 'Enviando tu solicitud...',
            sendingButton: 'Enviando...',
            genericError: 'No pudimos enviar tu solicitud. Inténtalo de nuevo o llama directamente a Caymar.',
            successEyebrow: 'SOLICITUD RECIBIDA',
            successTitle: 'Gracias. Tu solicitud fue enviada correctamente.',
            successBody: 'Un miembro del equipo de Caymar revisará tu información y se comunicará contigo pronto.',
            recorded: 'Tu información quedó registrada de forma segura.',
            reference: 'Referencia de solicitud',
            help: '¿Necesitas ayuda inmediata?',
            call: 'Llamar a Caymar Roofing',
        },
    };

    const makeReference = payload => {
        if (payload.reference) {
            return String(payload.reference);
        }

        const raw = String(payload.lead_id || '').replace(/-/g, '').slice(0, 6).toUpperCase();
        return raw ? `CAY-${raw}` : 'CAY-RECEIVED';
    };

    const trackMetaLead = payload => {
        if (
            typeof window.fbq !== 'function' ||
            !payload ||
            !payload.lead_id
        ) {
            return;
        }

        const divisionField = form.elements.namedItem('division');
        const division = divisionField ? String(divisionField.value || '') : '';
        const campaignTypeField = form.elements.namedItem('campaign_type');
        const campaignKeyField = form.elements.namedItem('campaign_key');
        const targetZipField = form.elements.namedItem('target_zip');
        const campaignType = campaignTypeField ? String(campaignTypeField.value || '') : '';
        const campaignKey = campaignKeyField ? String(campaignKeyField.value || '') : '';
        const targetZip = targetZipField ? String(targetZipField.value || '') : '';

        try {
            window.fbq(
                'track',
                'Lead',
                {
                    content_category: division,
                    lead_type: 'regular',
                    campaign_type: campaignType,
                    campaign_key: campaignKey,
                    target_zip: targetZip,
                },
                {
                    eventID: String(payload.lead_id),
                }
            );
        } catch (_) {
            // Tracking must never block the lead confirmation experience.
        }
    };

    const showSuccess = payload => {
        const language = getLanguage();
        const text = copy[language];
        const reference = makeReference(payload);

        const card = document.createElement('section');
        card.className = 'lead-success-card';
        card.setAttribute('role', 'status');
        card.setAttribute('aria-live', 'polite');
        card.setAttribute('tabindex', '-1');

        const check = document.createElement('div');
        check.className = 'lead-success-check';
        check.setAttribute('aria-hidden', 'true');
        check.textContent = '✓';

        const eyebrow = document.createElement('span');
        eyebrow.className = 'lead-success-eyebrow';
        eyebrow.textContent = text.successEyebrow;

        const title = document.createElement('h3');
        title.textContent = text.successTitle;

        const body = document.createElement('p');
        body.className = 'lead-success-message';
        body.textContent = text.successBody;

        const recorded = document.createElement('p');
        recorded.className = 'lead-success-recorded';
        recorded.textContent = text.recorded;

        const referenceBox = document.createElement('div');
        referenceBox.className = 'lead-success-reference';

        const referenceLabel = document.createElement('span');
        referenceLabel.textContent = text.reference;

        const referenceValue = document.createElement('strong');
        referenceValue.textContent = reference;

        referenceBox.append(referenceLabel, referenceValue);

        const help = document.createElement('p');
        help.className = 'lead-success-help';
        help.textContent = text.help;

        const call = document.createElement('a');
        call.className = 'btn btn-primary btn-large';
        call.href = `tel:${roofingPhoneTel}`;
        call.dataset.callContext = 'roofing';
        call.textContent = `${text.call}: ${roofingPhoneDisplay}`;

        card.append(check, eyebrow, title, body, recorded, referenceBox, help, call);

        const previousCard = form.querySelector('.lead-success-card');
        if (previousCard) {
            previousCard.remove();
        }

        form.prepend(card);
        form.classList.remove('is-submitting');
        form.classList.add('is-submitted');
        form.setAttribute('aria-busy', 'false');

        window.requestAnimationFrame(() => {
            form.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });

            window.setTimeout(() => card.focus({ preventScroll: true }), 350);
        });
    };

    let submitting = false;
    let completed = false;

    form.addEventListener('submit', async event => {
        event.preventDefault();

        if (submitting || completed) {
            return;
        }

        submitting = true;
        const language = getLanguage();
        const text = copy[language];

        form.querySelectorAll('.field-error').forEach(field => {
            field.classList.remove('field-error');
        });

        if (status) {
            status.className = 'form-status is-working';
            status.textContent = text.sendingStatus;
        }

        const button = form.querySelector('button[type="submit"]');
        const originalText = button ? button.textContent : '';

        form.classList.add('is-submitting');
        form.setAttribute('aria-busy', 'true');

        if (button) {
            button.disabled = true;
            button.textContent = text.sendingButton;
        }

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'Accept': 'application/json',
                },
            });

            let payload = {};

            try {
                payload = await response.json();
            } catch (_) {
                payload = {};
            }

            if (!response.ok || !payload.ok) {
                if (payload.errors) {
                    Object.keys(payload.errors).forEach(name => {
                        const field = form.elements.namedItem(name);
                        if (field && field.classList) {
                            field.classList.add('field-error');
                        }
                    });
                }

                throw new Error(payload.message || text.genericError);
            }

            completed = true;
            trackMetaLead(payload);
            showSuccess(payload);
        } catch (error) {
            form.classList.remove('is-submitting');
            form.setAttribute('aria-busy', 'false');

            if (status) {
                status.className = 'form-status is-error';
                status.textContent = error instanceof Error && error.message
                    ? error.message
                    : text.genericError;
            }

            if (button) {
                button.disabled = false;
                button.textContent = originalText;
            }

            const firstError = form.querySelector('.field-error');
            if (firstError) {
                firstError.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center',
                });
                firstError.focus({ preventScroll: true });
            } else if (status) {
                status.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center',
                });
            }
        } finally {
            submitting = false;

            if (!completed && button && button.disabled) {
                button.disabled = false;
                button.textContent = originalText;
            }
        }
    });
})();
