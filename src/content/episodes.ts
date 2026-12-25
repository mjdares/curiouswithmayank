/**
 * Podcast episode pages.
 *
 * Summaries are written from the published recordings. Quotations are the
 * guest's own words from the episode, with filler words removed. Nothing here
 * is attributed to Mayank that he did not say on the recording.
 */
export interface Episode {
  slug: string;
  videoId: string;
  /** False when embedding is switched off for the video on YouTube. */
  embed?: boolean;
  show: string;
  title: { before: string; em: string };
  plainTitle: string;
  description: string;
  lead: string;
  guest: string;
  role: string;
  about: string;
  image: { src: string; width: number; height: number };
  /** Seconds. */
  length: number;
  uploadDate: string;
  notice?: string;
  disclosure?: string;
  moments: { at: number; text: string }[];
  takeaways: { title: string; body: string }[];
  sections: { q: string; a: string[] }[];
  quote: { text: string; at: number };
  next: { label: string; href: string };
}

export const episodes: Episode[] = [
  {
    slug: 'art-of-control',
    videoId: 'NzLgo-A3dHE',
    show: 'Curious with Mayank',
    title: {
      before: 'Renovating a bus terminal that could not close: ',
      em: 'Krishna Singhal on designing VRL',
    },
    plainTitle:
      'Renovating a Bus Terminal That Could Not Close: Krishna Singhal on Designing VRL',
    description:
      'Designer Krishna Singhal on renovating the VRL bus terminal in Bengaluru while about 300 buses passed through every evening. Phases, materials and trade-offs.',
    lead: 'About 300 buses pass through this Bengaluru terminal between five and eleven every evening. Krishna Singhal had to rebuild it without stopping them. Recorded on site, with the work still going on.',
    guest: 'Krishna Singhal',
    role: 'Co-Founder, Interioverse; Founder, House of Singhal',
    about:
      'Krishna Singhal is an interior designer who works on homes and commercial spaces. Krishna is co-founder of Interioverse and founder of House of Singhal.',
    image: { src: '/Podcast_image_1.jpg', width: 601, height: 349 },
    length: 1659,
    uploadDate: '2025-09-12T12:17:36-07:00',
    moments: [
      { at: 60, text: 'Why the terminal had to be renovated in phases' },
      { at: 90, text: 'Moving the ticket counter, and a 45-day deadline' },
      { at: 152, text: 'Designing around the passenger’s journey' },
      { at: 272, text: 'Leaving enough room for 300 buses to turn' },
      { at: 390, text: 'Why there is no glass, and what a bus did to the rafters' },
      { at: 510, text: 'Bengaluru rain, debris and keeping people comfortable' },
      { at: 630, text: 'Phase two: a new office above the waiting lounge' },
      { at: 1020, text: 'Three things not to compromise in a commercial space' },
      { at: 1230, text: 'Advice for new designers' },
      { at: 1410, text: 'Getting approval with a VR walkthrough, and where AI helps' },
    ],
    takeaways: [
      {
        title: 'Plan the work around the busiest hours',
        body: 'The crew could not work between about 4:30 and 11 in the evening. So there were two teams, one for the day and one for the night.',
      },
      {
        title: 'Move the money counter first',
        body: 'Ticketing was closed for renovation only after a temporary counter was running in another room.',
      },
      {
        title: 'Function wins, and looks give way a little',
        body: 'A glass wall was in the original idea. It became a printed vinyl wall, because glass could break and hurt someone.',
      },
    ],
    sections: [
      {
        q: 'How do you renovate a place that cannot shut?',
        a: [
          'In parts. The site was divided into three phases, and one was closed at a time while passengers used the others. Ticketing came first. Krishna calls it the first contact a customer has with the brand, which is why closing it was a big challenge. A temporary counter went into another room and the team worked to a 45-day limit.',
          'Debris was moved to a corner before the evening rush. Chairs were carried to the lounges that were still open. Boards told people what was going on.',
        ],
      },
      {
        q: 'What decided the layout?',
        a: [
          'The buses. About 300 come in, pick up passengers and leave within roughly six hours each evening, and drivers need room to turn. Every inch was measured against that.',
          'It was still not enough in one spot. During the work a bus hit the rafters above the structure and damaged two of them, so the height was raised by six inches.',
        ],
      },
      {
        q: 'Which materials survive that many people?',
        a: [
          'The ones that can be washed and replaced in pieces. Paint would mark and could not be cleaned easily. The 145-foot wall is covered in custom-printed vinyl, put up in panels, so one scratched panel can be taken off and replaced. The parts that look like wood near the buses are painted metal. The office floor is wood-look tile.',
        ],
      },
      {
        q: 'What went differently from the drawing?',
        a: [
          'The measurements. After the old office was broken down, there was more space than expected, and the new walls came out a few inches different. The team measured again and changed the layout as they went.',
          'A Vastu consultant also said the south-west corner should be the heaviest part of the site. It was hollow, because there was a basement room below. The room was closed and the space filled before the new office was built on top.',
        ],
      },
      {
        q: 'What should a business never compromise on?',
        a: [
          'Krishna names three things. Quality, because a commercial space gets far more wear than a home. Function, because daily operations cannot be disturbed. Comfort, because people may sit there for ten or twelve hours when buses run late.',
          'What can give way, slightly, is appearance.',
        ],
      },
      {
        q: 'How do you get a large company to approve a design?',
        a: [
          'Let them walk through it. The design needed approval from several people, and their main concern was that buses should not be held up. The team showed a 3D walkthrough in a VR headset, so the movement could be seen before anything was built.',
          'On AI, Krishna’s view is that it helps with visual ideas, budgets, planning and quotations, while the design still needs a person.',
        ],
      },
    ],
    quote: { text: 'It can’t be a single man show.', at: 1363 },
    next: {
      label: 'Why business automation fails: agree the real process first',
      href: '/blog/why-business-automation-fails-2026',
    },
  },
  {
    slug: 'architects-blueprint',
    videoId: '2zVGbFDoKcM',
    show: 'Curious with Mayank',
    title: {
      before: 'If your plot is small, go to an architect first: ',
      em: 'Kiran Hanumaiah, Design Matters',
    },
    plainTitle:
      'If Your Plot Is Small, Go to an Architect First: Kiran Hanumaiah, Design Matters',
    description:
      'Bengaluru architect Kiran Hanumaiah on what an architect’s fee covers, how to choose one, how to check a contractor, and why specifications belong in writing.',
    lead: 'Many people building a small home think an architect is for big houses. Kiran Hanumaiah argues the opposite, then explains what the fee pays for and how to check the people you are about to trust with your savings.',
    guest: 'Kiran Hanumaiah',
    role: 'Principal Architect, Design Matters',
    about:
      'Kiran Hanumaiah is the founder and principal architect of Design Matters, an architecture and design firm in Bengaluru.',
    image: { src: '/Podcast_image_2.jpg', width: 654, height: 337 },
    length: 1595,
    uploadDate: '2025-08-02T11:15:51-07:00',
    moments: [
      { at: 60, text: 'Do small homes and apartments need an architect?' },
      { at: 154, text: 'Courtyards, balconies and the space in between' },
      { at: 243, text: 'The idea that architects charge too much' },
      { at: 380, text: 'What the fee covers over 15 to 18 months' },
      { at: 603, text: 'How to find an architect who fits your budget' },
      { at: 783, text: 'Talking to people who already live in their houses' },
      { at: 870, text: 'Choosing a contractor' },
      { at: 1052, text: 'Putting brands and specifications in the contract' },
      { at: 1201, text: '3D models, VR and seeing a room before it exists' },
      { at: 1350, text: 'Containers, new materials and faster building' },
    ],
    takeaways: [
      {
        title: 'Less space needs more planning',
        body: 'With a large plot you can afford a mistake. On 600 or 1,200 square feet, every wasted corner is one you paid for.',
      },
      {
        title: 'Ask to meet a past client',
        body: 'For an architect, ask how the process went. For a contractor, find a house that is four or five years old and see how it has aged.',
      },
      {
        title: 'Name the brands in writing',
        body: 'The same house can be finished at two very different prices. The difference is in the specification, so it belongs in the contract.',
      },
    ],
    sections: [
      {
        q: 'Does a small home need an architect?',
        a: [
          'Yes, and Kiran says small sites need one most. The first job is planning the space, because there is only so much of it. The second is making it pleasant to live in: a small courtyard, a green pocket, a terrace that gets used, and sight lines that let people in different rooms see one another.',
        ],
      },
      {
        q: 'What does the fee pay for?',
        a: [
          'Kiran compares it with a doctor’s consultation, which ends in a few minutes. Designing a house can take 15 to 18 months. It covers the concept, the bill of quantities, the tender, working drawings, structural and electrical consultants, and visits to the site to check that the work matches the drawings.',
          'Kiran’s advice is to budget for the architect as part of the building cost, in the same way you budget for steel, cement or the marble you always wanted. Drawings are hard to value because you cannot touch them, but they hold everything else together.',
        ],
      },
      {
        q: 'How do you choose an architect?',
        a: [
          'Look at their work online and check whether they have designed for a plot like yours. See whether the style and the materials suit you. If a senior architect is beyond your budget, look at younger practices, because good work is coming out of many cities. Then ask to speak to people whose homes they designed. Mayank asked whether that is a fair request. Kiran said there is nothing wrong in asking.',
        ],
      },
      {
        q: 'How do you check a contractor?',
        a: [
          'A good drawing cannot rescue poor construction. Be careful with very low rates per square foot, and read what is excluded: a tank or a compound wall may be charged as extra. Visit a house the contractor finished four or five years ago. Ask how they dealt with changes during the work, because most owners want some once they see the rooms.',
        ],
      },
      {
        q: 'What should the contract say?',
        a: [
          'It should list the materials by brand, with agreed equivalents in case of a shortage. Kiran’s practice uses an agreement between three parties: owner, architect and contractor. A change in specification then has to be agreed by the owner and the architect before it happens.',
        ],
      },
      {
        q: 'How can you tell what a room will feel like?',
        a: [
          'Most people cannot read a floor plan, and Kiran does not expect them to. Rendered 3D models help, and VR lets you move through the house before it is built. Kiran also mentions warehouses where a plan is laid out at full size so you can walk through it.',
        ],
      },
    ],
    quote: {
      text: 'If you have a small site and if you have a small apartment, I think you should be the first one to go to [an architect].',
      at: 237,
    },
    next: {
      label: 'Trainer, coach, mentor or consultant: what to ask before you pay',
      href: '/blog/trainer-coach-or-consultant-2027',
    },
  },
  {
    slug: 'the-signal-early-signs-in-children',
    videoId: '7KLTuDaaJdg',
    embed: false,
    show: 'The Signal, Episode 1, Part 1',
    title: {
      before: 'Look at interaction, not only speech: ',
      em: 'Dr. Anupama Maruvada, CBT2',
    },
    plainTitle:
      'Look at Interaction, Not Only Speech: Dr. Anupama Maruvada, CBT2',
    description:
      'Dr. Anupama Maruvada of CBT2 on what parents of young children can observe, why interaction matters as much as speech, and when to see a professional.',
    lead: 'Parents often wait for words. Dr. Anupama Maruvada, who has practised since 2000, explains what else to notice, and why a quick check is better than searching online at two in the morning.',
    guest: 'Dr. Anupama Maruvada',
    role: 'Founder and Clinical Director, CBT2',
    about:
      'Dr. Anupama Maruvada is the founder and clinical director of CBT2. The doctoral research discussed in this episode was on early intervention with children on the autism spectrum.',
    image: { src: '/the-signal-ep1.jpg', width: 1280, height: 720 },
    length: 1751,
    uploadDate: '2026-09-25T08:39:44-07:00',
    notice:
      'This page summarises a conversation. It is general information, not medical advice, and it cannot tell you whether your child has any condition. If you are worried about your child’s development, please see a paediatrician or a qualified professional.',
    disclosure:
      'CBT2 is a client of Distk.in, the company Mayank Jain founded.',
    moments: [
      { at: 30, text: 'What has changed in awareness since 2000' },
      { at: 210, text: 'Finding the problem is only the first step' },
      { at: 304, text: 'Why the early years matter' },
      { at: 600, text: 'When parents arrive hoping for a certain cure' },
      { at: 811, text: 'Expectations, and comparing children' },
      { at: 1050, text: 'What new parents can observe' },
      { at: 1332, text: 'A quiet child, and a child who does not interact' },
      { at: 1464, text: '“Einstein spoke late” and other reasons to wait' },
      { at: 1561, text: 'Speech delay, autism and ADHD' },
    ],
    takeaways: [
      {
        title: 'Speech and communication are different',
        body: 'Communication also happens through tone, gestures, body language and facial expression. A child without words can still be communicating.',
      },
      {
        title: 'Finding the problem is step one',
        body: 'Dr. Anupama describes learning over the years that support around the child, and one realistic goal at a time, matter as much as the diagnosis.',
      },
      {
        title: 'Do not compare your child',
        body: 'Children notice what adults expect of them, even when they cannot say so.',
      },
    ],
    sections: [
      {
        q: 'What can parents of a baby observe?',
        a: [
          'Dr. Anupama talks about interaction. Does the baby smile back when you smile? Look at your eyes, babble, play and show happiness around you? Parents can notice these at around six, nine and twelve months and beyond.',
          'The suggestion in the episode is a quick milestone check with a professional before the first birthday, even when nothing seems wrong. Dr. Anupama is clear that a baby of six months would not be given a diagnosis of autism. A check is a check, and there is no shame in it.',
        ],
      },
      {
        q: 'Is a quiet child a reason to worry?',
        a: [
          'Not by itself. A child who is quiet but connects with people and makes needs known is different from one who avoids eye contact, does not respond to their name and does not interact. In the second case, the advice is to see a professional.',
          'The reverse can mislead parents too. A child may name many objects and still not use words to ask for something or to connect with someone. The question is whether the words are being used to communicate.',
        ],
      },
      {
        q: 'What about “boys speak late”?',
        a: [
          'Dr. Anupama hears this often, along with Einstein and the horoscope. The answer is that one famous example tells you nothing about all the children who needed help and did not get it. Even if speech comes late, look at whether the child is communicating in other ways.',
        ],
      },
      {
        q: 'Why start early?',
        a: [
          'Because skills build on one another. The example in the episode is holding a pencil. For a two-year-old, it can be practised slowly. For a ten-year-old, school already expects writing, copying and spelling, and habits have formed, so several things have to be worked on together.',
        ],
      },
      {
        q: 'Can anyone promise a result?',
        a: [
          'No. Mayank asks how Dr. Anupama handles parents who arrive after trying everything else and expect a definite answer. The reply is that nobody should be definitive, that the work is hard for the therapist and the family, and that parents are trained because a child spends most of the time at home.',
          'Dr. Anupama also describes parents who ask for a guarantee that a child will become a sportsperson or an engineer. No one can design a child in that way.',
        ],
      },
      {
        q: 'How are speech delay, autism and ADHD different?',
        a: [
          'Dr. Anupama’s first answer is not to diagnose at home. In general terms, a child with only a speech delay will still communicate in some form. Autism and ADHD are neurodevelopmental, and other areas such as social skills, expression or coordination are usually involved as well. If you are in doubt, ask a professional.',
        ],
      },
    ],
    quote: { text: 'I don’t have a magic wand in my hand. It is hard work.', at: 742 },
    next: {
      label: 'More conversations on the podcast page',
      href: '/podcast',
    },
  },
];

export const getEpisode = (slug: string) =>
  episodes.find((e) => e.slug === slug);
