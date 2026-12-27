/**
 * Blog content.
 *
 * New posts follow the Curious with Mayank master template (2027 edition) and
 * live in posts-2027.ts. The posts in this file predate it. In short:
 *   - one page per real question, checked against the existing list first
 *   - the short answer stands on its own; sections open with a direct answer
 *   - the year goes in the title, H1 and slug, and beside dated facts only
 *   - every outside fact is listed in `sources`
 *   - no pricing in the body, one next step at the end
 *
 * Text in p, ul, ol, callout and table cells supports [label](url) links.
 *
 * Voice rule: these are written as explanation, not as testimony. No invented
 * first-hand anecdotes, no fabricated statistics, and no quotations attributed
 * to Mayank. Anything presented as personal experience has to come from him.
 *
 * To add a post: append an entry here. The index, the static route, the
 * metadata, the schema and the read-next block all follow from it.
 */

import { posts2027 } from './posts-2027';
import { posts2027Global } from './posts-2027-global';
import { posts2027Selling } from './posts-2027-selling';
import { posts2027Working } from './posts-2027-working';
import { posts2027Office } from './posts-2027-office';
import { posts2027Customers } from './posts-2027-customers';
import { posts2027Formats } from './posts-2027-formats';
import { posts2027Practice } from './posts-2027-practice';
import { posts2027Core } from './posts-2027-core';

export type Block =
  | { t: 'h2'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'callout'; label: string; text: string }
  | { t: 'quote'; text: string }
  | { t: 'table'; head: string[]; rows: string[][] }
  | {
      t: 'figure';
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
    };

export interface Source {
  title: string;
  publisher: string;
  /** Publication date where the source gives one, otherwise the date read. */
  date: string;
  href: string;
}

export interface Post {
  slug: string;
  tag: string;
  /** Rendered as the h1. The `em` part is set in the muted tone. */
  title: { before: string; em: string; after?: string };
  /** Plain string version, for <title>, OG and schema. */
  plainTitle: string;
  standfirst: string;
  description: string;
  date: string;
  isoDate: string;
  /** Set only after a substantial revision. Shown on the page and in schema. */
  updated?: { date: string; isoDate: string; note: string };
  readTime: string;
  /** Article image, at least 1200px wide. Falls back to the site card. */
  image?: string;
  /** Slugs for the read-next block. */
  related?: string[];
  /** Every outside fact in the post should be traceable to one of these. */
  sources?: Source[];
  tldr: string;
  body: Block[];
  faqs: { q: string; a: string }[];
  takeaways: string[];
  cta: { heading: string; text: string; label: string; href: string };
}

const posts2026: Post[] = [
  {
    slug: 'dpdp-act-for-smes-using-ai-tools-2026',
    tag: 'Compliance',
    title: {
      before: 'What the ',
      em: 'DPDP Act',
      after: ' Means for an Indian SME Using AI Tools in 2026',
    },
    plainTitle:
      'What the DPDP Act Means for an Indian SME Using AI Tools in 2026',
    standfirst:
      'There is no turnover exemption and no employee-count exemption. A fifteen-person business holding customer names and phone numbers is a Data Fiduciary, and the transition period is running out. Here is the operator’s version, not the law firm’s.',
    description:
      'DPDP Act compliance for Indian small businesses using AI tools: who counts as a Data Fiduciary, what changes when customer data goes into an AI tool, and what to fix before the transition period ends.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '9 min read',
    updated: {
      date: '25 December 2026',
      isoDate: '2026-12-25',
      note: 'added official sources, the penalty and response-time figures from the government summary, a sample data list and a sample notice.',
    },
    related: ['ai-policy-for-small-teams-2027', 'ai-tools-for-small-business-2027'],
    sources: [
      {
        title: 'DPDP Rules, 2025 notified (backgrounder)',
        publisher: 'Press Information Bureau, Government of India',
        date: 'November 2025',
        href: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655',
      },
      {
        title: 'How your data is used to improve model performance',
        publisher: 'OpenAI Help Center',
        date: 'read December 2026',
        href: 'https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance',
      },
    ],
    tldr:
      'India’s DPDP Act applies to businesses of every size. There is no blanket exemption by turnover or headcount, so most SMEs holding customer contact details are Data Fiduciaries. The DPDP Rules were notified in November 2025 with an eighteen-month transition, which places full enforcement and the Data Protection Board’s penalty powers around mid-May 2027. The practical work for an SME using AI tools is knowing what personal data goes into which tool, obtaining consent in clear language, and putting terms in writing with vendors.',
    body: [
      {
        t: 'callout',
        label: 'Not legal advice',
        text: 'This is a plain-language explanation written for business owners, not a legal opinion. DPDP rules and timelines are still being put into operation and specifics continue to move. Confirm anything that carries consequence with a qualified data protection lawyer before acting on it.',
      },
      { t: 'h2', text: 'Does the DPDP Act Apply to a Small Business?' },
      {
        t: 'p',
        text: 'Yes, in almost all cases. India’s Digital Personal Data Protection framework does not provide a blanket exemption based on turnover, headcount or revenue. Any organisation deciding why and how personal data gets processed is a Data Fiduciary, which includes a fifteen-person business holding a spreadsheet of customer names and phone numbers.',
      },
      {
        t: 'p',
        text: 'What varies by size is the level of obligation rather than whether obligations exist at all. A separate and heavier category, the Significant Data Fiduciary, carries additional duties such as independent audits. Reported thresholds for that category include processing data belonging to very large numbers of residents, high annual turnover, or handling sensitive data and using AI for profiling and automated decisions. Most SMEs sit outside it, and inside the core requirements regardless.',
      },
      { t: 'h2', text: 'What Are the DPDP Deadlines That Matter?' },
      {
        t: 'p',
        text: 'The DPDP Rules were notified on 14 November 2025 with [an eighteen-month period for phased compliance](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655), which places full enforcement and the Data Protection Board’s ability to impose penalties around mid-May 2027. The practical reading is that this is preparation time, not spare time, and as of December 2026 only a few months of it are left.',
      },
      {
        t: 'table',
        head: ['Milestone', 'Reported timing', 'What it means for an SME'],
        rows: [
          ['DPDP Rules notified', 'November 2025', 'The eighteen-month clock starts'],
          ['Rules for registering Consent Managers', 'Reported as one year after notification, November 2026', 'Consent infrastructure becomes available'],
          ['Time left to prepare', 'Until around mid-May 2027', 'Time to fix records and consent language'],
          ['Full enforcement and penalties', 'Around mid-May 2027', 'The Board can act on complaints'],
        ],
      },
      {
        t: 'p',
        text: 'Treat these as reported timings rather than settled fact. Government implementation dates have moved before and the sensible planning assumption is to be ready earlier than required rather than to time the work to a deadline that may shift.',
      },
      { t: 'h2', text: 'What Are the Penalties and Response Times?' },
      {
        t: 'p',
        text: 'The government’s summary of the law sets out upper limits, not fixed fines. The largest is for failing to keep reasonable security safeguards, which is a reminder that basic access control matters more than paperwork.',
      },
      {
        t: 'table',
        head: ['Subject', 'What the government summary says'],
        rows: [
          ['Failure to keep reasonable security safeguards', 'Penalty of up to ₹250 crore'],
          ['Not notifying the Board or affected people of a breach', 'Penalty of up to ₹200 crore'],
          ['Breaking the obligations relating to children', 'Penalties of up to ₹200 crore'],
          ['Any other violation by a Data Fiduciary', 'Penalty of up to ₹50 crore'],
          ['A request to access, correct, update or erase data', 'Respond within a maximum of ninety days'],
          ['A personal data breach', 'Tell affected people without delay, in plain language'],
        ],
      },
      { t: 'h2', text: 'What Changes When You Put Customer Data Into an AI Tool?' },
      {
        t: 'p',
        text: 'Pasting a customer list into a general-purpose AI tool is a disclosure of personal data to a third party. It does not become anonymous because it went into a chat box. The questions that matter are what consent was obtained for that use, where the vendor stores and processes the data, whether it is used to train models, and whether any of that is documented.',
      },
      {
        t: 'ul',
        items: [
          'Names, phone numbers, email addresses and order histories are personal data, whatever tool they are pasted into.',
          'Consumer-tier AI accounts can have different terms from business tiers. OpenAI, for example, [may use content from individual plans for training](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance) unless you opt out, and by default does not for its business plans.',
          'Free trials and personal accounts used for work are a common and invisible source of exposure.',
          'Screenshots of customer records shared into chat tools count too.',
          'A vendor promising not to train on your data is meaningful only if it is written into the terms you accepted.',
        ],
      },
      {
        t: 'callout',
        label: 'The shadow tool problem',
        text: 'The largest practical DPDP risk inside most SMEs is not the systems the owner knows about. It is the free AI account a team member signed up for personally and now pastes customer emails into every week. Nobody approved it and nobody documented it, which means nobody can answer a question about it if one arrives.',
      },
      { t: 'h2', text: 'How Should an SME Prepare?' },
      {
        t: 'p',
        text: 'Start with an inventory, because nothing else can be decided without one. Most businesses cannot immediately answer which systems hold customer personal data, which staff have access, and which external tools it has been shared with. Producing that list usually surfaces two or three exposures nobody had considered, and it is the input every later decision depends on.',
      },
      { t: 'h3', text: 'Step 1: List where personal data actually lives' },
      {
        t: 'p',
        text: 'Every system, spreadsheet, inbox and third-party tool holding customer information. Include the personal accounts staff use for work, because those are where undocumented processing tends to occur and where an inventory built only from official systems will be wrong.',
      },
      { t: 'h3', text: 'Step 2: Fix the consent language' },
      {
        t: 'p',
        text: 'Consent under the DPDP framework is expected to be specific, informed and given in clear language, with a genuine ability to withdraw it. A pre-ticked box or a link buried in a footer is weak. State plainly what is collected, why, and how somebody withdraws consent later.',
      },
      { t: 'h3', text: 'Step 3: Put vendor terms in writing' },
      {
        t: 'p',
        text: 'Where a third party processes personal data on your behalf, the arrangement should be documented rather than assumed from a marketing page. That includes AI vendors, CRM providers, marketing platforms and anyone with access to your customer records.',
      },
      { t: 'h3', text: 'Step 4: Decide how you would answer a request' },
      {
        t: 'p',
        text: 'Individuals can ask what data you hold and ask for it to be corrected or erased. Deciding who receives that request, where it is logged and how it gets answered is far easier than improvising it under pressure with a complaint already filed.',
      },
      { t: 'h2', text: 'What Do a Data List and a Notice Look Like?' },
      {
        t: 'p',
        text: 'A data list is one row for each place personal data sits. A notice says what you collect, the specific purpose and how to withdraw. Both examples here are imagined, for a small dealer with a website form, and are a starting point for your lawyer rather than finished wording.',
      },
      {
        t: 'table',
        head: ['Where it sits', 'What is in it', 'Why we have it', 'Who can open it', 'Delete when'],
        rows: [
          ['Website form inbox', 'Name, phone, requirement', 'To reply to the enquiry', 'Sales, owner', 'Enquiry closed and no longer needed'],
          ['Billing software', 'Name, address, GSTIN', 'To issue invoices', 'Accounts', 'Tax record period ends'],
          ['Sales WhatsApp phone', 'Name, chat, photos of site', 'To discuss the order', 'One salesperson', 'Order complete, moved to CRM'],
          ['AI assistant', 'Nothing personal, by rule', 'Drafting only', 'Everyone', 'Not applicable'],
        ],
      },
      {
        t: 'callout',
        label: 'Sample notice for a form, imagined',
        text: 'We will use your name and phone number only to answer this enquiry and prepare a quotation. We will not use them for marketing unless you agree separately. To see, correct or remove your details, or to withdraw your consent, write to [email address]. If you are not satisfied with our answer, you can complain to the Data Protection Board of India.',
      },
      { t: 'h2', text: 'Can You Still Use AI in an Indian Business?' },
      {
        t: 'p',
        text: 'Yes. The framework governs how personal data is handled, not whether AI may be used. A large share of useful AI work involves no personal data at all: summarising a supplier contract, drafting marketing copy, classifying enquiries by topic. Those carry no DPDP exposure and should not be paused while the compliance work happens.',
      },
      {
        t: 'p',
        text: 'Where personal data is genuinely required, the workable pattern is to minimise what is sent, use business-tier accounts with documented terms, keep processing inside tools you have assessed, and record the decision. The objective is a defensible process, not the elimination of a useful category of tool.',
      },
      {
        t: 'quote',
        text: 'Data does not become anonymous because it went into a chat box.',
      },
      { t: 'h2', text: 'Key Takeaways' },
    ],
    faqs: [
      {
        q: 'Does the DPDP Act apply to small businesses in India?',
        a: 'Yes. The framework provides no blanket exemption by turnover or headcount, so an organisation deciding why and how personal data is processed is a Data Fiduciary regardless of size. A small business holding customer names and phone numbers is covered. Heavier obligations apply only to Significant Data Fiduciaries.',
      },
      {
        q: 'What is the DPDP compliance deadline?',
        a: 'The DPDP Rules were notified in November 2025 with an eighteen-month transition, placing full enforcement and the Data Protection Board’s penalty powers around mid-May 2027. Treat reported dates as subject to change and prepare earlier rather than later.',
      },
      {
        q: 'Can I put customer data into ChatGPT or another AI tool in India?',
        a: 'Doing so is a disclosure of personal data to a third party and needs to be treated as one. Consider what consent covers that use, what the vendor’s terms say about storage and model training, and whether the arrangement is documented. Business-tier accounts typically carry different terms from consumer accounts.',
      },
      {
        q: 'What is the first thing an SME should do about DPDP?',
        a: 'Build an inventory of where customer personal data actually lives: every system, spreadsheet, inbox and third-party tool, including personal accounts staff use for work. Most businesses discover two or three exposures they had not considered, and every subsequent decision depends on having that list.',
      },
      {
        q: 'Does DPDP mean an Indian business should stop using AI?',
        a: 'No. The framework governs how personal data is handled rather than whether AI may be used. Much useful AI work involves no personal data, such as summarising contracts or drafting copy. Where personal data is needed, minimise what is sent, use assessed tools with documented terms, and record the decision.',
      },
    ],
    takeaways: [
      'There is no size or turnover exemption. Most Indian SMEs are Data Fiduciaries.',
      'Full enforcement is reported for around mid-May 2027, so use the months before it.',
      'Pasting customer data into an AI tool is a disclosure to a third party.',
      'The biggest practical risk is the unapproved tool nobody documented.',
      'Start with an inventory of where personal data actually lives.',
      'AI work involving no personal data carries no DPDP exposure at all.',
    ],
    cta: {
      heading: 'Working out which AI uses are actually exposed',
      text: 'The AI integration programme covers tool selection, what data should never leave your systems, and how to document the decisions, against your own operation rather than a generic checklist.',
      label: 'See the training programmes',
      href: '/training',
    },
  },

  {
    slug: 'automation-vs-ai-agent-which-do-you-need-2026',
    tag: 'Automation',
    title: {
      before: 'Automation or an ',
      em: 'AI Agent',
      after: ': Which Does Your Business Actually Need in 2026?',
    },
    plainTitle:
      'Automation or an AI Agent: Which Does Your Business Actually Need in 2026?',
    standfirst:
      'Most businesses shopping for an AI agent need a fixed workflow with an AI drafting step and a human approval gate. It is cheaper, it is reversible, and when it goes wrong somebody notices the same day.',
    description:
      'The practical difference between workflow automation and an AI agent, and a decision table for choosing between them based on task shape, reversibility and the cost of being wrong.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '8 min read',
    updated: {
      date: '25 December 2026',
      isoDate: '2026-12-25',
      note: 'added a source for the definitions, a one-page permission sheet and a plan for switching an agent off.',
    },
    image: '/journal/agent-permission-sheet.png',
    related: ['business-automation-tools-2027', 'why-business-automation-fails-2026'],
    sources: [
      {
        title: 'Building effective agents',
        publisher: 'Anthropic',
        date: 'read December 2026',
        href: 'https://www.anthropic.com/engineering/building-effective-agents',
      },
    ],
    tldr:
      'Workflow automation follows a fixed path decided in advance. An AI agent decides its own steps toward a goal. Most SME use cases suit a fixed workflow with an AI step inside it, because the path is knowable and the cost of a wrong decision is real. Choose an agent only where the path genuinely cannot be specified in advance, the work is reversible, and a person reviews the output before it has consequences.',
    body: [
      { t: 'h2', text: 'What Is the Difference Between Automation and an AI Agent?' },
      {
        t: 'p',
        text: 'Workflow automation follows a path decided in advance: when this happens, do that, then that. An AI agent is given a goal and chooses its own steps, calling tools and reacting to what it finds. Anthropic, which makes the Claude models, [draws the same line](https://www.anthropic.com/engineering/building-effective-agents): workflows follow predefined paths, while agents direct their own process. It also recommends finding the simplest solution possible and adding complexity only when it is needed. The distinction that matters commercially is not intelligence but predictability. One does the same thing every time; the other may not.',
      },
      {
        t: 'p',
        text: 'A third pattern sits between them and covers most real business needs: a fixed workflow containing an AI step. The path is specified, but one stage uses a model to handle something unstructured, such as reading a document or drafting a reply. The route is predictable while the messy part is handled well.',
      },
      {
        t: 'table',
        head: ['', 'Fixed workflow', 'Workflow with an AI step', 'AI agent'],
        rows: [
          ['Decides the path', 'You, in advance', 'You, in advance', 'The model, at run time'],
          ['Same input, same output', 'Always', 'Usually', 'Not guaranteed'],
          ['Handles messy input', 'Poorly', 'Well', 'Well'],
          ['Debugging when it breaks', 'Straightforward', 'Straightforward', 'Hard'],
          ['Typical SME fit', 'High', 'Highest', 'Narrow'],
        ],
      },
      { t: 'h2', text: 'Why Do Most SMEs Not Need an Agent?' },
      {
        t: 'p',
        text: 'Because the path is usually already known. If a business can describe the steps of a process on one page, the flexibility an agent provides is not being used, and what is being paid for instead is unpredictability. The failure mode is specific: an agent that takes a different route on Tuesday than it took on Monday is difficult to debug and harder to trust.',
      },
      {
        t: 'p',
        text: 'The commercial framing also matters. Agent products are sold on capability, which is genuinely impressive, while the buyer’s actual question is whether this particular task needs a system that makes its own decisions. Frequently it does not, and a smaller build produces the same saved hours with far less to go wrong.',
      },
      {
        t: 'callout',
        label: 'The reversibility test',
        text: 'Before choosing an agent for any use case, ask what happens if it takes a wrong action. If the action can be undone in minutes and somebody would notice the same day, agent-style autonomy is a reasonable risk. If it sends money, commits the business, or writes to a system of record nobody reviews, keep the path fixed and put a person in front of the consequence.',
      },
      { t: 'h2', text: 'When Does an AI Agent Genuinely Earn Its Place?' },
      {
        t: 'p',
        text: 'An agent earns its place when the path genuinely cannot be specified in advance, the work is reversible, and output is reviewed before it carries consequence. Open-ended research across sources, exploratory data gathering, and triage where the next step depends on what was just found are the honest fits. All three share a trait: being wrong is cheap and visible.',
      },
      {
        t: 'ol',
        items: [
          'The next step genuinely depends on what the previous step discovered.',
          'The work is reversible, or produces a draft rather than an action.',
            'A person reviews the output before anything irreversible happens.',
          'Being wrong is cheap and would be noticed quickly.',
          'The volume justifies the extra cost of supervision and debugging.',
        ],
      },
      { t: 'h2', text: 'How Do You Choose Between Them?' },
      {
        t: 'p',
        text: 'Write the process down first, then let the shape of it decide. If the steps fit on one page, build a fixed workflow and put an AI step wherever the input is messy. If the steps genuinely cannot be written because they depend on what is found along the way, an agent becomes a reasonable candidate, subject to the reversibility test.',
      },
      {
        t: 'p',
        text: 'The sequencing matters more than the choice. A business that cannot document the process is not ready for either option, and buying the more sophisticated one will not compensate for that. Documentation is the work that makes the tooling decision obvious.',
      },
      {
        t: 'quote',
        text: 'If the path fits on one page, you are paying for unpredictability you will not use.',
      },
      { t: 'h2', text: 'What Does This Cost in Practice?' },
      {
        t: 'p',
        text: 'Beyond licences, agents carry supervision cost. Somebody has to review what was decided, investigate unexpected routes, and maintain the guardrails. That cost is real and recurring, and it is frequently absent from the business case, which compares tool prices while ignoring the hours of oversight the more autonomous option requires.',
      },
      { t: 'h2', text: 'What Should You Write Down Before Giving an Agent Access?' },
      {
        t: 'p',
        text: 'Write what it may read, what it may draft, what it may do alone and what it must never do. Most problems with agents are problems of permission. An agent that can only draft can embarrass you. One that can send, pay or delete can cost you money before anybody has looked.',
      },
      {
        t: 'table',
        head: ['Level', 'Imagined example for a service company', 'Who approves'],
        rows: [
          ['Read', 'Open enquiries and the service calendar', 'Owner of the data'],
          ['Draft', 'A reply to the customer and a suggested date', 'The person who sends it'],
          ['Act alone', 'Tag the enquiry by area and type', 'Nobody, but it is logged'],
          ['Never', 'Change a price, send a payment reminder, delete a record', 'Not available to the agent'],
        ],
      },
      {
        t: 'figure',
        src: '/journal/agent-permission-sheet.png',
        alt: 'One-page agent permission sheet with rows for read, draft, act alone and never, and spaces for owner, log and off switch',
        caption: 'A blank permission sheet made for this article. If the row marked never is empty, you have not finished.',
        width: 1600,
        height: 1000,
      },
      { t: 'h2', text: 'How Do You Switch an Agent Off?' },
      {
        t: 'p',
        text: 'Decide before you switch it on. An agent that nobody knows how to stop will be left running long after people stop trusting it. Agree these four things on the first day.',
      },
      {
        t: 'ol',
        items: [
          'Who can stop it, and where the switch is. Two people should know.',
          'What makes you stop it: for example, one wrong message to a customer, or a week in which checking took longer than doing the work.',
          'How the job gets done by hand on the day it is off.',
          'When you will look again. If it has been off for a month and nobody has missed it, remove its access.',
        ],
      },
      { t: 'h2', text: 'Key Takeaways' },
    ],
    faqs: [
      {
        q: 'What is the difference between automation and an AI agent?',
        a: 'Workflow automation follows a path decided in advance, while an AI agent is given a goal and chooses its own steps at run time. The commercially important difference is predictability rather than intelligence: one does the same thing every time and the other may not, which changes how it is debugged and trusted.',
      },
      {
        q: 'Does a small business need an AI agent?',
        a: 'Usually not. Most SME processes have a path that can be written on one page, which means an agent’s flexibility goes unused while its unpredictability is inherited. A fixed workflow containing an AI step for the messy part typically delivers the same saved hours with far less to debug.',
      },
      {
        q: 'When is an AI agent the right choice?',
        a: 'When the path genuinely cannot be specified in advance, the work is reversible or produces a draft, a person reviews output before anything irreversible happens, and being wrong is cheap and quickly visible. Open-ended research and triage fit this description; anything touching money or commitments does not.',
      },
      {
        q: 'What is a workflow with an AI step?',
        a: 'A fixed, predictable process where one stage uses a model to handle unstructured input, such as reading a document in any format or drafting a reply somebody will edit. The route stays specified while the messy part is handled well. It is the pattern that fits most SME use cases.',
      },
      {
        q: 'How do you decide between them?',
        a: 'Write the process down first. If the steps fit on one page, build a fixed workflow with an AI step where input is messy. If the steps genuinely depend on what is discovered along the way, consider an agent, subject to whether a wrong action is reversible and would be noticed quickly.',
      },
    ],
    takeaways: [
      'The difference that matters is predictability, not intelligence.',
      'Most SME needs fit a fixed workflow with an AI step inside it.',
      'If the path fits on one page, agent flexibility goes unused.',
      'Apply the reversibility test before granting any autonomy.',
      'Agents carry supervision cost that rarely appears in the business case.',
      'A business that cannot document the process is not ready for either.',
    ],
    cta: {
      heading: 'Deciding the shape before buying the tool',
      text: 'The automation programme works through process documentation, where an AI step belongs, and when autonomy is worth its supervision cost, using your own workflows rather than a vendor demo.',
      label: 'See the training programmes',
      href: '/training',
    },
  },

  {
    slug: 'how-to-get-recommended-by-chatgpt-and-google-ai-mode-2026',
    tag: 'AI Search',
    title: {
      before: 'How to Get Your Business ',
      em: 'Recommended by ChatGPT',
      after: ' and Google AI Mode in 2026',
    },
    plainTitle:
      'How to Get Your Business Recommended by ChatGPT and Google AI Mode in 2026',
    standfirst:
      'Much of the advice ranking for this question is now wrong. Google stated in June 2026 that it does not use llms.txt files at all. Here is what the evidence actually supports, with an India-specific view.',
    description:
      'Answer engine optimisation for Indian businesses: what Google has confirmed it does and does not use, which signals genuinely influence AI recommendations, and a self-test to check whether you appear.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '9 min read',
    updated: {
      date: '25 December 2026',
      isoDate: '2026-12-25',
      note: 'linked the Google guidance this piece describes and added what Google published on 1 December 2026.',
    },
    sources: [
      {
        title: 'Optimizing for generative AI features',
        publisher: 'Google Search Central',
        date: 'read December 2026',
        href: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide',
      },
      {
        title: 'How to be heard within the AI search conversation',
        publisher: 'Google Search Central Blog',
        date: '1 December 2026',
        href: 'https://developers.google.com/search/blog/2026/12/the-ai-search-conversation',
      },
      {
        title: 'Spam policies for Google web search',
        publisher: 'Google Search Central',
        date: 'read December 2026',
        href: 'https://developers.google.com/search/docs/essentials/spam-policies',
      },
    ],
    tldr:
      'Getting recommended by AI answer engines depends on being findable, quotable and corroborated rather than on any special file. Google confirmed in June 2026 that llms.txt is not used for Search or its generative features and does not affect rankings. What helps is content structured as direct answers to specific questions, consistent business details across the places an engine can check, and third-party mentions that corroborate what your own site claims.',
    body: [
      { t: 'h2', text: 'What Is Answer Engine Optimisation?' },
      {
        t: 'p',
        text: 'Answer engine optimisation means being the source an AI system draws on when it composes an answer, rather than being a link a person clicks. The unit of value shifts from the ranking position to the citation. That changes what to optimise: not a page that persuades a visitor who has already arrived, but a passage that answers a specific question cleanly enough to be lifted.',
      },
      {
        t: 'p',
        text: 'It sits alongside search optimisation rather than replacing it. The pages that get cited are generally pages that could also rank, because both depend on being crawlable, credible and genuinely responsive to a question somebody asked.',
      },
      { t: 'h2', text: 'What Has Google Actually Confirmed?' },
      {
        t: 'p',
        text: 'Google updated its [AI optimisation guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) in June 2026 to state that llms.txt files are not needed for Search including its generative AI features, and that maintaining one does not positively or negatively affect visibility or rankings. The clarification sits under its mythbusting section, and Google noted it was added to address recurring community questions.',
      },
      {
        t: 'p',
        text: 'Google has also stated that no machine-readable file, AI-specific markup or Markdown version of a page is required to appear in its AI-powered surfaces, because Search does not use them. Site owners may keep an llms.txt file for other systems that consume it, but it is not a Google ranking input and not a visibility signal.',
      },
      {
        t: 'callout',
        label: 'Why this matters more than it looks',
        text: 'A large amount of currently-ranking AEO advice still recommends llms.txt as a priority action. Following it wastes effort on a file Google has explicitly said it does not read. Worse, it displaces the work that does matter. Check the date and the source on any AI-search advice before acting on it, including this page.',
      },
      { t: 'h2', text: 'What Did Google Add in December 2026?' },
      {
        t: 'p',
        text: 'On 1 December 2026 Google published [a post on being heard in AI search](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation). It repeats that ordinary search guidance still applies and puts the weight on content that shows real expertise or experience. Three points are useful to a small business.',
      },
      {
        t: 'ul',
        items: [
          'The average AI Mode search is triple the length of a traditional query, so a page that answers the follow-up questions has more to offer than a page built around one short phrase.',
          'One in five AI Mode searches use voice, images or documents. Clear photographs of your real product, with honest captions, are worth adding.',
          'Search Console now reports clicks and impressions from AI Overviews and AI Mode, so you can see which pages are used instead of guessing.',
        ],
      },
      {
        t: 'p',
        text: 'Google’s guide also warns against making a separate page for every way somebody might phrase a question. Done mainly to influence rankings or AI answers, that falls under its [scaled content abuse policy](https://developers.google.com/search/docs/essentials/spam-policies). One good page for each real question is the safer plan.',
      },
      { t: 'h2', text: 'What Actually Influences AI Recommendations?' },
      {
        t: 'p',
        text: 'Three things carry most of the weight: being findable by ordinary crawling, being quotable at passage level, and being corroborated somewhere other than your own website. Answer engines assemble responses from sources they can reach, extract cleanly and cross-check. A site failing any one of the three is difficult to cite regardless of how well written it is.',
      },
      {
        t: 'table',
        head: ['Signal', 'What it means in practice', 'Effort'],
        rows: [
          ['Findable', 'Crawlable, fast, server-rendered, in the sitemap', 'Low'],
          ['Quotable', 'Question-shaped headings, direct answers, tables', 'Medium'],
          ['Corroborated', 'Mentions on sites you do not control', 'High'],
          ['Consistent', 'Same name, address and details everywhere', 'Low'],
          ['Current', 'Dated, updated, factually checkable', 'Medium'],
        ],
      },
      { t: 'h3', text: 'Write the answer before the argument' },
      {
        t: 'p',
        text: 'A section that opens with forty to eighty words directly answering its own heading is extractable. A section that opens with context and reaches the answer in paragraph four is not. This single structural habit does more for citation than any technical file, because it produces passages that stand alone when lifted out of the page.',
      },
      { t: 'h3', text: 'Be specific enough to be checkable' },
      {
        t: 'p',
        text: 'Answer engines favour content that can be corroborated. Named constraints, dated facts, and figures traceable to a primary source are more citable than adjectives. Unverifiable claims are a liability in a way they were not when the only reader was a person skimming.',
      },
      { t: 'h2', text: 'What Should an Indian Business Do Specifically?' },
      {
        t: 'p',
        text: 'Most published AEO advice assumes a US context and skips the places an engine can check an Indian business. Consistency across those surfaces is unglamorous, cheap, and frequently the reason a business is invisible: the entity cannot be resolved confidently because different sources disagree about its name, address or phone number.',
      },
      {
        t: 'ul',
        items: [
          'Google Business Profile completed accurately, with categories that match how customers describe the work.',
          'Business directories where Indian buyers actually search, listed consistently rather than exhaustively.',
          'The same legal name, address and phone number everywhere, including old listings nobody has updated.',
          'An about page stating plainly what the business does, where it operates and who it serves.',
          'Public, checkable proof of activity, such as published work, talks or podcast episodes.',
        ],
      },
      { t: 'h2', text: 'How Do You Test Whether You Appear?' },
      {
        t: 'p',
        text: 'Run the questions a customer would actually ask, not your own brand name. Searching your company name proves nothing, because an engine will find it either way. The useful test is whether you surface for the problem you solve, asked in a customer’s language, in the geography you serve.',
      },
      {
        t: 'ol',
        items: [
          'Ask an AI assistant to recommend providers for the problem you solve, in your city.',
          'Ask it what to look for when choosing that kind of provider, and see whose framing it uses.',
          'Ask it a specific technical question inside your expertise and check who gets cited.',
          'Ask it directly about your business and check whether the details returned are correct.',
          'Repeat across at least two different assistants, since their sources differ substantially.',
        ],
      },
      {
        t: 'p',
        text: 'Record the answers, because the value is in the change over time rather than in any single result. Two assistants asked the same question frequently cite entirely different sources, so treat one disappointing answer as a data point rather than a verdict.',
      },
      {
        t: 'quote',
        text: 'Searching your own brand name proves nothing. Search the problem you solve.',
      },
      { t: 'h2', text: 'Key Takeaways' },
    ],
    faqs: [
      {
        q: 'Does llms.txt help my business appear in AI search?',
        a: 'No, not for Google. Google updated its guidance in June 2026 to state that llms.txt is not needed for Search including generative AI features, and that having one does not positively or negatively affect visibility or rankings. It may be kept for other systems that consume it, but it is not a Google signal.',
      },
      {
        q: 'How do I get my business recommended by ChatGPT?',
        a: 'By being findable, quotable and corroborated. Ensure pages are crawlable and server-rendered, structure content as direct answers to specific questions, keep business details consistent everywhere they appear, and build mentions on sites you do not control. There is no file or markup that shortcuts this.',
      },
      {
        q: 'Is answer engine optimisation different from SEO?',
        a: 'It overlaps heavily. The unit of value shifts from a ranking position to a citation, which favours passage-level clarity: question-shaped headings and direct answers that stand alone when extracted. Pages that get cited are generally pages that could also rank, since both need crawlability and credibility.',
      },
      {
        q: 'What should an Indian business do differently for AI search?',
        a: 'Most published advice assumes a US context. Ensure the Google Business Profile is complete and accurately categorised, list consistently in the directories Indian buyers actually use, and make sure the legal name, address and phone number match everywhere, including old listings. Inconsistency prevents confident entity resolution.',
      },
      {
        q: 'How do I check whether AI assistants recommend my business?',
        a: 'Ask the questions a customer would ask rather than your brand name, which proves nothing. Ask for recommendations for the problem you solve in your city, ask what to look for when choosing such a provider, and ask a specific technical question in your field. Repeat across at least two assistants.',
      },
    ],
    takeaways: [
      'Google confirmed in June 2026 that it does not use llms.txt for Search or AI features.',
      'No special file or markup is required to appear in Google’s AI surfaces.',
      'Findable, quotable and corroborated is what actually carries weight.',
      'Open every section with a direct answer so passages survive extraction.',
      'Consistent business details are cheap and frequently the blocker.',
      'Test with customer questions, not your own brand name.',
    ],
    cta: {
      heading: 'Getting found when the search box is an assistant',
      text: 'The sales and marketing programme covers how buyers now discover suppliers, what changes when an assistant sits between you and the customer, and what to fix first on your own site.',
      label: 'See the training programmes',
      href: '/training',
    },
  },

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
      'Business automation fails for process reasons far more often than technical ones. A framework for choosing the first workflow, measuring it honestly, and building something that runs without its author.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '8 min read',
    updated: {
      date: '25 December 2026',
      isoDate: '2026-12-25',
      note: 'added a process sheet with a before and after example.',
    },
    image: '/journal/process-sheet.png',
    related: ['business-automation-tools-2027', 'automation-vs-ai-agent-which-do-you-need-2026', 'how-to-write-an-sop-2027'],
    tldr:
      'Business automation usually fails for organisational reasons rather than technical ones: an undocumented process gets automated as-is, no single owner is named, and success is never defined as a number. The fix is to automate one high-frequency, low-judgement task first, write the process down before building, name one owner, and measure hours returned rather than tasks executed.',
    body: [
      { t: 'h2', text: 'What Does Business Automation Actually Mean?' },
      {
        t: 'p',
        text: 'Business automation means handing a repeatable, rule-based task to software so a person can spend that time on judgement work instead. It covers workflow tools, integrations between systems a business already pays for, and increasingly an AI layer that handles unstructured input. It does not mean replacing a person with a tool and hoping the process sorts itself out.',
      },
      {
        t: 'p',
        text: 'The distinction determines what gets automated first. Framed as headcount reduction, automation projects target the largest and most complicated process in the business, and collapse. Framed as returning hours to people doing work beneath their pay grade, they target something small and boring, and tend to survive.',
      },
      { t: 'h2', text: 'Why Do Most Automation Projects Fail?' },
      {
        t: 'p',
        text: 'They fail because the process was never documented before it was automated. Every business has a gap between the process as described in a meeting and the process as actually performed, full of exceptions and workarounds living in one person’s head. Automating the described version produces a system that breaks the first time reality arrives.',
      },
      {
        t: 'p',
        text: 'Four causes account for most abandoned automation work:',
      },
      {
        t: 'ol',
        items: [
          'The process was never written down, so exceptions surfaced only after go-live.',
          'No single person owned it. When it broke on a Friday, everyone assumed someone else was handling it.',
          'Success was never defined as a number, so nobody could say whether it had worked.',
          'It was built for the process the team wants to have, not the one it currently runs.',
        ],
      },
      {
        t: 'callout',
        label: 'The undocumented process problem',
        text: 'Before automating anything, have the person who actually performs the task narrate it while doing it, and record every branch. Three to five exceptions nobody raised in planning is a normal result. Those exceptions are the project. Handle them and the automation survives; skip them and it fails within weeks.',
      },
      { t: 'h2', text: 'How to Choose the Right First Workflow' },
      {
        t: 'p',
        text: 'Choose the task with the highest frequency and the lowest judgement requirement. Frequency makes the return measurable. Low judgement means the rules can be written down completely, which means the automation can be correct rather than approximately correct. The instinct to start with whichever process is most irritating is usually wrong, because irritating processes are irritating precisely because they need judgement.',
      },
      {
        t: 'table',
        head: ['Signal', 'Automate now', 'Leave for later'],
        rows: [
          ['Frequency', 'Daily or several times weekly', 'Monthly or less'],
          ['Judgement needed', 'Rules fit on one page', 'Depends on context each time'],
          ['Exceptions', 'Few, and already known', 'Discovered constantly'],
          ['Owner', 'One named person', 'Shared across a team'],
          ['Measurable', 'Hours can be counted today', 'Nobody tracks it'],
        ],
      },
      { t: 'h3', text: 'Step 1: Write the process down before building' },
      {
        t: 'p',
        text: 'Not a flowchart for a deck. A plain list of every step, every decision point and every exception, written by watching the work happen. This single step removes most of the failure risk in an automation project, and it is the step teams skip because it does not feel like progress.',
      },
      {
        t: 'p',
        text: 'An imagined example shows the difference. A furniture maker describes its quotation process in a meeting as “customer asks, we send a quote”. Watching one afternoon of work gives a different list.',
      },
      {
        t: 'table',
        head: ['As described in the meeting', 'As it really happens'],
        rows: [
          ['Customer asks for a quote', 'Request arrives by WhatsApp, phone, email or a walk-in'],
          ['We prepare it', 'Half the requests have no size, so somebody calls back'],
          ['We check the price', 'Teak prices are on a paper list that only one person updates'],
          ['We send it', 'Discounts above a limit wait for the owner, who may be travelling'],
          ['Customer replies', 'Nobody follows up unless they remember'],
        ],
      },
      {
        t: 'p',
        text: 'Automating the left column would send incomplete quotations faster. The right column shows what to fix first: one place for requests, a form that asks for the size, and a price list that everybody can see. Two of those three need no automation at all.',
      },
      {
        t: 'figure',
        src: '/journal/process-sheet.png',
        alt: 'Process sheet with columns for step, who does it, what can go wrong and what happens then',
        caption: 'A blank process sheet made for this article. Fill it in while watching the work, not from memory.',
        width: 1600,
        height: 1000,
      },
      { t: 'h3', text: 'Step 2: Name one owner' },
      {
        t: 'p',
        text: 'One named person is responsible for the automation continuing to work. Not a committee, not a vendor. Systems without owners degrade quietly until somebody notices weeks of bad data, and by then the trust required to fix it has usually gone.',
      },
      { t: 'h3', text: 'Step 3: Define the number before starting' },
      {
        t: 'p',
        text: 'Decide what success looks like as a figure that can be checked: hours returned per week, errors per hundred records, days removed from cycle time. Agreeing it beforehand matters, because agreeing it afterwards becomes an argument about whether the project was worth doing at all.',
      },
      { t: 'h2', text: 'How Should Automation ROI Be Measured?' },
      {
        t: 'p',
        text: 'Measure hours returned to people, and what those hours were spent on instead. Task counts are a vanity metric: a system can execute forty thousand actions a month and save nobody any time. The honest measure is whether a named person now spends their week differently, and whether the work they moved to is worth more than the work they left.',
      },
      {
        t: 'p',
        text: 'Failure rate deserves equal attention. An automation that works 95% of the time and fails silently for the rest can cost more than the manual process it replaced, because nobody is watching any more. The exception alert should be built before the happy path.',
      },
      {
        t: 'quote',
        text: 'A system that needs someone to remember it is not finished.',
      },
      { t: 'h2', text: 'Where Does AI Genuinely Fit?' },
      {
        t: 'p',
        text: 'AI earns its place where input is unstructured and output is checkable: reading supplier invoices in any format, summarising a long call into agreed fields, drafting a first reply somebody will edit. In each case a person can glance at the result and know immediately whether it is right, which is what makes the risk acceptable.',
      },
      {
        t: 'p',
        text: 'It is a poor fit where being wrong is expensive and hard to detect. Anything touching money, compliance or a legal commitment should stay rule-based, or keep a human approval step that is genuine rather than ceremonial. The useful question is not whether AI can do the task, but how quickly anyone would notice if it did the task badly.',
      },
      { t: 'h2', text: 'Key Takeaways' },
    ],
    faqs: [
      {
        q: 'Why do most business automation projects fail?',
        a: 'Mostly for organisational rather than technical reasons. The process was never documented, so the automation met exceptions nobody had raised. No single person owned it once live. Success was never defined as a number, so nobody could tell whether it worked. Tooling is rarely the limiting factor.',
      },
      {
        q: 'What should a small business automate first?',
        a: 'The task with the highest frequency and the lowest judgement requirement: something done daily whose rules fit on one page. High frequency makes the saving measurable, and low judgement means the rules can be captured completely. Starting with the most irritating process is usually a mistake, because irritation signals judgement.',
      },
      {
        q: 'How is automation ROI measured?',
        a: 'By hours returned to named people, and what those hours are now spent on. Task execution counts mislead, because a system can perform thousands of actions and save nobody time. Silent failure rate matters equally, since an automation failing quietly can cost more than the manual process it replaced.',
      },
      {
        q: 'Should small businesses use AI for automation?',
        a: 'Where input is unstructured and output is easy to check, yes: reading documents in varied formats, summarising calls, drafting replies a person will edit. Keep it away from anything where being wrong is expensive and hard to detect, such as payments and compliance, or retain a genuine human approval step.',
      },
      {
        q: 'How long should a first automation project take?',
        a: 'Aim for something usable within a week or two. A first build running to months indicates scope that is too large and a feedback loop too slow to correct a wrong assumption. Ship one narrow workflow, watch it run against real work, then extend it.',
      },
    ],
    takeaways: [
      'Automation fails for process reasons far more often than technical ones.',
      'Document the real process, exceptions included, before building anything.',
      'Start with the highest frequency, lowest judgement task available.',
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
      'Brand is not the logo, and it is not the colour palette. It is the sentence a customer uses when they describe a business to someone else, and whether that sentence was chosen or left to chance.',
    description:
      'Brand in 2026 is the sentence a customer repeats about a business. Why positioning beats visual identity for early companies, and how to find the sentence worth owning.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '7 min read',
    related: ['brand-positioning-2027', 'how-to-find-product-market-fit-2026'],
    tldr:
      'Brand in 2026 is the sentence a customer uses to describe a business when nobody from it is in the room. Visual identity makes that sentence memorable but cannot create it. Founders go wrong by buying identity before deciding positioning, by making claims every competitor could also make, and by changing the message before the market has heard it often enough to remember.',
    body: [
      { t: 'h2', text: 'What Is Brand in 2026, in Practical Terms?' },
      {
        t: 'p',
        text: 'Brand in 2026 is the sentence a customer uses when describing a business to somebody else. Not the tagline and not the mission statement, but the actual words a real person says when a friend asks what the company does. Everything visual sits on top of that sentence and makes it easier to recall. None of it can create the sentence.',
      },
      {
        t: 'p',
        text: 'This explains why identity work commissioned too early so often disappoints. The logo arrives, it is competent, and nothing changes, because the underlying problem was never visual. The business still cannot explain in one line why anyone should choose it over the obvious alternative.',
      },
      { t: 'h2', text: 'Why Do Most Brand Statements Say Nothing?' },
      {
        t: 'p',
        text: 'Because they are written to be unarguable rather than specific. Quality, trust, innovation, customer-first: no competitor would claim the opposite, which means the claim carries no information. A positioning line that would read as equally true on a rival’s website in 2026 is not positioning, it is decoration.',
      },
      {
        t: 'p',
        text: 'A quick test: write the positioning sentence, then write the version a competitor would refuse to put on their own site. If nobody could sensibly disagree with the original, it is not saying anything.',
      },
      {
        t: 'table',
        head: ['Says nothing', 'Says something'],
        rows: [
          ['We deliver quality solutions', 'We only take projects under a fixed size, and finish in six weeks'],
          ['Customer-first approach', 'The founder is on every call, not an account manager'],
          ['Innovative technology', 'It runs on the stack you already own, so nothing gets migrated'],
          ['Trusted by businesses', 'Most of our last twenty clients arrived by referral'],
        ],
      },
      {
        t: 'callout',
        label: 'The specificity test',
        text: 'Ogilvy’s old rule still holds in 2026: the more you tell, the more you sell. A number, a constraint or a name outperforms an adjective almost every time, because it can be checked. Specificity is not only more persuasive, it is more memorable, and memorable is what makes a sentence repeatable.',
      },
      { t: 'h2', text: 'How to Find the Sentence Worth Owning in 2026' },
      {
        t: 'p',
        text: 'Start from what customers already say rather than from a workshop. Positioning that works is usually present in existing conversations, buried in the reason people chose this business over the alternative they were also considering. The task is to notice it, sharpen it, and then repeat it long past the point of boredom.',
      },
      { t: 'h3', text: 'Step 1: Ask five customers why they chose you' },
      {
        t: 'p',
        text: 'Not whether they are satisfied. Why they picked this business over the specific alternative they were weighing. The phrasing in their answer is worth more than anything produced in an internal session, because it is language that has already persuaded somebody with money at stake.',
      },
      { t: 'h3', text: 'Step 2: Decide what you are willing to be bad at' },
      {
        t: 'p',
        text: 'A position is defined by what it excludes. A business serving everybody, at every budget, with every service, has no sentence to own. Deciding who the company is not for is usually the hardest hour of the process and the one that produces the actual answer.',
      },
      { t: 'h3', text: 'Step 3: Repeat it past the point of boredom' },
      {
        t: 'p',
        text: 'Founders tend to change the message at roughly the moment it starts working, having heard it a thousand times while the market has heard it twice. Consistency across a boring stretch is what converts a sentence into a reputation.',
      },
      {
        t: 'quote',
        text: 'A position is defined by who you are willing to lose.',
      },
      { t: 'h2', text: 'Does Visual Identity Still Matter in 2026?' },
      {
        t: 'p',
        text: 'Yes, but as an amplifier rather than a foundation. A considered identity in 2026 makes a business easier to recognise and remember, and signals that somebody cared, which is a real credibility cue in a market full of templated pages. It simply cannot answer why a customer should choose this company over another.',
      },
      {
        t: 'p',
        text: 'The practical sequence for an early business is positioning, then a single well-built page stating it plainly, then identity, then paid distribution. Reversing that order is the most expensive common mistake in 2026, and it happens because the later steps feel more like progress than the first one does.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'What is brand positioning in 2026?',
        a: 'The specific reason a customer chooses one business over the alternative, expressed in a sentence they could repeat. It is defined as much by what it excludes as by what it claims. If a competitor could place the same line on their own site without it reading as false, it is not positioning.',
      },
      {
        q: 'Is a logo the same as a brand?',
        a: 'No. A logo is a recognition device sitting on top of a brand. The brand is the sentence customers use to describe a business when nobody from it is present. Good identity makes that sentence easier to recall but cannot create it, which is why identity commissioned before positioning disappoints.',
      },
      {
        q: 'How do you know if positioning is working?',
        a: 'Customers describe the business back in roughly the chosen words, and referrals arrive already understanding what it does. If every new conversation in 2026 begins by explaining the basics from scratch, the positioning has not landed, however accomplished the visual identity looks.',
      },
      {
        q: 'How long before changing a brand message?',
        a: 'Much longer than feels comfortable. Founders usually tire of a message around the time the market begins noticing it. Unless it is actively attracting wrong-fit enquiries, hold it through several quarters of consistent repetition before concluding it has failed.',
      },
      {
        q: 'What should a business invest in first, brand or a website?',
        a: 'Positioning first, since it costs decisions rather than money. Then one page stating it plainly, because that is what gets sent to a prospect. Visual identity and paid distribution follow, once there is something worth amplifying. Reversing the order is expensive and remains common in 2026.',
      },
    ],
    takeaways: [
      'Brand is the sentence a customer repeats, not the logo on top of it.',
      'If a competitor could make the same claim, it is not positioning.',
      'Specifics beat adjectives, because specifics can be checked.',
      'A position is defined by who a business is willing to lose.',
      'Consistency past the point of boredom is what makes it stick.',
      'Positioning first, page second, identity third, spend last.',
    ],
    cta: {
      heading: 'Getting the sentence right before you build',
      text: 'Brand Kickstart begins with the positioning conversation and ends with a page that states it plainly, delivered by the team at Distk. It is the sequence above, run in about a week.',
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
    related: ['sales-pipeline-stages-2027', 'how-to-train-sales-team-on-products-2027', 'how-to-handle-sales-objections-2027'],
    tldr:
      'Sales training in 2026 works when it starts with product understanding and buyer context rather than closing technique. Teams miss targets because they cannot explain the product in the customer’s language, cannot separate a good lead from a bad one, and have no agreed definition of each pipeline stage. Fix those three and technique matters far less than expected.',
    body: [
      { t: 'h2', text: 'Why Does Sales Training Usually Not Stick?' },
      {
        t: 'p',
        text: 'Because it treats a comprehension problem as a technique problem. A salesperson who cannot explain in plain language what the product does, and who it is not for, will not be rescued by a better objection-handling script. The script provides something to say, which hides the gap for a while, and then deals stall at exactly the point they always did.',
      },
      {
        t: 'p',
        text: 'The diagnostic is quick. Ask three people on the team to describe the product as though the listener were a customer. Three materially different answers means the problem in 2026 is not closing skill.',
      },
      { t: 'h2', text: 'What Should Sales Training Cover First in 2026?' },
      {
        t: 'p',
        text: 'Product and buyer, in that order, before any technique. A team needs to explain what the product does in the customer’s own words, name who it is genuinely unsuitable for, and describe the situation a buyer is in immediately before they start looking. Everything usually labelled sales skill sits on top of those three foundations.',
      },
      {
        t: 'ol',
        items: [
          'What the product does, in one sentence, with no internal vocabulary.',
          'Who it is not for, stated plainly, so the team can disqualify early and without guilt.',
          'What is happening in a buyer’s week just before they start looking for this.',
          'What the realistic alternatives are, including doing nothing, which is the most common one.',
          'Only then: discovery questions, objection handling and closing.',
        ],
      },
      {
        t: 'callout',
        label: 'The disqualification habit',
        text: 'The fastest improvement available to most pipelines in 2026 is not better closing, it is faster disqualifying. A team willing to say "this is not for you" in the first call recovers the hours it was spending on deals that were never going to land, and builds the kind of trust that produces referrals from people who never bought.',
      },
      { t: 'h2', text: 'How Do You Build a Pipeline the Team Agrees On?' },
      {
        t: 'p',
        text: 'Define each stage by something the buyer has done, not by how the salesperson feels. "Interested" is not a stage. "Has shared a budget range" is. When stages are defined by observable buyer actions, the forecast becomes something that can be reasoned about, and coaching conversations stop being arguments about optimism. A separate piece sets out [six pipeline stages and the evidence for each](/blog/sales-pipeline-stages-2027).',
      },
      {
        t: 'table',
        head: ['Weak stage definition', 'Observable definition'],
        rows: [
          ['Qualified', 'Confirmed budget range and decision timeline'],
          ['Interested', 'Requested a specific proposal in writing'],
          ['Hot lead', 'Introduced the seller to the person who signs'],
          ['Nearly closed', 'Holds the contract and has named a date'],
        ],
      },
      { t: 'h2', text: 'How Should an Existing Team Be Coached in 2026?' },
      {
        t: 'p',
        text: 'Review real calls rather than role plays. Role plays test whether somebody can perform under friendly conditions; recordings show what happens when a buyer is distracted and sceptical. Choose one specific behaviour per person per fortnight, make it observable, and check it in the next recording rather than in a monthly review.',
      },
      { t: 'h3', text: 'One behaviour at a time' },
      {
        t: 'p',
        text: 'Handing somebody six things to fix produces none of them. Choose the single change with the largest effect, most often asking one more question before proposing a solution, and work on that alone until it becomes automatic.',
      },
      { t: 'h3', text: 'Coach the question, not the pitch' },
      {
        t: 'p',
        text: 'The gap between an average and a strong salesperson is nearly always in the first ten minutes rather than the last. Strong ones ask one more question after the answer already sounds good enough, and that extra question is usually where the real requirement surfaces.',
      },
      {
        t: 'quote',
        text: 'The gap is in the first ten minutes, not the last.',
      },
      { t: 'h2', text: 'How Do You Know the Training Worked?' },
      {
        t: 'p',
        text: 'Look at stage conversion and cycle time rather than activity volume. Effective training in 2026 means more early conversations end in a clear yes or a clear no and fewer sit in limbo, so the pipeline gets smaller while revenue holds or rises. A pipeline that grows after training usually means the team learned to keep weak deals alive.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'What should sales training focus on first in 2026?',
        a: 'Product comprehension and buyer context before technique. A salesperson who cannot explain the product in plain language, or name who it is not for, will not be rescued by a better closing script. Ask three team members to describe the product; materially different answers indicate where to start.',
      },
      {
        q: 'How do you improve a sales pipeline quickly?',
        a: 'Disqualify faster. Most teams spend the bulk of their hours on deals that were never going to close. Defining each pipeline stage by an observable buyer action rather than seller optimism makes weak deals visible early and frees time for real ones.',
      },
      {
        q: 'Is role play useful for sales training in 2026?',
        a: 'Less useful than reviewing real recorded calls. Role plays test performance under friendly conditions, while recordings show what happens with a distracted, sceptical buyer, which is the situation being trained for. Coach one observable behaviour per person at a time.',
      },
      {
        q: 'How is sales training success measured?',
        a: 'By stage conversion and cycle time, not activity volume. Effective training usually shrinks the pipeline while revenue holds or rises, because more conversations reach a clear yes or no. A pipeline growing after training often means the team learned to keep weak deals alive.',
      },
      {
        q: 'How long does sales training take to show results?',
        a: 'Behaviour change appears in recordings within a fortnight when one thing is coached at a time. Pipeline effects need a full sales cycle to read, so judge on cycle time and stage conversion once at least one complete cycle has passed rather than on the first month of activity.',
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
      text: 'The sales and marketing programme covers this sequence against your actual product and pipeline rather than a generic case study. Sessions run in the room or remote, for a team of five or a room of a thousand.',
      label: 'See the sales training',
      href: '/training/sales-training',
    },
  },

  {
    slug: 'how-to-integrate-ai-into-a-small-business-2026',
    tag: 'AI',
    title: {
      before: 'How to Integrate ',
      em: 'AI Into a Small Business',
      after: ' in 2026',
    },
    plainTitle: 'How to Integrate AI Into a Small Business in 2026',
    standfirst:
      'The question is no longer whether AI can do the task. It is whether anyone would notice if it did the task badly, and what that would cost. That single question sorts the good use cases from the expensive ones.',
    description:
      'A readiness framework for AI integration in 2026: where AI genuinely earns its place in a small business, where it does not, and how to run a first pilot that produces a decision.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '8 min read',
    related: ['ai-tools-for-small-business-2027', 'ai-policy-for-small-teams-2027'],
    tldr:
      'AI integration in 2026 works where input is unstructured and output is quickly checkable, such as reading varied documents, summarising calls, and drafting replies a person edits. It fails where being wrong is expensive and hard to detect. Assess readiness by data quality and process clarity rather than enthusiasm, run one narrow pilot with a defined number, and keep a genuine human approval step wherever money or compliance is involved.',
    body: [
      { t: 'h2', text: 'What Does AI Integration Mean for an SME in 2026?' },
      {
        t: 'p',
        text: 'AI integration in 2026 means placing a model inside an existing business process to handle the unstructured part a rule-based system could never manage: varied document formats, free text, speech. It is a component within a workflow rather than a product on its own, and it is judged by whether the workflow now runs better, not by how advanced the model is.',
      },
      {
        t: 'p',
        text: 'That framing matters because it sets the success criterion. A well-integrated model that saves four hours a week beats an impressive one nobody in the business trusts enough to use unsupervised.',
      },
      { t: 'h2', text: 'Why Do AI Pilots Stall Before Production in 2026?' },
      {
        t: 'p',
        text: 'Most stall because the pilot was never designed to produce a decision. Without a defined success number and a fixed end date, a pilot runs indefinitely, everyone finds it interesting, and nothing is either adopted or killed. The second common cause is data: the model is asked to work from records nobody had cleaned.',
      },
      {
        t: 'ul',
        items: [
          'No success number agreed before the pilot started, so no basis for a decision at the end.',
          'No end date, so the pilot becomes a permanent state rather than a step.',
          'Underlying data was inconsistent, incomplete or spread across systems that disagree.',
          'The process being augmented was itself undefined, so there was nothing stable to improve.',
          'No named owner, so nobody was accountable for the result either way.',
        ],
      },
      { t: 'h2', text: 'How to Assess AI Readiness in 2026' },
      {
        t: 'p',
        text: 'Assess readiness on data quality and process clarity, not on enthusiasm or budget. A business with clean records and a written process can adopt AI quickly in 2026. A business without either will spend most of the project fixing foundations, which is worth doing but should be named as the actual work rather than discovered halfway through.',
      },
      {
        t: 'table',
        head: ['Dimension', 'Ready', 'Fix this first'],
        rows: [
          ['Data', 'Consistent, in one place, reasonably clean', 'Spread across systems that disagree'],
          ['Process', 'Written down, including exceptions', 'Lives in one person’s head'],
          ['Checkability', 'A person can verify output at a glance', 'Errors surface weeks later'],
          ['Ownership', 'One named person accountable', 'Committee or vendor'],
          ['Cost of error', 'Low and recoverable', 'Financial, legal or reputational'],
        ],
      },
      {
        t: 'callout',
        label: 'The detection question',
        text: 'The most useful filter for any 2026 AI use case is not whether the model can do the task, but how quickly anyone would notice if it did the task badly, and what that would cost. Fast detection and low cost of error make a good candidate. Slow detection with high cost makes a bad one, regardless of how capable the model is.',
      },
      { t: 'h2', text: 'Where Does AI Earn Its Place in 2026?' },
      {
        t: 'p',
        text: 'AI earns its place where input is messy and output is verifiable in seconds. Extracting fields from invoices arriving in a dozen formats, turning a recorded call into an agreed set of notes, drafting a reply a person will edit before sending, classifying inbound enquiries so the right person sees them first. Each is checkable at a glance.',
      },
      { t: 'h3', text: 'Poor fits worth naming' },
      {
        t: 'p',
        text: 'Final approval on payments, regulatory filings, contractual commitments and anything where a plausible-sounding error would pass unnoticed for weeks. These can still use AI to prepare the work, but the approval step must be real, performed by someone with the authority and the time to reject it.',
      },
      { t: 'h2', text: 'How to Run a First AI Pilot That Produces a Decision' },
      {
        t: 'p',
        text: 'Pick one workflow, define the number that would justify adoption, set an end date, and name an owner. A pilot in 2026 should be short enough that a wrong assumption is cheap to correct, which in practice means weeks rather than quarters. At the end, the pilot is adopted or stopped; leaving it running is the failure mode.',
      },
      {
        t: 'ol',
        items: [
          'Choose one workflow with messy input and checkable output.',
          'Write the success number: hours returned, error rate, turnaround time.',
          'Set an end date, typically four to six weeks.',
          'Name one owner who can say yes or no at the end.',
          'Measure against the manual baseline, not against expectations.',
          'Decide. Adopt it, or stop it and record why.',
        ],
      },
      {
        t: 'quote',
        text: 'A pilot without an end date is not a pilot, it is a hobby.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'How should a small business start with AI in 2026?',
        a: 'With one narrow workflow where input is unstructured and output can be checked at a glance, such as document extraction or call summarisation. Define the success number and an end date before starting, and name one person who can decide to adopt or stop at the end.',
      },
      {
        q: 'What makes a bad AI use case?',
        a: 'Any task where a plausible-sounding error would go undetected for a long time and cost money, legal standing or reputation. Payments, regulatory filings and contractual commitments belong in this category. AI can still prepare the work, but a genuine human approval step must remain.',
      },
      {
        q: 'Do you need clean data before using AI in 2026?',
        a: 'For most useful applications, yes. Data spread across systems that disagree will produce confident and wrong output. Cleaning records is legitimate work but should be named as the actual project rather than discovered midway through an AI pilot that then appears to have failed.',
      },
      {
        q: 'How long should an AI pilot run?',
        a: 'Typically four to six weeks in 2026. Long enough to see real behaviour against real work, short enough that a wrong assumption is cheap to correct. The pilot must end with a decision to adopt or stop; a pilot allowed to continue indefinitely has already failed.',
      },
      {
        q: 'Will AI replace staff in a small business?',
        a: 'The pattern in 2026 is closer to redistribution than replacement: the routine, unstructured portion of a role gets handled by software, and the person moves to work requiring judgement. Framing an AI project as headcount reduction tends to produce resistance and worse process documentation.',
      },
    ],
    takeaways: [
      'Ask how fast a bad output would be noticed, not whether AI can do the task.',
      'Assess readiness on data quality and process clarity, not enthusiasm.',
      'Good fits have messy input and output checkable at a glance.',
      'Keep a genuine approval step wherever money or compliance is involved.',
      'Give every pilot a success number, an end date and one owner.',
      'A pilot that never ends is a pilot that already failed.',
    ],
    cta: {
      heading: 'Working out where AI actually fits',
      text: 'The AI integration programme works through readiness, use case selection and pilot design against your own processes rather than a generic roadmap. Sessions run in the room or remote.',
      label: 'See the training programmes',
      href: '/training/ai-training-for-teams',
    },
  },

  {
    slug: 'what-digital-transformation-means-for-an-sme-2026',
    tag: 'Digital',
    title: {
      before: 'What ',
      em: 'Digital Transformation',
      after: ' Actually Means for an SME in 2026',
    },
    plainTitle: 'What Digital Transformation Actually Means for an SME in 2026',
    standfirst:
      'For most mid-sized businesses, digital transformation is not a platform purchase. It is a sequence of small changes to how work moves between people, and the hardest part is rarely the technology.',
    description:
      'Digital transformation for SMEs in 2026, explained without the vendor language: what it involves, why programmes stall, and a sequence that survives contact with an existing team.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '7 min read',
    tldr:
      'Digital transformation for an SME in 2026 means changing how work moves between people, using technology as the instrument rather than the objective. Programmes stall on adoption rather than software: staff keep the old method running in parallel because nobody explained what changes for them. Sequence it as one visible workflow at a time, each with an owner and a measurable outcome.',
    body: [
      { t: 'h2', text: 'What Is Digital Transformation for an SME in 2026?' },
      {
        t: 'p',
        text: 'Digital transformation for an SME in 2026 means changing how work moves between people, with software as the instrument rather than the point. It shows up as fewer manual handoffs, information available where a decision is made, and less time spent reconciling what two systems believe. Buying a platform is an event; transformation is what happens to the working day afterwards.',
      },
      {
        t: 'p',
        text: 'The vendor framing obscures this. A platform can enable a change in how work flows, but it cannot decide who now owns a step, or which approval is no longer necessary. Those are management decisions, and they are the substance of the programme.',
      },
      { t: 'h2', text: 'Why Do Transformation Programmes Stall in 2026?' },
      {
        t: 'p',
        text: 'They stall on adoption rather than technology. Staff continue running the previous method in parallel, because the new one is slower during the learning period and nobody explained what specifically improves for them. Within a quarter the organisation is maintaining two systems, which is worse than either alone.',
      },
      {
        t: 'ul',
        items: [
          'The change was announced rather than explained, so nobody could see their own benefit.',
          'The old method was left available, so it stayed in use under pressure.',
          'Training covered features rather than the tasks people actually perform.',
          'No visible early win, so the effort felt like cost with no return.',
          'The people who would use it daily were not consulted before selection.',
        ],
      },
      {
        t: 'callout',
        label: 'The parallel systems trap',
        text: 'A programme is in trouble the moment a team is maintaining both the new process and the old one. It usually happens because the new process is genuinely slower for the first fortnight and no one has budgeted for that dip. Plan the dip openly, keep the old route closed after a fixed date, and support people through it.',
      },
      { t: 'h2', text: 'How Should an SME Sequence Transformation in 2026?' },
      {
        t: 'p',
        text: 'One visible workflow at a time, each with a named owner and a measurable outcome. Sequencing matters more than scope in 2026: a programme delivering one useful change every six weeks builds the credibility to attempt harder ones, while a programme promising everything in a year loses the room before it delivers anything.',
      },
      { t: 'h3', text: 'Start where the pain is visible' },
      {
        t: 'p',
        text: 'Choose a workflow whose current cost everyone already complains about. Fixing a problem people recognise generates support for the next change, whereas starting with something invisible to most staff produces a technically successful project nobody noticed.',
      },
      { t: 'h3', text: 'Close the old route on a date' },
      {
        t: 'p',
        text: 'Announce the date the previous method stops being available, and hold it. Leaving both open indefinitely guarantees the older one wins, because it is familiar and faster today. The date should be far enough out to be fair and firm enough to be believed.',
      },
      { t: 'h3', text: 'Train on tasks, not features' },
      {
        t: 'p',
        text: 'People do not need a tour of the software. They need to complete the five things their job actually requires, in the new system, with someone nearby the first time. Feature-led training in 2026 reliably produces staff who have seen a demonstration and cannot do their work.',
      },
      {
        t: 'table',
        head: ['Common framing', 'More useful framing'],
        rows: [
          ['We are implementing a new platform', 'Quotes will stop being rekeyed by hand'],
          ['Company-wide rollout in Q3', 'One workflow live every six weeks, each with an owner'],
          ['Training session on the new system', 'Do your five real tasks in it, with support present'],
          ['Digital maturity score', 'Hours returned and errors avoided this quarter'],
        ],
      },
      {
        t: 'quote',
        text: 'A platform can enable a change. It cannot decide who owns the step.',
      },
      { t: 'h2', text: 'How Is Transformation Progress Measured in 2026?' },
      {
        t: 'p',
        text: 'Measure operational outcomes rather than implementation milestones. Modules deployed and users trained describe activity, not benefit. Cycle time, manual handoffs removed, error rates and hours returned describe whether the business actually works differently, which is the only reason the programme exists.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'What is digital transformation for a small or mid-sized business in 2026?',
        a: 'A change in how work moves between people, with software as the instrument rather than the objective. It appears as fewer manual handoffs, information present where decisions are made, and less reconciliation between systems. Buying a platform is an event; transformation is what changes in the working day afterwards.',
      },
      {
        q: 'Why do digital transformation programmes fail?',
        a: 'Usually on adoption rather than technology. Staff keep the previous method running in parallel because the new one is slower while being learned and nobody explained what improves for them specifically. The organisation ends up maintaining two systems, which is worse than either on its own.',
      },
      {
        q: 'Where should an SME start with digital transformation in 2026?',
        a: 'With a single workflow whose current cost everyone already complains about, given a named owner and a measurable outcome. Visible early wins build the credibility required for harder changes later, while starting somewhere invisible produces a project nobody notices even when it succeeds.',
      },
      {
        q: 'How long does digital transformation take?',
        a: 'Framed as one workflow at a time, useful change should land every four to eight weeks in 2026. Programmes promising complete change within a year tend to lose organisational patience before delivering anything, because nothing observable improves in the early months.',
      },
      {
        q: 'How is digital transformation measured?',
        a: 'By operational outcomes rather than implementation milestones. Modules deployed and users trained measure activity. Cycle time, manual handoffs removed, error rates and hours returned measure whether the business now works differently, which is the reason the programme was funded.',
      },
    ],
    takeaways: [
      'Transformation is a change in how work moves, not a platform purchase.',
      'Programmes stall on adoption, not on technology.',
      'Two systems running in parallel is worse than either alone.',
      'Sequence one visible workflow at a time, each with an owner.',
      'Close the old route on an announced date, and hold it.',
      'Measure cycle time and hours returned, not modules deployed.',
    ],
    cta: {
      heading: 'Planning the sequence, not just the software',
      text: 'The digital transformation programme covers sequencing, adoption and change management against your own operation rather than a vendor roadmap. Sessions run in the room or remote.',
      label: 'See the training programmes',
      href: '/training',
    },
  },

  {
    slug: 'how-to-find-product-market-fit-2026',
    tag: 'Growth',
    title: {
      before: 'How to Know You Have ',
      em: 'Product Market Fit',
      after: ' in 2026',
    },
    plainTitle: 'How to Know You Have Product Market Fit in 2026',
    standfirst:
      'Product market fit is easier to recognise than to define. The reliable signals are behavioural: what customers do without being asked, and how much effort each new sale takes compared with the last.',
    description:
      'Product market fit, judged on behavioural signals rather than opinion: what to measure, what false positives look like, and what to change when the signals are absent.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '7 min read',
    updated: {
      date: '25 December 2026',
      isoDate: '2026-12-25',
      note: 'added the origin of the phrase, a worked example of the effort test and a monthly record.',
    },
    related: ['brand-positioning-2027', 'sales-pipeline-stages-2027'],
    sources: [
      {
        title: 'The only thing that matters (The Pmarca Guide to Startups, part 4)',
        publisher: 'Marc Andreessen, Pmarchive',
        date: '2007',
        href: 'https://pmarchive.com/guide_to_startups_part4.html',
      },
    ],
    tldr:
      'Product market fit shows up in behaviour rather than opinion: customers return without prompting, refer others unprompted, and each new sale takes less explanation than the last. Surveys and compliments are weak evidence. When the signals are missing, narrow the segment before changing the product, because most apparent product problems are audience problems.',
    body: [
      { t: 'h2', text: 'What Is Product Market Fit?' },
      {
        t: 'p',
        text: 'Product market fit is the point at which demand stops depending entirely on persuasion. Customers arrive already understanding the problem, buy with less explanation than before, return without prompting, and tell others unprompted. It is a behavioural state rather than a milestone that gets announced internally.',
      },
      {
        t: 'p',
        text: 'The practical implication is that it cannot be assessed from opinion. What people say about a product in a friendly conversation is weak evidence; what they do with their own money and time when nobody is watching is strong evidence.',
      },
      {
        t: 'p',
        text: 'The phrase is best known from a 2007 essay by the investor Marc Andreessen, who described it as [being in a good market with a product that can satisfy that market](https://pmarchive.com/guide_to_startups_part4.html). His signs of its absence are familiar to any salesperson: word of mouth is not spreading, the sales cycle takes too long, and many deals never close.',
      },
      { t: 'h2', text: 'What Are the Reliable Signals?' },
      {
        t: 'p',
        text: 'The reliable signals are all behavioural and all measurable: repeat purchase without prompting, unprompted referrals, shortening sales cycles, and falling explanation cost per sale. Together they indicate the market is pulling rather than the company pushing, which is the practical definition worth using.',
      },
      {
        t: 'table',
        head: ['Weak signal', 'Strong signal'],
        rows: [
          ['Customers say they like it', 'Customers buy again without a prompt'],
          ['Positive survey scores', 'Referrals arriving from people never asked'],
          ['Growing pipeline', 'Shortening time from first contact to decision'],
          ['Press coverage', 'Falling explanation required per sale'],
          ['Feature requests', 'Users working around limits to keep using it'],
        ],
      },
      {
        t: 'callout',
        label: 'The effort test',
        text: 'A straightforward check: is each new customer taking more effort to win than the last, or less? Rising effort per sale usually means the easiest segment has been exhausted and the offer is being stretched to fit people it does not suit. Falling effort is the clearest sign of genuine fit.',
      },
      { t: 'h2', text: 'How Do You Run the Effort Test With Real Numbers?' },
      {
        t: 'p',
        text: 'Write down four numbers for each new customer: conversations before they bought, days from first contact to payment, discount given, and whether the founder had to step in. Compare the last five customers with the five before them. This imagined company sells inventory software to small distributors.',
      },
      {
        t: 'table',
        head: ['Average per customer', 'Earlier five', 'Latest five'],
        rows: [
          ['Conversations before buying', '7', '4'],
          ['Days to payment', '41', '26'],
          ['Discount given', '15%', '5%'],
          ['Founder needed to close', '5 of 5', '2 of 5'],
        ],
      },
      {
        t: 'p',
        text: 'Every line is moving the right way, and the last is the most encouraging, because the product is starting to sell without its maker. Five customers is a small sample, so treat this as a direction and not as proof. If the lines disagree, look at who the easy customers were and what they had in common.',
      },
      { t: 'h2', text: 'Why Do Businesses Misread the Signals?' },
      {
        t: 'p',
        text: 'Because early demand is often produced by founder effort rather than by the product. A determined founder can sell almost anything to a first cohort through relationships and persistence, which looks identical to fit on a revenue chart. The difference appears when someone else attempts the same sale.',
      },
      {
        t: 'ul',
        items: [
          'Sales that only close when the founder is personally in the room.',
          'Customers who bought once, praised it, and never returned.',
          'Growth that stops the moment paid distribution is paused.',
          'A pipeline expanding while the close rate falls.',
          'Every deal requiring a bespoke exception to the standard offer.',
        ],
      },
      { t: 'h2', text: 'How to Respond When the Signals Are Absent' },
      {
        t: 'p',
        text: 'Narrow the segment before changing the product. Most apparent product problems are audience problems: the offer suits somebody well but is being sold to everybody. Choosing the narrowest group for whom the current product is already close to right is faster and cheaper than a rebuild, and it produces clearer feedback.',
      },
      { t: 'h3', text: 'Step 1: Find the customers who already behave correctly' },
      {
        t: 'p',
        text: 'Identify the accounts that returned without prompting or referred somebody. Look for what they share: size, sector, the situation they were in when they bought. That shared context is a more reliable definition of the target market than any persona written in advance.',
      },
      { t: 'h3', text: 'Step 2: Say no to everyone else for a period' },
      {
        t: 'p',
        text: 'Serving every enquiry keeps revenue flat and feedback noisy. Deliberately declining poor-fit work for a defined period produces a cleaner signal about whether the narrowed segment pulls, and it usually improves delivery quality at the same time.',
      },
      { t: 'h3', text: 'Step 3: Re-measure the same behaviours' },
      {
        t: 'p',
        text: 'Return to the same four measures: repeat purchase, unprompted referral, cycle time and explanation cost. Comparable measures before and after are what make the decision defensible, rather than a general sense that things feel better.',
      },
      {
        t: 'quote',
        text: 'Most product problems are audience problems in disguise.',
      },
      { t: 'h2', text: 'Key Takeaways' },
    ],
    faqs: [
      {
        q: 'How do you know if you have product market fit?',
        a: 'By behaviour rather than opinion: customers return without prompting, refer others unprompted, sales cycles shorten, and each sale requires less explanation than the last. Together these indicate the market is pulling rather than the company pushing, which is the useful working definition.',
      },
      {
        q: 'Are surveys a good measure of product market fit?',
        a: 'Weak on their own. What people say in a friendly conversation is poor evidence compared with what they do with their own money and time. Repeat purchase and unprompted referral are stronger, because both cost the customer something and neither requires prompting.',
      },
      {
        q: 'What is the most common false positive?',
        a: 'Early demand produced by founder effort rather than by the product. A determined founder can sell almost anything to a first cohort through relationships and persistence, which is indistinguishable from fit on a revenue chart. The difference emerges when somebody else attempts the same sale.',
      },
      {
        q: 'Should you change the product or the audience first?',
        a: 'The audience, in most cases. Apparent product problems are frequently audience problems: the offer suits somebody well but is being sold to everybody. Narrowing to the group for whom the product is already close to right is faster, cheaper and produces clearer feedback than a rebuild.',
      },
      {
        q: 'How long does it take to find product market fit?',
        a: 'There is no reliable timeline, but the measurement cycle can be short. Narrowing the segment, declining poor-fit work for a defined period, and re-measuring the same four behaviours gives a readable signal within a quarter or two for most businesses.',
      },
    ],
    takeaways: [
      'Fit is a behavioural state, not an internal milestone.',
      'Measure repeat purchase, referral, cycle time and explanation cost.',
      'Founder effort can imitate fit until somebody else tries the sale.',
      'Rising effort per new customer is a warning sign.',
      'Narrow the audience before rebuilding the product.',
      'Re-measure the same behaviours so the decision is defensible.',
    ],
    cta: {
      heading: 'Pressure-testing the signals with your own numbers',
      text: 'The startup growth programme works through segment definition, the behavioural measures above, and what to change first, using your own pipeline rather than a case study.',
      label: 'See the training programmes',
      href: '/training',
    },
  },

  {
    slug: 'how-to-get-on-podcasts-as-a-guest-2026',
    tag: 'Podcast',
    title: {
      before: 'How to Get on ',
      em: 'Podcasts as a Guest',
      after: ' in 2026',
    },
    plainTitle: 'How to Get on Podcasts as a Guest in 2026',
    standfirst:
      'Getting booked on a podcast is less about reach and more about fit. Hosts are looking for one clear story told by someone who has lived it. Here is the full route, from picking shows to the follow-up after the episode goes live.',
    description:
      'How to get on podcasts as a guest in 2026: choosing the right shows, shaping one story, pitching or applying, preparing for the recording, and using the episode afterwards. Written for founders and operators.',
    date: 'October 2026',
    isoDate: '2026-10-16',
    readTime: '8 min read',
    tldr:
      'To get on podcasts as a guest in 2026, pick shows whose listeners match your customers, listen to a few episodes, and shape one specific story the host has not covered. Then apply through the show’s guest form or send a short pitch. Hosts book guests who are clear, specific and easy to work with, not guests with the largest following.',
    body: [
      { t: 'h2', text: 'What Does It Take to Get on a Podcast in 2026?' },
      {
        t: 'p',
        text: 'It takes a clear story, a show whose audience cares about that story, and a short, specific request. In 2026 most hosts receive more requests than they can record, so they say yes to the guest whose topic fits the show and who makes the booking easy. Audience size helps far less than people assume.',
      },
      {
        t: 'p',
        text: 'Hosts are solving a programming problem. Every week they need a conversation that keeps their listeners interested, and a guest who arrives with a defined angle, a few concrete examples and a working microphone removes most of the risk from that week. That is the position a guest wants to be in.',
      },
      {
        t: 'ul',
        items: [
          'A story you know first hand: something you built, fixed, or got wrong and learned from.',
          'A show where that story fits the regular listener, not just the host’s curiosity.',
          'A short pitch or application that states the angle in one or two sentences.',
          'Basic recording readiness: headphones, a decent microphone and a quiet room.',
          'A plan for sharing the episode once it is published.',
        ],
      },
      { t: 'h2', text: 'How Do You Find the Right Podcasts to Guest On?' },
      {
        t: 'p',
        text: 'Start from your customer, not from the charts. The right podcast in 2026 is one your buyers, partners or future hires already listen to. A small show with the right listeners is usually worth more to a founder than a large general show where your story is one of hundreds and the audience is not your market.',
      },
      {
        t: 'ol',
        items: [
          'Write down who you want to reach: the job title, the industry and the country.',
          'Search podcast apps and YouTube for shows that interview those people or talk to them.',
          'Ask three customers which shows they actually listen to.',
          'Listen to at least two recent episodes of each shortlisted show before contacting it.',
          'Note how each show takes guests: a guest form, an email address, or invitation only.',
        ],
      },
      {
        t: 'callout',
        label: 'Listen before you pitch',
        text: 'The fastest way to be ignored in 2026 is to pitch a topic the show covered last month. Two episodes of listening tells you the format, the length, the tone and what has already been said, which is everything a pitch needs to sound like it was written for that show rather than sent to a list.',
      },
      { t: 'h2', text: 'What Story Should You Bring as a Guest?' },
      {
        t: 'p',
        text: 'Bring one specific story rather than a general biography. The strongest guest angle in 2026 is a problem you solved that most people in your industry get wrong, told with real detail about what it cost and what you would do differently. Hosts can build a whole conversation around one honest, well-defined story.',
      },
      {
        t: 'table',
        head: ['Weak angle', 'Strong angle'],
        rows: [
          ['My journey as an entrepreneur', 'Why our first factory hire nearly ended the business'],
          ['Marketing tips for startups', 'What happened when we stopped running paid ads for a quarter'],
          ['The future of AI', 'Which three tasks we automated, and the one we reversed'],
          ['Leadership lessons', 'How we handled the month we could not make payroll'],
        ],
      },
      {
        t: 'p',
        text: 'A narrow angle is easier for a host to say yes to because they can already picture the episode. It also gives the listener something they can repeat to a colleague, which is how podcast episodes travel in 2026.',
      },
      { t: 'h2', text: 'How Do You Pitch or Apply to a Podcast?' },
      {
        t: 'p',
        text: 'Use whatever route the show asks for. Many podcasts in 2026 have a guest form on their website, and that form is the route the host actually reads. Where there is no form, a short email works: who you are, the one story, why it fits their listeners, and a link that proves you are real. Keep it under two hundred words.',
      },
      { t: 'h3', text: 'When the show has a guest form' },
      {
        t: 'p',
        text: 'Fill in every field, and treat the free text box as the pitch itself. A form answer that says only "happy to chat about anything" gives the host nothing to decide with. Name the topic, your area of expertise, and the part of your story most people get wrong.',
      },
      { t: 'h3', text: 'When the show only lists an email address' },
      {
        t: 'p',
        text: 'Write a subject line that states the episode idea, not a request. Mention one recent episode you listened to so the host knows the email is not part of a mass send. Offer two or three possible angles at most, and end with a simple question the host can answer quickly.',
      },
      { t: 'h2', text: 'How Do You Get Invited Back in 2026?' },
      {
        t: 'p',
        text: 'Be easy to work with before, during and after the recording. Turn up on time with your audio checked, answer questions with examples rather than slogans, and share the episode properly once it is live. Hosts in 2026 remember the guests who helped an episode find listeners, and they recommend those guests to other hosts.',
      },
      {
        t: 'ul',
        items: [
          'Confirm the recording slot and the platform a day ahead.',
          'Send a short bio, a headshot and your preferred links before recording.',
          'Share the episode on your own channels in the week it goes out.',
          'Use the clips the show provides instead of cutting your own from the raw file.',
          'Send a two-line thank you, and mention any listener response you received.',
        ],
      },
      { t: 'h2', text: 'Why Is a Young Show Worth Your Time?' },
      {
        t: 'p',
        text: 'A young podcast gives a guest more attention per episode and more room to tell the full story. In 2026 a newer show is often building its catalogue carefully, which means longer conversations, more preparation from the host and a proper edit. For a founder, that can produce a better long-form asset than a quick slot on a crowded show.',
      },
      {
        t: 'p',
        text: 'The Signal is one example. Its first episode, Part 1, features Dr. Anupama Maruvada, Psy.D (USA), Founder and Clinical Director of CBT2, and is available on YouTube at youtube.com/watch?v=7KLTuDaaJdg. Conversations on the show run 30 to 60 minutes, are recorded remotely and are edited before release.',
      },
      {
        t: 'quote',
        text: 'Hosts book clarity. A specific story beats a large following.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'How do I get on podcasts as a guest in 2026?',
        a: 'Choose shows whose listeners match your customers, listen to a couple of recent episodes, and shape one specific story the host has not covered. Apply through the show’s guest form if it has one, or send a short email pitch. Prepare your audio and share the episode once it is live.',
      },
      {
        q: 'Do I need a large audience to be a podcast guest?',
        a: 'No. Most hosts decide on fit and clarity rather than follower counts. A guest with a specific, first-hand story that suits the show’s listeners is an easier yes than a well-known name with a vague topic. Being easy to work with matters too.',
      },
      {
        q: 'How do I find podcasts that accept guests?',
        a: 'Look for interview shows that talk to the people you want to reach, then check each show’s website or channel for a guest form, a booking email or a note about how guests are chosen. Asking your own customers which shows they listen to is one of the most reliable ways to build a shortlist.',
      },
      {
        q: 'Should I pitch by email or use the guest form?',
        a: 'Use whatever route the show asks for. If a guest form exists, it is usually the route the host reads and tracks. Email is the right choice only when no form is offered. In both cases, lead with the episode idea rather than your biography.',
      },
      {
        q: 'What should I do after my podcast episode is published?',
        a: 'Share it on your own channels in the week it goes out, use the clips the show provides, and thank the host. A guest who helps an episode find listeners is far more likely to be recommended to other hosts in 2026.',
      },
      {
        q: 'Is it worth going on a new or small podcast?',
        a: 'Often, yes. A newer show tends to give each guest more time, more preparation and a careful edit. If the listeners match your market, a smaller show can produce a more useful long-form conversation than a brief slot on a large general podcast.',
      },
    ],
    takeaways: [
      'Pick shows by who listens, not by chart position.',
      'Listen to two recent episodes before contacting any show.',
      'Bring one specific, first-hand story rather than a biography.',
      'Use the show’s guest form when it has one.',
      'Prepare your audio and arrive on time.',
      'Share the episode properly, because hosts remember it.',
    ],
    cta: {
      heading: 'Have a story worth an hour of conversation?',
      text: 'Curious with Mayank and The Signal talk to founders, operators and specialists about the parts of the work that rarely make the press release. Tell me what you have built and what most people get wrong about it.',
      label: 'Pitch your story to the show',
      href: '/podcast#be-guest',
    },
  },

  {
    slug: 'podcast-guesting-for-founders-2026',
    tag: 'Podcast',
    title: {
      before: 'What ',
      em: 'Podcast Guesting',
      after: ' Does for a Founder in 2026',
    },
    plainTitle: 'What Podcast Guesting Does for a Founder in 2026',
    standfirst:
      'Podcast guesting is one of the few channels where a founder gets a full hour to explain how they think. It does not replace sales or content. It gives both of them something better to point at.',
    description:
      'Podcast guesting for founders in 2026: what it is, why it works for trust and hiring, what it does not do, and how to make one appearance useful for months afterwards.',
    date: 'October 2026',
    isoDate: '2026-10-16',
    readTime: '7 min read',
    tldr:
      'Podcast guesting in 2026 means appearing on other people’s shows to tell your story to their listeners. For founders, the main value is long-form trust: prospects, partners and candidates can hear how you think before they ever speak to you. It works best as a steady habit tied to a clear story, and it should be measured on conversations started rather than downloads.',
    body: [
      { t: 'h2', text: 'What Is Podcast Guesting in 2026?' },
      {
        t: 'p',
        text: 'Podcast guesting is appearing as an interviewee on someone else’s show rather than running your own. In 2026 it is a common way for founders and specialists to reach an existing audience without building one first. The host brings the listeners and the format; the guest brings a story, expertise and a point of view.',
      },
      {
        t: 'p',
        text: 'It differs from advertising because nothing is bought, and from running a podcast because the guest carries none of the production work. The trade is simple: the host gets a strong episode, and the guest gets time in front of listeners who chose to hear a long conversation.',
      },
      { t: 'h2', text: 'Why Does Podcast Guesting Work for Founders?' },
      {
        t: 'p',
        text: 'Because it shows how a founder thinks, at length, in their own voice. A website states what a company does. A forty-minute conversation in 2026 shows judgement, honesty about mistakes and depth of knowledge, which are the things buyers and candidates are actually trying to assess before they commit time or money.',
      },
      {
        t: 'table',
        head: ['Who listens', 'What they take from the episode'],
        rows: [
          ['Prospective customers', 'Whether you understand their problem as well as you claim'],
          ['Partners and suppliers', 'How you make decisions and treat people'],
          ['Job candidates', 'What it would be like to work for you'],
          ['Investors and advisors', 'How clearly you can explain the business'],
          ['Your existing team', 'The story of the company told in one place'],
        ],
      },
      {
        t: 'callout',
        label: 'The sales follow-up',
        text: 'One practical 2026 use: after a first sales call, send the prospect a link to the episode where you explain how you approach their kind of problem. It answers questions they did not ask on the call and gives them something to forward to the colleague who has to approve the decision.',
      },
      { t: 'h2', text: 'What Podcast Guesting Does Not Do' },
      {
        t: 'p',
        text: 'It rarely produces immediate, trackable sales on its own. In 2026 most listeners hear an episode, remember a name, and act weeks later through a search or a referral, which makes attribution messy. Founders who expect a guest appearance to behave like a paid ad usually judge it too early and stop before it compounds.',
      },
      {
        t: 'ul',
        items: [
          'It is not a substitute for a working sales process.',
          'It does not fix an unclear offer. An unclear offer just becomes an unclear hour.',
          'It does not reward one appearance much. A steady habit works better.',
          'It cannot be measured well by download counts alone.',
        ],
      },
      { t: 'h2', text: 'How Should a Founder Measure Podcast Guesting in 2026?' },
      {
        t: 'p',
        text: 'Measure conversations started rather than listens. The useful 2026 questions are whether prospects mention the episode, whether candidates reference it in interviews, whether the host introduces you to someone, and whether the clips earn replies on your own channels. These signals are slower than ad metrics but closer to what the business needs.',
      },
      {
        t: 'ol',
        items: [
          'Add "How did you hear about us?" to your enquiry form if it is not already there.',
          'Ask new hires and new customers whether they heard any of your conversations.',
          'Track replies and messages on the posts where you share episode clips.',
          'Note every introduction a host or listener makes on your behalf.',
        ],
      },
      { t: 'h2', text: 'How Do You Make One Appearance Last Longer?' },
      {
        t: 'p',
        text: 'Treat the episode as raw material rather than a one-day announcement. A single conversation in 2026 can supply short clips, a written summary, quotes for social posts and a link for sales follow-ups for months. The work is in planning those uses before the recording, so you know which stories you want captured well.',
      },
      { t: 'h3', text: 'Before the recording' },
      {
        t: 'p',
        text: 'Decide the two or three points you most want on record, and prepare one concrete example for each. Examples are what get clipped and shared, while general statements rarely survive the edit.',
      },
      { t: 'h3', text: 'After the episode goes live' },
      {
        t: 'p',
        text: 'Share it in the week it is published, use the clips the show provides, and pin the episode somewhere permanent such as your website’s about page or your LinkedIn featured section. A conversation that stays findable keeps working long after its release week.',
      },
      {
        t: 'quote',
        text: 'A website says what you do. A conversation shows how you think.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'What is podcast guesting?',
        a: 'Podcast guesting is appearing as the interviewee on someone else’s podcast. The host provides the audience and the production, and the guest provides a story and expertise. In 2026 it is a widely used way for founders and specialists to reach an established audience without building their own show first.',
      },
      {
        q: 'What are the benefits of being a podcast guest for founders?',
        a: 'The main benefit is long-form trust. Prospects, partners, investors and job candidates can hear how a founder thinks, at length and in their own voice, before speaking to them. Episodes also become reusable material for sales follow-ups, social clips and an about page.',
      },
      {
        q: 'Does podcast guesting bring in customers?',
        a: 'It can, but usually indirectly. Most listeners remember a name and act later through a search or referral, so results are hard to attribute to a single episode. It works best as a steady habit alongside a functioning sales process rather than as a replacement for one.',
      },
      {
        q: 'How should I measure the results of podcast guesting?',
        a: 'Measure conversations started: prospects and candidates who mention an episode, introductions from hosts, and replies on posts where you share clips. Download counts alone say little about whether the right people heard you, which is what matters for a founder in 2026.',
      },
      {
        q: 'How many podcasts should a founder appear on?',
        a: 'There is no fixed number. A steady rhythm of well-matched shows tends to work better than a burst of appearances followed by silence. Choose shows whose listeners match your market and keep the story sharp enough that each conversation adds something new.',
      },
    ],
    takeaways: [
      'Podcast guesting borrows an existing audience instead of building one.',
      'Its main value for founders is long-form trust.',
      'It will not fix an unclear offer or replace sales.',
      'Measure conversations started, not downloads.',
      'Plan your two or three key points before recording.',
      'Keep the episode findable so it keeps working.',
    ],
    cta: {
      heading: 'Tell your story on a show built for founders',
      text: 'Curious with Mayank and The Signal record 30 to 60 minute conversations with founders and operators, edited properly, with clips you can use on your own channels. If you have built something and can be honest about it, pitch the episode.',
      label: 'Pitch your story to the show',
      href: '/podcast#be-guest',
    },
  },

  {
    slug: 'podcast-guest-pitch-template-2026',
    tag: 'Podcast',
    title: {
      before: 'How to Pitch Yourself to a Podcast: ',
      em: 'A Guest Pitch Template',
      after: ' for 2026',
    },
    plainTitle: 'How to Pitch Yourself to a Podcast: A Guest Pitch Template for 2026',
    standfirst:
      'A good podcast pitch reads like a one-paragraph episode outline, not a request for a favour. Here is the structure, a template you can adapt, and the mistakes that get pitches ignored.',
    description:
      'How to pitch yourself to a podcast in 2026, with a guest pitch email template: subject line, opening, the one story, proof, and the close. Plus the common mistakes that get podcast pitches ignored.',
    date: 'October 2026',
    isoDate: '2026-10-16',
    readTime: '7 min read',
    tldr:
      'A strong podcast guest pitch in 2026 is short and specific. It names the show and a recent episode, states one episode idea in a sentence, explains why it fits the show’s listeners, offers brief proof that you know the subject, and ends with an easy question. Keep it under two hundred words and send it through the route the show asks for.',
    body: [
      { t: 'h2', text: 'What Makes a Podcast Pitch Work in 2026?' },
      {
        t: 'p',
        text: 'A podcast pitch works when the host can picture the episode after reading it once. In 2026 hosts skim requests quickly, so the pitch has to state a specific topic, show it suits their listeners, and prove you have lived the story. Everything else, including a long biography, is secondary and often counts against you.',
      },
      {
        t: 'ul',
        items: [
          'It is written for one show, not sent to a list.',
          'It leads with the episode idea, not with who you are.',
          'It contains one concrete detail that makes the story believable.',
          'It is short enough to read on a phone in under a minute.',
          'It ends with a question that takes a few seconds to answer.',
        ],
      },
      { t: 'h2', text: 'How Do You Structure a Podcast Guest Pitch?' },
      {
        t: 'p',
        text: 'Use five parts in a fixed order: subject line, a personal opening, the episode idea, proof, and a close. This structure suits 2026 because each part answers one question the host has, in the order they have it. Is this for me? What is the episode? Can this person deliver it? What do I do next?',
      },
      {
        t: 'table',
        head: ['Part', 'What it does', 'Length'],
        rows: [
          ['Subject line', 'States the episode idea', 'Under ten words'],
          ['Opening', 'Shows you listen to the show', 'One sentence'],
          ['Episode idea', 'The one story and why it fits', 'Two or three sentences'],
          ['Proof', 'Why you can tell it', 'One or two sentences plus a link'],
          ['Close', 'An easy next step', 'One question'],
        ],
      },
      { t: 'h2', text: 'What Should the Podcast Pitch Template Say?' },
      {
        t: 'p',
        text: 'Here is a template you can adapt for 2026. Replace every bracket with something specific to you and to the show. If any bracket stays generic after editing, the pitch is not ready to send, because generic is exactly what hosts filter out first.',
      },
      {
        t: 'callout',
        label: 'Template',
        text: 'Subject: Episode idea: [the specific story in under ten words]. Hi [host name], I listened to your episode on [topic of a recent episode] and [one honest reaction]. I run [company] in [industry], and I would like to talk about [the specific story]. Most people in [industry] assume [common belief]; we found [what actually happened]. I think your listeners who [listener situation] would get something practical from it. For context: [one line of proof, such as years in the role or what you built], and here is my [website or LinkedIn link]. Would this suit the show, or is there a different angle that would fit better?',
      },
      {
        t: 'p',
        text: 'The final question matters in 2026. Asking whether a different angle would fit invites the host to shape the episode with you, and a host who has shaped an idea is far more likely to book it.',
      },
      { t: 'h2', text: 'How Do You Write the Subject Line?' },
      {
        t: 'p',
        text: 'Write the subject line as an episode title rather than a request. "Guest request" or "Collaboration opportunity" gives a host nothing to judge in 2026. "Episode idea: why we stopped discounting" tells them the topic in five words, and a host can decide from the inbox whether it suits the show.',
      },
      {
        t: 'ul',
        items: [
          'Good: Episode idea: the hire that nearly sank our factory',
          'Good: Episode idea: what a year without paid ads taught us',
          'Weak: Podcast guest opportunity',
          'Weak: Would love to be on your show',
        ],
      },
      { t: 'h2', text: 'Why Do Podcast Pitches Get Ignored?' },
      {
        t: 'p',
        text: 'Most ignored pitches in 2026 share the same faults: they could have been sent to any show, they lead with credentials instead of an idea, or they offer a topic the show has already covered. Each of these tells the host the guest has not listened, which is the quickest way to lose a booking before it starts.',
      },
      {
        t: 'table',
        head: ['Mistake', 'Fix'],
        rows: [
          ['Mass email with the show name swapped in', 'Mention one specific recent episode'],
          ['A full biography in the first paragraph', 'Lead with the episode idea'],
          ['Five possible topics', 'One idea, with room for the host to adjust'],
          ['A topic the show covered recently', 'Listen to recent episodes first'],
          ['Attachments and long press kits', 'One link to a website or profile'],
          ['Repeated follow-ups within days', 'One polite follow-up after a week or two'],
        ],
      },
      { t: 'h2', text: 'When Should You Use a Form Instead of an Email?' },
      {
        t: 'p',
        text: 'Whenever the show provides one. Many podcasts in 2026 publish a guest form because it keeps requests in one place and makes them easier to compare. If a form exists, an email sent around it is often missed. The same pitch structure still applies: put the episode idea and the proof into the form’s free text field.',
      },
      {
        t: 'quote',
        text: 'Pitch the episode, not yourself.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'How do I pitch myself to a podcast?',
        a: 'Write a short message for one specific show. Mention a recent episode, state one episode idea in a sentence, explain why it fits the listeners, give brief proof that you know the subject, and end with an easy question. Send it through the route the show asks for, whether a guest form or an email address.',
      },
      {
        q: 'How long should a podcast pitch be?',
        a: 'Under two hundred words is a sensible limit in 2026. Hosts often read pitches on a phone between other tasks, and a short pitch with one clear idea is easier to say yes to than a long one with many options.',
      },
      {
        q: 'What should a podcast pitch subject line say?',
        a: 'State the episode idea as if it were a title, for example "Episode idea: what a year without paid ads taught us". Avoid generic lines such as "Guest opportunity", which give the host nothing to judge the request by.',
      },
      {
        q: 'Should I follow up if a podcast does not reply?',
        a: 'Once, politely, after a week or two. In 2026 the sensible approach is to restate the idea in a line and ask whether it suits the show. If there is still no reply, move on. Repeated follow-ups within a short time tend to close the door rather than open it.',
      },
      {
        q: 'Should I attach a media kit to a podcast pitch?',
        a: 'Usually not in the first message. A single link to your website or LinkedIn profile is enough for the host to check you are real. Offer a bio, headshot or one sheet once the host shows interest.',
      },
    ],
    takeaways: [
      'Write each pitch for one show and mention a recent episode.',
      'Lead with the episode idea, not your biography.',
      'Use five parts: subject, opening, idea, proof, close.',
      'Make the subject line an episode title.',
      'Use the show’s guest form if it has one.',
      'Follow up once, then move on.',
    ],
    cta: {
      heading: 'Try the pitch on a show that reads every one',
      text: 'The guest form on the podcast page asks for exactly what this template covers: your topic, your area of expertise, a link, and the part of your story most people get wrong. If there is an episode in it, I will write back.',
      label: 'Pitch your story to the show',
      href: '/podcast#be-guest',
    },
  },

  {
    slug: 'podcast-guest-application-what-hosts-look-for-2026',
    tag: 'Podcast',
    title: {
      before: 'How to Fill In a ',
      em: 'Podcast Guest Application',
      after: ' in 2026',
    },
    plainTitle: 'How to Fill In a Podcast Guest Application in 2026',
    standfirst:
      'A podcast guest form looks like admin. It is actually the whole pitch, compressed into a few fields. Here is what hosts are trying to learn from each one and how to answer it well.',
    description:
      'How to fill in a podcast guest application or guest form in 2026: what hosts look for in each field, how to describe your topic and expertise, and what to write in the story box so the host can say yes.',
    date: 'October 2026',
    isoDate: '2026-10-16',
    readTime: '7 min read',
    tldr:
      'A podcast guest application in 2026 is read as a pitch, so every field should help the host picture the episode. Name a specific topic rather than a broad category, describe your expertise in plain words, link to a profile that proves you are real, and use the free text box for one concrete story and the part most people get wrong.',
    body: [
      { t: 'h2', text: 'What Is a Podcast Guest Application?' },
      {
        t: 'p',
        text: 'A podcast guest application is a form a show publishes so that people can request to appear as guests. In 2026 many shows prefer forms to email because every request arrives in the same shape and can be compared fairly. For the applicant, the form is the pitch, so each answer carries more weight than it appears to.',
      },
      {
        t: 'p',
        text: 'Most guest forms in 2026 ask for some version of the same things: your name and contact details, your company, the topic you want to discuss, your area of expertise, a link, and a free text box about your story. The wording varies by show, but the questions behind the fields are consistent.',
      },
      { t: 'h2', text: 'What Do Hosts Look For in a Guest Application?' },
      {
        t: 'p',
        text: 'Hosts look for three things in 2026: a topic that fits their listeners, evidence that the applicant has lived the story, and signs the guest will be easy to work with. A form that answers all three in plain language is an easy yes. A form that is vague on any of them usually goes to the bottom of the pile.',
      },
      {
        t: 'table',
        head: ['Field', 'What the host is really asking', 'A strong answer'],
        rows: [
          ['Topic', 'Can I picture this episode?', 'A specific story, not a category'],
          ['Area of expertise', 'Why you, rather than anyone else?', 'Your actual role and domain in plain words'],
          ['Website or LinkedIn', 'Is this person real and current?', 'An up-to-date profile or company site'],
          ['Your story', 'Is there an hour of conversation here?', 'One problem, what happened, what most people get wrong'],
          ['Company', 'What context will listeners need?', 'The company name and a one-line description'],
        ],
      },
      { t: 'h2', text: 'How Should You Describe Your Topic?' },
      {
        t: 'p',
        text: 'Describe the topic as an episode, not a subject area. "Marketing" or "leadership" tells a host nothing in 2026 because every applicant could say it. "Why our best sales month came after we cut our product range in half" gives them a conversation they can already imagine, and that is the point of the field.',
      },
      {
        t: 'ul',
        items: [
          'Weak: Scaling a business',
          'Better: Scaling a factory floor from one shift to three',
          'Weak: Pricing strategy',
          'Better: What happened when we raised prices on our oldest customers',
          'Weak: Hiring',
          'Better: The first hire, and why we got it wrong twice',
        ],
      },
      { t: 'h2', text: 'What Should You Write in the Story Box?' },
      {
        t: 'p',
        text: 'Write where you started, what you built, and the part of it most people get wrong. In 2026 this box is the closest thing the form has to a conversation, and it is where hosts decide whether there is a full episode in the request. Four or five honest sentences with one concrete detail beat a page of achievements.',
      },
      { t: 'h3', text: 'A simple structure for the story box' },
      {
        t: 'ol',
        items: [
          'One sentence on where you started and what you do now.',
          'One sentence on the specific problem you ran into.',
          'One or two sentences on what you tried and what actually happened.',
          'One sentence on what most people in your field get wrong about it.',
        ],
      },
      {
        t: 'callout',
        label: 'Honesty reads well',
        text: 'Applications that admit a mistake are often stronger than ones that list only wins. A host in 2026 is looking for a guest who will be candid on the recording, and a story box that is already candid is the best evidence of that available to them.',
      },
      { t: 'h2', text: 'Why Do Guest Applications Get Passed Over?' },
      {
        t: 'p',
        text: 'Most applications in 2026 are passed over for being vague rather than for being unimpressive. Blank optional fields, a topic described as "anything", a broken link or a story box copied from a company brochure all make the host do extra work to imagine the episode. Most hosts will simply move to the next request instead.',
      },
      {
        t: 'ul',
        items: [
          'Topic left as "happy to discuss anything".',
          'Expertise field filled with job title jargon instead of plain words.',
          'A link to a profile that has not been updated in years.',
          'A story box that reads like a sales page.',
          'Obvious copy and paste from an application sent to another show.',
        ],
      },
      { t: 'h2', text: 'What Happens After You Apply?' },
      {
        t: 'p',
        text: 'Usually the host reviews requests in batches and writes back to the applicants who fit. In 2026 that reply often includes a short call or a few questions to shape the angle, then a recording slot. Shows vary, so read the guest page for timing, and do not send repeated follow-ups if the show has said how it responds.',
      },
      {
        t: 'p',
        text: 'On Curious with Mayank and The Signal, conversations run 30 to 60 minutes, are recorded remotely with good audio on both ends, are edited properly before release, and come with cross promotion across social and clips guests can use on their own channels.',
      },
      {
        t: 'quote',
        text: 'The form is the pitch. Every field is a chance to make the episode easy to picture.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'What should I write in a podcast guest application?',
        a: 'A specific topic described as an episode, your area of expertise in plain words, a current link, and a short story covering where you started, the problem you faced, what happened, and what most people get wrong. Fill in every field, because each one helps the host picture the conversation.',
      },
      {
        q: 'Is a podcast guest form better than emailing the host?',
        a: 'If a show offers a guest form, use it. Forms keep requests in one place so hosts can compare them fairly, and an email sent around the form is easy to miss. Use email only when the show provides no form.',
      },
      {
        q: 'How long should my answers be on a podcast guest form?',
        a: 'Short and specific. A topic in one line, expertise in a phrase, and four or five sentences in the story box are usually enough in 2026. Length rarely helps; a concrete detail almost always does.',
      },
      {
        q: 'Do I need media experience to apply as a podcast guest?',
        a: 'No. In 2026 hosts are looking for a story that fits their listeners and a guest who will be honest and clear. Prior interviews can help, but a well-described first-hand story matters more than a media history.',
      },
      {
        q: 'How long does it take to hear back after applying to a podcast?',
        a: 'It varies by show. Many hosts review requests in batches and reply to the ones that fit. Check the show’s guest page for any stated timing, and avoid repeated follow-ups if the show explains how it responds.',
      },
    ],
    takeaways: [
      'Treat the guest form as the full pitch.',
      'Describe the topic as an episode, not a category.',
      'Use plain words for your expertise.',
      'Link to a current profile.',
      'Use the story box for one honest, concrete story.',
      'Fill in every field, because each one helps the host decide.',
    ],
    cta: {
      heading: 'The form is open',
      text: 'The guest application on the podcast page asks for your topic, your area of expertise, a link, and your story. Tell me what you have built and the part of it most people get wrong. If there is an episode in it, I will write back.',
      label: 'Pitch your story to the show',
      href: '/podcast#be-guest',
    },
  },

  {
    slug: 'how-to-prepare-for-a-podcast-interview-2026',
    tag: 'Podcast',
    title: {
      before: 'How to Prepare for a ',
      em: 'Podcast Interview',
      after: ' as a Guest in 2026',
    },
    plainTitle: 'How to Prepare for a Podcast Interview as a Guest in 2026',
    standfirst:
      'Most podcast preparation is not about rehearsing answers. It is about knowing your three stories cold, getting the audio right, and making the host’s job easy. Here is the checklist, from the week before to the week after.',
    description:
      'How to prepare for a podcast interview as a guest in 2026: what to research, how to prepare stories rather than scripts, a remote recording setup checklist, and what to do during and after the recording.',
    date: 'October 2026',
    isoDate: '2026-10-16',
    readTime: '8 min read',
    tldr:
      'To prepare for a podcast interview in 2026, listen to a recent episode, agree the angle with the host, and prepare three concrete stories rather than a script. For remote recording, use wired headphones, a decent microphone, a quiet room and a stable connection, and test it all beforehand. During the conversation, answer with examples. Afterwards, share the episode and its clips.',
    body: [
      { t: 'h2', text: 'How Should You Prepare for a Podcast Interview in 2026?' },
      {
        t: 'p',
        text: 'Prepare stories, not scripts. The best podcast guests in 2026 arrive knowing the show, the angle they agreed with the host, and three or four concrete examples they can tell well. Memorised answers sound rehearsed on audio, while prepared stories sound like conversation, which is what listeners came for.',
      },
      {
        t: 'table',
        head: ['When', 'What to do'],
        rows: [
          ['A week before', 'Listen to a recent episode and confirm the angle with the host'],
          ['A few days before', 'Prepare three stories and the one point you want remembered'],
          ['The day before', 'Test the recording platform, microphone and headphones'],
          ['An hour before', 'Close notifications, set up the room, have water nearby'],
          ['The week after', 'Share the episode and the clips the show provides'],
        ],
      },
      { t: 'h2', text: 'What Should You Research About the Show?' },
      {
        t: 'p',
        text: 'Research the format, the host’s style and the listener. In 2026 one or two recent episodes tell you how long conversations run, whether the host interrupts or lets answers breathe, and what level of detail the audience expects. That shapes how long your answers should be and how much background you need to give.',
      },
      {
        t: 'ul',
        items: [
          'How long is a typical episode, and is it audio only or video too?',
          'Does the host ask prepared questions or follow the conversation?',
          'Who is the listener: founders, specialists, a general audience?',
          'What topics has the show covered recently, so you do not repeat them?',
          'Does the host send questions or an outline in advance?',
        ],
      },
      { t: 'h2', text: 'How Do You Prepare Stories Instead of Scripts?' },
      {
        t: 'p',
        text: 'Write down three moments from your work, each with a situation, a decision, and a result, plus what you would do differently. In 2026 these short stories are what listeners remember and what editors cut into clips. Practise telling each one aloud in under two minutes, without reading it, so it sounds natural on the day.',
      },
      { t: 'h3', text: 'The shape of a good podcast story' },
      {
        t: 'ol',
        items: [
          'The situation: where you were and what was at stake.',
          'The decision: what you chose to do and why.',
          'The result: what actually happened, including what went wrong.',
          'The lesson: what you would tell someone facing the same thing.',
        ],
      },
      {
        t: 'callout',
        label: 'One point to be remembered for',
        text: 'Before any recording in 2026, decide the single idea you want a listener to repeat to a colleague afterwards. Every story you prepare should support it. A guest with one clear point is remembered; a guest with ten good points is often remembered for none of them.',
      },
      { t: 'h2', text: 'What Do You Need for a Remote Podcast Recording?' },
      {
        t: 'p',
        text: 'Most podcast interviews in 2026 are recorded remotely, so your setup is part of the episode. You need headphones to stop echo, a microphone better than a laptop’s built-in one, a quiet room with soft surfaces, and a stable internet connection. Test them together the day before, on the platform the host is using.',
      },
      {
        t: 'ul',
        items: [
          'Wired headphones or earphones, so the host’s voice does not leak into your microphone.',
          'A USB or external microphone placed close to your mouth.',
          'A small room with curtains, carpet or furniture to reduce echo.',
          'A wired internet connection if possible, or a seat close to the router.',
          'Notifications switched off on every device in the room.',
          'If it is a video episode: a light source in front of you and a tidy background.',
        ],
      },
      { t: 'h2', text: 'How Should You Behave During the Recording?' },
      {
        t: 'p',
        text: 'Answer the question asked, then add an example. In 2026 listeners lose interest in long general answers but stay for specifics. Let the host lead, pause before answering difficult questions, and correct yourself plainly if you misspeak, since a proper edit can tidy a restart far more easily than a rambling answer.',
      },
      {
        t: 'ul',
        items: [
          'Keep most answers to a minute or two, then let the host follow up.',
          'Use names, numbers you actually know, and real situations.',
          'Avoid pitching your product. Explain the problem it solves instead.',
          'If you do not know something, say so.',
          'Do not read from notes word for word. Keep only short prompts nearby.',
        ],
      },
      { t: 'h2', text: 'What Should You Do After the Podcast Interview?' },
      {
        t: 'p',
        text: 'Thank the host, then help the episode find listeners when it is published. In 2026 that means sharing it on your own channels in its release week, using the clips the show provides, and adding the episode to your website or profile. Guests who do this are the ones hosts recommend to other shows.',
      },
      {
        t: 'quote',
        text: 'Prepare three stories and one point. Leave the rest to the conversation.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'How do I prepare for a podcast interview as a guest?',
        a: 'Listen to a recent episode, confirm the angle with the host, and prepare three concrete stories rather than a script. Decide the one point you want remembered. Test your microphone, headphones and connection the day before, and switch off notifications before you start.',
      },
      {
        q: 'What equipment do I need to be a podcast guest remotely?',
        a: 'Wired headphones to prevent echo, an external or USB microphone placed close to you, a quiet room with soft surfaces, and a stable internet connection. For video episodes, add a light source in front of you and a tidy background.',
      },
      {
        q: 'Should I ask for podcast questions in advance?',
        a: 'It is reasonable to ask for an outline or the main themes. Some hosts share questions and some prefer an unscripted conversation. Either way, prepare stories that suit the agreed angle rather than memorising answers, because rehearsed answers sound stiff on audio.',
      },
      {
        q: 'How long should my answers be in a podcast interview?',
        a: 'Most answers work best at a minute or two, followed by space for the host to ask a follow-up. Longer stories are fine when they are concrete, but long general answers tend to lose listeners in 2026.',
      },
      {
        q: 'What should I avoid as a podcast guest?',
        a: 'Avoid pitching your product directly, reading from a script, claiming knowledge you do not have, and joining with untested audio. Explain the problems you solve and the decisions you made instead, which is more useful to listeners and more persuasive.',
      },
    ],
    takeaways: [
      'Prepare three stories and one point, not a script.',
      'Listen to a recent episode before recording.',
      'Use headphones, a proper microphone and a quiet room.',
      'Test the whole setup the day before.',
      'Answer the question, then give an example.',
      'Share the episode and the clips in its release week.',
    ],
    cta: {
      heading: 'Ready to have the conversation?',
      text: 'Recordings for Curious with Mayank and The Signal are remote, 30 to 60 minutes long, and edited properly before release, with clips you can use afterwards. If you have a story worth preparing for, pitch it.',
      label: 'Pitch your story to the show',
      href: '/podcast#be-guest',
    },
  },

  {
    slug: 'podcast-guest-one-sheet-2026',
    tag: 'Podcast',
    title: {
      before: 'What to Put on a ',
      em: 'Podcast Guest One Sheet',
      after: ' in 2026',
    },
    plainTitle: 'What to Put on a Podcast Guest One Sheet in 2026',
    standfirst:
      'A one sheet is the page a host opens when deciding whether to book you and again when writing your introduction. It should answer both jobs in under a minute of reading.',
    description:
      'What to put on a podcast guest one sheet or guest media kit in 2026: the sections hosts use, how to write talking points and a short bio, what to leave out, and when to send it.',
    date: 'October 2026',
    isoDate: '2026-10-16',
    readTime: '6 min read',
    tldr:
      'A podcast guest one sheet in 2026 is a single page that helps a host decide on you and introduce you. Include a headshot, a short bio, three specific talking points, a few sample questions, relevant links and contact details. Leave out long achievement lists and claims you cannot back up. Send it once a host shows interest, not with the first pitch.',
    body: [
      { t: 'h2', text: 'What Is a Podcast Guest One Sheet?' },
      {
        t: 'p',
        text: 'A podcast guest one sheet is a single page, usually a PDF or a web page, that summarises who you are and what you can talk about as a guest. In 2026 hosts use it twice: first to decide whether you fit the show, then to write your introduction and plan questions. It is sometimes called a guest media kit.',
      },
      {
        t: 'p',
        text: 'The difference from a résumé or a company brochure in 2026 is purpose. A one sheet exists only to make a podcast conversation easy to plan, so every line should help a host picture the episode or introduce you accurately.',
      },
      { t: 'h2', text: 'What Should a Podcast Guest One Sheet Include?' },
      {
        t: 'p',
        text: 'Include six things in 2026: a clear headshot, a short bio, three specific talking points, a handful of sample questions, links where listeners can find you, and how to reach you. Together they let a host decide quickly and prepare without sending a follow-up email asking for the basics.',
      },
      {
        t: 'table',
        head: ['Section', 'What to include', 'Why the host needs it'],
        rows: [
          ['Headshot', 'A recent, well-lit photo', 'Episode artwork and social posts'],
          ['Short bio', 'Two or three sentences, in the third person', 'Reading your introduction'],
          ['Talking points', 'Three specific episode angles', 'Deciding fit and planning the arc'],
          ['Sample questions', 'Four to six questions you answer well', 'Preparing the conversation'],
          ['Links', 'Website, LinkedIn, other channels', 'Show notes and listener follow-up'],
          ['Contact', 'Email and preferred scheduling route', 'Booking without delay'],
        ],
      },
      { t: 'h2', text: 'How Do You Write Talking Points That Get Booked?' },
      {
        t: 'p',
        text: 'Write each talking point as an episode title followed by one sentence of substance. In 2026 a talking point like "Operations" is ignored, while "Why we moved from three suppliers to one, and what it cost us" is easy to book. Specific points also tell the host you have stories, not only opinions.',
      },
      {
        t: 'ul',
        items: [
          'Make each point about something you did, not something you believe in general.',
          'Include a tension or a mistake, since that is what makes a conversation.',
          'Keep each point to one line of title and one line of explanation.',
          'Offer three points, so the host can choose rather than having to invent one.',
        ],
      },
      { t: 'h2', text: 'How Should You Write a Podcast Guest Bio?' },
      {
        t: 'p',
        text: 'Write it in the third person, two or three sentences long, so a host can read it aloud as your introduction. In 2026 the best guest bios say what you do now, what you are known for in plain words, and one specific fact that makes the conversation credible. Leave the full career history for LinkedIn.',
      },
      {
        t: 'callout',
        label: 'Read it aloud',
        text: 'Read your bio aloud before you put it on the page. If it takes more than about twenty seconds, or contains a phrase you would never say in conversation, cut it. The host will read it to listeners, so it needs to sound natural spoken in 2026, not just look impressive written down.',
      },
      { t: 'h2', text: 'What Should You Leave Off a One Sheet?' },
      {
        t: 'p',
        text: 'Leave off anything that does not help a host decide or prepare. In 2026 that usually means long lists of awards, dense paragraphs of company history, sales language, and any claim you could not explain on the recording. A one sheet that is sparse and accurate is more useful than one that is crowded and promotional.',
      },
      {
        t: 'ul',
        items: [
          'Long award and certification lists.',
          'Pricing, offers or sales calls to action.',
          'Statistics you cannot source if a host asks.',
          'More than one page of content.',
          'Topics you are not willing to discuss on the record.',
        ],
      },
      { t: 'h2', text: 'When Should You Send a Podcast One Sheet?' },
      {
        t: 'p',
        text: 'Send it once a host has shown interest, or link to it if the show’s form asks for supporting material. In 2026 attaching a one sheet to a first cold email adds weight without adding interest. The pitch earns the reply; the one sheet then saves the host time while they plan the episode.',
      },
      {
        t: 'p',
        text: 'Keep a web version as well as a PDF in 2026. A simple page on your own site with the same sections is easy to link from a guest form, easy to update, and does not get lost in an inbox.',
      },
      {
        t: 'quote',
        text: 'A one sheet should make the episode easy to plan, not make you look busy.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'What is a podcast guest one sheet?',
        a: 'A single page, usually a PDF or web page, that summarises who you are and what you can discuss as a podcast guest. Hosts use it to decide whether you fit the show and later to write your introduction and plan questions. It is also called a guest media kit.',
      },
      {
        q: 'What should be on a podcast guest one sheet?',
        a: 'A headshot, a short third-person bio, three specific talking points, four to six sample questions, links to your website and profiles, and contact details. Each section should help a host decide quickly or prepare the conversation.',
      },
      {
        q: 'Is a podcast one sheet the same as a podcast media kit?',
        a: 'For guests, the terms are often used interchangeably. A podcast media kit can also mean the document a show sends to sponsors about its own audience, which is a different thing. A guest one sheet is about you and your topics.',
      },
      {
        q: 'Should I send a one sheet with my podcast pitch?',
        a: 'Usually not with the first cold email. In 2026 a short pitch with one link works better. Send or link the one sheet once the host shows interest, or when a guest form asks for supporting material.',
      },
      {
        q: 'How long should a podcast guest bio be?',
        a: 'Two or three sentences, in the third person, short enough to read aloud in around twenty seconds. Say what you do now, what you are known for in plain words, and one specific fact that makes the conversation credible.',
      },
    ],
    takeaways: [
      'A one sheet helps a host decide and then introduce you.',
      'Include headshot, bio, talking points, questions, links and contact.',
      'Write talking points as specific episode titles.',
      'Keep the bio to two or three sentences that read aloud well.',
      'Leave out sales language and claims you cannot support.',
      'Send it after interest, not with the first pitch.',
    ],
    cta: {
      heading: 'Bring your talking points to the show',
      text: 'You do not need a one sheet to apply. The guest form on the podcast page asks for your topic, your expertise, a link and your story, which is the heart of any one sheet. Tell me the part of your work most people get wrong.',
      label: 'Pitch your story to the show',
      href: '/podcast#be-guest',
    },
  },
];

/** Newest first. */
export const posts: Post[] = [...posts2027Core, ...posts2027Practice, ...posts2027Formats, ...posts2027Customers, ...posts2027Office, ...posts2027Working, ...posts2027Selling, ...posts2027Global, ...posts2027, ...posts2026];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
