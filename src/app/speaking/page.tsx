import ServicePage, { type Service } from '@/components/ServicePage';
import { pageMeta } from '@/content/meta';

const description =
  'Mayank Jain speaks to business audiences in India on sales, brand, automation and AI for SMEs. Topics, formats, and what an organiser should send first.';

export const metadata = pageMeta(
  '/speaking/',
  'Business and AI Keynote Speaker for SME Events in India',
  description
);

const service: Service = {
  path: '/speaking/',
  name: 'Speaking',
  nav: 'Speaking',
  crumb: { label: 'Home', href: '/' },
  eyebrow: 'Speaking',
  serviceType: 'Keynote speaking',
  description,
  title: {
    before: 'Talks for rooms full of people',
    dim: 'who run real businesses.',
  },
  lead: 'Sales, brand, automation and AI, explained for owners and their teams. Plain language, Indian examples, and something the audience can use the next working day.',
  answer:
    'Mayank Jain speaks at company events, association meetings and conferences for founders, SME owners and manufacturers. He trained as a computer engineer, moved into sales, and founded Distk.in. Talks cover sales, brand, business automation and practical AI. They can run in the room or online, as a keynote, a panel, or a talk followed by a working session.',
  fit: [
    'Industry associations and chambers with SME and manufacturing members.',
    'Company sales meets, dealer meets and annual team days.',
    'Founder communities and startup programmes.',
    'Conferences that want a practitioner’s view of AI and automation in smaller firms.',
  ],
  notFit: [
    'Events that want a motivational speech. There are people who do that well.',
    'Research conferences on how AI models are built.',
    'Slots where the talk is really a sales pitch for a sponsor’s product.',
  ],
  cover: {
    heading: 'What can the talk be about?',
    intro:
      'Four subjects, taken from the training programmes. The title and the examples are worked out with you for the audience in the room.',
    head: ['Subject', 'The question it answers', 'Suits'],
    rows: [
      [
        'Sales',
        'Why does a full pipeline still miss the number?',
        'Sales meets, dealer meets, founders',
      ],
      [
        'Brand',
        'Can your customer repeat what you do in one sentence?',
        'SME owners, startups, marketing teams',
      ],
      [
        'Automation',
        'Which work should a person stop doing first, and which should never be automated?',
        'Manufacturers, operations teams',
      ],
      [
        'AI for SMEs',
        'Where does AI earn its place in a smaller business, and where is it a costly way to do something simple?',
        'Associations, mixed business audiences',
      ],
    ],
    note: 'One subject per talk. A talk that tries to cover all four gives the audience nothing to act on.',
  },
  prepare: {
    heading: 'What to send with an invitation',
    intro: 'These five answers let me say yes, or say honestly that somebody else would suit the event better.',
    items: [
      'Who is in the room: roles, industries, and roughly how many people.',
      'What you want them to do or think differently afterwards.',
      'The date, the city or platform, and the length of the slot.',
      'Who speaks before and after, so the talks do not repeat each other.',
      'Whether it will be recorded, and where the recording will be used.',
    ],
  },
  leave: {
    heading: 'Formats',
    items: [
      {
        title: 'Keynote',
        body: 'One subject, one clear argument, and time kept for questions.',
      },
      {
        title: 'Panel or fireside chat',
        body: 'As a guest or as the host. Asking founders questions is what the podcast is built on.',
      },
      {
        title: 'Talk and working session',
        body: 'A short talk, then the audience applies it to their own business in small groups.',
      },
    ],
  },
  faqs: [
    {
      q: 'How do I check that he suits our audience?',
      a: 'Watch an episode of the podcast before you write. It is the quickest way to hear how he talks and what he asks. The podcast page links to recent conversations.',
    },
    {
      q: 'Which languages?',
      a: 'Say in the form which language your audience is comfortable in, and it will be confirmed before anything is agreed.',
    },
    {
      q: 'What does it cost?',
      a: 'It depends on the format, the travel and the preparation. Use the form to describe the event and you will get a specific answer.',
    },
    {
      q: 'Can the talk be shaped for one company?',
      a: 'Yes. For a private event the examples can come from your own product and buyers. That needs a conversation beforehand and a few honest answers about what is not working.',
    },
  ],
  reading: [
    {
      label: 'What a keynote speaker does, and how to brief one',
      href: '/blog/how-to-brief-a-keynote-speaker-2027',
    },
    { label: 'Watch recent conversations on the podcast page', href: '/podcast' },
    { label: 'About Mayank Jain', href: '/about' },
  ],
  form: {
    heading: 'Tell me about your event',
    text: 'The room, the date and what you want people to leave with. Choose “A talk at an event” as the topic.',
  },
};

export default function Page() {
  return <ServicePage s={service} />;
}
