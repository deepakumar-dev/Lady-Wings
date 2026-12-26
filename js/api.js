/**
 * Lady Wings — Direct Email Enquiry API Module (Web3Forms)
 *
 * Sends enquiry & booking payloads directly from the browser to Web3Forms
 * (https://api.web3forms.com/submit) without any backend or SMTP secrets.
 */
(function () {
  'use strict';

  var DEFAULT_ENDPOINT = 'https://api.web3forms.com/submit';
  var DEFAULT_ACCESS_KEY = '1eee9842-e673-4eac-9be3-63bd913d0518';

  /**
   * Submit an enquiry / booking request payload directly to Web3Forms.
   * @param {Object} data Validated form data object.
   * @returns {Promise<{ok: boolean, status: 'success', message: string, data?: unknown}>}
   */
  async function submitBooking(data) {
    var config = window.LADY_WINGS_CONFIG || {};
    var endpoint =
      typeof config.BOOKING_ENDPOINT === 'string' && config.BOOKING_ENDPOINT.trim()
        ? config.BOOKING_ENDPOINT.trim()
        : DEFAULT_ENDPOINT;
    var accessKey =
      typeof config.WEB3FORMS_ACCESS_KEY === 'string' && config.WEB3FORMS_ACCESS_KEY.trim()
        ? config.WEB3FORMS_ACCESS_KEY.trim()
        : DEFAULT_ACCESS_KEY;
    var messages = config.formMessages || {};

    var userEmail = typeof data.email === 'string' ? data.email.trim() : '';

    var courseText = data.courseLabel || data.courseInterest || data.course || '';
    var batchText = data.preferredTime || data.time || 'Flexible (6:00 AM - 6:00 PM)';

    var payload = {
      access_key: accessKey,
      subject: 'New Enquiry - Lady Wings Driving School',
      from_name: 'Lady Wings Driving School Website',
      name: data.fullName || '',
      full_name: data.fullName || '',
      phone: data.phone || '',
      email: userEmail || 'Not provided',
      preferred_contact_method: data.contactMethod || 'Email',
      course: courseText,
      course_interest: courseText,
      batch: batchText,
      preferred_time: batchText,
      experience_level: data.experienceLevel || data.experience || 'Not specified',
      preferred_start_date: data.preferredStartDate || 'Not specified',
      preferred_days: data.preferredDays || 'Monday to Saturday (Flexible)',
      location_preference: data.locationPreference || 'Not specified',
      message: data.message || 'None',
      age_18_plus_confirmed: data.ageConfirmed ? 'Yes' : 'No',
      contact_consent: data.consent ? 'Yes' : 'No'
    };

    if (userEmail) {
      payload.replyto = userEmail;
    }

    var response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });

    var responseBody = null;
    try {
      var text = await response.text();
      responseBody = text ? JSON.parse(text) : null;
    } catch (_parseErr) {
      responseBody = null;
    }

    if (!response.ok || (responseBody && responseBody.success === false)) {
      var serverMessage =
        responseBody && typeof responseBody.message === 'string'
          ? responseBody.message
          : 'Could not send email enquiry. Please try clicking "Send via WhatsApp" instead.';
      throw new Error(serverMessage);
    }

    return {
      ok: true,
      status: 'success',
      message:
        messages.success ||
        'Enquiry sent successfully, we will call you soon.',
      data: responseBody
    };
  }

  window.LadyWingsAPI = {
    submitBooking: submitBooking
  };
})();
