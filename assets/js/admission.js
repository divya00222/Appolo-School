/**
 * Apollo Om English Boarding School — Admission & Contact Form Validation
 * Frontend-only validation with a ready-to-connect submission hook structure.
 * Replace `submitInquiryToEndpoint` when a backend/PHP handler is connected.
 */

(function () {
  'use strict';

  /**
   * Ready-to-connect submission hook.
   * Currently operates in frontend-only mode and returns a structured payload
   * without faking server persistence.
   *
   * @param {string} formType - 'admission' | 'contact'
   * @param {Object} payload - Validated form fields
   * @returns {Promise<{ok: boolean, mode: string, payload: Object}>}
   */
  async function submitInquiryToEndpoint(formType, payload) {
    // Example for future PHP/API endpoint integration:
    // const response = await fetch('/api/' + formType + '.php', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(payload)
    // });
    // return await response.json();

    return {
      ok: true,
      mode: 'frontend-only',
      formType: formType,
      payload: payload
    };
  }

  function validateNepalPhone(value) {
    const cleaned = value.replace(/[\s\-()]/g, '');
    return /^(\+?977)?[0-9]{7,12}$/.test(cleaned);
  }

  function attachValidatedForm(formId, feedbackId, formType) {
    const form = document.getElementById(formId);
    const feedback = document.getElementById(feedbackId);
    if (!form) return;

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      event.stopPropagation();

      const phoneInput = form.querySelector('input[type="tel"]');
      if (phoneInput) {
        if (!validateNepalPhone(phoneInput.value.trim())) {
          phoneInput.setCustomValidity('Please enter a valid contact number (e.g. +977 980-3323260).');
        } else {
          phoneInput.setCustomValidity('');
        }
      }

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        if (feedback) {
          feedback.classList.add('d-none');
        }
        return;
      }

      form.classList.add('was-validated');

      const formData = new FormData(form);
      const payload = {};
      formData.forEach(function (val, key) {
        payload[key] = String(val).trim();
      });

      const result = await submitInquiryToEndpoint(formType, payload);

      if (result.ok && feedback) {
        feedback.classList.remove('d-none');
        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        form.reset();
        form.classList.remove('was-validated');
      }
    });

    // Clear custom validity as user types phone
    const phoneInput = form.querySelector('input[type="tel"]');
    if (phoneInput) {
      phoneInput.addEventListener('input', function () {
        phoneInput.setCustomValidity('');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    attachValidatedForm('admissionInquiryForm', 'admissionFormFeedback', 'admission');
    attachValidatedForm('contactInquiryForm', 'contactFormFeedback', 'contact');
  });
})();
