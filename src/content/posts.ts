/**
 * Blog content.
 *
 * Structure mirrors the Distk blog system (distk.in/blog): hero with tag and
 * standfirst, a TL;DR answer block, What/Why/How sections that each open with
 * a direct 40 to 80 word answer, a table or callout where it earns its place,
 * an FAQ block, key takeaways, and one CTA at the end. Article + FAQPage
 * schema is emitted from this same data, so the structured data can never
 * drift from what is on the page.
 *
 * To add a post: append an entry here. The index page, the static routes, the
 * metadata, the schema and the sitemap entry all follow from it.
 */

export type Block =
  | { t: 'h2'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'callout'; label: string; text: string }
  | { t: 'quote'; text: string }
  | { t: 'table'; head: string[]; rows: string[][] };

export interface Post {
  slug: string;
  tag: string;
  /** Rendered as the h1. The `em` part is set in italic serif. */
  title: { before: string; em: string; after?: string };
  /** Plain string version, for <title>, OG and schema. */
  plainTitle: string;
  standfirst: string;
  description: string;
  date: string;
  isoDate: string;
  readTime: string;
  tldr: string;
  body: Block[];
  faqs: { q: string; a: string }[];
  takeaways: string[];
  cta: { heading: string; text: string; label: string; href: string };
}

export const posts: Post[] = [
  {
    slug: 'why-business-automation-fails-2026',
    tag: 'Automation',
    title: {
      before: 'Why Most Business ',
      em: 'Automation Fails',
      after: ' in 2026',
    },
    plainTitle: 'Why Most Business Automation Fails in 2026',
    standfirst:
      'Automation rarely fails because the tool was wrong. It fails because nobody agreed on what the process actually was before it got automated. Here is what separates the projects that survive contact with a real team from the ones quietly abandoned by month three.',
    description:
      'Most business automation in 2026 fails for process reasons, not technical ones. A field guide to picking the right first workflow, measuring it honestly, and building something that runs without you.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '8 min read',
    tldr:
      'Business automation in 2026 usually fails for organisational reasons, not technical ones: an undocumented process gets automated as-is, no single owner is named, and success is never defined in a number. Fix it by automating one high-frequency, low-judgement task first, writing the process down before you build, naming one owner, and measuring hours returned rather than tasks executed.',
    body: [
      {
        t: 'h2',
        text: 'What Does Business Automation Actually Mean in 2026?',
      },
      {
        t: 'p',
        text: 'Business automation in 2026 means handing a repeatable, rule-based task to software so a person can spend that time on judgement work instead. It covers workflow tools, integrations between systems you already pay for, and increasingly a layer of AI that handles the unstructured middle. What it does not mean is replacing a person with a tool and hoping the process sorts itself out.',
      },
      {
        t: 'p',
        text: 'The distinction matters because it determines what you automate first. If you think of automation as headcount reduction, you go after the biggest, most complicated process in the business and it collapses. If you think of it as returning hours to people who are currently doing work beneath their pay grade, you go after something small and boring, and it works.',
      },
      {
        t: 'h2',
        text: 'Why Do Most Automation Projects Fail?',
      },
      {
        t: 'p',
        text: 'They fail because the process was never documented before it was automated. Every business has a gap between the process as described in a meeting and the process as actually performed, full of exceptions and workarounds that live in one person’s head. Automating the described version produces a system that breaks the first time reality shows up.',
      },
      {
        t: 'p',
        text: 'In fourteen years of building these, the same four causes come up repeatedly:',
      },
      {
        t: 'ol',
        items: [
          'The process was never written down, so the exceptions were never found until the automation hit them.',
          'No single person owned it. When it broke on a Friday, everyone assumed someone else was handling it.',
          'Success was never defined in a number, so nobody could say whether it had worked.',
          'It was built for the process the team wants to have, not the one it currently has.',
        ],
      },
      {
        t: 'callout',
        label: 'The undocumented process problem',
        text: 'Before you automate anything, have the person who actually does the task narrate it while they do it, and write down every branch. You will typically find three to five exceptions nobody mentioned in the planning meeting. Those exceptions are the entire project. Handle them and the automation survives; skip them and it fails in week two.',
      },
      {
        t: 'h2',
        text: 'How to Choose the Right First Workflow in 2026',
      },
      {
        t: 'p',
        text: 'Pick the task with the highest frequency and the lowest judgement requirement. Frequency gives you a return worth measuring. Low judgement means the rules can be written down completely, which means the automation can be correct rather than approximately correct. Resist starting with the process that annoys you most, because that one is usually annoying precisely because it needs judgement.',
      },
      {
        t: 'table',
        head: ['Signal', 'Automate it now', 'Leave it alone for now'],
        rows: [
          ['Frequency', 'Daily or many times a week', 'Once a month or less'],
          ['Judgement needed', 'Rules fit on one page', 'Depends on context each time'],
          ['Exceptions', 'Few, and already known', 'Discovered constantly'],
          ['Owner', 'One named person', 'Shared across a team'],
          ['Measurable', 'You can count the hours today', 'Nobody tracks it'],
        ],
      },
      {
        t: 'h3',
        text: 'Step 1: Write the process down before you build',
      },
      {
        t: 'p',
        text: 'Not a flowchart for a deck. A plain list of every step, every decision point, and every exception, written by watching the work happen. This single step removes most of the failure risk, and it is the step teams skip because it feels like it is not real progress.',
      },
      {
        t: 'h3',
        text: 'Step 2: Name one owner',
      },
      {
        t: 'p',
        text: 'One person, named, who is responsible for the automation continuing to work. Not a committee and not a vendor. Systems without owners degrade quietly until somebody notices six weeks of bad data.',
      },
      {
        t: 'h3',
        text: 'Step 3: Define the number before you start',
      },
      {
        t: 'p',
        text: 'Decide what success looks like as a figure you can check: hours returned per week, errors per hundred records, days off the cycle time. Agree it before building, because agreeing it afterwards turns into an argument about whether the project was worth doing.',
      },
      {
        t: 'h2',
        text: 'How Should You Measure Automation ROI in 2026?',
      },
      {
        t: 'p',
        text: 'Measure hours returned to people and what those hours were spent on instead. Task counts are a vanity metric: a system can execute forty thousand actions a month and save nobody any time. The honest measure is whether a named person now spends their week differently, and whether the work they moved to is worth more than the work they left.',
      },
      {
        t: 'p',
        text: 'Track the failure rate too. An automation that works 95% of the time and fails silently the other 5% can cost more than the manual process it replaced, because now nobody is watching. Build the exception alert before you build the happy path.',
      },
      {
        t: 'quote',
        text: 'Every system I build is meant to run without me. If it needs me to remember something, it is not finished.',
      },
      {
        t: 'h2',
        text: 'Where Does AI Genuinely Fit in 2026?',
      },
      {
        t: 'p',
        text: 'AI earns its place where the input is unstructured and the output is checkable. Reading a supplier invoice in any format, summarising a long call into an agreed set of fields, drafting a first reply someone will edit. In each case a person can glance at the result and know immediately whether it is right, which is what makes the risk acceptable.',
      },
      {
        t: 'p',
        text: 'It is a poor fit where being wrong is expensive and hard to detect. Anything touching money, compliance or a legal commitment should stay rule-based, or keep a human approval step that is real rather than ceremonial. The question to ask is not whether AI can do the task, but how quickly you would notice if it did the task badly.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'Why do most business automation projects fail in 2026?',
        a: 'Mostly for organisational rather than technical reasons. The process was never documented, so the automation met exceptions nobody had mentioned. No single person owned it once it was live. Success was never defined as a number, so nobody could tell whether it worked. The tooling is rarely the limiting factor.',
      },
      {
        q: 'What should a small business automate first?',
        a: 'The task with the highest frequency and the lowest judgement requirement. Something done daily whose rules fit on one page. High frequency makes the saving measurable and low judgement means the rules can be captured completely. Avoid starting with the process that annoys you most, as that usually needs judgement.',
      },
      {
        q: 'How do you measure automation ROI?',
        a: 'Measure hours returned to named people, and what those hours are now spent on. Task execution counts are a vanity metric because a system can perform thousands of actions and save nobody time. Also track the silent failure rate, since an automation that fails quietly can cost more than the manual process.',
      },
      {
        q: 'Should small businesses use AI for automation in 2026?',
        a: 'Where the input is unstructured and the output is easy to check, yes: reading documents in varied formats, summarising calls, drafting replies a person will edit. Keep it away from anything where being wrong is expensive and hard to detect, such as payments and compliance, or keep a genuine human approval step.',
      },
      {
        q: 'How long should a first automation project take?',
        a: 'Aim for something usable within a week or two. If the first build takes months, the scope is too large and the feedback loop is too slow to correct a wrong assumption. Ship one narrow workflow, watch it run against real work, then extend it.',
      },
    ],
    takeaways: [
      'Automation fails for process reasons far more often than technical ones.',
      'Document the real process, including the exceptions, before building anything.',
      'Start with the highest frequency, lowest judgement task you have.',
      'Name one owner. Systems without owners degrade quietly.',
      'Measure hours returned to people, not tasks executed by software.',
      'Build the failure alert before the happy path.',
    ],
    cta: {
      heading: 'Want a second pair of eyes on the process first?',
      text: 'Most of the value in an automation project is decided before anything is built. If you are weighing up where to start, a short conversation usually saves more time than the first month of work.',
      label: 'Start a conversation',
      href: '/contact',
    },
  },

  {
    slug: 'what-founders-get-wrong-about-brand-2026',
    tag: 'Brand',
    title: {
      before: 'What Founders Get Wrong About ',
      em: 'Brand',
      after: ' in 2026',
    },
    plainTitle: 'What Founders Get Wrong About Brand in 2026',
    standfirst:
      'Brand is not the logo, and it is not the colour palette. It is the sentence your customer uses when they describe you to someone else, and whether that sentence is one you chose.',
    description:
      'Brand in 2026 is the sentence your customer repeats about you. Why positioning beats visual identity for early businesses, and how to find the sentence worth owning.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '7 min read',
    tldr:
      'Brand in 2026 is the sentence a customer uses to describe you when you are not in the room. Visual identity makes that sentence memorable but cannot create it. Founders go wrong by buying identity before deciding positioning, by describing themselves in claims every competitor could also make, and by changing the message before it has been heard often enough to land.',
    body: [
      {
        t: 'h2',
        text: 'What Is Brand in 2026, in Practical Terms?',
      },
      {
        t: 'p',
        text: 'Brand is the sentence a customer uses when they describe you to somebody else. Not your tagline, not your mission statement, the actual words a real person says when a friend asks what you do. Everything visual sits on top of that sentence and makes it easier to recall. None of it can create the sentence if you have not decided what it should be.',
      },
      {
        t: 'p',
        text: 'This is why identity work commissioned too early so often disappoints. The logo arrives, it is competent, and nothing changes, because the underlying problem was never a visual one. The business still cannot explain in one line why somebody should pick it over the obvious alternative.',
      },
      {
        t: 'h2',
        text: 'Why Do Most Brand Statements Say Nothing?',
      },
      {
        t: 'p',
        text: 'Because they are written to be unarguable rather than specific. Quality, trust, innovation, customer-first: no competitor would claim the opposite, which means the claim carries no information. If your positioning line would still read as true on a rival’s website, it is not positioning, it is decoration.',
      },
      {
        t: 'p',
        text: 'The test I use is simple. Write your positioning sentence, then write the version a competitor would reject. If nobody could sensibly disagree with your version, it is not saying anything.',
      },
      {
        t: 'table',
        head: ['Says nothing', 'Says something'],
        rows: [
          ['We deliver quality solutions', 'We only take projects under ₹5 lakh, and we finish in six weeks'],
          ['Customer-first approach', 'You get the founder on every call, not an account manager'],
          ['Innovative technology', 'We run on the stack you already own, so nothing gets migrated'],
          ['Trusted by businesses', 'Fourteen of our last twenty clients came from a referral'],
        ],
      },
      {
        t: 'callout',
        label: 'The specificity test',
        text: 'Ogilvy’s old rule still holds in 2026: the more you tell, the more you sell. A number, a constraint or a name will out-perform an adjective almost every time, because it can be checked. Specificity is not just more persuasive, it is more memorable, which is what makes it repeatable.',
      },
      {
        t: 'h2',
        text: 'How to Find the Sentence Worth Owning',
      },
      {
        t: 'p',
        text: 'Start from what customers already say rather than from a workshop. The positioning that works is usually already present in your existing conversations, buried in the reason people chose you over the alternative. Your job is to notice it, sharpen it, and then repeat it long past the point where you are bored of it.',
      },
      {
        t: 'h3',
        text: 'Step 1: Ask five customers why they chose you',
      },
      {
        t: 'p',
        text: 'Not whether they are satisfied. Why they picked you over the specific alternative they were considering. The phrasing they use in the answer is more valuable than anything produced in an internal session, because it is the language that already persuaded somebody.',
      },
      {
        t: 'h3',
        text: 'Step 2: Find what you are willing to be bad at',
      },
      {
        t: 'p',
        text: 'A position is defined by what it excludes. If you serve everybody, at every budget, with every service, there is no sentence to own. Deciding who you are not for is usually the hardest hour of the process and the one that produces the actual answer.',
      },
      {
        t: 'h3',
        text: 'Step 3: Say it until you are sick of it',
      },
      {
        t: 'p',
        text: 'Founders change the message roughly at the moment it starts to work, because they have heard it a thousand times and the market has heard it twice. Consistency over a boring period is what turns a sentence into a reputation.',
      },
      {
        t: 'quote',
        text: 'The companies that grew were rarely the ones with the best product. They were the ones that could describe the product in a sentence their customer would repeat.',
      },
      {
        t: 'h2',
        text: 'Does Visual Identity Still Matter in 2026?',
      },
      {
        t: 'p',
        text: 'Yes, but as an amplifier rather than a foundation. A considered identity makes a business easier to recognise and remember, and signals that somebody cared, which is a real credibility cue. It simply cannot answer the question of why a customer should pick you. Get the sentence right first, then spend on making it memorable.',
      },
      {
        t: 'p',
        text: 'The practical sequence for an early business is positioning, then a single well-built page that states it plainly, then identity, then paid distribution. Reversing that order is the most expensive mistake I see, and it is common because the later steps feel more like progress.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'What is brand positioning in 2026?',
        a: 'The specific reason a customer picks you over the alternative, expressed in a sentence they could repeat. It is defined as much by what you exclude as by what you claim. If a competitor could put your positioning line on their own site without it reading as false, it is not positioning.',
      },
      {
        q: 'Is a logo the same as a brand?',
        a: 'No. A logo is a recognition device sitting on top of a brand. The brand is the sentence customers use to describe you when you are not there. Good identity makes that sentence easier to recall, but it cannot create it, which is why identity work commissioned before positioning tends to disappoint.',
      },
      {
        q: 'How do you know if your positioning is working?',
        a: 'Customers describe you back to you in roughly the words you chose, and referrals arrive already understanding what you do. If every new conversation starts by explaining the basics from scratch, the positioning has not landed, however good the visual identity is.',
      },
      {
        q: 'How long before you change your brand message?',
        a: 'Much longer than feels comfortable. Founders usually tire of a message around the time the market begins to notice it. Unless it is actively producing wrong-fit enquiries, hold it for at least a few quarters of consistent repetition before deciding it has failed.',
      },
      {
        q: 'What should a business spend on first, brand or a website?',
        a: 'Positioning first, because it costs nothing but decisions. Then one page that states it plainly, since that is what you send to a prospect. Visual identity and paid distribution come after, once you know what you are amplifying. Reversing the order is expensive and common.',
      },
    ],
    takeaways: [
      'Brand is the sentence a customer repeats, not the logo on top of it.',
      'If a competitor could make the same claim, it is not positioning.',
      'Specifics beat adjectives, because specifics can be checked.',
      'A position is defined by who you are willing to lose.',
      'Consistency past the point of boredom is what makes it stick.',
      'Positioning first, page second, identity third, spend last.',
    ],
    cta: {
      heading: 'Getting the sentence right before you build',
      text: 'Brand Kickstart starts with the positioning conversation and ends with a page that states it plainly, delivered by the team at Distk. It is the sequence above, run in about a week.',
      label: 'See how Brand Kickstart works',
      href: '/brand-kickstart',
    },
  },

  {
    slug: 'how-to-train-a-sales-team-2026',
    tag: 'Sales',
    title: {
      before: 'How to Train a ',
      em: 'Sales Team',
      after: ' That Actually Closes in 2026',
    },
    plainTitle: 'How to Train a Sales Team That Actually Closes in 2026',
    standfirst:
      'Most sales training teaches technique to people whose real problem is that they do not understand what they are selling, or who they are selling it to. Fix the understanding and the technique mostly takes care of itself.',
    description:
      'Sales training in 2026 fails when it teaches closing technique to teams that do not understand the product or the buyer. A practical sequence for training a team that closes.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '7 min read',
    tldr:
      'Sales training in 2026 works when it starts with product understanding and buyer context rather than closing technique. Teams miss targets because they cannot explain the product in the customer’s language, cannot tell a good lead from a bad one, and have no agreed definition of each pipeline stage. Fix those three and technique matters far less than anyone expects.',
    body: [
      {
        t: 'h2',
        text: 'Why Does Sales Training Usually Not Stick?',
      },
      {
        t: 'p',
        text: 'Because it treats a comprehension problem as a technique problem. A salesperson who cannot explain in plain language what the product does and who it is not for will not be rescued by a better objection-handling script. The script gives them something to say, which hides the gap for a while, and then the deals stall at exactly the same point they always did.',
      },
      {
        t: 'p',
        text: 'You can spot this quickly. Ask three people on the team to describe the product to you as though you were a customer. If you get three materially different answers, the problem is not closing skill.',
      },
      {
        t: 'h2',
        text: 'What Should Sales Training Cover First in 2026?',
      },
      {
        t: 'p',
        text: 'Product and buyer, in that order, before any technique. The team needs to be able to explain what the product does in the customer’s own words, name who it is genuinely not suitable for, and describe the situation a buyer is in immediately before they start looking. Everything usually labelled sales skill sits on top of those three things.',
      },
      {
        t: 'ol',
        items: [
          'What the product actually does, said in one sentence with no internal vocabulary.',
          'Who it is not for, stated plainly, so the team can disqualify early and without guilt.',
          'What is happening in a buyer’s week just before they start looking for this.',
          'What the realistic alternatives are, including doing nothing, which is the most common one.',
          'Only then: discovery questions, objection handling, and closing.',
        ],
      },
      {
        t: 'callout',
        label: 'The disqualification habit',
        text: 'The fastest improvement in most pipelines is not better closing, it is faster disqualifying. A team that will say "this is not for you" in the first call frees up the hours it was spending on deals that were never going to land. It also builds the kind of trust that produces referrals from people who never bought.',
      },
      {
        t: 'h2',
        text: 'How Do You Build a Pipeline the Team Agrees On?',
      },
      {
        t: 'p',
        text: 'Define each stage by something the buyer has done, not by how the salesperson feels. "Interested" is not a stage. "Has shared their budget range" is. When stages are defined by observable buyer actions, the forecast becomes something you can reason about and coaching conversations stop being arguments about optimism.',
      },
      {
        t: 'table',
        head: ['Weak stage definition', 'Observable definition'],
        rows: [
          ['Qualified', 'Confirmed budget range and decision timeline'],
          ['Interested', 'Requested a specific proposal in writing'],
          ['Hot lead', 'Introduced us to the person who signs'],
          ['Nearly closed', 'Has the contract and named a date'],
        ],
      },
      {
        t: 'h2',
        text: 'How Should You Coach an Existing Team?',
      },
      {
        t: 'p',
        text: 'Review real calls, not role plays. Role plays test whether somebody can perform under friendly conditions; recordings show what actually happens when a buyer is distracted and sceptical. Pick one specific behaviour per person per fortnight, make it observable, and check it in the next recording rather than in a monthly review.',
      },
      {
        t: 'h3',
        text: 'One behaviour at a time',
      },
      {
        t: 'p',
        text: 'Giving somebody six things to fix produces none of them. Choose the single change with the largest effect, usually asking one more question before proposing a solution, and work only on that until it becomes automatic.',
      },
      {
        t: 'h3',
        text: 'Coach the question, not the pitch',
      },
      {
        t: 'p',
        text: 'The gap between an average and a strong salesperson is nearly always in the first ten minutes, not the last. Strong ones ask one more question after the answer already sounds good enough, and that extra question is where the real requirement surfaces.',
      },
      {
        t: 'quote',
        text: 'You practise curiosity by asking one more question after the answer already sounds good enough.',
      },
      {
        t: 'h2',
        text: 'How Do You Know the Training Worked?',
      },
      {
        t: 'p',
        text: 'Look at stage conversion and cycle time rather than activity volume. If training worked, more early conversations end in a clear yes or a clear no and fewer sit in limbo, so the pipeline gets smaller while revenue holds or rises. A pipeline that grows after training usually means the team learned to keep bad deals alive.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'What should sales training focus on first in 2026?',
        a: 'Product comprehension and buyer context before technique. A salesperson who cannot explain the product in plain language, or name who it is not for, will not be rescued by a better closing script. Ask three team members to describe the product; if the answers differ materially, start there.',
      },
      {
        q: 'How do you improve a sales pipeline quickly?',
        a: 'Disqualify faster. Most teams spend the bulk of their hours on deals that were never going to close. Defining each pipeline stage by an observable buyer action rather than salesperson optimism makes bad deals visible early and frees time for real ones.',
      },
      {
        q: 'Is role play useful for sales training?',
        a: 'Less useful than reviewing real recorded calls. Role plays test performance under friendly conditions. Recordings show what happens with a distracted, sceptical buyer, which is the situation you are actually training for. Coach one observable behaviour per person at a time.',
      },
      {
        q: 'How do you measure whether sales training worked?',
        a: 'Stage conversion and cycle time, not activity volume. Effective training usually shrinks the pipeline while revenue holds or rises, because more conversations reach a clear yes or no. A pipeline that grows after training often means the team learned to keep weak deals alive.',
      },
      {
        q: 'How long does sales training take to show results?',
        a: 'Behaviour change shows in recordings within a fortnight if you coach one thing at a time. Pipeline effects take a full sales cycle to read, so judge on cycle time and stage conversion once at least one complete cycle has passed rather than on the first month of activity.',
      },
    ],
    takeaways: [
      'Most sales problems are comprehension problems wearing a technique costume.',
      'Teach the product and the buyer before any closing method.',
      'Faster disqualification beats better closing almost every time.',
      'Define pipeline stages by what the buyer did, not how the seller feels.',
      'Coach one observable behaviour per person, from real recordings.',
      'Judge training on cycle time and conversion, not activity volume.',
    ],
    cta: {
      heading: 'Run this with your team',
      text: 'The sales and marketing programme covers this sequence with your actual product and pipeline rather than a generic case study. Sessions run in the room or remote, for a team of five or a room of a thousand.',
      label: 'See the training programmes',
      href: '/training',
    },
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
