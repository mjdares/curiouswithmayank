import ServicePage, { type Service } from '@/components/ServicePage';
import { pageMeta } from '@/content/meta';

const description =
  'Remote sales, AI, automation and brand training for small teams outside India. US$500 per session, at an hour that suits your time zone. See how it works.';

export const metadata = pageMeta(
  '/training/international/',
  'Remote Training for Teams Outside India: US$500 per Session',
  description
);

const service: Service = {
  path: '/training/international/',
  name: 'Remote training for international teams',
  nav: 'Training',
  crumb: { label: 'Training', href: '/training' },
  eyebrow: 'International',
  serviceType: 'Remote business training',
  description,
  areaServed: 'Worldwide',
  priceUsd: 500,
  title: {
    before: 'Remote training for your team,',
    dim: 'wherever they work.',
  },
  lead: 'Sales, AI, automation and brand sessions for small companies outside India. Your own product and your own cases, on a video call, in your working day.',
  answer:
    'Mayank Jain runs live remote training for small teams outside India, on sales, practical AI, business automation and brand. The price is US$500 per session. Each session is in English, for teams of five upward, and is built around your own product, customers and tasks. Times are agreed in your time zone. You can book one session, see how your team responds, and then decide whether to book another.',
  fit: [
    'Companies with a small team that explains the product in several different ways.',
    'Managers who want people to practise on real calls, deals or weekly tasks.',
    'Teams spread over several places, who already meet on video.',
    'Owners who want to try one session before they plan a longer programme.',
  ],
  notFit: [
    'Teams that need somebody in the building, on a shop floor or in a warehouse.',
    'Work that depends on local law, tax or a local licence. Hire someone in your country.',
    'Individuals looking for a course or a certificate.',
    'Anyone who needs a guaranteed sales result. No trainer can promise that honestly.',
  ],
  pricing: {
    heading: 'What does it cost?',
    price: 'US$500',
    unit: 'per remote session',
    text: 'One price, whichever subject you choose. We agree the subject, the length, the date and the number of people in writing before you pay anything.',
    items: [
      'Examples prepared from the material you send beforehand.',
      'The live session, in English, on a video call.',
      'The checklist, framework or workflow that the team makes in the session.',
    ],
    note: 'Your bank may add transfer or exchange charges. Ask your accountant whether you must account for local tax on a service bought from abroad.',
  },
  cover: {
    heading: 'What can a session cover?',
    intro:
      'One subject for each session. A single skill that people practise is worth more than four that they hear about.',
    head: ['Subject', 'What the team works on', 'What is on the table at the end'],
    rows: [
      [
        'Sales',
        'Explaining the product, asking better questions, and moving real open deals.',
        'One agreed description, or a cleaner pipeline',
      ],
      [
        'AI for everyday work',
        'Two or three tasks your people repeat every week, with the output checked.',
        'Tested instructions, and rules on data',
      ],
      [
        'Business automation',
        'Drawing one process as it really happens, and finding the step to remove.',
        'A process map and a first candidate',
      ],
      [
        'Brand',
        'Why customers choose you over a similar option, in their own words.',
        'A draft position to test with customers',
      ],
    ],
    note: 'If you are not sure which one you need, describe the problem in the form. The answer may be that you do not need a session.',
  },
  hours: {
    heading: 'When can we meet?',
    intro:
      'I work from India. This is when a nine-to-six day in your city overlaps with mine in January. Clock changes move some of these by an hour, so your invitation will always show your local time.',
    head: ['Your city', 'Good times for you', 'Hours we share'],
    rows: [
      ['Dubai', 'Any time in the working day', '9'],
      ['London', '9:00 to 15:30', '6.5'],
      ['Singapore', '12:30 to 18:00', '5.5'],
      ['Sydney', '15:30 to 18:00', '2.5'],
      ['New York', '9:00 to 10:30', '1.5'],
    ],
    note: 'The west coast of North America and New Zealand share little or none of the working day with India. Tell me which hours could work, and I will say honestly if they do not.',
  },
  prepare: {
    heading: 'How does booking work?',
    intro: 'Five steps. Nothing is owed until you have agreed to the session in writing.',
    items: [
      'You send the form below: the team, the problem, your city and a few possible dates.',
      'I reply with a proposed subject and outline, or tell you that a session is not the answer.',
      'We agree the date, the length and the price in writing, and you receive an invoice in US dollars with the payment details.',
      'You send the context: what you sell, who is attending, and a few real cases with names removed.',
      'We hold the session. Your manager then checks one new habit with each person over the next two weeks.',
    ],
  },
  leave: {
    heading: 'What makes a remote session work',
    items: [
      {
        title: 'People speak',
        body: 'They practise in small groups instead of watching slides. For practice, twelve people or fewer is ideal.',
      },
      {
        title: 'Your cases, not mine',
        body: 'The material comes from your calls, your deals and your tasks. Generic examples are easy to agree with and easy to forget.',
      },
      {
        title: 'A manager in the call',
        body: 'Somebody has to notice whether the habit lasts. That person should hear what the team agreed.',
      },
    ],
  },
  faqs: [
    {
      q: 'How long is one session?',
      a: 'We agree the length before you book, because it depends on the subject and the group. For practice on a video call, 60 to 90 minutes is usually the most useful. Several short sessions beat one long day on a screen.',
    },
    {
      q: 'Do you know our market?',
      a: 'Not as well as your team does. My experience is mainly with small and mid-sized companies in India. How to explain, listen and follow up carries over well. Local habits and rules do not, so I ask your people about those.',
    },
    {
      q: 'What happens to our information?',
      a: 'Send as little as possible, and remove customer names before you send it. If you need a confidentiality agreement, say so in the form and we will settle it before you share anything.',
    },
    {
      q: 'Can you travel to us?',
      a: 'This price is for remote sessions. A visit needs a separate conversation, because travel, cost and visa rules for paid work differ by country.',
    },
  ],
  reading: [
    {
      label: 'Virtual sales training: keep people practising, not watching',
      href: '/blog/virtual-sales-training-2027',
    },
    {
      label: 'Working with a consultant in another country',
      href: '/blog/working-with-a-consultant-in-another-country-2027',
    },
    {
      label: 'AI training for employees: a four-week plan',
      href: '/blog/ai-training-for-employees-2027',
    },
  ],
  form: {
    heading: 'Ask about a session',
    text: 'Tell me what the team does, where it gets stuck, and which city you are in. That is enough to propose something specific.',
    international: true,
  },
};

export default function Page() {
  return <ServicePage s={service} />;
}
