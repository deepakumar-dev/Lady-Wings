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
    /* Form submission endpoint (Web3Forms client-side email delivery) */
    BOOKING_ENDPOINT: 'https://api.web3forms.com/submit',
    WEB3FORMS_ACCESS_KEY: '1eee9842-e673-4eac-9be3-63bd913d0518',

    /* Brand identity */
    businessName: 'Lady Wings',
    tagline: 'For Women, By Women',
    plannedStart: 'January 2027',
    locationSummary: 'Pollachi, Tamil Nadu',

    /* Owner & primary contact */
    ownerName: 'Mrs. K. Kowsalya',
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
      { label: 'Courses', href: '#courses' },
      { label: '2-Wheeler', href: '#two-wheeler' },
      { label: '4-Wheeler', href: '#four-wheeler' },
      { label: 'Journey', href: '#journey' },
      { label: 'Rules & Conditions', href: '#road-signs' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Enquiry', href: '#enquiry' },
      { label: 'Contact', href: '#contact' }
    ],

    /* Hero section copy (Section 7 of specification) */
    hero: {
      headline: 'Drive with Confidence. Fly with Freedom.',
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
        durations: '10, 15, or 20 days total · includes Theory + Simulation + Road (1 hr/day)',
        description:
          'Covers theory, simulation, basic vehicle controls, and practical road driving — all combined within your chosen 10-day, 15-day, or 20-day total.',
        highlights: [
          'School cars available (individual 1-on-1 sessions)',
          '10, 15, or 20 days total = Theory + Simulation + Road combined',
          'Basic controls progressing smoothly to Pollachi road practice',
          'Flexible Monday to Saturday scheduling'
        ],
        note: 'Exact day-by-day pace tailored to your progress by Lady Wings.',
        feeSummary: 'See fee breakdown below'
      },
      {
        id: 'refresher',
        code: '03',
        title: 'Refresher / Confidence Course',
        subtitle: 'Confident Drive — 2W & 4W Refresher',
        durations: 'Two-Wheeler: Rs 500 / class · Four-Wheeler: Rs 850 / class',
        description:
          'Designed for learners who already know the basics and want calm, patient on-road practice to build everyday driving confidence.',
        highlights: [
          'Two-Wheeler Refresher: Rs 500 per class',
          'Four-Wheeler Refresher: Rs 850 per class',
          'Individual, unhurried practice sessions',
          'Focus areas tailored to your comfort level'
        ],
        note: 'Per-class refresher batches arranged individually by enquiry.',
        feeSummary: '2W: Rs 500/class · 4W: Rs 850/class'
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
          'Mrs. K. Kowsalya discusses your goals, prior experience, preferred schedule, and suitable course option.'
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
          'Your chosen 10, 15, or 20-day plan combines Theory, Simulation, and Practical On-Road sessions within that total duration (e.g., 15 days total across all three).'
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

    /* Instructor Profile (Mrs. K. Kowsalya ONLY — Section 12) */
    instructor: {
      name: 'Mrs. K. Kowsalya',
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
              text: '10, 15 and 20-day courses (1 hour per day, individual training). Choosing 10, 15, or 20 days covers Theory + Simulation + Practical Road within that exact total number of days.'
            },
            {
              title: 'What you learn',
              text: 'Theory & road rules, simulation control practice, basic vehicle features, and practical on-road driving — paced within your selected 10, 15, or 20-day total.'
            },
            {
              title: 'Theory',
              text: 'Included within your chosen 10, 15, or 20-day plan (day-wise pacing adjusted to your comfort).'
            },
            {
              title: 'Simulation',
              text: 'Included within your chosen 10, 15, or 20-day plan to build control confidence before traffic.'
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
              title: 'Course format & fee',
              text: 'Two-Wheeler Refresher: Rs 500 per class · Four-Wheeler Refresher: Rs 850 per class. Class schedule is arranged individually by enquiry.',
              statusLabel: 'Per-class refresher rate'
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
        twoWheelerFee: 'Rs 500 per class',
        fourWheelerFee: 'Rs 850 per class',
        feeLabel: 'Two-Wheeler: Rs 500 / class · Four-Wheeler: Rs 850 / class'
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

    /* Driving School Practical Features: Skill Roadmaps, Timings, RTO & Road Signs */
    skillRoadmaps: {
      twoWheeler: [
        {
          stage: 'Classes 1 – 2',
          title: 'Balance, Stand & Basic Controls',
          detail: 'Getting comfortable with scooter weight, centre/side stand, seating posture, mirrors, horn, and gentle throttle-brake control on quiet streets.'
        },
        {
          stage: 'Classes 3 – 4',
          title: 'Straight Balance & Smooth Turning',
          detail: 'Riding steadily at slow speeds, using indicators before left/right turns, gentle U-turns, and safe stopping without foot wobble.'
        },
        {
          stage: 'Classes 5 – 7',
          title: 'Figure-8, Speed Breakers & Narrow Lanes',
          detail: 'Controlling speed over humps, navigating curves, maintaining safe gap beside parked vehicles, and building real balance control.'
        },
        {
          stage: 'Classes 8 – 10',
          title: 'Pollachi Town Traffic & Parking',
          detail: 'Merging calmly into Pollachi streets, handling signals/junctions, roadside parking, and independent solo riding readiness.'
        }
      ],
      fourWheeler: [
        {
          stage: 'Days 1 – 3',
          title: 'Cockpit Controls, Seating & Steering',
          detail: 'Adjusting seat and mirrors, steering wheel grip, dashboard warning lights, gentle acceleration/braking, and quiet straight-line control.'
        },
        {
          stage: 'Days 4 – 7',
          title: 'Smooth Turns, Judgement & Reversing',
          detail: 'Left-right road width judgement, timely indicator use, controlled reversing in a straight line, and neat curbside stopping.'
        },
        {
          stage: 'Days 8 – 14',
          title: 'Road Traffic, Overtaking & Parking Bays',
          detail: 'Sharing roads calmly with two-wheelers and buses, roundabouts, parallel/angled parking practice, and gentle slope/ramp control.'
        },
        {
          stage: 'Days 15 – 20',
          title: 'Kovai Road, Highway & Independent Drive',
          detail: 'Broader Pollachi arterial & Kovai Road stretches, lane discipline, dusk/traffic awareness, and confident solo city driving.'
        }
      ]
    },

    dailyTimeSlots: [
      {
        title: 'Early Morning Batch',
        hours: '6:00 AM – 10:00 AM',
        bestFor: 'Ideal for working women & low-traffic confidence practice',
        selectValue: 'Morning (6:00 AM – 10:00 AM)',
        accent: 'rose'
      },
      {
        title: 'Midday Comfort Batch',
        hours: '10:00 AM – 2:00 PM',
        bestFor: 'Popular with homemakers & learners preferring quieter daytime hours',
        selectValue: 'Midday (10:00 AM – 2:00 PM)',
        accent: 'orchid'
      },
      {
        title: 'Afternoon / College Batch',
        hours: '2:00 PM – 6:00 PM',
        bestFor: 'Convenient for college students & afternoon schedules',
        selectValue: 'Afternoon (2:00 PM – 6:00 PM)',
        accent: 'peach'
      },
      {
        title: 'Flexible Custom Timing',
        hours: 'Monday – Saturday · 1 Hour / Day',
        bestFor: 'Reschedule easily by informing Mrs. K. Kowsalya in advance',
        selectValue: 'Flexible (6:00 AM – 6:00 PM)',
        accent: 'teal'
      }
    ],

    rtoStages: [
      {
        step: '01',
        title: 'Learner’s Licence (LL)',
        detail: 'Document check, Parivahan online application support, and computerised road signs & safety test preparation at Pollachi RTO.'
      },
      {
        step: '02',
        title: '30-Day Guided Practice',
        detail: 'Hold your LL for at least 30 days while completing practical training with visible red “L” signage and a licensed co-rider.'
      },
      {
        step: '03',
        title: 'Permanent Licence (DL) Test',
        detail: 'Guidance on test day track manoeuvres (figure-8 for scooter, parking/reverse & road control for car) as applicable to the RTO slot.'
      },
      {
        step: '04',
        title: 'Official RTO Approval',
        detail: 'Test assessment and licence card/digital issuance are carried out strictly by the official Pollachi RTO authorities.'
      }
    ],

    rtoChecklist: [
      {
        id: 'aadhaar-age',
        title: 'Aadhaar Card / Age Proof (18+ years)',
        detail: 'Official government age and identity proof required for learner and permanent licence application.'
      },
      {
        id: 'photos-sign',
        title: 'Passport-size photos & signature',
        detail: 'Recent passport-size photographs and digital signature for Parivahan RTO application.'
      },
      {
        id: 'llr-approved',
        title: 'Learner’s Licence (LLR) Approved',
        detail: 'Approved LLR held for at least 30 days before taking the permanent driving test.'
      },
      {
        id: 'h-track',
        title: 'H Track Practice Completed',
        detail: 'Mastered figure-8 and H-track smooth manoeuvres on the practice ground.'
      },
      {
        id: 'reverse-parking',
        title: 'Reverse & Parking Practice Mastered',
        detail: 'Confident parking, reverse driving, and spatial judgement.'
      },
      {
        id: 'road-confidence',
        title: 'Real Road Driving Confidence',
        detail: 'Ready to navigate Pollachi town traffic, junctions, and signals smoothly.'
      },
      {
        id: 'test-helmet',
        title: 'Compulsory Helmet for 2-Wheeler Test',
        detail: 'ISI-approved helmet worn securely during the scooter test track.'
      },
      {
        id: 'vehicle-puc',
        title: 'Pollution Certificate (PUC) for Vehicle',
        detail: 'Valid Pollution Under Control certificate if using own training vehicle.'
      },
      {
        id: 'vehicle-insurance',
        title: 'Vehicle Insurance',
        detail: 'Active third-party or comprehensive insurance papers for the test vehicle.'
      },
      {
        id: 'vehicle-mirrors',
        title: 'Vehicle with Rearview Mirrors',
        detail: 'Both left and right rearview mirrors fitted and properly adjusted.'
      },
      {
        id: 'not-modified',
        title: 'Vehicle Not Over-Modified',
        detail: 'Vehicle in standard RTO-compliant condition without unauthorised loud exhausts or illegal alterations.'
      }
    ],

    roadSigns: [
      {
        id: 'stop',
        category: 'mandatory',
        categoryLabel: 'Mandatory',
        name: 'STOP',
        meaning: 'Come to a complete halt before the stop line and check traffic before moving (car & scooter).'
      },
      {
        id: 'no-entry',
        category: 'mandatory',
        categoryLabel: 'Mandatory',
        name: 'No Entry',
        meaning: 'Vehicles (cars and two-wheelers) are strictly prohibited from entering this road or lane.'
      },
      {
        id: 'one-way',
        category: 'mandatory',
        categoryLabel: 'Mandatory',
        name: 'No Right Turn',
        meaning: 'Right turn is prohibited ahead; follow permitted direction signs.'
      },
      {
        id: 'no-left-turn',
        category: 'mandatory',
        categoryLabel: 'Mandatory',
        name: 'No Left Turn',
        meaning: 'Left turn is prohibited ahead for both cars and scooters.'
      },
      {
        id: 'speed-limit',
        category: 'mandatory',
        categoryLabel: 'Mandatory',
        name: 'Speed Limit (40 km/h)',
        meaning: 'Do not exceed 40 km/h in this zone; stay alert for pedestrians and junctions.'
      },
      {
        id: 'u-turn-ban',
        category: 'mandatory',
        categoryLabel: 'Mandatory',
        name: 'U-Turn Prohibited',
        meaning: 'Do not make a U-turn at this stretch; continue until an authorised turning bay.'
      },
      {
        id: 'horn-prohibited',
        category: 'mandatory',
        categoryLabel: 'Mandatory',
        name: 'Horn Prohibited',
        meaning: 'Do not sound horn near schools, hospitals, and silent zones.'
      },
      {
        id: 'no-parking',
        category: 'mandatory',
        categoryLabel: 'Mandatory',
        name: 'No Parking / No Stopping',
        meaning: 'Parking or stopping is prohibited to keep traffic flowing smoothly.'
      },
      {
        id: 'school-ahead',
        category: 'cautionary',
        categoryLabel: 'Cautionary',
        name: 'School Ahead',
        meaning: 'Slow down immediately; children may cross unexpectedly near school timings.'
      },
      {
        id: 'pedestrian',
        category: 'cautionary',
        categoryLabel: 'Cautionary',
        name: 'Pedestrian Crossing',
        meaning: 'Reduce speed and always yield right-of-way to people crossing at zebra stripes.'
      },
      {
        id: 'narrow-road',
        category: 'cautionary',
        categoryLabel: 'Cautionary',
        name: 'Narrow Road / Curve',
        meaning: 'Carriageway narrows or bends ahead; keep left and avoid overtaking.'
      },
      {
        id: 'slippery-road',
        category: 'cautionary',
        categoryLabel: 'Cautionary',
        name: 'Slippery Road',
        meaning: 'Road surface may be slick when wet; avoid sudden braking or sharp steering.'
      },
      {
        id: 'steep-ascent',
        category: 'cautionary',
        categoryLabel: 'Cautionary',
        name: 'Steep Ascent / Descent',
        meaning: 'In a car, use lower gear and handbrake on slopes. On a scooter, maintain steady throttle.'
      },
      {
        id: 'hospital',
        category: 'informatory',
        categoryLabel: 'Informatory',
        name: 'Hospital Nearby',
        meaning: 'Medical facility close by — drive quietly, avoid unnecessary honking, keep lane clear.'
      },
      {
        id: 'parking-lot',
        category: 'informatory',
        categoryLabel: 'Informatory',
        name: 'Parking Facility',
        meaning: 'Designated parking bay for cars and two-wheelers.'
      }
    ],

    llMockQuiz: [
      {
        question: '1. Which shape and colour identify a Mandatory STOP sign on Indian roads?',
        options: [
          'Blue circular board with white border',
          'Red octagonal sign with white STOP letters',
          'Yellow diamond warning board'
        ],
        answerIndex: 1,
        explanation: 'STOP is always a red octagon — bring your scooter or car to a full standstill before moving.'
      },
      {
        question: '2. When approaching a zebra pedestrian crossing where people are waiting to cross, what must you do?',
        options: [
          'Honk loudly so pedestrians wait',
          'Accelerate quickly before they step out',
          'Slow down, stop before the white line, and let pedestrians cross safely'
        ],
        answerIndex: 2,
        explanation: 'Pedestrians always have right-of-way at marked crossings.'
      },
      {
        question: '3. While practising with a Learner’s Licence (LL) on public roads, what rule applies?',
        options: [
          'Display a red “L” plate clearly and ride/drive under a licensed supervisor’s guidance',
          'Drive solo on highways at any time without signage',
          'Helmet or seatbelt is optional during practice'
        ],
        answerIndex: 0,
        explanation: 'Indian Motor Vehicles rules require clear “L” plates front and back plus an instructor/licensed supervisor and safety gear.'
      },
      {
        question: '4. What is the minimum age in India to apply for a gearless two-wheeler (with engine > 50cc) or car Permanent Driving Licence?',
        options: [
          '16 years',
          '18 years',
          '21 years'
        ],
        answerIndex: 1,
        explanation: 'You must be 18 years or older to apply for standard scooter and car licences.'
      },
      {
        question: '5. Inside a Hospital Silence Zone or near a School Ahead triangle sign, you should:',
        options: [
          'Use high beam and continuous horn',
          'Slow down, keep a safe following gap, and avoid honking',
          'Overtake slower vehicles immediately'
        ],
        answerIndex: 1,
        explanation: 'Both school and hospital zones require reduced speed, extra awareness, and no unnecessary horn usage.'
      }
    ],

    /* Enquiry / booking-request form status messages */
    formMessages: {
      success: 'Enquiry sent successfully, we will call you soon.',
      errorGeneric:
        'Could not send email enquiry right now. Please try clicking "Send via WhatsApp" instead or call Mrs. K. Kowsalya at 8248054355.'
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
