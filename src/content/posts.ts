/**
 * Blog content.
 *
 * Structure and rules follow the Distk SEO/AEO/GEO master template:
 *   - 60% What/Why/How headings
 *   - every H2/H3 opens with a direct 40 to 80 word answer
 *   - "2026" used 15 to 20 times naturally per post
 *   - standalone paragraphs, no "as mentioned above"
 *   - bullets and tables for answer-engine extraction
 *   - no pricing in the body, frameworks only
 *   - a single CTA at the end, after the takeaways
 *
 * Voice rule: these are written as explanation, not as testimony. No invented
 * first-hand anecdotes, no fabricated statistics, and no quotations attributed
 * to Mayank. Anything presented as personal experience has to come from him.
 *
 * To add a post: append an entry here. The index, the static route, the
 * metadata, the schema and the read-next block all follow from it.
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
  /** Rendered as the h1. The `em` part is set in the muted tone. */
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
      'DPDP Act compliance for Indian small businesses using AI tools in 2026: who counts as a Data Fiduciary, what changes when customer data goes into an AI tool, and what to fix before the transition period ends.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '9 min read',
    tldr:
      'India’s DPDP Act applies to businesses of every size. There is no blanket exemption by turnover or headcount, so most SMEs holding customer contact details are Data Fiduciaries in 2026. The DPDP Rules were notified in November 2025 with an eighteen-month transition, which places full enforcement and the Data Protection Board’s penalty powers around mid-May 2027. The practical work for an SME using AI tools in 2026 is knowing what personal data goes into which tool, obtaining consent in clear language, and putting terms in writing with vendors.',
    body: [
      {
        t: 'callout',
        label: 'Not legal advice',
        text: 'This is a plain-language explanation written for business owners, not a legal opinion. DPDP rules and timelines are still being operationalised through 2026 and specifics continue to move. Confirm anything that carries consequence with a qualified data protection lawyer before acting on it.',
      },
      { t: 'h2', text: 'Does the DPDP Act Apply to a Small Business in 2026?' },
      {
        t: 'p',
        text: 'Yes, in almost all cases. India’s Digital Personal Data Protection framework does not provide a blanket exemption based on turnover, headcount or revenue. Any organisation deciding why and how personal data gets processed is a Data Fiduciary, which in 2026 includes a fifteen-person business holding a spreadsheet of customer names and phone numbers.',
      },
      {
        t: 'p',
        text: 'What varies by size is the level of obligation rather than whether obligations exist at all. A separate and heavier category, the Significant Data Fiduciary, carries additional duties such as independent audits. Reported thresholds for that category include processing data belonging to very large numbers of residents, high annual turnover, or handling sensitive data and using AI for profiling and automated decisions. Most SMEs sit outside it, and inside the core requirements regardless.',
      },
      { t: 'h2', text: 'What Are the DPDP Deadlines That Matter in 2026?' },
      {
        t: 'p',
        text: 'The DPDP Rules were notified in November 2025 and carry an eighteen-month transition, which places full enforcement and the Data Protection Board’s ability to impose penalties around mid-May 2027. Through 2026 the regime is in its softer phase, with the Consent Manager framework reported as due to become operational during the year. The practical reading for 2026 is that this is preparation time, not spare time.',
      },
      {
        t: 'table',
        head: ['Milestone', 'Reported timing', 'What it means for an SME'],
        rows: [
          ['DPDP Rules notified', 'November 2025', 'The eighteen-month clock starts'],
          ['Consent Manager framework operational', 'During 2026', 'Consent infrastructure becomes available'],
          ['Soft enforcement phase', 'Through 2026', 'Time to fix records and consent language'],
          ['Full enforcement and penalties', 'Around mid-May 2027', 'The Board can act on complaints'],
        ],
      },
      {
        t: 'p',
        text: 'Treat these as reported timings rather than settled fact. Government implementation dates have moved before and the sensible planning assumption for 2026 is to be ready earlier than required rather than to time the work to a deadline that may shift.',
      },
      { t: 'h2', text: 'What Changes When You Put Customer Data Into an AI Tool?' },
      {
        t: 'p',
        text: 'Pasting a customer list into a general-purpose AI tool is a disclosure of personal data to a third party. It does not become anonymous because it went into a chat box. The questions that matter in 2026 are what consent was obtained for that use, where the vendor stores and processes the data, whether it is used to train models, and whether any of that is documented.',
      },
      {
        t: 'ul',
        items: [
          'Names, phone numbers, email addresses and order histories are personal data, whatever tool they are pasted into.',
          'Consumer-tier AI accounts frequently have different data handling terms from business or enterprise tiers.',
          'Free trials and personal accounts used for work are a common and invisible source of exposure in 2026.',
          'Screenshots of customer records shared into chat tools count too.',
          'A vendor promising not to train on your data is meaningful only if it is written into the terms you accepted.',
        ],
      },
      {
        t: 'callout',
        label: 'The shadow tool problem',
        text: 'The largest practical DPDP risk inside most SMEs in 2026 is not the systems the owner knows about. It is the free AI account a team member signed up for personally and now pastes customer emails into every week. Nobody approved it and nobody documented it, which means nobody can answer a question about it if one arrives.',
      },
      { t: 'h2', text: 'How Should an SME Prepare in 2026?' },
      {
        t: 'p',
        text: 'Start with an inventory, because nothing else can be decided without one. Most businesses cannot immediately answer which systems hold customer personal data, which staff have access, and which external tools it has been shared with. Producing that list in 2026 usually surfaces two or three exposures nobody had considered, and it is the input every later decision depends on.',
      },
      { t: 'h3', text: 'Step 1: List where personal data actually lives' },
      {
        t: 'p',
        text: 'Every system, spreadsheet, inbox and third-party tool holding customer information. Include the personal accounts staff use for work, because those are where undocumented processing tends to occur and where an inventory built only from official systems will be wrong.',
      },
      { t: 'h3', text: 'Step 2: Fix the consent language' },
      {
        t: 'p',
        text: 'Consent under the DPDP framework is expected to be specific, informed and given in clear language, with a genuine ability to withdraw it. A pre-ticked box or a link buried in a footer is weak in 2026. State plainly what is collected, why, and how somebody withdraws consent later.',
      },
      { t: 'h3', text: 'Step 3: Put vendor terms in writing' },
      {
        t: 'p',
        text: 'Where a third party processes personal data on your behalf, the arrangement should be documented rather than assumed from a marketing page. That includes AI vendors, CRM providers, marketing platforms and anyone with access to your customer records.',
      },
      { t: 'h3', text: 'Step 4: Decide how you would answer a request' },
      {
        t: 'p',
        text: 'Individuals can ask what data you hold and ask for it to be corrected or erased. Deciding in 2026 who receives that request, where it is logged and how it gets answered is far easier than improvising it under pressure with a complaint already filed.',
      },
      { t: 'h2', text: 'Can You Still Use AI in an Indian Business in 2026?' },
      {
        t: 'p',
        text: 'Yes. The framework governs how personal data is handled, not whether AI may be used. A large share of useful AI work in 2026 involves no personal data at all: summarising a supplier contract, drafting marketing copy, classifying enquiries by topic. Those carry no DPDP exposure and should not be paused while the compliance work happens.',
      },
      {
        t: 'p',
        text: 'Where personal data is genuinely required, the workable pattern in 2026 is to minimise what is sent, use business-tier accounts with documented terms, keep processing inside tools you have assessed, and record the decision. The objective is a defensible process, not the elimination of a useful category of tool.',
      },
      {
        t: 'quote',
        text: 'Data does not become anonymous because it went into a chat box.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'Does the DPDP Act apply to small businesses in India?',
        a: 'Yes. The framework provides no blanket exemption by turnover or headcount, so an organisation deciding why and how personal data is processed is a Data Fiduciary regardless of size. A small business holding customer names and phone numbers is covered. Heavier obligations apply only to Significant Data Fiduciaries.',
      },
      {
        q: 'What is the DPDP compliance deadline?',
        a: 'The DPDP Rules were notified in November 2025 with an eighteen-month transition, placing full enforcement and the Data Protection Board’s penalty powers around mid-May 2027. Through 2026 the regime sits in a softer phase intended for preparation. Treat reported dates as subject to change and prepare earlier rather than later.',
      },
      {
        q: 'Can I put customer data into ChatGPT or another AI tool in India?',
        a: 'Doing so is a disclosure of personal data to a third party and needs to be treated as one. Consider what consent covers that use, what the vendor’s terms say about storage and model training, and whether the arrangement is documented. Business-tier accounts typically carry different terms from consumer accounts.',
      },
      {
        q: 'What is the first thing an SME should do about DPDP in 2026?',
        a: 'Build an inventory of where customer personal data actually lives: every system, spreadsheet, inbox and third-party tool, including personal accounts staff use for work. Most businesses discover two or three exposures they had not considered, and every subsequent decision depends on having that list.',
      },
      {
        q: 'Does DPDP mean an Indian business should stop using AI?',
        a: 'No. The framework governs how personal data is handled rather than whether AI may be used. Much useful AI work involves no personal data, such as summarising contracts or drafting copy. Where personal data is needed, minimise what is sent, use assessed tools with documented terms, and record the decision.',
      },
    ],
    takeaways: [
      'There is no size or turnover exemption. Most Indian SMEs are Data Fiduciaries.',
      'Full enforcement is reported for around mid-May 2027, so 2026 is preparation time.',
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
      'Most businesses shopping for an AI agent in 2026 need a fixed workflow with an AI drafting step and a human approval gate. It is cheaper, it is reversible, and when it goes wrong somebody notices the same day.',
    description:
      'The practical difference between workflow automation and an AI agent in 2026, and a decision table for choosing between them based on task shape, reversibility and the cost of being wrong.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '8 min read',
    tldr:
      'Workflow automation follows a fixed path decided in advance. An AI agent decides its own steps toward a goal. In 2026 most SME use cases suit a fixed workflow with an AI step inside it, because the path is knowable and the cost of a wrong decision is real. Choose an agent only where the path genuinely cannot be specified in advance, the work is reversible, and a person reviews the output before it has consequences.',
    body: [
      { t: 'h2', text: 'What Is the Difference Between Automation and an AI Agent in 2026?' },
      {
        t: 'p',
        text: 'Workflow automation follows a path decided in advance: when this happens, do that, then that. An AI agent is given a goal and chooses its own steps, calling tools and reacting to what it finds. The distinction that matters commercially in 2026 is not intelligence but predictability. One does the same thing every time; the other may not.',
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
          ['Typical 2026 SME fit', 'High', 'Highest', 'Narrow'],
        ],
      },
      { t: 'h2', text: 'Why Do Most SMEs Not Need an Agent in 2026?' },
      {
        t: 'p',
        text: 'Because the path is usually already known. If a business can describe the steps of a process on one page, the flexibility an agent provides is not being used, and what is being paid for instead is unpredictability. The failure mode is specific: an agent that takes a different route on Tuesday than it took on Monday is difficult to debug and harder to trust.',
      },
      {
        t: 'p',
        text: 'The commercial framing in 2026 also matters. Agent products are sold on capability, which is genuinely impressive, while the buyer’s actual question is whether this particular task needs a system that makes its own decisions. Frequently it does not, and a smaller build produces the same saved hours with far less to go wrong.',
      },
      {
        t: 'callout',
        label: 'The reversibility test',
        text: 'Before choosing an agent for any 2026 use case, ask what happens if it takes a wrong action. If the action can be undone in minutes and somebody would notice the same day, agent-style autonomy is a reasonable risk. If it sends money, commits the business, or writes to a system of record nobody reviews, keep the path fixed and put a person in front of the consequence.',
      },
      { t: 'h2', text: 'When Does an AI Agent Genuinely Earn Its Place?' },
      {
        t: 'p',
        text: 'An agent earns its place in 2026 when the path genuinely cannot be specified in advance, the work is reversible, and output is reviewed before it carries consequence. Open-ended research across sources, exploratory data gathering, and triage where the next step depends on what was just found are the honest fits. All three share a trait: being wrong is cheap and visible.',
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
      { t: 'h2', text: 'How Do You Choose Between Them in 2026?' },
      {
        t: 'p',
        text: 'Write the process down first, then let the shape of it decide. If the steps fit on one page, build a fixed workflow and put an AI step wherever the input is messy. If the steps genuinely cannot be written because they depend on what is found along the way, an agent becomes a reasonable candidate, subject to the reversibility test.',
      },
      {
        t: 'p',
        text: 'The sequencing matters more than the choice. A business that cannot document the process is not ready for either option in 2026, and buying the more sophisticated one will not compensate for that. Documentation is the work that makes the tooling decision obvious.',
      },
      {
        t: 'quote',
        text: 'If the path fits on one page, you are paying for unpredictability you will not use.',
      },
      { t: 'h2', text: 'What Does This Cost in Practice?' },
      {
        t: 'p',
        text: 'Beyond licences, agents carry supervision cost. Somebody has to review what was decided, investigate unexpected routes, and maintain the guardrails. That cost is real and recurring in 2026, and it is frequently absent from the business case, which compares tool prices while ignoring the hours of oversight the more autonomous option requires.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'What is the difference between automation and an AI agent in 2026?',
        a: 'Workflow automation follows a path decided in advance, while an AI agent is given a goal and chooses its own steps at run time. The commercially important difference is predictability rather than intelligence: one does the same thing every time and the other may not, which changes how it is debugged and trusted.',
      },
      {
        q: 'Does a small business need an AI agent?',
        a: 'Usually not in 2026. Most SME processes have a path that can be written on one page, which means an agent’s flexibility goes unused while its unpredictability is inherited. A fixed workflow containing an AI step for the messy part typically delivers the same saved hours with far less to debug.',
      },
      {
        q: 'When is an AI agent the right choice?',
        a: 'When the path genuinely cannot be specified in advance, the work is reversible or produces a draft, a person reviews output before anything irreversible happens, and being wrong is cheap and quickly visible. Open-ended research and triage fit this description; anything touching money or commitments does not.',
      },
      {
        q: 'What is a workflow with an AI step?',
        a: 'A fixed, predictable process where one stage uses a model to handle unstructured input, such as reading a document in any format or drafting a reply somebody will edit. The route stays specified while the messy part is handled well. It is the pattern that fits most 2026 SME use cases.',
      },
      {
        q: 'How do you decide between them?',
        a: 'Write the process down first. If the steps fit on one page, build a fixed workflow with an AI step where input is messy. If the steps genuinely depend on what is discovered along the way, consider an agent, subject to whether a wrong action is reversible and would be noticed quickly.',
      },
    ],
    takeaways: [
      'The difference that matters is predictability, not intelligence.',
      'Most 2026 SME needs fit a fixed workflow with an AI step inside it.',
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
      'Answer engine optimisation in 2026 for Indian businesses: what Google has confirmed it does and does not use, which signals genuinely influence AI recommendations, and a self-test to check whether you appear.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '9 min read',
    tldr:
      'Getting recommended by AI answer engines in 2026 depends on being findable, quotable and corroborated rather than on any special file. Google confirmed in June 2026 that llms.txt is not used for Search or its generative features and does not affect rankings. What helps is content structured as direct answers to specific questions, consistent business details across the places an engine can check, and third-party mentions that corroborate what your own site claims.',
    body: [
      { t: 'h2', text: 'What Is Answer Engine Optimisation in 2026?' },
      {
        t: 'p',
        text: 'Answer engine optimisation in 2026 means being the source an AI system draws on when it composes an answer, rather than being a link a person clicks. The unit of value shifts from the ranking position to the citation. That changes what to optimise: not a page that persuades a visitor who has already arrived, but a passage that answers a specific question cleanly enough to be lifted.',
      },
      {
        t: 'p',
        text: 'It sits alongside search optimisation rather than replacing it. The pages that get cited are generally pages that could also rank, because both depend on being crawlable, credible and genuinely responsive to a question somebody asked.',
      },
      { t: 'h2', text: 'What Has Google Actually Confirmed in 2026?' },
      {
        t: 'p',
        text: 'Google updated its AI optimisation guidance in June 2026 to state that llms.txt files are not needed for Search including its generative AI features, and that maintaining one does not positively or negatively affect visibility or rankings. The clarification sits under its mythbusting section, and Google noted it was added to address recurring community questions.',
      },
      {
        t: 'p',
        text: 'Google has also stated that no machine-readable file, AI-specific markup or Markdown version of a page is required to appear in its AI-powered surfaces, because Search does not use them. Site owners may keep an llms.txt file for other systems that consume it, but it is not a Google ranking input and not a visibility signal in 2026.',
      },
      {
        t: 'callout',
        label: 'Why this matters more than it looks',
        text: 'A large amount of currently-ranking AEO advice in 2026 still recommends llms.txt as a priority action. Following it wastes effort on a file Google has explicitly said it does not read. Worse, it displaces the work that does matter. Check the date and the source on any AI-search advice before acting on it, including this page.',
      },
      { t: 'h2', text: 'What Actually Influences AI Recommendations in 2026?' },
      {
        t: 'p',
        text: 'Three things carry most of the weight in 2026: being findable by ordinary crawling, being quotable at passage level, and being corroborated somewhere other than your own website. Answer engines assemble responses from sources they can reach, extract cleanly and cross-check. A site failing any one of the three is difficult to cite regardless of how well written it is.',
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
        text: 'A section that opens with forty to eighty words directly answering its own heading is extractable. A section that opens with context and reaches the answer in paragraph four is not. This single structural habit does more for citation in 2026 than any technical file, because it produces passages that stand alone when lifted out of the page.',
      },
      { t: 'h3', text: 'Be specific enough to be checkable' },
      {
        t: 'p',
        text: 'Answer engines favour content that can be corroborated. Named constraints, dated facts, and figures traceable to a primary source are more citable than adjectives. Unverifiable claims are a liability in 2026 in a way they were not when the only reader was a person skimming.',
      },
      { t: 'h2', text: 'What Should an Indian Business Do Specifically in 2026?' },
      {
        t: 'p',
        text: 'Most published AEO advice in 2026 assumes a US context and skips the places an engine can check an Indian business. Consistency across those surfaces is unglamorous, cheap, and frequently the reason a business is invisible: the entity cannot be resolved confidently because different sources disagree about its name, address or phone number.',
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
      { t: 'h2', text: 'How Do You Test Whether You Appear in 2026?' },
      {
        t: 'p',
        text: 'Run the questions a customer would actually ask, not your own brand name. Searching your company name proves nothing, because an engine will find it either way. The useful test in 2026 is whether you surface for the problem you solve, asked in a customer’s language, in the geography you serve.',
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
        text: 'Record the answers, because the value is in the change over time rather than in any single result. Two assistants asked the same question in 2026 frequently cite entirely different sources, so treat one disappointing answer as a data point rather than a verdict.',
      },
      {
        t: 'quote',
        text: 'Searching your own brand name proves nothing. Search the problem you solve.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'Does llms.txt help my business appear in AI search in 2026?',
        a: 'No, not for Google. Google updated its guidance in June 2026 to state that llms.txt is not needed for Search including generative AI features, and that having one does not positively or negatively affect visibility or rankings. It may be kept for other systems that consume it, but it is not a Google signal.',
      },
      {
        q: 'How do I get my business recommended by ChatGPT?',
        a: 'By being findable, quotable and corroborated. Ensure pages are crawlable and server-rendered, structure content as direct answers to specific questions, keep business details consistent everywhere they appear, and build mentions on sites you do not control. There is no file or markup that shortcuts this in 2026.',
      },
      {
        q: 'Is answer engine optimisation different from SEO?',
        a: 'It overlaps heavily. The unit of value shifts from a ranking position to a citation, which favours passage-level clarity: question-shaped headings and direct answers that stand alone when extracted. Pages that get cited are generally pages that could also rank, since both need crawlability and credibility.',
      },
      {
        q: 'What should an Indian business do differently for AI search in 2026?',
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
      'Business automation in 2026 fails for process reasons far more often than technical ones. A framework for choosing the first workflow, measuring it honestly, and building something that runs without its author.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '8 min read',
    tldr:
      'Business automation in 2026 usually fails for organisational reasons rather than technical ones: an undocumented process gets automated as-is, no single owner is named, and success is never defined as a number. The fix is to automate one high-frequency, low-judgement task first, write the process down before building, name one owner, and measure hours returned rather than tasks executed.',
    body: [
      { t: 'h2', text: 'What Does Business Automation Actually Mean in 2026?' },
      {
        t: 'p',
        text: 'Business automation in 2026 means handing a repeatable, rule-based task to software so a person can spend that time on judgement work instead. It covers workflow tools, integrations between systems a business already pays for, and increasingly an AI layer that handles unstructured input. It does not mean replacing a person with a tool and hoping the process sorts itself out.',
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
        text: 'Four causes account for most abandoned automation work in 2026:',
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
      { t: 'h2', text: 'How to Choose the Right First Workflow in 2026' },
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
        text: 'Not a flowchart for a deck. A plain list of every step, every decision point and every exception, written by watching the work happen. This single step removes most of the failure risk in a 2026 automation project, and it is the step teams skip because it does not feel like progress.',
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
      { t: 'h2', text: 'How Should Automation ROI Be Measured in 2026?' },
      {
        t: 'p',
        text: 'Measure hours returned to people, and what those hours were spent on instead. Task counts are a vanity metric in 2026: a system can execute forty thousand actions a month and save nobody any time. The honest measure is whether a named person now spends their week differently, and whether the work they moved to is worth more than the work they left.',
      },
      {
        t: 'p',
        text: 'Failure rate deserves equal attention. An automation that works 95% of the time and fails silently for the rest can cost more than the manual process it replaced, because nobody is watching any more. The exception alert should be built before the happy path.',
      },
      {
        t: 'quote',
        text: 'A system that needs someone to remember it is not finished.',
      },
      { t: 'h2', text: 'Where Does AI Genuinely Fit in 2026?' },
      {
        t: 'p',
        text: 'AI earns its place in 2026 where input is unstructured and output is checkable: reading supplier invoices in any format, summarising a long call into agreed fields, drafting a first reply somebody will edit. In each case a person can glance at the result and know immediately whether it is right, which is what makes the risk acceptable.',
      },
      {
        t: 'p',
        text: 'It is a poor fit where being wrong is expensive and hard to detect. Anything touching money, compliance or a legal commitment should stay rule-based, or keep a human approval step that is genuine rather than ceremonial. The useful question is not whether AI can do the task, but how quickly anyone would notice if it did the task badly.',
      },
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'Why do most business automation projects fail in 2026?',
        a: 'Mostly for organisational rather than technical reasons. The process was never documented, so the automation met exceptions nobody had raised. No single person owned it once live. Success was never defined as a number, so nobody could tell whether it worked. Tooling is rarely the limiting factor in 2026.',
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
        q: 'Should small businesses use AI for automation in 2026?',
        a: 'Where input is unstructured and output is easy to check, yes: reading documents in varied formats, summarising calls, drafting replies a person will edit. Keep it away from anything where being wrong is expensive and hard to detect, such as payments and compliance, or retain a genuine human approval step.',
      },
      {
        q: 'How long should a first automation project take in 2026?',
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
        text: 'Define each stage by something the buyer has done, not by how the salesperson feels. "Interested" is not a stage. "Has shared a budget range" is. When stages are defined by observable buyer actions, the forecast becomes something that can be reasoned about, and coaching conversations stop being arguments about optimism.',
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
      label: 'See the training programmes',
      href: '/training',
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
      href: '/training',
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
      'Product market fit in 2026, judged on behavioural signals rather than opinion: what to measure, what false positives look like, and what to change when the signals are absent.',
    date: 'August 2026',
    isoDate: '2026-08-06',
    readTime: '7 min read',
    tldr:
      'Product market fit in 2026 shows up in behaviour rather than opinion: customers return without prompting, refer others unprompted, and each new sale takes less explanation than the last. Surveys and compliments are weak evidence. When the signals are missing, narrow the segment before changing the product, because most apparent product problems are audience problems.',
    body: [
      { t: 'h2', text: 'What Is Product Market Fit in 2026?' },
      {
        t: 'p',
        text: 'Product market fit in 2026 is the point at which demand stops depending entirely on persuasion. Customers arrive already understanding the problem, buy with less explanation than before, return without prompting, and tell others unprompted. It is a behavioural state rather than a milestone that gets announced internally.',
      },
      {
        t: 'p',
        text: 'The practical implication is that it cannot be assessed from opinion. What people say about a product in a friendly conversation is weak evidence; what they do with their own money and time when nobody is watching is strong evidence.',
      },
      { t: 'h2', text: 'What Are the Reliable Signals in 2026?' },
      {
        t: 'p',
        text: 'The reliable signals are all behavioural and all measurable: repeat purchase without prompting, unprompted referrals, shortening sales cycles, and falling explanation cost per sale. Together they indicate the market is pulling rather than the company pushing, which is the practical definition worth using in 2026.',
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
        text: 'A straightforward 2026 check: is each new customer taking more effort to win than the last, or less? Rising effort per sale usually means the easiest segment has been exhausted and the offer is being stretched to fit people it does not suit. Falling effort is the clearest sign of genuine fit.',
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
        text: 'Narrow the segment before changing the product. Most apparent product problems in 2026 are audience problems: the offer suits somebody well but is being sold to everybody. Choosing the narrowest group for whom the current product is already close to right is faster and cheaper than a rebuild, and it produces clearer feedback.',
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
      { t: 'h2', text: 'Key Takeaways for 2026' },
    ],
    faqs: [
      {
        q: 'How do you know if you have product market fit in 2026?',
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
        a: 'The audience, in most cases. Apparent product problems in 2026 are frequently audience problems: the offer suits somebody well but is being sold to everybody. Narrowing to the group for whom the product is already close to right is faster, cheaper and produces clearer feedback than a rebuild.',
      },
      {
        q: 'How long does it take to find product market fit?',
        a: 'There is no reliable timeline, but the measurement cycle can be short. Narrowing the segment, declining poor-fit work for a defined period, and re-measuring the same four behaviours gives a readable signal within a quarter or two for most businesses in 2026.',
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
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
