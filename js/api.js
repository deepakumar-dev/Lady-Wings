/**
 * Lady Wings — Submission API Module
 *
 * All enquiry / booking-request submission code lives exclusively in this file.
 * Sends a POST request with fetch() to BOOKING_ENDPOINT (from config.js)
 * using Content-Type: "text/plain" (suitable for Google Apps Script or
 * CORS-friendly static form endpoints).
 *
 * If BOOKING_ENDPOINT is empty, it honestly returns a demo-mode result
 * without pretending the request was sent.
 */
(function () {
  'use strict';

  /**
   * Submit an enquiry / booking request payload.
   * @param {Object} data Validated form data object.
   * @returns {Promise<{status: 'demo' | 'success', message: string, data?: unknown}>}
   */
  async function submitBooking(data) {
    var config = window.LADY_WINGS_CONFIG || {};
    var endpoint =
      typeof config.BOOKING_ENDPOINT === 'string'
        ? config.BOOKING_ENDPOINT.trim()
        : '';
    var messages = config.formMessages || {};

    /* Honest demo-mode guard when no backend endpoint is configured */
    if (!endpoint) {
      await new Promise(function (resolve) {
        window.setTimeout(resolve, 450);
      });
      return {
        status: 'demo',
        message:
          messages.demoMode ||
          'Online form submission is not connected yet, so this request was not sent automatically. Please send your enquiry via WhatsApp or email.'
      };
    }

    var payload = Object.assign({}, data, {
      source: 'Lady Wings Website',
      submittedAt: new Date().toISOString()
    });

    var response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(
        'Request failed with status ' + response.status + '.'
      );
    }

    var responseBody = null;
    try {
      var text = await response.text();
      responseBody = text ? JSON.parse(text) : null;
    } catch (_parseErr) {
      /* Endpoint may return a plain text confirmation */
      responseBody = null;
    }

    return {
      status: 'success',
      message:
        messages.success ||
        'Welcome to Lady Wings! Thank you for your enquiry. Your request has been received. Our team will contact you to discuss the course and availability. Your slot is not confirmed until Lady Wings contacts you.',
      data: responseBody
    };
  }

  window.LadyWingsAPI = {
    submitBooking: submitBooking
  };
})();
