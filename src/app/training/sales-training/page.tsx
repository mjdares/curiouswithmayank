import ServicePage, { type Service } from '@/components/ServicePage';
import { pageMeta } from '@/content/meta';

const description =
  'Sales training for Indian SME teams, built around your own product, buyers and open deals. Who it suits, what a session covers and how to prepare.';

export const metadata = pageMeta(
  '/training/sales-training/',
  'Sales Training for SME Teams in India',
  description
);

const service: Service = {
  path: '/training/sales-training/',
  name: 'Sales training',
  nav: 'Training',
  crumb: { label: 'Training', href: '/training' },
  eyebrow: 'Sales training',
  serviceType: 'Sales training',
  description,
  title: {
    before: 'Sales training on your product,',
    dim: 'your buyers and your open deals.',
  },
  lead: 'For founders whose team describes the same product three different ways. The session starts with what you sell and who buys it. Closing technique comes last.',
  answer:
    'This is a sales training session for employees of an SME, run in the room or remote, for teams of five upward. It covers how to explain the product, how to tell a real buyer from a polite one, how to name pipeline stages by buyer actions, and how the manager keeps coaching afterwards. The examples come from your business, not from a generic case study.',
  fit: [
    'B2B and B2C teams where people sell in conversation: on calls, in meetings, at a counter or on site.',
    'Founders who still close most deals themselves and want the team to carry more of them.',
    'Teams with a pipeline that looks healthy and a forecast that keeps slipping.',
    'New salespeople who joined without a proper product handover.',
  ],
  notFit: [
    'Businesses still working out what they sell or to whom. Fix that first, then train.',
    'Teams with no enquiries at all. That is a marketing problem, and a session will not hide it.',
    'Anyone looking for a motivational hour. This is working time, with your real deals on the table.',
    'Individuals looking for a course or a certificate.',
  ],
  cover: {
    heading: 'What does a session cover?',
    intro:
      'Five blocks, in this order. The order matters: a team that cannot explain the product gets very little from objection handling.',
    head: ['Block', 'What the team does', 'What is on the table at the end'],
    rows: [
      [
        'Explain it',
        'Each person describes the product as if to a customer. The versions are compared.',
        'One agreed description, in the words a buyer uses',
      ],
      [
        'Who it is not for',
        'The team lists the enquiries that waste time and why.',
        'A short list of reasons to say no early',
      ],
      [
        'Discovery',
        'Practice asking one more question before offering a solution.',
        'A question set for the first call',
      ],
      [
        'Pipeline',
        'Real open deals are moved to stages named by what the buyer did.',
        'A stage sheet and a cleaner pipeline',
      ],
      [
        'Follow-up and close',
        'Objections the team actually hears, worked through one at a time.',
        'Next actions with dates on live deals',
      ],
    ],
    note: 'Time spent on each block depends on the team. A new team spends most of it on the first two. An experienced one usually needs the last three.',
  },
  prepare: {
    heading: 'What I ask for before the session',
    intro:
      'The training page says the examples are rebuilt around your context. That only works if the context arrives first.',
    items: [
      'What you sell, in two or three sentences, written the way you would say it.',
      'Who is attending, what each person does, and how long they have been selling this.',
      'A handful of recent deals: some won, some lost, some stuck. Customer names can be removed.',
      'The stages you use today, even if they live in a notebook.',
      'The one thing you want people to do differently on the next working day.',
    ],
  },
  leave: {
    heading: 'What the team leaves with',
    items: [
      {
        title: 'A product description they share',
        body: 'Short enough to say on a call, and the same from every person in the room.',
      },
      {
        title: 'A stage sheet',
        body: 'Each stage tied to something the buyer has done, so the forecast can be questioned with facts.',
      },
      {
        title: 'One behaviour each',
        body: 'A single thing to practise, which the manager can listen for on the next call.',
      },
    ],
  },
  faqs: [
    {
      q: 'How small can the team be?',
      a: 'Five people upward. With fewer than that, an advisory conversation is usually more useful than a training session, and I will say so.',
    },
    {
      q: 'In the room or remote?',
      a: 'Both work. In the room is better when the whole team is in one place and needs to practise aloud. Remote suits teams spread across cities and shorter follow-ups.',
    },
    {
      q: 'Will this increase our sales?',
      a: 'Nobody can promise that honestly. Training changes what people do. Whether that turns into sales also depends on the product, the price, the enquiries and whether the manager keeps coaching afterwards.',
    },
    {
      q: 'What happens after the session?',
      a: 'The manager carries it. Pick one behaviour per person, listen to real calls, and check it again in a fortnight. The Journal piece on training a sales team explains how to do this without outside help.',
    },
  ],
  reading: [
    {
      label: 'Team outside India? See remote sessions and the US dollar price',
      href: '/training/international',
    },
    {
      label: 'Sales pipeline stages, named by what the buyer did',
      href: '/blog/sales-pipeline-stages-2027',
    },
    {
      label: 'How to train a sales team on products',
      href: '/blog/how-to-train-sales-team-on-products-2027',
    },
    {
      label: 'How to train a sales team',
      href: '/blog/how-to-train-a-sales-team-2026',
    },
  ],
  form: {
    heading: 'Tell me about your team',
    text: 'How many people, what they sell, and where deals usually get stuck. That is enough to propose something specific.',
  },
};

export default function Page() {
  return <ServicePage s={service} />;
}
