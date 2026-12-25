import ServicePage, { type Service } from '@/components/ServicePage';
import { pageMeta } from '@/content/meta';

const description =
  'AI training for employees of Indian SMEs. Your team works on its own tasks, learns to check the output, and agrees what data must never go into a tool.';

export const metadata = pageMeta(
  '/training/ai-training-for-teams/',
  'AI Training for Employees and Teams in India',
  description
);

const service: Service = {
  path: '/training/ai-training-for-teams/',
  name: 'AI training for teams',
  nav: 'Training',
  crumb: { label: 'Training', href: '/training' },
  eyebrow: 'AI training for teams',
  serviceType: 'AI training for employees',
  description,
  title: {
    before: 'AI training for the work',
    dim: 'your team already does.',
  },
  lead: 'Not a tour of tools. Each person brings a task they repeat every week, and the session works out whether AI helps with it, how to check the result, and what must never be pasted in.',
  answer:
    'This is AI training for employees of a small or mid-sized business, run in the room or remote, for teams of five upward. People work on their own weekly tasks instead of demo examples. They learn to give clear instructions, to check output before using it, and to follow simple rules about customer data. Some tasks will turn out not to need AI, and that is a useful result.',
  fit: [
    'Office, sales, support, marketing and operations teams that write, summarise, sort or look things up every day.',
    'Companies where some people already use AI tools on their own accounts and nobody has agreed any rules.',
    'Owners who have paid for tools that few people open.',
  ],
  notFit: [
    'Engineers who want to build or train models. This is about using tools at work.',
    'Students and job seekers looking for an AI course or a certificate.',
    'Companies hoping one session will replace staff. That is not what it is for.',
    'Teams whose process is not written down anywhere. Start with the process.',
  ],
  cover: {
    heading: 'What does a session cover?',
    intro:
      'The session follows one task from start to finish, then repeats the method on the tasks your people brought.',
    head: ['Block', 'What the team does', 'What is on the table at the end'],
    rows: [
      [
        'Pick the task',
        'Everyone lists what they repeat weekly. The group marks what is slow and what is risky.',
        'A short list of tasks worth trying',
      ],
      [
        'Give a clear instruction',
        'Write down the context, the job, an example and the format wanted.',
        'A reusable instruction for one real task',
      ],
      [
        'Check the output',
        'Find mistakes in an answer that sounds confident.',
        'A checklist for each task: what to verify, and against what',
      ],
      [
        'Protect the data',
        'Sort real examples into fine to use, remove details first, and never.',
        'One page of rules the team helped write',
      ],
      [
        'Decide',
        'Compare the old way and the new way on time and quality.',
        'Keep, change or drop, with a name against each',
      ],
    ],
    note: 'The method does not depend on one product. The session uses whichever tools your company has approved, and choosing them can be part of the preparation.',
  },
  prepare: {
    heading: 'What I ask for before the session',
    intro: 'Good preparation is most of the value. Ten minutes per person is enough.',
    items: [
      'One task per person that they repeat every week, and roughly how long it takes.',
      'A sample of that task with names, numbers and customer details removed.',
      'The tools people already use, including personal accounts. Nobody should be in trouble for answering honestly.',
      'Anything a customer contract says about sharing their information.',
      'The person who will own the rules after the session.',
    ],
  },
  leave: {
    heading: 'What the team leaves with',
    items: [
      {
        title: 'Working instructions',
        body: 'For their own tasks, saved where the whole team can find them.',
      },
      {
        title: 'A checking habit',
        body: 'What to verify before anything goes to a customer, and who signs it off.',
      },
      {
        title: 'One page of rules',
        body: 'Which tools are allowed, what stays out of them, and who to ask.',
      },
    ],
  },
  faqs: [
    {
      q: 'Which AI tools do you teach?',
      a: 'The ones your company has approved. If nothing has been approved, we start with the task and the data rules, then choose. A method survives a change of tool. A tour of buttons does not.',
    },
    {
      q: 'Do people need a technical background?',
      a: 'No. They need to know their own work well enough to tell a good answer from a wrong one. That matters more than knowing how a model works.',
    },
    {
      q: 'Is it safe to use customer data in the session?',
      a: 'We do not use it. Samples come with personal details removed. Deciding what may go into a tool later is part of the session.',
    },
    {
      q: 'How will we know it worked?',
      a: 'Time one task before the session and again a month later, and count the corrections. If neither number moved, drop that use. The Journal has a trial sheet for exactly this.',
    },
  ],
  reading: [
    {
      label: 'Team outside India? See remote sessions and the US dollar price',
      href: '/training/international',
    },
    {
      label: 'AI rules for employees: a one-page policy for a small team',
      href: '/blog/ai-policy-for-small-teams-2027',
    },
    {
      label: 'AI tools for small business: choose by the job',
      href: '/blog/ai-tools-for-small-business-2027',
    },
    {
      label: 'How to bring AI into a small business',
      href: '/blog/how-to-integrate-ai-into-a-small-business-2026',
    },
  ],
  form: {
    heading: 'Tell me about your team',
    text: 'How many people, what they do all day, and which tools they already use, officially or not.',
  },
};

export default function Page() {
  return <ServicePage s={service} />;
}
