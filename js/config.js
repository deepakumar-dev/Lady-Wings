/**
 * Lady Wings — Central Business Configuration
 *
 * Edit all business details, contact numbers, courses, fees,
 * training steps, safety details, and FAQs in this single file.
 * All pages read from window.LADY_WINGS_CONFIG.
 *
 * Source of truth: "Lady Wings AI Studio Website Project Specification"
 * including the Page 1 CORRECTED COURSE FEES sheet.
 */
(function () {
  'use strict';

  /* Single source of truth for WhatsApp, phone, and email contact details */
  var WHATSAPP_NUMBER = '8248054355';
  var WHATSAPP_COUNTRY_CODE = '91';
  var WHATSAPP_DEFAULT_MESSAGE =
    'Hello Lady Wings, I would like to know more about your driving courses.';
  var EMAIL_ADDRESS = 'ladywings1987gds@gmail.com';
  var EMAIL_DEFAULT_SUBJECT = 'Driving Training Enquiry — Lady Wings';
  var EMAIL_DEFAULT_BODY =
    'Hello Lady Wings,\n\nI would like to know more about your two-wheeler / four-wheeler driving courses and available timings.\n\nThank you.';

  window.LADY_WINGS_CONFIG = {
    /* API / form submission endpoint (leave empty for safe demo mode) */
    BOOKING_ENDPOINT: '',

    /* Brand identity */
    businessName: 'Lady Wings',
    tagline: 'For Women, By Women',
    plannedStart: 'January 2027',
    locationSummary: 'Pollachi, Tamil Nadu',

    /* Owner & primary contact */
    ownerName: 'Mrs. Kowsalya',
    phoneDisplay: WHATSAPP_NUMBER,
    phoneHref: 'tel:+91' + WHATSAPP_NUMBER,
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappCountryCode: WHATSAPP_COUNTRY_CODE,
    whatsappDefaultMessage: WHATSAPP_DEFAULT_MESSAGE,
    email: EMAIL_ADDRESS,
    emailDefaultSubject: EMAIL_DEFAULT_SUBJECT,
    emailDefaultBody: EMAIL_DEFAULT_BODY,
    address: '5/124 Anna Nagar, Kovai Road, Pollachi',
    trainingArea: 'Around Pollachi; locations depend on the lesson',
    workingHours: 'Monday to Saturday, 6:00 AM to 6:00 PM',
    customerHours: 'Morning 6:00 AM to Evening 6:00 PM (Mon–Sat)',
    languages: 'English and Tamil',

    /* Navigation links (point to Home page sections now; ready for future separate pages) */
    navigation: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#instructor' },
      { label: 'Courses', href: '#courses' },
      { label: '2-Wheeler', href: '#two-wheeler-details' },
      { label: '4-Wheeler', href: '#four-wheeler-details' },
      { label: 'Rules & Conditions', href: '#rules-conditions' },
      { label: 'FAQs', href: '#faqs' },
      { label: 'Contact', href: '#contact' }
    ],

    /* Hero section copy (Section 7 of specification) */
    hero: {
      headline: 'Learn to Ride. Learn to Drive. Move with Confidence.',
      supportingCopy:
        'Women-focused two-wheeler and four-wheeler training in and around Pollachi. Learn step by step with patient guidance designed to help you become a confident, independent driver.',
      primaryCtaLabel: 'Enquire on Email',
      secondaryCtaLabel: 'Explore Courses',
      trustPoints: [
        'Women-focused training',
        'Individual one-hour sessions',
        'Beginner-friendly approach',
        'Two-wheeler and four-wheeler options'
      ]
    },

    /* Courses (Section 8 of specification) */
    courses: [
      {
        id: 'two-wheeler',
        code: '01',
        title: 'Two-Wheeler Training',
        subtitle: 'Gearless scooter training',
        durations: '5-class or 10-class package · 1 hour per session',
        description:
          'Beginner-friendly instruction starting from balance and basic handling, progressing step by step at your pace.',
        highlights: [
          'Gearless scooter options',
          'No prior cycling or balancing experience required',
          'Use a school vehicle or bring your own',
          'Individual one-to-one sessions'
        ],
        note: 'Vehicle details and availability to be confirmed.',
        feeSummary: 'See fee breakdown below'
      },
      {
        id: 'four-wheeler',
        code: '02',
        title: 'Four-Wheeler Training',
        subtitle: 'Practical car driving training',
        durations: '10, 15, or 20 days · 1 hour daily session',
        description:
          'Learn basic vehicle features, steering, control, and practical road driving guided by your progress and lesson plan.',
        highlights: [
          'School cars available',
          'One-to-one daily sessions unless owner confirms otherwise',
          'Basic controls progressing to road practice',
          'Individual scheduling Monday to Saturday'
        ],
        note: 'Exact vehicle availability to be confirmed by Lady Wings.',
        feeSummary: 'See fee breakdown below'
      },
      {
        id: 'refresher',
        code: '03',
        title: 'Refresher / Confidence Course',
        subtitle: 'Confident Drive course (name to be confirmed)',
        durations: '5-class format mentioned · session duration to be confirmed',
        description:
          'Designed for learners who already know the basics and want patient practice to build calm, everyday driving confidence.',
        highlights: [
          'Ideal for existing drivers seeking confidence',
          'Individual, unhurried practice sessions',
          'Focus areas tailored to your comfort level',
          'Exact course name and duration to be confirmed'
        ],
        note: 'Course name, session duration, and fee to be confirmed.',
        feeSummary: 'Fee to be confirmed'
      }
    ],

    /* Why Choose Lady Wings (derived strictly from Sections 1, 3, 4, 8, 10) */
    whyChoose: [
      {
        title: 'Individual One-to-One Training',
        description:
          'Sessions are conducted individually rather than in group batches, giving you patient attention suited to your comfort level.',
        icon: 'user'
      },
      {
        title: 'Beginner-Friendly Pace',
        description:
          'Complete beginners are welcome. For two-wheelers, no prior cycling or balancing experience is required.',
        icon: 'compass'
      },
      {
        title: 'Designed for Women 18+',
        description:
          'Created specifically for students, working women, married women, and homemakers seeking everyday independence.',
        icon: 'shield'
      },
      {
        title: 'Flexible Daytime Hours',
        description:
          'Training is planned Monday to Saturday between 6:00 AM and 6:00 PM, with timings arranged by enquiry.',
        icon: 'clock'
      },
      {
        title: 'Licence Guidance Available',
        description:
          'Guidance is offered for Learner\'s Licence (LL), Permanent Driving Licence (DL), and test preparation.',
        icon: 'file'
      },
      {
        title: 'Continued Support After Classes',
        description:
          'Learners may contact Lady Wings after completing their sessions whenever they need further guidance.',
        icon: 'message'
      }
    ],

    /* How Training Works (Section 10 — 8 steps) */
    trainingSteps: [
      {
        step: '01',
        title: 'Enquiry',
        description:
          'Contact Lady Wings by WhatsApp, phone, email, or the enquiry form and share the course you are interested in.'
      },
      {
        step: '02',
        title: 'Discussion',
        description:
          'Mrs. Kowsalya discusses your goals, prior experience, preferred schedule, and suitable course option.'
      },
      {
        step: '03',
        title: 'Basics',
        description:
          'Two-wheelers begin with balance and handling. Four-wheelers begin with vehicle features and basic controls.'
      },
      {
        step: '04',
        title: 'Guided Practice',
        description:
          'Step-by-step individual practice, progressing only as you become steady and comfortable.'
      },
      {
        step: '05',
        title: 'Progress Check',
        description:
          'Practical ability is assessed, including how comfortably you can handle the vehicle independently.'
      },
      {
        step: '06',
        title: 'Theory, Simulation & Road Practice',
        description:
          'Theory and simulation are mentioned (availability and schedule to be confirmed). Road practice depends on the lesson and location.'
      },
      {
        step: '07',
        title: 'Completion',
        description:
          'A training certificate is stated to be provided after completion (certificate wording and eligibility to be confirmed).'
      },
      {
        step: '08',
        title: 'Continued Support',
        description:
          'Learners may continue contacting Lady Wings for guidance after completing their training classes.'
      }
    ],

    /* Instructor Profile (Mrs. Kowsalya ONLY — Section 12) */
    instructor: {
      name: 'Mrs. Kowsalya',
      role: 'Owner & Instructor, Lady Wings',
      quote:
        'Your journey, my responsibility — drive with confidence and go with freedom.',
      experienceLabel: '7 years of instruction experience (to be verified)',
      languagesLabel: 'English and Tamil (to be verified)',
      credentialsNote:
        'Instructor experience, qualifications, and language details are supplied by the client and marked to be verified before public launch.'
    },

    /* Safety & Vehicles (Sections 4, 8, 12, 16) */
    safetyAndVehicles: {
      statusNote: 'To be confirmed',
      summary:
        'Lady Wings emphasises calm, responsible learning. Helmet use is compulsory during two-wheeler training, no special dress code is required, and learners are guided to follow road rules.',
      fleet: [
        {
          title: 'Two-Wheeler Scooters',
          detail: '2 scooters stated (gearless)',
          status: 'To be confirmed'
        },
        {
          title: 'Four-Wheeler Cars',
          detail: 'School cars available',
          status: 'To be confirmed by Lady Wings'
        },
        {
          title: 'Own Vehicle Option',
          detail: 'Learners may bring their own vehicle or use a school vehicle',
          status: 'To be confirmed'
        },
        {
          title: 'Vehicle Upkeep',
          detail: 'Vehicles stated to be insured and regularly maintained',
          status: 'To be verified'
        }
      ],
      safetyEquipment: [
        {
          title: 'Helmet',
          detail: 'Compulsory during training; confirm whether supplied for every learner.'
        },
        {
          title: 'Hand Protection',
          detail: 'Listed as provided during training sessions.'
        },
        {
          title: 'Knee Protection',
          detail: 'Listed as provided during training sessions.'
        }
      ]
    },

    /* 7. Training Details, Safety and Rules (4-tab section) */
    trainingDetailsTabs: {
      draftNote:
        'Rules and conditions are a draft and will be finalised after approval by Lady Wings.',
      tabs: [
        {
          id: 'two-wheeler',
          label: 'Two-Wheeler',
          heading: 'Two-Wheeler Training Details',
          items: [
            {
              title: 'Vehicle',
              text: 'Gearless scooter training. Learners may use a school scooter or bring their own.'
            },
            {
              title: 'Packages & format',
              text: '5-class and 10-class packages, one hour per class, individual training.'
            },
            {
              title: 'Prior experience',
              text: 'No prior cycling or balancing experience needed.'
            },
            {
              title: 'What you learn',
              text: 'Balance and basic handling first, then step-by-step practice as you become comfortable, then road practice depending on the lesson and location.'
            },
            {
              title: 'Theory',
              text: 'Theory classes are available. Schedule to be confirmed by Lady Wings.',
              statusLabel: 'To be confirmed by Lady Wings'
            },
            {
              title: 'Simulation',
              text: 'Simulation practice is available. Availability to be confirmed by Lady Wings.',
              statusLabel: 'To be confirmed by Lady Wings'
            },
            {
              title: 'Theory topics',
              text: 'Road signs, traffic rules, safe riding habits.',
              statusLabel: 'sample, to be confirmed'
            },
            {
              title: 'Safety',
              text: 'Helmet is compulsory during training. Hand and knee protection are mentioned by the client.',
              statusLabel: 'to be confirmed'
            }
          ]
        },
        {
          id: 'four-wheeler',
          label: 'Four-Wheeler',
          heading: 'Four-Wheeler Training Details',
          items: [
            {
              title: 'Vehicle',
              text: 'Car training in gearless vehicles. Learners may use a school car or bring their own.'
            },
            {
              title: 'Car models',
              text: 'School cars available.',
              statusLabel: 'To be confirmed by Lady Wings'
            },
            {
              title: 'Packages & format',
              text: '10, 15 and 20-day courses, one hour per day, individual training.'
            },
            {
              title: 'What you learn',
              text: 'Basic vehicle features and controls first, then handling, then practical road training according to your progress and lesson plan.'
            },
            {
              title: 'Theory',
              text: 'Theory classes are available. Schedule to be confirmed by Lady Wings.',
              statusLabel: 'To be confirmed by Lady Wings'
            },
            {
              title: 'Simulation',
              text: 'Simulation practice is available. Availability to be confirmed by Lady Wings.',
              statusLabel: 'To be confirmed by Lady Wings'
            },
            {
              title: 'Theory topics',
              text: 'Road signs, traffic rules, safe driving habits.',
              statusLabel: 'sample, to be confirmed'
            }
          ]
        },
        {
          id: 'confident-drive',
          label: 'Confident Drive',
          heading: 'Confident Drive (Refresher Course)',
          items: [
            {
              title: 'Who it is for',
              text: 'For learners who already know the basics and want more confidence.'
            },
            {
              title: 'Course format',
              text: 'Five-class course. Course name, class length and fee are provisional.',
              statusLabel: 'To be confirmed by Lady Wings'
            },
            {
              title: 'Training focus',
              text: 'Individual practice with the instructor. Focus is on confidence in traffic and independent driving.'
            }
          ]
        },
        {
          id: 'rules-conditions',
          label: 'Rules & Conditions',
          heading: 'Rules & Conditions (Draft)',
          items: [
            {
              title: 'Who can join',
              text: 'Women aged 18 and above.'
            },
            {
              title: 'Schedule & format',
              text: 'Training is individual, Monday to Saturday, 6:00 AM to 6:00 PM. Timing is arranged by enquiry and depends on instructor availability.'
            },
            {
              title: 'First-day checklist',
              text: 'Arrive at the agreed time, wear comfortable clothing and footwear, bring a helmet if instructed, and tell the instructor about any concerns.',
              statusLabel: 'to be confirmed whether the school always supplies one'
            },
            {
              title: 'Learner conduct',
              text: 'Follow the instructor\'s safety instructions and traffic rules. Helmet use is compulsory during two-wheeler training. No special dress code.'
            },
            {
              title: 'Payment (placeholder)',
              text: 'Advance may be split into two halves. Cash and UPI. No online payment on the website.',
              statusLabel: 'To be confirmed by Lady Wings'
            },
            {
              title: 'Rescheduling',
              text: 'Possible if you inform Lady Wings in advance.'
            },
            {
              title: 'Withdrawal (placeholder policy)',
              text: 'Fees are not refunded if a learner withdraws, and restarting later may need a new fee.',
              statusLabel: 'Owner approval needed'
            },
            {
              title: 'Certificate',
              text: 'A training certificate after completion.',
              statusLabel: 'wording and eligibility to be confirmed'
            },
            {
              title: 'Licence help',
              text: 'Guidance for Learner\'s Licence, Permanent Driving Licence and test preparation. Documents may include vehicle RC, insurance and pollution certificate where a vehicle is relevant. Always confirm current requirements with the RTO. Driving licence approval and issuance are handled by the relevant authorities and remain subject to the official RTO process and applicable requirements.'
            }
          ]
        }
      ]
    },

    /* CORRECTED FEES (Page 1 of PDF — separate line items, never summed!) */
    fees: {
      note: 'Fees are shown as provided by Lady Wings. Please confirm current fees and inclusions when you enquire.',
      offersNote: 'Ask us about current offers.',
      fourWheeler: [
        {
          course: '10-day course',
          courseFee: 'Rs 8,500',
          licenceFee: 'Rs 2,750'
        },
        {
          course: '15-day course',
          courseFee: 'Rs 10,000',
          licenceFee: 'Rs 2,750'
        },
        {
          course: '20-day course',
          courseFee: 'Rs 14,250',
          licenceFee: 'Rs 2,750'
        }
      ],
      twoWheeler: [
        {
          course: '5-class package',
          fee: 'Rs 2,500'
        },
        {
          course: '10-class package',
          fee: 'Rs 5,000'
        }
      ],
      twoWheelerLicenceFee: 'Rs 2,000',
      fourWheelerLicenceFee: 'Rs 2,750',
      refresherCourse: {
        name: 'Refresher / Confident Drive course',
        feeLabel: 'Fee to be confirmed'
      }
    },

    /* Required legal statement (verbatim from prompt & Section 11) */
    licenceDisclaimer:
      'Driving licence approval and issuance are handled by the relevant authorities and remain subject to the official RTO process and applicable requirements.',
    licenceDocumentsNote:
      'Guidance may cover application steps, document checks (such as vehicle RC, insurance, and pollution certificate where relevant), and test preparation for Learner\'s Licence (LL) and Permanent Driving Licence (DL) at Pollachi RTO. Exact document lists vary by applicant — always confirm current requirements with the RTO.',

    /* FAQs (Section 14 — draft answers for owner approval) */
    faqs: [
      {
        question: 'Can a complete beginner join?',
        answer:
          'Yes. Lady Wings is intended to guide beginners step by step. Contact us to discuss your learning needs.'
      },
      {
        question: 'Do I need to know cycling first?',
        answer:
          'Prior cycling or balancing experience is not required. Training begins with the basics.'
      },
      {
        question: 'Who can join?',
        answer:
          'Women aged 18 and above, including students, working women, married women and homemakers.'
      },
      {
        question: 'Do you teach scooters?',
        answer:
          'Two-wheeler training is available. Ask us about the current scooter and course options.'
      },
      {
        question: 'Do you teach cars?',
        answer:
          'Four-wheeler training is available. Contact us for the current vehicle and schedule details.'
      },
      {
        question: 'How long is each class?',
        answer:
          'One-hour individual sessions are currently described. Please confirm availability when enquiring.'
      },
      {
        question: 'Can I choose my training time?',
        answer:
          'Training is offered Monday to Saturday, 6:00 AM to 6:00 PM, subject to instructor availability.'
      },
      {
        question: 'Do you help with a driving licence?',
        answer:
          'Guidance is provided for LL/DL processes and test preparation. Final approval is subject to the official RTO process.'
      },
      {
        question: 'Will I receive a certificate?',
        answer:
          'A training certificate is stated to be provided after completion. Ask the school for current certificate details.'
      },
      {
        question: 'Can I contact you after completing the course?',
        answer:
          'Yes, learners may contact Lady Wings for continued guidance after completing their classes.'
      }
    ],

    /* Enquiry / booking-request form success message (verbatim from Section 13) */
    formMessages: {
      success:
        'Welcome to Lady Wings! Thank you for your enquiry. Your request has been received. Our team will contact you to discuss the course and availability. Your slot is not confirmed until Lady Wings contacts you.',
      demoMode:
        'Online form submission is not connected yet, so this request was not sent automatically. Please use Send via WhatsApp or Send via Email to send your enquiry directly to Lady Wings.',
      errorGeneric:
        'We could not submit your request right now. Please try again or contact Lady Wings directly on WhatsApp or by email.'
    }
  };

  /**
   * Build a click-to-chat WhatsApp URL using the single number constant above.
   * @param {string} [customMessage] Optional custom message to prefill.
   * @returns {string} Encoded https://wa.me/ URL.
   */
  window.LADY_WINGS_CONFIG.buildWhatsAppUrl = function (customMessage) {
    var message = customMessage || WHATSAPP_DEFAULT_MESSAGE;
    return (
      'https://wa.me/' +
      WHATSAPP_COUNTRY_CODE +
      WHATSAPP_NUMBER +
      '?text=' +
      encodeURIComponent(message)
    );
  };

  /**
   * Build a prefilled mailto: URL using the single email constant above.
   * @param {string} [customSubject] Optional email subject line.
   * @param {string} [customBody] Optional email body text.
   * @returns {string} Encoded mailto: URL.
   */
  window.LADY_WINGS_CONFIG.buildEmailUrl = function (customSubject, customBody) {
    var subject = customSubject || EMAIL_DEFAULT_SUBJECT;
    var body = customBody || EMAIL_DEFAULT_BODY;
    return (
      'mailto:' +
      EMAIL_ADDRESS +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body)
    );
  };

  /**
   * Build a prefilled Gmail web compose URL using the single email constant above.
   * Works reliably even on devices without a desktop email client configured.
   * @param {string} [customSubject] Optional email subject line.
   * @param {string} [customBody] Optional email body text.
   * @returns {string} Encoded Gmail compose URL.
   */
  window.LADY_WINGS_CONFIG.buildGmailUrl = function (customSubject, customBody) {
    var subject = customSubject || EMAIL_DEFAULT_SUBJECT;
    var body = customBody || EMAIL_DEFAULT_BODY;
    return (
      'https://mail.google.com/mail/?view=cm&fs=1&to=' +
      encodeURIComponent(EMAIL_ADDRESS) +
      '&su=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body)
    );
  };
})();
