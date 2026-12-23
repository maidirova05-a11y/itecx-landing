import type { Content } from './ru'

/** English translation — same structure as ru.ts, enforced by the Content type. */
export const en: Content = {
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Formats', href: '#formats' },
    { label: 'Stages', href: '#stages' },
    { label: 'Italy', href: '#italy' },
    { label: 'Guide', href: '/en/guide' },
    { label: 'Regulations', href: '/en/polozhenie' },
    { label: 'FAQ', href: '#faq' },
  ],

  hero: {
    eyebrow: 'International scientific platform',
    title: 'ITECX — a congress in science, engineering, and mathematics',
    subtitle:
      'Research by school students, university students, and scientists — from the school stage to the international final in Italy.',
    ctaPrimary: 'About the congress',
    ctaSecondary: 'Final in Italy',
  },

  about: {
    kicker: 'About the congress',
    title: 'The First Fibonacci International Congress on Engineering, Technology, and Mathematics',
    fullName: 'Known as ITECX',
    text: 'A scientific platform where school students, university students, and teachers present their research, join discussions, and meet like-minded people from universities around the world. Organised by the Astana Daryny Center and the international education company AZ GROUP LLC.',
  },

  mission: {
    kicker: 'Mission',
    title: 'Raising a generation of researchers ready to offer world-class solutions',
    items: [
      {
        title: 'Research skills',
        text: 'Research, project work, and scientific writing guided by mentors.',
      },
      {
        title: 'International exchange',
        text: 'Meeting scientists and students from other countries and presenting in English.',
      },
      {
        title: 'Innovation in education',
        text: 'Projects that bring new technology into learning.',
      },
    ],
  },

  formats: {
    kicker: 'Participation formats',
    title: 'Two tracks — one scientific standard',
    categoriesLabel: 'Fields',
    categories: [
      'Engineering and technology',
      'Information technology',
      'Mathematics and applied mathematics',
      'Robotics',
      'Artificial intelligence',
      'Environmental and sustainable technologies',
      'Innovation in education',
    ],
    tracks: [
      {
        name: 'ITECX college',
        audience: 'School students, grades 3–11(12)',
        text: 'Present research papers and projects — individually or in a team of up to 5 with a research supervisor.',
        path: ['School stage', 'National congress', 'World final in Rome'],
      },
      {
        name: 'ITECX academic',
        audience: 'College and university students, teachers and faculty',
        text: 'Give research talks and share their work with the academic community.',
        path: ['National congress', 'World final in Rome'],
      },
    ],
  },

  stages: {
    kicker: 'Stages',
    title: 'A project’s path from school to Italy',
    items: [
      {
        step: '01',
        title: 'School stage',
        text: 'Each school holds its own congress. A jury of teachers selects the best projects.',
      },
      {
        step: '02',
        title: 'National congress',
        text: 'An expert jury scores the work on a 75-point scale. Winners and prize-winners receive Astana Daryny Center diplomas and the right to take part in the world final.',
      },
      {
        step: '03',
        title: 'World final in Rome',
        text: 'A talk and a poster in English before scientists and students from many countries.',
      },
    ],
    note: 'At every stage, teachers and mentors help with research, data collection, and scientific writing.',
    calendarTitle: 'Calendar 2026–2027',
    calendar: [
      { date: 'January 2027', place: 'Baku', label: 'Stage abroad', abroad: true },
      { date: '13 March 2027', place: 'Astana', label: 'National selection', abroad: false },
      { date: '21–25 April 2027', place: 'Antalya', label: 'International stage', abroad: true },
      { date: '24 September 2027', place: 'Astana', label: 'National selection', abroad: false },
      { date: '1–5 December 2027', place: 'Rome', label: 'International stage', abroad: true },
    ],
  },

  italyStage: {
    kicker: 'International stage',
    title: 'The world final is in Rome',
    text: 'Winners and prize-winners of the national congress earn the right to take part in the world final in Rome. The organisers announce the terms, registration and logistics separately.',
    publicationTitle: 'Publication in Fibonacci',
    publication:
      'The best works of the final are considered for publication in the indexed scientific journal Fibonacci.',
  },

  requirements: {
    kicker: 'Requirements',
    title: 'What participants prepare',
    items: [
      {
        value: '4',
        unit: 'sections',
        title: 'Research paper',
        text: 'Research aim, methodology, results, and conclusions.',
      },
      {
        value: '10',
        unit: 'min',
        title: 'Oral talk',
        text: 'A presentation to the jury in an academic format.',
      },
      {
        value: '5',
        unit: 'people',
        title: 'Team',
        text: 'Take part on your own or in a team of up to 5 with a research supervisor.',
      },
    ],
    rules: [
      {
        title: 'Poster',
        text: 'The project is presented as a poster with visual and text materials.',
      },
      {
        title: 'Language',
        text: 'The congress working languages are Kazakh, Russian and English. The world final is in English.',
      },
      {
        title: 'Originality',
        text: 'Your own work only, free of plagiarism, with all citations properly formatted.',
      },
    ],
  },

  criteria: {
    kicker: 'Criteria',
    title: 'How projects are evaluated',
    intro: 'The jury scores each work in three areas, each with five criteria rated from 1 to 5. The maximum is 75 points and the pass mark is 40. Ties are decided by the Research work area.',
    items: [
      { title: 'Research work', text: 'Up to 25 points: how sound and reliable the aim, methods and results are.', aspects: ['Aim and hypothesis', 'Methodology', 'Reliability of results', 'Depth of the topic', 'Results match the aims'] },
      { title: 'Design and visualisation', text: 'Up to 25 points: how well the slides and poster explain the research.', aspects: ['Slide and poster structure', 'Visual clarity', 'Logical structure', 'Spelling, grammar and academic style', 'Practical application'] },
      { title: 'Presentation and public defence', text: 'Up to 25 points: how the participant presents and answers the jury’s questions.', aspects: ['Confidence and persuasiveness', 'Intonation, pace and body language', 'Command of materials and equipment', 'Answers to jury questions', 'Openness to criticism'] },
    ],
  },

  projectJourney: {
    kicker: 'How to build a project',
    title: '12 steps to a finished work',
    phases: [
      {
        title: 'Research',
        steps: [
          { title: 'Choosing a topic', hint: 'A question you care about and can actually test.' },
          { title: 'Formulating a hypothesis', hint: 'An assumption your research will confirm or refute.' },
          { title: 'Choosing a methodology', hint: 'Experiment, survey, modeling, or calculation — whatever fits the task.' },
          { title: 'Conducting research', hint: 'Follow the plan and record every step.' },
          { title: 'Collecting data', hint: 'The measurements and observations your conclusions rest on.' },
          { title: 'Analyzing data', hint: 'Process the results: tables, charts, statistics.' },
        ],
      },
      {
        title: 'Research paper',
        steps: [
          { title: 'Drawing conclusions', hint: 'Answer the original question: was the hypothesis confirmed?' },
          { title: 'Writing the research paper', hint: 'Research aim, methodology, results, and conclusions.' },
          { title: 'Getting feedback', hint: 'Show the work to your mentor and address the comments.' },
        ],
      },
      {
        title: 'Defense',
        steps: [
          { title: 'Preparing the presentation', hint: 'A talk of up to 10 minutes with a clear structure.' },
          { title: 'Preparing the poster', hint: 'A visual board with images and text.' },
          { title: 'Submitting the application', hint: 'Register for the congress through the form on the site.' },
        ],
      },
    ],
  },

  guideTeaser: {
    kicker: 'Participant guide',
    title: 'How to build a project — and how it’s judged',
    text: '12 steps from choosing a topic to applying and the jury’s 3 scoring areas (up to 75 points) — on a separate page.',
    cta: 'Open the guide',
  },

  guide: {
    kicker: 'Participant guide',
    title: 'How to build a project — and how it’s judged',
    lead: '12 steps from idea to application and the 3 scoring areas the jury uses.',
    stepsLink: 'Steps',
    criteriaLink: 'Criteria',
    phaseLabel: 'Phase',
    ctaTitle: 'Project ready?',
    ctaText: 'Register — the organizers will tell you about the upcoming stage.',
    seo: {
      title: 'Participant guide — ITECX',
      description: 'How to prepare a research project for the ITECX congress: 12 steps from choosing a topic to applying, and the jury’s 3 scoring areas — up to 75 points.',
    },
  },

  faq: {
    kicker: 'FAQ',
    title: 'The essentials, briefly',
    subtitle: 'Answers to the questions participants and teachers ask most often.',
    items: [
      {
        q: 'Who can take part in the ITECX congress?',
        a: 'ITECX college is for school students in grades 3–11(12); ITECX academic is for college and university students, school and college teachers, and university faculty, including Doctors of Science and PhD holders. You can take part individually or in a team of up to 5 with a research supervisor. Fields: engineering and technology, information technology, mathematics and applied mathematics, robotics, artificial intelligence, environmental and sustainable technologies, and innovation in education.',
      },
      {
        q: 'What stages does the congress consist of?',
        a: 'For school students: the school stage, the national congress, and the world final in Rome. The academic format starts directly at the national stage.',
      },
      {
        q: 'How can a school or a teacher take part?',
        a: 'Each school holds its own school congress, and a jury of teachers selects the best projects for the national stage. At every stage, teachers and mentors support participants with research, data collection, and scientific writing.',
      },
      {
        q: 'Which language should I present in?',
        a: 'The congress working languages are Kazakh, Russian and English. The world final is in English.',
      },
      {
        q: 'What does a participant need to prepare?',
        a: 'A research paper (abstract) covering the research aim, methodology, results and conclusions, an oral talk of up to 10 minutes, and a poster with visual and text materials.',
      },
      {
        q: 'How are projects evaluated?',
        a: 'The jury scores three areas worth 25 points each: research work, design and visualisation, and presentation and public defence. Each area has five criteria rated from 1 to 5. The maximum is 75 points and the pass mark is 40.',
      },
      {
        q: 'Is the participant’s research paper published?',
        a: 'The best works of the international final are considered for publication in the indexed Fibonacci scientific journal. Participants prepare the paper in advance — research aim, methodology, results, and conclusions.',
      },
      {
        q: 'How do I get to the world final in Rome?',
        a: 'Winners and prize-winners of the congress earn the right to take part in the world final in Rome. The pass mark for selection is 40 out of 75. The organisers announce the terms, registration and logistics separately.',
      },
      {
        q: 'What do participants gain?',
        a: 'All participants receive certificates. Winners and prize-winners receive 1st, 2nd and 3rd degree diplomas of the Astana Daryny Center (via jetistik.kz) and the right to take part in the world final in Rome. The best works of the final are considered for publication in the Fibonacci journal.',
      },
      {
        q: 'How much does participation cost?',
        a: 'Participation is a paid educational service: the organizers announce the cost in official information materials. Payment is accepted in tenge by bank transfer, including online payment and instalments; cancellation and refund terms are set out in the public offer.',
      },
      {
        q: 'How do I apply?',
        a: 'Click “Register” — it opens the online form. Registration is required and runs within the deadlines in the information letter; the number of projects for the 2026–2027 academic year is limited to 40. The organizers will get in touch about the upcoming stage.',
      },
      {
        q: 'Where can I read the official congress rules?',
        a: 'In the Congress Regulations at itecx.kz/en/polozhenie, where you can also download the signed document.',
      },
    ],
  },

  apply: {
    kicker: 'Registration',
    title: 'Ready to present your project?',
    subtitle: 'Registration takes a couple of minutes.',
    cta: 'Register',
    consentBefore: 'How we process your data is described in the ',
    consentLink: 'privacy policy',
    consentAfter: '.',
  },

  footer: {
    name: 'ITECX',
    tagline: 'ITECX — a congress in science, engineering, and mathematics',
  },

  privacy: {
    backHome: 'Back to home',
    kicker: 'Legal information',
    title: 'Privacy Policy',
    updatedLabel: 'Updated',
    updatedDate: 'December 9, 2026',
    intro:
      'This document explains in plain language what data a visitor to itecx.kz leaves behind, why the ITECX organizers need it, and what you can do about it.',
    tocTitle: 'Contents',
    sections: [
      {
        id: 'general',
        title: 'General provisions',
        paragraphs: [
          'itecx.kz is the official website of the ITECX congress (First Fibonacci International Congress on Engineering, Technology, and Mathematics) in Kazakhstan. Here we present the congress and accept applications to take part.',
          'We process personal data in line with the Law of the Republic of Kazakhstan “On Personal Data and Their Protection”. By ticking the consent box in the form and submitting it you consent to the processing of the data it contains on the terms of this document.',
          'If you disagree with anything below, simply do not submit the form — you can read about the congress without it.',
          'The owner and operator of the database containing participants’ personal data is AZ GROUP LLC (BIN 241140003039; 27 Askar Tokpanov St., Ak-Bulak-3, Astana, Republic of Kazakhstan). Personal data is collected and processed only with the consent of the data subject or their legal representative, given by a separate checkbox in the participant form.',
        ],
        items: [],
      },
      {
        id: 'data',
        title: 'What data we collect',
        paragraphs: [
          'You give us every piece of data yourself, through the participant form on the “Registration” page. We ask only for what is needed to contact a participant, process their entry and pass the project to the jury:',
        ],
        items: [
          'the participant’s full name (for a team project, the captain’s) and the other team members',
          'phone number and, optionally, email address',
          'track: ITECX college (school students, grades 3–11(12)) or ITECX academic (students, teachers, lecturers); grade or status',
          'educational institution and city',
          'project title, field, presentation format and presentation language',
          'the research supervisor’s full name and position',
          'a comment — optional',
        ],
      },
      {
        id: 'technical',
        title: 'Technical data',
        paragraphs: [
          'When the form is submitted, the server briefly sees the sender’s IP address — it is used solely to cut off spam and automated submissions. The applications database stores only an irreversible hash of the IP address, not the address itself.',
          'Traffic-source markers are stored together with the application: the utm parameters of the link you arrived through, the address of the referring site, and the page on which you opened itecx.kz. They tell the organizers which ads and publications bring participants; the markers are tied to a specific person only through the application itself.',
          'When you click a registration button, the site records only the fact that you went to the form: the time, the page language, where the button was, and the same traffic-source markers. Your name, contacts and IP address are not part of this record; to prevent abuse, the server keeps only an irreversible hash of the IP address and deletes it after one day.',
          'We do not determine your location, do not build advertising profiles, and do not track you across other websites.',
        ],
        items: [],
      },
      {
        id: 'purpose',
        title: 'Why we need it',
        paragraphs: ['The data you leave is used only to work with your application:'],
        items: [
          'to contact you and answer your questions about the congress',
          'to determine the right format — ITECX college or ITECX academic',
          'to guide the participant through the school, national, and international stages',
          'to share organizational details: dates and requirements for the research paper, poster, and presentation',
          'to keep internal records of applications and anonymized statistics by region and institution',
        ],
      },
      {
        id: 'sharing',
        title: 'Who we share your data with',
        paragraphs: [
          'The full list of applications is visible only to the congress organizers — the panel is password-protected. Beyond them, data may reach:',
        ],
        items: [
          'services the website cannot run without (see “External services”) — only to the extent their work requires',
          'jury members and stage coordinators — only the part concerning your project',
          'the organizers of the international final in Italy — for participants who passed the national stage, and only the data needed for registration at the final and publication in the Fibonacci scientific journal; this cross-border transfer is made on the basis of your consent and in the manner set out in Article 16 of the Law “On Personal Data and Their Protection”',
          'state authorities — where the law of the Republic of Kazakhstan requires it',
        ],
      },
      {
        id: 'services',
        title: 'External services',
        paragraphs: ['The site relies on a few external services, and each of them sees only the necessary minimum:'],
        items: [
          'the AZ GROUP registration system (azgroup.kz), run by the congress organizer AZ GROUP LLC: the participant form is stored in its database on servers in Kazakhstan, from where managers contact the participant',
          'hosting and database — the website and the applications table physically live on their servers',
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies',
        paragraphs: [
          'There are no advertising cookies on this site. Visit statistics are collected by Yandex.Metrica and Google Analytics: they set their own cookies and record, without identifying you, which pages were opened, navigation and on-page actions. You can turn them off by blocking cookies in your browser or with a content blocker.',
          'Besides that, technical values are kept in your browser storage:',
        ],
        items: [
          'the interface language you chose — so the right version opens on your next visit',
          'traffic-source markers (utm and the site you came from) — kept for the browser tab, to understand where an application came from',
          'the organizer panel login token — for organizers only; it lives 12 hours and is erased when the tab is closed',
        ],
      },
      {
        id: 'retention',
        title: 'How long we keep it',
        paragraphs: [
          'Applications are kept for the duration of the current congress cycle and a reasonable period afterwards — for record-keeping and for inviting participants to the next season.',
          'As soon as the data is no longer needed, or you ask us to remove it, we delete the record from the database and from the CRM.',
          'The database holding participant forms is located in the Republic of Kazakhstan.',
        ],
        items: [],
      },
      {
        id: 'children',
        title: 'Children’s data',
        paragraphs: [
          'ITECX college is for school students from grade 3 to grade 11, so we treat their data with particular care.',
        ],
        items: [
          'an application for a minor is submitted by a parent, legal guardian, or a mentor teacher with their consent',
          'we ask only for what is needed to take part: full name, contacts, grade, institution and project details — nothing beyond that',
          'do not enter health information, national ID numbers, document numbers, or other sensitive details: they are not needed to take part',
        ],
      },
      {
        id: 'security',
        title: 'How your data is protected',
        paragraphs: ['We protect applications with technical measures rather than promises:'],
        items: [
          'the site runs over HTTPS only — the form travels through an encrypted channel',
          'every application is validated twice, in the browser and on the server, and database queries are parameterized',
          'submission rate is limited: no more than 20 forms per 10 minutes from one address; resending the same form does not create a duplicate',
          'the list of applications opens only after a password login; the password itself is never stored — only its hash — and the session expires after 12 hours',
          'a Content Security Policy and strict headers shield the site from embedding and third-party scripts',
        ],
      },
      {
        id: 'rights',
        title: 'What you can ask for',
        paragraphs: ['Regarding your own data, you have the right to:'],
        items: [
          'find out what data of yours we hold',
          'correct an inaccuracy',
          'delete your application',
          'withdraw your consent to processing',
          'appeal the operator’s actions to the authorized personal data protection body or to a court',
        ],
      },
      {
        id: 'requests',
        title: 'How to send a request',
        paragraphs: [
          'An email to the address in the “Contacts” section is enough. If you gave no email in the form, include the participant’s full name and the phone number from the form so we can find the application. We reply within the time limits set by the legislation of the Republic of Kazakhstan.',
          'Withdrawing consent means we stop processing the data — taking part in the congress through the website will no longer be possible.',
        ],
        items: [],
      },
      {
        id: 'updates',
        title: 'Updates to this document',
        paragraphs: [
          'This policy may change — for instance, if a new service or participation format appears. The current version always lives at this address, and the date of the last update is shown at the top of the page.',
          'We try to announce material changes in advance: on the website or by email to those who submitted an application.',
        ],
        items: [],
      },
    ],
    contacts: {
      title: 'Contacts',
      text: 'Write to the congress organizers — we will answer any question about your data and correct or delete it on request.',
      emailLabel: 'Email',
      email: 'info@az-group.kz',
      siteLabel: 'Website',
      site: 'itecx.kz',
    },
    rights: '© 2026 ITECX Kazakhstan. All rights reserved.',
    seo: {
      title: 'Privacy Policy — ITECX',
      description:
        'How ITECX handles personal data from applications on itecx.kz: what we collect, why, who we share it with, how long we keep it and how to delete it.',
    },
  },

  oferta: {
    kicker: 'Legal',
    title: 'Public Offer',
    updatedLabel: 'Updated',
    updatedDate: '18 February 2026',
    intro:
      'Terms for paid educational services: payment, refunds, the rights and obligations of the parties and the details of the Contractor, AZ GROUP LLC.',
    tocTitle: 'Contents',
    rights: '© AZ GROUP LLC. All rights reserved.',
    sections: [
      {
        id: 'oferta-s1',
        title: 'General provisions',
        blocks: [
          '1.1. This Offer sets out the procedure and terms for the paid educational services provided by the Contractor. These include olympiads, championships, trainings, courses, webinars, seminars, trips abroad and other events held under the AZ GROUP brand.',
          '1.2. Acceptance of this Offer means the Customer’s full and unconditional agreement with all of its terms and is equivalent to concluding a service agreement.',
          '1.3. Acceptance is deemed to be full or partial payment by the Customer for the Contractor’s services (including payment by instalments).',
          '1.4. If the agreement is concluded in the interests of a minor, acceptance is made by the minor’s legal representative, who confirms that they have legal grounds to act on the minor’s behalf.',
        ],
      },
      {
        id: 'oferta-s2',
        title: 'Subject of the agreement',
        blocks: [
          '2.1. The Contractor undertakes to provide the Customer with educational services (olympiads, trainings, seminars, courses, tuition, webinars and other events), and the Customer undertakes to pay for them according to the established rates.',
          '2.2. The list, content, dates, format, duration and cost of the services are published on the Contractor’s official website https://www.azgroup.kz, in information letters and in official materials.',
          '2.3. If a particular service by its nature requires a separate written agreement (including comprehensive programmes, long-term study, international trips, or cases required by the legislation of the Republic of Kazakhstan), the parties conclude a separate agreement. In that case the terms of the separate agreement prevail over the terms of this Offer.',
        ],
      },
      {
        id: 'oferta-s3',
        title: 'Rights and obligations of the parties',
        blocks: [
          '3.1. The Contractor undertakes to:',
          [
            'organise and hold the event in accordance with the announced programme;',
            'notify the Customer if the time, venue or format of the event changes;',
            'process personal data in accordance with the legislation of the Republic of Kazakhstan.',
          ],
          '3.2. The Customer undertakes to:',
          [
            'pay for the selected service on time;',
            'not distribute educational and methodological materials without the Contractor’s written consent;',
            'provide accurate and truthful information when registering.',
          ],
        ],
      },
      {
        id: 'oferta-s4',
        title: 'Cost of services and payment procedure',
        blocks: [
          '4.1. The cost of services is set by the Contractor and published on the official website and/or in official information materials.',
          '4.2. Payment is made in the national currency of the Republic of Kazakhstan, the tenge (KZT), by bank transfer, including online payment and instalments.',
          '4.3. Payment is considered made when the funds are received in the Contractor’s bank account.',
        ],
      },
      {
        id: 'oferta-s5',
        title: 'Cancellation and refunds',
        blocks: [
          '5.1. The Customer may withdraw from the agreement before the service begins.',
          '5.2. In the event of cancellation, the amount paid is refunded minus the expenses actually incurred by the Contractor in arranging the Customer’s participation.',
          '5.3. Such expenses may include:',
          [
            'registration fees charged by the event organisers;',
            'venue bookings;',
            'preparation of personalised materials;',
            'bank fees;',
            'visa fees;',
            'non-refundable air tickets;',
            'accommodation booking costs;',
            'other obligations to third parties.',
          ],
          '5.4. If the service includes travel or international participation, the amount withheld may depend on the terms of third parties (airlines, hotels, partners and other service providers).',
          '5.5. If the service has been partially provided, the refund is made in proportion to the part not provided, minus the expenses incurred.',
        ],
      },
      {
        id: 'oferta-s6',
        title: 'Liability of the parties',
        blocks: [
          '6.1. The parties are liable in accordance with the legislation of the Republic of Kazakhstan.',
          '6.2. The parties are released from liability for failure to perform their obligations in the event of force majeure in accordance with Article 359 of the Civil Code of the Republic of Kazakhstan.',
          '6.3. The Contractor is not liable if participation becomes impossible for reasons attributable to the Customer (visa refusal, breach of entry rules, failure to meet the event’s requirements, etc.).',
        ],
      },
      {
        id: 'oferta-s7',
        title: 'Personal data',
        blocks: [
          '7.1. The Customer consents to the processing and storage of their personal data for the purpose of performing this Offer.',
          '7.2. Personal data is processed in accordance with the Law of the Republic of Kazakhstan “On Personal Data and Their Protection”.',
        ],
      },
      {
        id: 'oferta-s8',
        title: 'Final provisions',
        blocks: [
          '8.1. This Offer is valid indefinitely from the moment it is published on the Contractor’s website.',
          '8.2. The Contractor may amend the Offer. The new version applies to legal relations arising after the date of its publication.',
          '8.3. Disputes are settled through negotiation; if no agreement is reached, they are resolved in court in accordance with the legislation of the Republic of Kazakhstan.',
        ],
      },
    ],
    details: {
      id: 'oferta-s9',
      title: 'Contractor’s details',
      rows: [
        { label: 'Company', value: 'AZ GROUP LLC (limited liability partnership)', href: '' },
        { label: 'Address', value: '27 Askar Tokpanov St., Ak-Bulak-3 residential area, Astana, Republic of Kazakhstan', href: '' },
        { label: 'BIN', value: '241140003039', href: '' },
        { label: 'Bank', value: 'Kaspi Bank JSC', href: '' },
        { label: 'KBe', value: '17', href: '' },
        { label: 'BIC', value: 'CASPKZKA', href: '' },
        { label: 'Account number', value: 'KZ04722S000042220281', href: '' },
        { label: 'E-mail', value: 'info@az-group.kz', href: 'mailto:info@az-group.kz' },
        { label: 'Website', value: 'https://www.azgroup.kz', href: 'https://www.azgroup.kz' },
      ],
    },
    seo: {
      title: 'Public Offer — ITECX',
      description:
        'The AZ GROUP LLC public offer for paid educational services: terms of participation, payment, refunds and the Contractor’s details.',
    },
  },

  polozhenie: {
    kicker: 'Official document',
    title: 'Congress Regulations',
    fullName: 'ITECX — Fibonacci International Congress on Engineering, Technology and Mathematics',
    intro:
      'Purpose, objectives, participants, fields, formats, procedure, evaluation criteria and awards of the ITECX International Scientific Congress. This is an English translation; the signed Kazakh and Russian versions are authoritative.',
    approval: [
      { label: 'Approved by', value: 'Head of the Astana Daryny Center for Identifying and Supporting Gifted Children and Talented Youth, Zh. Beisenbaeva' },
      { label: 'Agreed by', value: 'General Director of AZ GROUP LLC, A. Zapir' },
      { label: 'Date', value: '9 September 2026' },
    ],
    pdfCta: 'Download the original (PDF)',
    pdfNote: 'Signed and stamped scan, in Kazakh and Russian · 2.7 MB',
    tocTitle: 'Contents',
    rights: '© ITECX. Astana Daryny Center and AZ GROUP LLC.',
    sections: [
      {
        id: 'polozhenie-s1',
        title: 'General provisions',
        blocks: [
          '1.1. These Regulations set out the purpose, objectives and the procedure for organising and holding the International Scientific Congress “ITECX – Fibonacci International Congress on Engineering, Technology and Mathematics” (the Congress).',
          '1.2. The Congress is an international scientific and educational event aimed at developing the research activity of learners in engineering, technology and mathematics.',
          '1.3. The Congress is organised by the Astana Daryny Center for Identifying and Supporting Gifted Children and Talented Youth and the international education company AZ GROUP LLC.',
          '1.4. The Congress is held for participants from educational organisations of the Republic of Kazakhstan.',
          '1.5. The Congress is held in person or in a hybrid format (using distance learning technologies where necessary).',
          '1.6. Working languages of the Congress: Kazakh, English and Russian.',
        ],
      },
      {
        id: 'polozhenie-s2',
        title: 'Purpose and objectives',
        blocks: [
          '2.1. Purpose: to create conditions for developing the research potential of school pupils, college and university students, school and college teachers and university faculty, and to stimulate their interest in scientific and innovative work in STEAM fields.',
          '2.2. Objectives:',
          [
            'to identify and support gifted young people in science and technology;',
            'to develop skills in scientific research, analysis and academic writing;',
            'to build learners’ skills in public speaking and presenting research results;',
            'to promote engineering and technology fields;',
            'to develop international cooperation and academic exchange;',
            'to help integrate educational initiatives into the international scientific community.',
          ],
        ],
      },
      {
        id: 'polozhenie-s3',
        title: 'Participants',
        blocks: [
          '3.1. The following may take part in the Congress:',
          [
            'pupils of grades 3–11(12) of secondary education organisations;',
            'students of technical and vocational education organisations (colleges);',
            'university students;',
            'school and college teachers;',
            'university faculty, including Doctors of Science and PhD holders.',
          ],
          '3.2. Participation is individual or in a team of no more than 5 (five) people.',
          '3.3. Each team is accompanied by a research supervisor.',
          '3.4. The total number of projects for the 2026–2027 academic year is limited to no more than 40 (forty).',
        ],
      },
      {
        id: 'polozhenie-s4',
        title: 'Fields of the Congress',
        blocks: [
          'The Congress is held in the following fields:',
          [
            'engineering and technology;',
            'information technology;',
            'mathematics and applied mathematics;',
            'robotics;',
            'artificial intelligence;',
            'environmental and sustainable technologies;',
            'innovation in education.',
          ],
        ],
      },
      {
        id: 'polozhenie-s5',
        title: 'Participation formats',
        blocks: [
          '5. Projects may be presented at the Congress in the following formats:',
          [
            '5.1. Oral presentation: a talk of up to 10 minutes.',
            '5.2. Poster defence: presenting the project as a poster with visual and text materials.',
            '5.3. Scientific paper (Abstract): a short scientific work covering the research aim, methodology, results and conclusions.',
          ],
        ],
      },
      {
        id: 'polozhenie-s6',
        title: 'Procedure',
        blocks: [
          '6.1. The Congress is held on the dates stated in the organisers’ information letter.',
          '6.2. To take part, each participant or team must complete online registration within the set deadline.',
          '6.3. Participants register through a dedicated online form. Registration link: https://itecx.kz/en/register',
          '6.4. When registering, participants must provide all the information and materials required by these Regulations, complete and accurate.',
          '6.5. The participant and/or team members are responsible for the accuracy of the information given in the registration form.',
          '6.6. Participants who have not registered are not admitted to the Congress.',
          '6.7. Participants present their projects in the field they have chosen.',
          '6.8. Projects are evaluated by an expert jury.',
        ],
      },
      {
        id: 'polozhenie-s7',
        title: 'Evaluation criteria',
        blocks: [
          '7.1. Jury members evaluate the research projects submitted to the Congress in three main areas. Each criterion is scored from 1 to 5 points.',
          '7.1.1. Research work — up to 25 points:',
          [
            'clear statement of the research aim and hypothesis;',
            'methodology suited to the research topic and clearly described;',
            'scientific soundness and reliability of the results;',
            'depth and thoroughness in covering the research topic;',
            'results consistent with the stated aims and objectives.',
          ],
          '7.1.2. Design and visualisation — up to 25 points:',
          [
            'well-structured, professional slides and/or poster;',
            'visual materials that help the audience understand the research topic;',
            'a logical presentation structure;',
            'correct spelling, grammar and academic style;',
            'clear presentation of the practical application of the results.',
          ],
          '7.1.3. Presentation and public defence — up to 25 points:',
          [
            'confident and persuasive delivery;',
            'effective use of intonation, pace and body language;',
            'confident command of the presentation materials and equipment;',
            'precise, complete and substantive answers to the jury’s questions;',
            'openness to criticism and recommendations.',
          ],
          '7.2. Each individual criterion is scored on a scale from 1 to 5:',
          [
            '5 points — the criterion is fully met at a high level;',
            '4 points — the criterion is met at a good level with minor shortcomings;',
            '3 points — the criterion is met at a satisfactory level;',
            '2 points — the criterion is partly met with significant shortcomings;',
            '1 point — the criterion is met at an insufficient level.',
          ],
          '7.3. A participant’s final score is the sum of the points in the three areas.',
          '7.4. The maximum score is 75 points.',
          '7.5. The pass mark for the next stage of the Congress and/or for prize places is 40 points.',
          '7.6. If final scores are tied, the jury gives priority to the results in the “Research work” area.',
        ],
      },
      {
        id: 'polozhenie-s8',
        title: 'Jury',
        blocks: [
          '8.1. The jury includes members of the scientific community, teachers and STEAM experts.',
          '8.2. The jury:',
          [
            'evaluates the projects;',
            'reviews the submitted materials;',
            'asks participants questions (other listeners do not take part in the discussion);',
            'decides on the prize places;',
            'records the results in the prescribed form.',
          ],
        ],
      },
      {
        id: 'polozhenie-s9',
        title: 'Results and awards',
        blocks: [
          '9.1. Winners and prize-winners are determined at the end of the Congress.',
          '9.2. Participants receive participation certificates.',
          '9.3. Winners and prize-winners earn the right to take part in the world final in Rome, Italy, and receive 1st, 2nd and 3rd degree diplomas of the Astana Daryny Center (via jetistik.kz).',
          '9.4. The terms of participation in the world final, including registration and organisational matters, are set separately by the organisers.',
        ],
      },
      {
        id: 'polozhenie-s10',
        title: 'Final provisions',
        blocks: [
          '10.1. Taking part in the Congress means accepting these Regulations.',
          '10.2. The organiser reserves the right to amend and supplement these Regulations.',
          '10.3. By submitting an application, participants consent to the processing of the personal data requested.',
          '10.4. Further and up-to-date information about the Congress, including the programme, dates, terms of participation and organisational matters, is published on the official Congress website: https://itecx.kz/',
        ],
      },
    ],
    seo: {
      title: 'ITECX Congress Regulations',
      description:
        'Official regulations of the ITECX International Scientific Congress: participants, fields, formats, procedure, evaluation criteria and awards.',
    },
  },

  register: {
    kicker: 'Registration',
    title: 'ITECX participant form',
    lead: 'Fill in the form and it goes straight to the organizers. A manager will contact you by phone or WhatsApp to confirm your participation and explain the next steps. No payment is needed now.',
    optional: 'optional',
    choose: 'Choose…',
    groups: { participant: 'Participant', project: 'Project' },
    fields: {
      track: 'Track',
      trackOptions: {
        college: 'School students, grades 3–11(12)',
        academic: 'College and university students, teachers, lecturers',
      },
      name: 'Participant full name',
      nameHint: 'For a team project, enter the team captain.',
      phone: 'Phone (WhatsApp)',
      email: 'Email',
      grade: 'Grade',
      gradeSuffix: 'grade',
      status: 'Status',
      statusOptions: ['College student', 'University student', 'School teacher', 'College teacher', 'University lecturer'],
      city: 'City / town',
      organization: 'Educational institution',
      organizationHint: 'School, college or university — full name.',
      topic: 'Project title',
      direction: 'Field',
      format: 'Presentation format',
      formatOptions: ['Oral presentation', 'Poster defence', 'Research paper (Abstract)'],
      teamSize: 'People in the project',
      teamSizeHint: 'A team can have up to 5 people.',
      alone: '1 — individual',
      language: 'Presentation language',
      languageOptions: ['Kazakh', 'Russian', 'English'],
      team: 'Other team members',
      teamHint: 'Full name and grade or year of each, one per line.',
      supervisor: 'Research supervisor',
      supervisorHint: 'Full name and position. Required for teams.',
      comment: 'Comment',
    },
    consentOffer: {
      before: 'I have read the ',
      polozhenie: 'Congress Regulations',
      middle: ' and the ',
      oferta: 'Public Offer',
      after: ' and accept their terms.',
    },
    consentPrivacy: {
      before: 'I have read the ',
      privacy: 'Privacy Policy',
      after:
        ' and consent to AZ GROUP LLC collecting and processing the personal data given in this form under the Law of the Republic of Kazakhstan No. 94-V of 21 May 2013 “On Personal Data and Their Protection”.',
    },
    consentGuardian:
      'I am the parent (legal representative) of the underage participant, or I am filling in this form with the consent of their legal representative.',
    minorNote:
      'You can withdraw your consent at any time — see the Privacy Policy for how. The data is stored on servers in the Republic of Kazakhstan.',
    submit: 'Submit the form',
    sending: 'Sending…',
    errors: {
      required: 'Please fill in this field',
      phone: 'Enter the full phone number, e.g. +7 701 123 45 67',
      email: 'Check the email address',
      consent: 'Please confirm you have read the regulations and the offer',
      privacy: 'We cannot accept the form without consent to personal data processing',
      guardian: 'An underage participant needs the consent of a legal representative',
      rate: 'Too many attempts in a row. Wait 10 minutes and try again.',
      network: 'The form could not be sent: no connection to the server. Check your internet and try again.',
      server: 'Something went wrong on our side. Try again in a couple of minutes or email us at info@az-group.kz.',
    },
    successTitle: 'Form received',
    successNumber: 'Application number',
    successText:
      'Thank you! We have received your form. Within the next working days a manager will contact you at the phone number you gave, confirm your participation and explain the next steps. Meanwhile you can re-read the congress regulations and the project requirements.',
    seo: {
      title: 'Register for the ITECX congress — participant form',
      description:
        'Participant form for the ITECX International Scientific Congress: school students in grades 3–11(12), university students and teachers. Takes 3 minutes.',
    },
  },

  ui: {
    skipLink: 'Skip to content',
    newYear: 'Happy New Year {year}!',
    snowOn: 'Turn the snow on',
    snowOff: 'Turn the snow off',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    mainNavAria: 'Main navigation',
    footerNavAria: 'Footer navigation',
    langAria: 'Language selection',
    applyCta: 'Register',
    privacyLink: 'Privacy Policy',
    offerLink: 'Public Offer',
    regulationsLink: 'Congress Regulations',
  },

  seo: {
    ogLocale: 'en_US',
    title: 'ITECX 2026 — International Science Congress for School and University Students in Kazakhstan',
    description:
      'International science congress for school students (grades 3–11(12)), university students and researchers: stages in Kazakhstan, final in Italy, Fibonacci journal.',
    keywords:
      'ITECX, ITECX 2026, international science congress for school students, international science congress for school students 2026, international scientific congress, scientific congress, student research conference Kazakhstan, science project competition for high school students, science project competition for school students 2026-2027, international science conference for students, research conference for university students, conference for college students, conference for lecturers and professors, student research project, research paper for school students, how to write a research paper as a student, science project topics for students, publish a research paper as a student, publish a research paper, student research journal, international conference with publication, Fibonacci scientific journal, Fibonacci congress, First Fibonacci International Congress on Engineering Technology and Mathematics, science project defense, poster presentation, oral presentation in English, science competition for school students, engineering project competition, STEM project, STEM congress Italy final, educational technology, engineering, technology, mathematics, robotics, artificial intelligence, information technology, science competition for grades 3–11, research supervisor for school students, conference for teachers, school participation in an international congress, school stage of the congress, national congress Kazakhstan, congress in Italy, science final in Italy, final in Italy, ITECX college, ITECX academic, Kazakhstan, science conference Astana, register for a science conference, how to apply to a science congress, research project evaluation criteria, participant guide for a science congress',
    knowsAbout: [
      'Engineering and technology',
      'Information technology',
      'Mathematics and applied mathematics',
      'Robotics',
      'Artificial intelligence',
      'Environmental and sustainable technologies',
      'Innovation in education',
      'STEAM education',
      'School student research projects',
      'University student research',
      'Research papers and publications',
    ],
  },
}
