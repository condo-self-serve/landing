import type { LegalCopy } from './types';

// The privacy policy and terms, English only. Other languages link here.
//
// BEFORE PUBLISHING: replace every "[TO CONFIRM: ...]" value below (what is left:
// backup retention, and the hosting provider and regions in the processor table). The
// prerender step prints a warning while any are left. Have a lawyer read both
// documents; they were drafted from what the product does, not by one.

/** The date both documents were last changed. Update it with every edit. */
const UPDATED = '2 December 2026';

// For now Condoclar is a project of Molley Ltd. Details as on Companies House:
// https://find-and-update.company-information.service.gov.uk/company/17143035
const ENTITY = 'Molley Ltd';
const ADDRESS = '71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom';
const REGISTRATION = '17143035';
// Follows from the entity being an English company. Change both if the contract should sit elsewhere.
const LAW = 'England and Wales';
const COURTS = 'England and Wales';
const AUTHORITY = 'the Information Commissioner’s Office in the United Kingdom (ico.org.uk)';
const BACKUP_DAYS = '[TO CONFIRM: number]';
// Must be a mailbox that is read.
const PRIVACY_EMAIL = 'privacy@condoclar.eu';
const SUPPORT_EMAIL = 'support@condoclar.eu';

const legal: LegalCopy = {
  updatedLabel: 'Last updated',
  processorColumns: {
    name: 'Company',
    purpose: 'What it does for us',
    data: 'Data involved',
    location: 'Where',
  },

  // Keep in step with the services the code calls: see config.ts in the API
  // and utils/analytics.ts, posthog.ts, feedback.ts and googleMaps.ts in the users app.
  processors: [
    {
      name: '[TO CONFIRM: server hosting provider]',
      purpose: 'Runs the Condoclar application servers',
      data: 'All data in the service',
      location: '[TO CONFIRM: country]',
    },
    {
      name: 'MongoDB (MongoDB Atlas)',
      purpose: 'Database hosting',
      data: 'All data in the service except uploaded files',
      location: '[TO CONFIRM: region]',
    },
    {
      name: 'Google Cloud',
      purpose: 'Storage of uploaded files and photos',
      data: 'Documents, photos and attachments',
      location: '[TO CONFIRM: region]',
    },
    {
      name: 'Google Maps Platform',
      purpose: 'Address search when a building is set up',
      data: 'The address typed, IP address',
      location: 'EU and USA',
    },
    {
      name: 'WorkOS',
      purpose: 'Sign-in and account security',
      data: 'Name, email address, sign-in records',
      location: 'USA',
    },
    {
      name: 'Twilio SendGrid',
      purpose: 'Sending emails from the service',
      data: 'Recipient email address and the content of the email',
      location: 'USA',
    },
    {
      name: 'Anthropic',
      purpose: 'The assistant, and reading emails, messages, files and photos to draft jobs and replies',
      data: 'The text, files and photos sent for processing',
      location: 'USA',
    },
    {
      name: 'OpenAI',
      purpose: 'Turning voice messages into text and reading replies aloud',
      data: 'Voice recordings and the text to be spoken',
      location: 'USA',
    },
    {
      name: 'Unipile',
      purpose: 'Connecting a Gmail mailbox or WhatsApp number that a customer chooses to link',
      data: 'Messages and contact details in the connected account',
      location: '[TO CONFIRM: EU (France)]',
    },
    {
      name: 'Molley',
      purpose: 'Usage statistics (a Matomo installation) and the in-app feedback form',
      data: 'Pages visited, device and browser, IP address; for feedback, name, email and the feedback itself',
      location: '[TO CONFIRM: country]',
    },
    {
      name: 'PostHog',
      purpose: 'Statistics on how the app and this website are used, so we can see which parts work and which do not',
      data: 'Pages opened and buttons pressed, your account number and IP address. The text on your screen is masked and not sent.',
      location: 'EU (Germany)',
    },
    {
      name: 'Cloudflare',
      purpose: 'Carries the usage statistics from your browser to PostHog',
      data: 'The same statistics in transit, and your IP address',
      location: 'Worldwide network',
    },
    {
      name: 'GitHub',
      purpose: 'Hosting of this website (condoclar.eu)',
      data: 'IP address and browser details of website visitors',
      location: 'USA',
    },
  ],

  privacy: {
    title: 'Privacy policy',
    updated: UPDATED,
    intro:
      'This policy explains what personal data Condoclar handles, why, who else is involved and what your rights are. It covers this website, the Condoclar web app and the Condoclar mobile apps.',
    sections: [
      {
        heading: '1. Who we are',
        body: [
          `Condoclar is a project of ${ENTITY}, a company registered in England and Wales under number ${REGISTRATION}, with its registered office at ${ADDRESS} ("Condoclar", "we").`,
          `For anything about privacy, write to ${PRIVACY_EMAIL}.`,
        ],
      },
      {
        heading: '2. Our role: controller or processor',
        body: [
          'Condoclar is used by condominiums and by the companies that manage them. Which role we play depends on the data.',
          [
            'Data inside a condominium (owners, residents, units, jobs, meetings, votes, documents, finances, messages): the condominium or its management company decides what is recorded and why. They are the controller. We are their processor and handle that data only on their instructions, under the data processing terms in our Terms and conditions.',
            'Your account, this website, demo requests, usage statistics and support: we decide how that data is used. We are the controller.',
          ],
          'If your question is about what your condominium or management company has recorded about you, ask them first. We will help them answer you.',
        ],
      },
      {
        heading: '3. The data we handle',
        body: [
          [
            'Account: name, email address, language, time zone, profile photo if you add one, and when you last signed in.',
            'Membership: the condominiums and companies you belong to, your role in each and your unit.',
            'Content you or others add: jobs, comments, photos, documents, meeting agendas and minutes, votes and ballots, announcements, vendors, quotes, purchase orders, invoices, payments and other financial records.',
            'People on record: a condominium or management company may hold contact details for owners and residents who have no account of their own.',
            'Connected mailboxes and WhatsApp numbers: when a customer links one, we read the messages that arrive there so they can be turned into jobs and answered. That includes the sender’s name, address or phone number and the content of the message.',
            'Voice and photos: recordings you make for the assistant and photos you take or attach.',
            'Technical: IP address, device and browser type, pages visited and the actions taken in the app.',
            'Demo requests: the name, email address, company and message you send through the form on this website.',
          ],
          'We do not ask for special categories of data (such as health data) and ask customers not to record them.',
        ],
      },
      {
        heading: '4. Why we use it and on what legal basis',
        body: [
          [
            'To provide the service to you and your condominium: performance of our contract with the customer and, for data we process on their behalf, their instructions.',
            'To send service emails such as invitations, reminders, announcements and reports: performance of the contract.',
            'To keep the service secure, prevent abuse and keep an audit trail: our legitimate interest in a safe service.',
            'To understand how the product is used and improve it: our legitimate interest, or your consent where the law requires it.',
            'To reply to demo requests and support questions: steps taken at your request.',
            'To meet legal duties such as tax and accounting records: legal obligation.',
          ],
          'We do not sell personal data and we do not use it for advertising.',
        ],
      },
      {
        heading: '5. Artificial intelligence',
        body: [
          'Some features use AI: the assistant, drafting jobs from emails, messages, files and photos, drafting replies, and voice input and read-aloud. To do this the relevant text, files, photos or audio are sent to the AI providers listed below, under terms that do not permit them to train their models on it.',
          'AI output is a draft. A person decides whether to create the job, send the reply or rely on the answer. We make no decision about you by automated means alone that has a legal or similarly significant effect.',
        ],
      },
      {
        heading: '6. Who we share data with (sub-processors)',
        processors: true,
        body: [
          'Within a condominium, what you add is visible to other members according to the roles and permissions its administrators set. A management company and its staff can see the condominiums they manage.',
          'We use the companies below to run the service. Each one handles data only to provide its part and is bound by a data processing agreement.',
          'A customer may also choose to connect its own Gmail mailbox, another mailbox or a WhatsApp number. Google, the mail provider and Meta then act under the customer’s own agreements with them.',
          'We will update this list before a new sub-processor starts handling customer data. We may also disclose data where the law requires it.',
        ],
      },
      {
        heading: '7. Transfers outside the European Economic Area and the United Kingdom',
        body: [
          'We are established in the United Kingdom, and some of the companies above are in the United States. Where data leaves the EEA or the United Kingdom we rely on an adequacy decision, including the EU-US Data Privacy Framework and its UK extension where the company is certified, or on the European Commission’s standard contractual clauses, with the UK addendum where it is needed.',
        ],
      },
      {
        heading: '8. How long we keep it',
        body: [
          [
            'Condominium data is kept for as long as the condominium uses Condoclar. When a condominium asks to be deleted, we confirm the request with the person who made it, provide an export if wanted and then erase its data.',
            'Your account is kept until you ask us to delete it. Content you added to a condominium stays with that condominium, which may need it as part of its records.',
            `Backups are overwritten within ${BACKUP_DAYS} days.`,
            'Demo requests are kept for up to 12 months.',
            'Records we must keep by law, such as invoices, are kept for the period the law sets.',
          ],
        ],
      },
      {
        heading: '9. Cookies and similar storage',
        body: [
          [
            'Session cookie: keeps you signed in to the app. Necessary; lasts up to 30 days.',
            'Language cookie (condoclar-lang): remembers your language across this website and the app. Lasts one year.',
            'Local storage: remembers choices on your device, such as an explicit language choice.',
            'Usage statistics: the app uses Matomo and PostHog, which may set cookies to tell one visit from another. This website also uses PostHog to count which pages are read, but stores nothing in your browser to do so: it sets no statistics cookies.',
          ],
          'We use no advertising cookies and no social media trackers.',
        ],
      },
      {
        heading: '10. The mobile apps',
        body: [
          'The apps ask for the microphone, the camera and your photos only when you use a feature that needs them: talking to the assistant, or attaching a photo. You can withdraw each permission in your phone’s settings. Content shared into Condoclar from another app is not sent until you send it.',
        ],
      },
      {
        heading: '11. Security',
        body: [
          'Data is encrypted in transit. Uploaded files are held in private storage and served only to signed-in members with access. Passwords for connected mailboxes are encrypted before they are stored. Access by our own staff is limited, time-boxed where it involves viewing an account, and recorded.',
          'No system is perfectly secure. If a breach affects your data we will tell the customer concerned, and you where the law requires, without undue delay.',
        ],
      },
      {
        heading: '12. Your rights',
        body: [
          'Under the GDPR and the UK GDPR you may ask for access to your data, correction, erasure, restriction, a portable copy, and you may object to processing based on legitimate interest. Where processing rests on consent you may withdraw it at any time.',
          `Write to ${PRIVACY_EMAIL}. We answer within one month. Where your condominium or management company is the controller we will pass your request to them.`,
          `You may also complain to your data protection authority. Ours is ${AUTHORITY}.`,
        ],
      },
      {
        heading: '13. Children',
        body: ['Condoclar is for adults who own, live in or work for a condominium. It is not directed at children under 16.'],
      },
      {
        heading: '14. Changes to this policy',
        body: [
          'We will post changes here and change the date at the top. If a change is significant we will tell account holders by email or in the app before it takes effect.',
        ],
      },
    ],
  },

  terms: {
    title: 'Terms and conditions',
    updated: UPDATED,
    intro:
      'These terms govern the use of Condoclar. By creating an account, or by using Condoclar on behalf of a condominium or company, you agree to them.',
    sections: [
      {
        heading: '1. Who is who',
        body: [
          `Condoclar is a project of ${ENTITY}, a company registered in England and Wales under number ${REGISTRATION}, with its registered office at ${ADDRESS} ("Condoclar", "we").`,
          'The "customer" is the condominium or management company that subscribes to Condoclar. A "user" is anyone with an account: an administrator, a board member, staff of a management company, an owner, a renter or a vendor.',
          'If you accept these terms for a condominium or company, you confirm that you are authorised to do so.',
        ],
      },
      {
        heading: '2. The service',
        body: [
          'Condoclar is software for running a condominium: jobs and maintenance, meetings and votes, documents, announcements, vendors, reports and finances. It is available on the web and as mobile apps.',
          'We keep improving the service and may add, change or remove features. We will not remove something customers rely on without reasonable notice.',
        ],
      },
      {
        heading: '3. Accounts',
        body: [
          [
            'Give accurate details and keep them up to date.',
            'Keep your sign-in secure and do not share your account.',
            'Tell us at once if you think someone else has used your account.',
            'The customer’s administrators decide who is invited, what role each person has and what each role may do.',
          ],
        ],
      },
      {
        heading: '4. Acceptable use',
        body: [
          'You agree not to:',
          [
            'use Condoclar to break the law or to infringe anyone’s rights;',
            'upload content that is unlawful, defamatory, harassing or that you have no right to share;',
            'send unsolicited bulk messages through announcements, email or WhatsApp;',
            'probe, disrupt or try to gain unauthorised access to the service or to another customer’s data;',
            'copy, resell or reverse engineer the service, except where the law allows it.',
          ],
          'We may suspend an account that breaks these rules. Where we can, we give notice first.',
        ],
      },
      {
        heading: '5. Your content',
        body: [
          'The customer and its users own what they put into Condoclar. You give us permission to host, process and display it only as needed to provide the service.',
          'The customer is responsible for having the right to record the personal data it adds, including contact details of owners and residents, and for connecting only mailboxes and phone numbers it is entitled to use.',
        ],
      },
      {
        heading: '6. AI features',
        body: [
          'The assistant and the features that read emails, messages, files and photos produce drafts. They can be wrong or incomplete. Check them before you rely on them, send them or act on them.',
        ],
      },
      {
        heading: '7. Not legal or financial advice',
        body: [
          'Condoclar helps you hold meetings, run votes and keep financial records. It does not check that a meeting, a vote, a notice or an account meets the law that applies to your condominium. That remains the responsibility of the customer and its advisers.',
        ],
      },
      {
        heading: '8. Fees',
        body: [
          'Fees, the billing period and how to pay are set out in the order or proposal agreed with the customer. Unless it says otherwise, fees are exclusive of VAT and payable in advance.',
          'We may change fees for a new billing period with at least 30 days’ notice. If an invoice is more than 30 days overdue we may suspend the service after a reminder.',
        ],
      },
      {
        heading: '9. Data protection',
        body: [
          'Our Privacy policy explains how we handle personal data and lists our sub-processors.',
          'For personal data inside a condominium, the customer is the controller and Condoclar is the processor. In that role we:',
          [
            'process the data only to provide the service and on the customer’s documented instructions, which include these terms and the way the customer sets up and uses the service;',
            'make sure everyone with access is bound by confidentiality;',
            'apply appropriate technical and organisational security measures;',
            'use only the sub-processors listed in the Privacy policy, bind them to equivalent duties and remain responsible for them. We announce a new sub-processor on that page before it starts; a customer may object on reasonable grounds within 14 days and, if we cannot resolve it, may end the affected service;',
            'help the customer answer requests from individuals and meet its duties on security, breach notification and impact assessments;',
            'tell the customer without undue delay when we become aware of a personal data breach;',
            'at the end of the service, export the data on request and then delete it, unless the law requires us to keep it;',
            'make available the information needed to show that we meet these duties, and allow a reasonable audit on notice, no more than once a year.',
          ],
          'The subject matter is the provision of the service; the duration is the term of the contract; the people concerned are owners, residents, board members, staff and vendors; the data is that described in the Privacy policy. A customer that needs a signed data processing agreement can ask for one.',
        ],
      },
      {
        heading: '10. Availability and support',
        body: [
          'We aim to keep Condoclar available at all times but do not promise uninterrupted service. We may take it offline briefly for maintenance and will try to do so outside working hours.',
          `Support is by email at ${SUPPORT_EMAIL}.`,
        ],
      },
      {
        heading: '11. Our rights in the service',
        body: [
          'Condoclar, its software, design and trade marks belong to us. These terms give you a right to use the service while the subscription lasts and nothing more. If you send us feedback we may use it freely.',
        ],
      },
      {
        heading: '12. Ending the service',
        body: [
          'A customer may stop using Condoclar at any time. Fees already paid are not refunded unless the order says otherwise or the law requires it.',
          'Either side may end the contract if the other seriously breaches these terms and does not put it right within 30 days of being told.',
          'A condominium’s administrator can ask for the condominium to be deleted. We confirm the request with the person who made it, provide an export of the data if wanted and then erase it.',
        ],
      },
      {
        heading: '13. Liability',
        body: [
          'Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or for anything else that cannot be limited by law. Nothing here removes rights that consumers have by law.',
          'Subject to that: the service is provided "as is"; we are not liable for loss of profit, loss of business or indirect loss; and our total liability in any 12 months is limited to the fees the customer paid for those 12 months.',
        ],
      },
      {
        heading: '14. Changes to these terms',
        body: [
          'We may update these terms. We will post the new version here and, for significant changes, tell account holders by email or in the app at least 30 days before it applies. Continuing to use Condoclar after that date means you accept the new terms.',
        ],
      },
      {
        heading: '15. Law and courts',
        body: [
          `These terms are governed by the law of ${LAW}. The courts of ${COURTS} have jurisdiction, without affecting the right of a consumer to bring a claim where they live.`,
        ],
      },
      {
        heading: '16. Contact',
        body: [`Questions about these terms: ${SUPPORT_EMAIL}. Questions about privacy: ${PRIVACY_EMAIL}.`],
      },
    ],
  },
};

export default legal;
