import type { Block, Post } from './posts';

/**
 * Posts written to the Curious with Mayank master template, 2027 edition.
 *
 * No invented customers, results or personal stories. Illustrations say they
 * are imagined. If Mayank adds a real story to a piece, it must come from him.
 */

const PUBLISHED = { date: '25 December 2026', isoDate: '2026-12-25' };

/** Worksheets are rendered at 1600 x 1000. */
export const sheet = (name: string, alt: string, caption: string): Block => ({
  t: 'figure',
  src: `/journal/${name}.png`,
  alt,
  caption,
  width: 1600,
  height: 1000,
});

export const p = (text: string): Block => ({ t: 'p', text });
export const h2 = (text: string): Block => ({ t: 'h2', text });
export const ul = (...items: string[]): Block => ({ t: 'ul', items });
export const ol = (...items: string[]): Block => ({ t: 'ol', items });
export const table = (head: string[], ...rows: string[][]): Block => ({
  t: 'table',
  head,
  rows,
});
export const note = (label: string, text: string): Block => ({
  t: 'callout',
  label,
  text,
});

export const CTA_SALES = {
  heading: 'Work on this with your own deals',
  text: 'The sales training session moves your real pipeline onto stages like these, with your team in the room.',
  label: 'See the sales training',
  href: '/training/sales-training',
};

export const CTA_AI = {
  heading: 'Do this with your team',
  text: 'The AI training session works on the tasks your people already repeat every week, and ends with rules they helped write.',
  label: 'See the AI training',
  href: '/training/ai-training-for-teams',
};

export const posts2027: Post[] = [
  {
    slug: 'sales-pipeline-stages-2027',
    tag: 'Sales',
    title: {
      before: 'Sales Pipeline Stages in 2027: ',
      em: 'Name Them by What the Buyer Did',
    },
    plainTitle:
      'Sales Pipeline Stages in 2027: Name Them by What the Buyer Did',
    standfirst:
      'Most stages describe how the salesperson feels. A stage worth having describes something the buyer has done, so that two people looking at the same deal put it in the same place.',
    description:
      'Most sales pipeline stages describe how the seller feels. Here is how to name each stage by something the buyer has done, with six stages you can copy.',
    ...PUBLISHED,
    readTime: '7 min read',
    image: '/journal/pipeline-stage-sheet.png',
    related: [
      'how-to-train-a-sales-team-2026',
      'how-to-train-sales-team-on-products-2027', 'sales-kpis-for-small-teams-2027', 'sales-presentation-2027'],
    tldr:
      'Sales pipeline stages are the steps a deal passes through between a first conversation and a decision. For a small B2B team, six are usually enough: Conversation held, Problem confirmed, Decision path known, Proposal requested, Terms being settled, and Closed (won or lost). Give each stage one piece of evidence the buyer has produced. If the evidence is missing, the deal has not moved, however good the meeting felt.',
    body: [
      h2('What usually goes wrong with pipeline stages?'),
      p('The stage names describe the seller’s mood. “Interested”, “warm”, “hot” and “almost closed” mean something different to every person using them. The founder then adds up the pipeline, gets a comfortable number, and finds out at month end that the number was mostly hope.'),
      p('Imagine a valve manufacturer with four salespeople. One marks a deal “hot” because the purchase manager was friendly. Another marks a deal “warm” although the buyer has asked for a revised quotation by Friday. The second deal is much closer to an order. The sheet says the opposite, and the owner spends the week chasing the wrong one.'),
      p('Nobody in that example is lying. The stage gave them no way to be accurate.'),
      h2('What stages should a small B2B team use?'),
      p('Six stages cover most small B2B teams. Each one is named after an event, and each needs a piece of evidence that somebody else could look at. The evidence is the important column. The names can be changed to suit how your team talks.'),
      table(
        ['Stage', 'What the buyer has done', 'Evidence to write down'],
        ['1. Conversation held', 'Spoken to you about their situation, not only asked for a price list', 'Date, name, role'],
        ['2. Problem confirmed', 'Said what is wrong today and what it costs them in time, money or trouble', 'Their words, in one line'],
        ['3. Decision path known', 'Told you who decides, who can block it and by when', 'Names and a date'],
        ['4. Proposal requested', 'Asked for a specific proposal and agreed when you will discuss it', 'Scope and the meeting date'],
        ['5. Terms being settled', 'Come back with questions on price, payment, delivery or contract wording', 'The open points'],
        ['6. Closed', 'Signed, paid or issued a purchase order, or said no', 'The document, or the reason for the no']
      ),
      sheet(
        'pipeline-stage-sheet',
        'Worksheet listing six sales pipeline stages, with columns for what the buyer did, the evidence, and the date it happened',
        'A blank stage sheet made for this article. Copy the columns into a spreadsheet and use one row per deal.'
      ),
      p('Stage 3 is the one most teams leave out. Without it, a proposal goes to someone who liked the meeting and cannot approve the spend. The deal then sits in “proposal sent” for weeks, and everybody calls it a follow-up problem.'),
      h2('Is “proposal sent” a stage?'),
      p('It is a weak one, because sending is something you did. Any salesperson can fill that stage in an afternoon by emailing quotations to everyone who ever enquired. “Proposal requested, and a date agreed to discuss it” is stronger, because the buyer had to do something for the deal to get there.'),
      p('The same test works on any stage name. Ask who performed the action. If the answer is “we did”, look for the buyer’s action that should come with it.'),
      table(
        ['Seller did', 'Buyer did'],
        ['Sent the brochure', 'Replied with a question about their own use'],
        ['Gave a demo', 'Brought a colleague to the demo, or asked for a second one'],
        ['Sent the quotation', 'Asked for the quotation and fixed a time to go through it'],
        ['Followed up three times', 'Gave a date by which they will decide']
      ),
      h2('How many stages should a pipeline have?'),
      p('As few as will change what you do next. If two stages lead to the same next action, merge them. If one stage contains deals that need quite different actions, split it. For most small teams that lands somewhere between five and seven, but the test matters more than the count.'),
      p('CRM software will give you a starting set. [HubSpot’s documentation](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines) explains that its default stages can be renamed, added to or deleted, and [Salesforce’s own training](https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/work-your-opportunities) describes its list as one example, since every company sells differently. Treat the defaults as placeholders and replace them.'),
      h2('How do you use the stages to forecast?'),
      p('Use your own history, not the percentages that came with the software. In HubSpot, each deal stage carries a probability, and that probability is used to work out the weighted amount of the pipeline. Its default settings count a scheduled presentation as 60 percent likely to close and a sent contract as 90 percent. Your buyers have not agreed to those numbers.'),
      p('Take the deals that finished in the last few quarters. For each stage, count how many ever reached it and how many of those were won. An imagined example: if 20 deals reached “Proposal requested” and 6 were won, that stage has closed 30 percent of the time. Use 30 until you have better data.'),
      p('With only a handful of finished deals, skip the percentages. List each open deal, its stage, the evidence and the next dated step. A list you can question is more use than a number you cannot.'),
      h2('How do you manage the pipeline every week?'),
      p('Hold one short review a week and ask the same three questions about every deal that matters. The aim is to move, correct or close each deal, and to leave no deal without a next step.'),
      ol(
        'What did the buyer do since last week? If the answer is nothing, say so.',
        'What evidence puts it in this stage? If there is none, move it back. This is not a punishment.',
        'What is the next step, who does it, and on which date? “Follow up” is not a step. “Call Thursday with the revised delivery schedule” is.'
      ),
      p('Then deal with the old ones. Pick a limit that matches your sales cycle. When a deal passes it with no action from the buyer, send one plain message asking whether to close the file. Some will reply. Mark the rest as lost, with the reason “no decision”, and look at how many of those you collect. Doing nothing is often the strongest competitor on the list.'),
      h2('How do you change the stages without losing the old data?'),
      ol(
        'Write your current stages on paper and mark each one “buyer did” or “we did”.',
        'Rename or merge until every stage has one line of evidence.',
        'Move only the open deals. Leave closed deals as they are.',
        'Go through the open deals together, aloud, once. Expect the total to fall. That was the size of the hope.',
        'Leave the stages alone for one full sales cycle before changing them again.'
      ),
      h2('Who should not do this?'),
      p('A shop where people walk in, choose and pay does not need six stages. Neither does a business that takes repeat orders from the same distributors every week. A pipeline is for sales where a decision takes several conversations. If yours takes one, count enquiries and orders and stop there.'),
      p('If you have three open deals, a notebook will do. The discipline is in asking what the buyer did, not in the software.'),
    ],
    faqs: [
      {
        q: 'What is the difference between a sales pipeline and a sales funnel?',
        a: 'A pipeline lists individual deals and shows where each one stands, so a person can act on it. A funnel shows totals: how many people enter at the top and how many remain at each step. Use the pipeline to decide what to do today, and the funnel to see where most people drop out.',
      },
      {
        q: 'Should a deal ever move backwards?',
        a: 'Yes. If the person who was deciding leaves the company, the decision path is no longer known and the deal belongs in the earlier stage. A pipeline where deals only move forward is recording optimism.',
      },
      {
        q: 'Do we need a CRM for this?',
        a: 'Not at first. A shared spreadsheet with one row per deal works while a small team can review every deal together. Move to a CRM when people start missing next steps or when more than one person works on the same customer.',
      },
    ],
    takeaways: [
      'Name each stage after something the buyer did.',
      'If there is no evidence, the deal has not moved.',
      'Find out who decides before you write the proposal.',
      'Use your own closed deals for percentages, or use none.',
      'Close old deals as “no decision” and count them.',
    ],
    cta: CTA_SALES,
    sources: [
      {
        title: 'Create and customize pipelines and stages',
        publisher: 'HubSpot Knowledge Base',
        date: 'read December 2026',
        href: 'https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines',
      },
      {
        title: 'Work Your Opportunities',
        publisher: 'Salesforce Trailhead',
        date: 'read December 2026',
        href: 'https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/work-your-opportunities',
      },
    ],
  },

  {
    slug: 'brand-positioning-2027',
    tag: 'Brand',
    title: {
      before: 'Brand Positioning in 2027: ',
      em: 'One Sentence Your Customer Can Repeat',
    },
    plainTitle:
      'Brand Positioning in 2027: One Sentence Your Customer Can Repeat',
    standfirst:
      'Positioning is not a tagline and it is not a colour. It is the place you hold in a buyer’s head next to the other things they could do. Here is a worksheet to find yours, with a full example.',
    description:
      'Brand positioning is the place you hold in a buyer’s mind next to their other options. A five-line worksheet, an example worked in full, and four tests.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/brand-positioning-worksheet.png',
    related: [
      'what-founders-get-wrong-about-brand-2026',
      'how-to-find-product-market-fit-2026', 'how-to-write-a-case-study-2027', 'unique-selling-proposition-2027', 'customer-persona-2027'],
    tldr:
      'Brand positioning is the answer a buyer gives when somebody asks, “Why them and not the others?” To find yours, write down five things: who the buyer is, what they would do without you, what you do differently, what that difference is worth to them, and what proves it. Then turn it into one sentence a customer could repeat. If a rival could say the same sentence truthfully, start again.',
    body: [
      h2('What is brand positioning, in plain words?'),
      p('Positioning is the comparison a buyer makes when you are not in the room. They already know a few ways to solve their problem, including ignoring it. Your position is where you stand among those options, and for whom you are the obvious choice.'),
      p('People often mix it up with two other things. A tagline is a line on a hoarding. Brand identity is the logo, the colours and the type. Both come after positioning, because a designer cannot make something look different until somebody has decided what the difference is.'),
      h2('Why do most positioning lines say nothing?'),
      p('Because they are written to please everybody inside the company. “Quality products, timely delivery, customer satisfaction” offends nobody and helps no buyer choose. The quickest check is to turn the line round. If the opposite would be absurd, the line is empty. No company claims poor quality and late delivery, so claiming the reverse carries no information.'),
      p('A useful line gives something up. “We make short runs, in days” tells a large buyer that you may be wrong for them. That is what makes it believable for the small buyer.'),
      h2('How do you define your brand positioning?'),
      p('Fill in five lines, in this order. Most people start with what makes them special, which is the third line. Starting there gives you a list of features. Starting with the buyer’s other options gives you a reason to choose.'),
      ol(
        'Buyer: the narrowest group who need this most. A situation is better than an industry.',
        'Other options: what they would do if you did not exist. Include “ask a cousin”, “use Excel” and “do nothing”.',
        'Difference: what you do that those options do not. Facts only.',
        'Worth: what that difference saves, protects or makes possible for this buyer.',
        'Proof: what you could show today to somebody who doubts you.'
      ),
      sheet(
        'brand-positioning-worksheet',
        'Brand positioning worksheet with five numbered lines for buyer, other options, difference, worth and proof, and a space for the final sentence',
        'A blank positioning worksheet made for this article. Fill it by hand before you open a design tool.'
      ),
      h2('What does a finished one look like?'),
      p('Here is an imagined company, invented to show the method: a corrugated box maker in an industrial estate, with one factory and thirty people. Its website says “Leading manufacturer of quality packaging solutions”.'),
      table(
        ['Line', 'First attempt', 'After asking “compared to what?”'],
        ['Buyer', 'All industries', 'Small food and gift brands that sell online'],
        ['Other options', 'Other box makers', 'Plain stock boxes, or a big plant with a large minimum order'],
        ['Difference', 'Good quality', 'Prints runs of 200 boxes, from a file the customer uploads'],
        ['Worth', 'Customer satisfaction', 'No cash stuck in a year’s stock of boxes'],
        ['Proof', '20 machines', 'A sample box, and a list of the smallest runs shipped last month']
      ),
      p('The sentence went through three versions. The two that failed are more instructive than the one that stayed.'),
      ul(
        'Version one: “Custom packaging for every business.” Rejected. Any box maker could print it on a van.',
        'Version two: “Affordable, flexible, small-batch packaging solutions for growing brands.” Rejected. It is true, but nobody would ever say it aloud.',
        'Version three: “Printed boxes for small brands, from 200 pieces.” Kept. A customer can repeat it to a friend, and a large buyer knows to look elsewhere.'
      ),
      h2('How do you test the sentence before printing it?'),
      p('Four tests, none of which needs a budget. Do them before a designer starts work, because changing a sentence is cheap and changing a sign is not.'),
      ol(
        'The swap test. Put a rival’s name in your sentence. If it is still true, it is not a position.',
        'The repeat test. Say it once to somebody outside the company. Ask them the next day what you do. Write down what they remember.',
        'The refusal test. Name one kind of customer the sentence turns away. If there is none, it is too wide.',
        'The proof test. Ask yourself what you would show a buyer who said “everybody says that”.'
      ),
      note(
        'Try it on this site',
        'The line on this website’s home page is “helping founders turn what they know into systems that keep running after the meeting ends”. Put it through the same four tests. You are welcome to write and say where it fails.'
      ),
      h2('What is the difference between positioning and strategy?'),
      p('Positioning is the choice. A brand positioning strategy is what you do so the choice becomes true and stays true. If the box maker says “from 200 pieces”, then the machines, the price list, the sales script and the website order form all have to work for 200 pieces. When a position fails, the sentence is often fine and the company behind it never changed.'),
      table(
        ['Where the position should show', 'Question to ask'],
        ['Home page', 'Does the first line say who it is for?'],
        ['Sales call', 'Does the team say the same sentence?'],
        ['Price', 'Does the pricing make sense for this buyer?'],
        ['What you refuse', 'Did you turn away the wrong enquiry this month?'],
        ['After the sale', 'Does the customer describe you the way you hoped?']
      ),
      h2('When should you change your position?'),
      p('When the buyer’s other options change, or when your best customers keep choosing you for a reason that is not on your website. Do not change it because you are bored with it. You hear your own sentence every day. Your customer hears it a few times a year.'),
      h2('Who should not spend time on this yet?'),
      p('A company that has not made its first few sales. Until strangers have paid you, you are guessing at line one. Sell to ten people first, ask each of them what they would have done otherwise, and then fill in the worksheet.'),
    ],
    faqs: [
      {
        q: 'What are the types of brand positioning?',
        a: 'Textbooks list several, such as price, quality, use, user and competitor. They are useful as prompts. Your buyer does not think in types. They compare you with what else they could do, so start from their options and see which kind of difference matters.',
      },
      {
        q: 'Can a small company have more than one position?',
        a: 'One per buyer, and it is hard enough to make one stick. If you serve two quite different groups, give each its own page and its own sentence. If both groups land on the same page, choose the one you would rather grow.',
      },
      {
        q: 'Do I need a consultant for positioning?',
        a: 'Not to begin. The worksheet needs honest answers from customers, and you have better access to them than anyone. An outsider helps when the people inside cannot agree, or when everybody is too close to the product to hear how it sounds.',
      },
    ],
    takeaways: [
      'Start with what the buyer would do without you.',
      'If a rival can say it truthfully, it is not a position.',
      'A good position turns somebody away.',
      'Test whether people can repeat it the next day.',
      'Change the business to match the sentence, not only the website.',
    ],
    cta: {
      heading: 'Bring your sentence to a second pair of ears',
      text: 'Send the worksheet as it stands, crossings-out included, and say where you are stuck.',
      label: 'Start a conversation',
      href: '/contact',
    },
  },

  {
    slug: 'trainer-coach-or-consultant-2027',
    tag: 'Advisory',
    title: {
      before: 'Trainer, Coach, Mentor or Consultant in 2027: ',
      em: 'Which One Does Your Business Need?',
    },
    plainTitle:
      'Trainer, Coach, Mentor or Consultant in 2027: Which One Does Your Business Need?',
    standfirst:
      'The four words are used as if they mean the same thing. They do not, and hiring the wrong one is how a business pays for help and stays stuck.',
    description:
      'A trainer builds a skill, a coach helps you think, a mentor shares experience, and a consultant solves a problem. How to pick one for a small business.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/who-to-hire-chart.png',
    related: ['how-to-train-a-sales-team-2026', 'brand-positioning-2027', 'business-consultant-for-small-business-2027'],
    tldr:
      'Choose by what is missing. If your people lack a skill, hire a trainer. If you know what to do and are not doing it, a coach helps. If you want the judgement of somebody who has been through it, find a mentor. If you need a problem diagnosed or a piece of work done, hire a consultant. If the work is clear and never ends, you probably need an employee. Write the problem down first, because the title on a visiting card will not tell you.',
    body: [
      h2('What is the difference between the four?'),
      p('The difference is who does the thinking and who does the work. A consultant brings an answer. A trainer leaves your team able to do something. A coach asks the questions that help you reach your own answer. A mentor tells you what happened when they faced the same thing.'),
      table(
        ['Role', 'What is missing', 'What you should have at the end'],
        ['Trainer', 'A skill, in several people', 'People doing one thing differently'],
        ['Coach', 'Clarity or follow-through, in one person', 'Decisions you made and kept'],
        ['Mentor', 'Experience of this stage', 'Judgement you could not have had yet'],
        ['Consultant', 'A diagnosis, a plan or specialist work', 'A recommendation or a finished piece of work'],
        ['Employee', 'Hands, every week', 'The work gets done without you']
      ),
      p('Coaching has the most formal definition. The International Coaching Federation describes it as [partnering with clients in a thought-provoking and creative process](https://coachingfederation.org/blog/3-things-to-know-about-coaching/) that inspires them to maximise their potential. Notice what is absent: nothing there says the coach will fix your sales process. If you want that, you are describing a consultant or a trainer.'),
      sheet(
        'who-to-hire-chart',
        'Decision chart with five questions that lead to a trainer, coach, mentor, consultant or employee',
        'A decision chart made for this article. Start at the top and stop at the first yes.'
      ),
      h2('How do you know which one you need?'),
      p('Write the problem in one sentence without naming a solution. “We need sales training” is a solution. “Enquiries come in and nobody calls back the same day” is a problem, and training may have nothing to do with it. Then ask these questions in order, and stop at the first yes.'),
      ol(
        'Is it the same work every week, with nobody to do it? Hire a person.',
        'Do we not know what is wrong, or does fixing it need a skill we will use once? Consultant.',
        'Do we know what good looks like, but several people cannot do it yet? Trainer.',
        'Do I know what to do, and keep not doing it? Coach.',
        'Am I facing something for the first time that others have been through? Mentor.'
      ),
      h2('When is training the wrong purchase?'),
      p('When people already know how and something else stops them. This is the most common mismatch, and it is unfair on the team, who sit through a day about something they could already do.'),
      p('Imagine a distributor whose sales team does not update the CRM. The owner books CRM training. The real reasons are that the form has thirty fields and nobody has ever looked at the reports. No training repairs either of those. Cutting the form to six fields and reading the report every Monday might.'),
      p('Ask one question before booking a trainer, including me: if their job depended on it, could they do it today? If yes, you do not have a training problem.'),
      h2('What should you ask before you pay anyone?'),
      p('The same questions work for all four roles. Good people will be glad you asked, because the answers protect them too.'),
      ul(
        'What will be different in our business, and how will we both see it?',
        'What do you need from me, and how many hours of my week is that?',
        'Who does the work: you, or somebody I have not met?',
        'What have you seen go wrong in work like this?',
        'What would make you tell me not to hire you?',
        'What do we keep when you leave: documents, access, passwords?'
      ),
      p('Be careful with anyone who guarantees a revenue figure. They do not control your product, your price or your team. A promise about their own work is reasonable. A promise about your results is a sales line.'),
      h2('Does a small business need a mentor or a paid adviser?'),
      p('Try a mentor first if the question is about judgement and not about hours. Mentors are often unpaid, so respect the time: bring one question, send it beforehand, and report back on what you did. Pay an adviser when you need regular attention, preparation between meetings, or somebody who can be held to a date.'),
      p('If your question is really about loans, registration or a government scheme, neither is the right first call. Start with the official [Development Commissioner (MSME)](https://www.dcmsme.gov.in/) website, then speak to your chartered accountant or bank. Many people who call themselves MSME consultants work only on these filings, so ask which kind you are speaking to.'),
      h2('How do you start small?'),
      p('Buy one problem, not a year. Agree one piece of work with a clear end, decide beforehand what would make you continue, and put the end date in the calendar. If it helped, extend it. If it did not, you have lost a month and learned what the problem was not.'),
      note(
        'Where I stand',
        'I train teams and take on advisory work, and I do not call myself a coach. I also founded Distk.in, which does agency work. So read this page knowing I have an interest in two of the five rows in that table.'
      ),
      h2('Who does not need any of them?'),
      p('A founder who has not yet spoken to customers about the problem. Ten conversations with buyers will usually tell you more than the first ten hours with an adviser, and they cost a few cups of tea.'),
    ],
    faqs: [
      {
        q: 'What does a business coach for a small business do?',
        a: 'A coach works with the owner, usually in regular conversations, on goals, decisions and follow-through. A coach mainly asks and listens. If you expect somebody to redesign your sales process or write your marketing plan, say that at the start, because that is a different job.',
      },
      {
        q: 'Can one person be a trainer and a consultant?',
        a: 'Yes, and many are. Ask which one you are buying in this engagement. The two leave different things behind: training leaves people who can do something, and consulting leaves an answer or a finished piece of work.',
      },
      {
        q: 'How long should an advisory engagement last?',
        a: 'Long enough to finish one agreed problem. Set an end date and decide in advance what would justify going on. Open-ended arrangements tend to drift, because nobody has to say whether it is working.',
      },
    ],
    takeaways: [
      'Write the problem down before you choose a title to hire.',
      'If they could do it with their job at stake, it is not a training problem.',
      'Ask what would make them tell you not to hire them.',
      'Buy one problem with an end date.',
      'Do not pay for a promise about your revenue.',
    ],
    cta: {
      heading: 'Not sure which one you are looking for?',
      text: 'Send the problem in one sentence. If I am the wrong person for it, I will tell you.',
      label: 'Write to me',
      href: '/contact',
    },
    sources: [
      {
        title: '3 Things to Know About Coaching',
        publisher: 'International Coaching Federation',
        date: 'read December 2026',
        href: 'https://coachingfederation.org/blog/3-things-to-know-about-coaching/',
      },
      {
        title: 'Development Commissioner, Ministry of MSME',
        publisher: 'Government of India',
        date: 'read December 2026',
        href: 'https://www.dcmsme.gov.in/',
      },
    ],
  },

  {
    slug: 'ai-tools-for-small-business-2027',
    tag: 'AI',
    title: {
      before: 'AI Tools for Small Business in 2027: ',
      em: 'Choose by the Job, Not the List',
    },
    plainTitle:
      'AI Tools for Small Business in 2027: Choose by the Job, Not the List',
    standfirst:
      'A list of fifty tools will be out of date before you finish trying the first five. A two-week trial on one real task will tell you more, whatever the tool is called.',
    description:
      'Choosing AI tools for a small business: start from one weekly task, check the data terms, run a two-week trial and keep the tool only if the numbers move.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/ai-tool-trial-sheet.png',
    related: [
      'ai-policy-for-small-teams-2027',
      'how-to-integrate-ai-into-a-small-business-2026', 'how-to-hire-an-ai-consultant-2027', 'chatgpt-for-excel-2027', 'ai-for-accounting-2027'],
    tldr:
      'Most small businesses need one general AI assistant on a business plan, plus the AI features already inside software they pay for. Add a specialist tool only when a specific weekly job is still slow. Before paying, pick one task, time it, check what the vendor does with your data, run the tool for two weeks, and count the corrections. Keep it if the task is faster and the output is as good. Otherwise cancel.',
    body: [
      h2('Why is this not a list of the best tools?'),
      p('Because a list cannot see your work. The same tool can save one business an hour a day and give another one more login to forget. Products, plans and prices also change quickly, so any ranking ages badly. What stays useful is a way to decide.'),
      p('One disclosure before we start. I founded Distk.in, which runs an AI tool for making ads at studio.distk.in. It is not recommended here, and you should put it through the same trial as anything else.'),
      h2('Which jobs are AI tools actually good for?'),
      p('Jobs with a lot of words, a clear example of what good looks like, and a person who can spot a mistake quickly. They are a poor choice where the answer must be exactly right and nobody will check it.'),
      table(
        ['Job', 'Kind of tool', 'What a person must check'],
        ['First drafts of emails, posts and proposals', 'General assistant', 'Facts, tone, promises made'],
        ['Notes and actions from a meeting', 'Meeting tool, or the feature in your video app', 'Names, numbers, who agreed to what'],
        ['Summaries of long documents', 'General assistant that accepts files', 'Any clause you will rely on'],
        ['Sorting incoming enquiries', 'AI step inside your form, inbox or CRM', 'The ones marked “not important”'],
        ['Product and social images', 'Image tool', 'Whether it shows the real product honestly'],
        ['Answering common customer questions', 'Chat assistant limited to your own answers', 'What it says when it does not know'],
        ['GST, payroll and accounts', 'Your accounting software, not a chatbot', 'Everything, with your accountant']
      ),
      h2('Do you already have one?'),
      p('Quite possibly. Email suites, CRMs, design tools and phone systems have added AI features, and some are included in the plan you pay for. Before buying anything, open the settings of your three most used tools and look. Using something you already pay for avoids another password, another bill and another company holding your data.'),
      h2('How do you run a fair trial?'),
      p('Two weeks, one task, one person, four numbers. Trials usually fail because people try a tool on everything, remember the impressive moments and never measure the task they bought it for.'),
      ol(
        'Pick one task somebody repeats at least weekly.',
        'Do it the usual way a few times and write down the minutes.',
        'Write the instruction once, with an example of good output. Improve it for the first three days and then leave it alone.',
        'For two weeks, write down the minutes and the corrections each time. Count the checking time too.',
        'On the last day, decide: keep, change or cancel. Put the decision in writing.'
      ),
      sheet(
        'ai-tool-trial-sheet',
        'Two-week AI tool trial sheet with spaces for the task, minutes before and after, corrections, data check and final decision',
        'A blank trial sheet made for this article. One sheet per tool, one task per sheet.'
      ),
      p('An imagined result, to show the arithmetic: a quotation email took 25 minutes before. With the tool it takes 6 to produce and 9 to check. The saving is 10 minutes, not 19. If the person sends eight a week, that is 80 minutes. Compare that with the monthly cost, and with the risk of a wrong price going out.'),
      h2('What should you check about your data?'),
      p('Check whether the plan you are buying uses what you type to train the vendor’s models, and who can see it. Personal and business plans from the same company can differ. As of December 2026, three large vendors describe it this way:'),
      ul(
        'OpenAI says it [may use content from individual ChatGPT plans](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance) (Free, Plus and Pro) to train its models unless you opt out, and that by default it does not do so for ChatGPT Business, Enterprise or its API.',
        'Anthropic says it uses consumer Claude chats to improve its models [if you allow it](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training), and by default [does not train on its commercial products](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training).',
        'Google says Workspace [does not use customer data to train models](https://support.google.com/a/answer/15706919) without the customer’s prior permission or instruction.'
      ),
      p('Feedback buttons and other settings can change this, so read the page for your exact plan on the day you buy. In India, customer details also bring duties under the data protection law, which the Journal covers in [a separate piece on the DPDP Act](/blog/dpdp-act-for-smes-using-ai-tools-2026).'),
      h2('How many tools is too many?'),
      p('More than your team can name without looking. Every tool needs somebody who owns it, knows what goes into it, and will remove access when a colleague leaves. If a tool has no owner, cancel it. Once a quarter, list them all and ask one question about each: who would complain if this stopped tomorrow?'),
      table(
        ['Sign', 'What to do'],
        ['Nobody has opened it this month', 'Cancel'],
        ['Two tools do the same job', 'Keep the one people use, not the one with more features'],
        ['Only one person knows how it works', 'Write the instruction down this week'],
        ['It needs customer data you have not approved', 'Stop, then check the terms']
      ),
      h2('Who should wait?'),
      p('A business whose process lives in one person’s head. AI will copy a clear process faster and a muddled one just as fast. Write down how the job is done, do it that way for a fortnight, and then see which step is slow.'),
    ],
    faqs: [
      {
        q: 'Are free AI tools enough for a small business?',
        a: 'For learning and for tasks with no private information, often yes. Free plans can have limits, and some use your content for training unless you change a setting. Once customer details, prices or contracts are involved, check the business plan and its data terms.',
      },
      {
        q: 'Which AI tool should we buy first?',
        a: 'Look first at what your existing software already includes. If that is not enough, one general assistant on a business plan covers the widest range of office tasks. Buy a specialist tool only after a trial shows that a particular job is still slow.',
      },
      {
        q: 'Can AI tools replace a member of the team?',
        a: 'They take over tasks, not responsibility. Somebody still has to know what a good answer looks like and be accountable when one is wrong. Plan for a person to do more of the work that needs judgement, and measure whether that happens.',
      },
    ],
    takeaways: [
      'Start from a weekly task, not from a tool.',
      'Look at what your current software already includes.',
      'Count checking time, or the saving is imaginary.',
      'Read the data terms for your exact plan.',
      'Every tool has an owner, or it goes.',
    ],
    cta: CTA_AI,
    sources: [
      {
        title: 'How your data is used to improve model performance',
        publisher: 'OpenAI Help Center',
        date: 'read December 2026',
        href: 'https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance',
      },
      {
        title: 'Is my data used for model training? (consumer products)',
        publisher: 'Anthropic Privacy Center',
        date: 'read December 2026',
        href: 'https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training',
      },
      {
        title: 'Is my data used for model training? (commercial products)',
        publisher: 'Anthropic Privacy Center',
        date: 'read December 2026',
        href: 'https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training',
      },
      {
        title: 'Generative AI in Google Workspace Privacy Hub',
        publisher: 'Google Workspace Admin Help',
        date: 'read December 2026',
        href: 'https://support.google.com/a/answer/15706919',
      },
    ],
  },

  {
    slug: 'how-to-train-sales-team-on-products-2027',
    tag: 'Sales',
    title: {
      before: 'How to Train Your Sales Team on Products in 2027: ',
      em: 'Teach the Buyer’s Question First',
    },
    plainTitle:
      'How to Train Your Sales Team on Products in 2027: Teach the Buyer’s Question First',
    standfirst:
      'Product training usually means a long presentation of features, forgotten by the following week. Start from the questions buyers ask, make people answer them aloud, and test again later.',
    description:
      'How to train a sales team on products: one page per product built from buyer questions, practice aloud, a second test a week later, and a readiness check.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/product-knowledge-sheet.png',
    related: [
      'sales-pipeline-stages-2027',
      'how-to-train-a-sales-team-2026', 'cross-selling-and-upselling-2027'],
    tldr:
      'Train a sales team on a product by starting with the questions buyers ask, not with the feature list. Put the answers on one page: what it does, who it is for, who it is not for, what people compare it with, and the five hardest questions. Have each person answer aloud, without the page. Test them again a week later, because recalling something helps it stay far better than reading it again.',
    body: [
      h2('Why does product training get forgotten?'),
      p('Because most of it is listening. Someone from the technical side presents sixty slides, the team nods, and everybody goes back to their calls. Nobody has been asked to retrieve a single fact, so nobody knows what they did not take in.'),
      p('There is good research behind this. In a 2006 study by Roediger and Karpicke, students either read a passage again or were tested on it. A few minutes later, those who had read it again did better. Two days and one week later, [the ones who had been tested remembered substantially more](https://pubmed.ncbi.nlm.nih.gov/16507066/), even though rereading had left people feeling more confident. Those were students and prose passages, not salespeople and pumps, but the warning carries over: feeling prepared is not the same as being prepared.'),
      h2('What should a salesperson know about a product?'),
      p('Enough to help the right buyer decide and to send the wrong buyer away. They do not need everything the engineer knows. They do need to know exactly where their knowledge ends and whom to call when it does.'),
      table(
        ['Usually taught', 'What a buyer asks instead'],
        ['Specifications', 'Will it work with what I already have?'],
        ['Features', 'What will be easier for my people on Monday?'],
        ['Company history', 'What happens if it breaks, and who comes?'],
        ['Advantages over competitors', 'Why does the cheaper one not do the same job?'],
        ['Price list', 'What will I end up paying that is not on this sheet?']
      ),
      h2('What goes on the one-page product sheet?'),
      p('Seven short answers, written by the person who sells it best and checked by the person who makes it. If an answer does not fit in its box, the team does not understand it well enough yet to say it simply.'),
      ol(
        'In one sentence, what does it do for the buyer? Use no internal words.',
        'Who is it for? Describe their situation.',
        'Who is it not for? Be honest.',
        'What will they compare it with, including doing nothing?',
        'What are the five hardest questions, and our straight answers?',
        'What must we never promise?',
        'Whom do we call when we do not know?'
      ),
      sheet(
        'product-knowledge-sheet',
        'One-page product knowledge sheet with eight boxes, from what the product does to who owns the sheet',
        'A blank product sheet made for this article. One page per product, with a date at the bottom.'
      ),
      p('Box six prevents the most trouble. A delivery date promised by somebody who did not know the lead time costs more than a lost sale, because the customer remembers it.'),
      h2('How do you run the training?'),
      p('Spread it over about ten days in short sessions, and spend most of the time with the team talking. One long day is easier to schedule and easier to forget.'),
      table(
        ['Day', 'What happens', 'Time'],
        ['1', 'The team lists every question buyers have asked. No answers yet', '45 minutes'],
        ['2', 'See the product used, installed or made. Touch it if you can', '1 to 2 hours'],
        ['3', 'Go through the one-page sheet together and argue with it', '45 minutes'],
        ['4', 'In pairs, one asks the hard questions and the other answers without the page', '45 minutes'],
        ['5 to 9', 'Two questions a day, answered aloud before calls begin', '5 minutes a day'],
        ['10', 'Test again, one person at a time', '10 minutes each']
      ),
      p('The timings are a starting plan. A complicated machine will need longer on day two. A simple product may need half of this.'),
      h2('How do you know someone is ready to sell it?'),
      p('Ask them to do it, not to recite it. Sit across the table, be a slightly impatient buyer, and listen for five things.'),
      ul(
        'They explain the product in under a minute, in words a buyer would use.',
        'They ask about the buyer’s situation before describing any feature.',
        'They name a buyer who should not purchase it.',
        'They say “I do not know, I will find out by tomorrow” at least once, without discomfort.',
        'They make no promise from the never-promise box.'
      ),
      p('If somebody misses two or more, they join calls and listen for another week. That is kinder than sending them out to lose a good enquiry.'),
      h2('How do you keep it current?'),
      p('Give each sheet one owner and one date. When a price, a part or a policy changes, the owner edits the sheet the same day and tells the team what changed in one message. Once a month, add the new questions buyers asked. The list of questions is the asset. The slides are only decoration.'),
      h2('What if you sell hundreds of products?'),
      p('Do not make hundreds of sheets. Group products by the problem they solve and write one sheet per group. Then teach people to choose within the group: which three questions tell you that this customer needs the second size and not the first? A salesperson who can choose correctly is more useful than one who has memorised a catalogue.'),
      h2('When is this the wrong fix?'),
      p('When the team knows the product and still cannot sell it. Listen to two real calls first, with the customer’s permission to record. If the explanations are clear and buyers still walk away, look at the price, the enquiries or the product before you book another training day.'),
    ],
    faqs: [
      {
        q: 'How long does product training take for a new salesperson?',
        a: 'It depends on the product. For a simple one, the ten-day plan with short sessions is a sensible start. For technical equipment, expect several rounds, with the new person listening on real calls in between. Let the readiness check decide, not the calendar.',
      },
      {
        q: 'Who should give the product training?',
        a: 'Two people together: one who makes or services the product and one who sells it well. The first keeps it accurate. The second keeps it in a buyer’s language. Either one alone tends to leave a gap.',
      },
      {
        q: 'Can we use AI to train the team on products?',
        a: 'It can play an impatient buyer and ask questions at any hour, which is useful for practice. Give it only your approved product sheet, and do not let it invent specifications. Final readiness should still be judged by a person who knows the product.',
      },
    ],
    takeaways: [
      'Collect buyer questions before writing any slides.',
      'One page per product, including who it is not for.',
      'Make people answer aloud, then test again a week later.',
      'Write down what must never be promised.',
      'Check that training is the problem before you book it.',
    ],
    cta: CTA_SALES,
    sources: [
      {
        title:
          'Test-enhanced learning: taking memory tests improves long-term retention',
        publisher: 'Roediger and Karpicke, Psychological Science (PubMed record)',
        date: '2006',
        href: 'https://pubmed.ncbi.nlm.nih.gov/16507066/',
      },
    ],
  },

  {
    slug: 'ai-policy-for-small-teams-2027',
    tag: 'AI',
    title: {
      before: 'AI Rules for Employees in 2027: ',
      em: 'A One-Page Policy for a Small Team',
    },
    plainTitle:
      'AI Rules for Employees in 2027: A One-Page Policy for a Small Team',
    standfirst:
      'Somebody on your team is probably using an AI tool already, on a personal account, to be helpful. One page of clear rules is safer than a ban nobody follows.',
    description:
      'A one-page AI policy for employees of a small business: which tools are allowed, what must never be pasted, who checks the output. Wording you can copy.',
    ...PUBLISHED,
    readTime: '7 min read',
    image: '/journal/one-page-ai-rules.png',
    related: [
      'ai-tools-for-small-business-2027',
      'dpdp-act-for-smes-using-ai-tools-2026', 'ai-training-for-employees-2027', 'ai-hallucination-examples-2027'],
    tldr:
      'A small team needs five AI rules, on one page. Use only the tools on the approved list, through a company account. Never paste customer details, passwords, bank information or anything under a confidentiality agreement. A named person checks everything before it leaves the company. Say so when AI made something a customer would want to know about. Report mistakes the same day, without blame. Write it with the team, review it every quarter, and train people on real examples.',
    body: [
      note(
        'Before you use this',
        'This is a practical starting point, not legal advice. If you handle health, financial or children’s data, or if customer contracts limit how you share information, have a lawyer read your version.'
      ),
      h2('Why write a policy when the team is only ten people?'),
      p('Because without one, everybody makes up their own. One person pastes a customer’s complaint into a free chatbot. Another refuses to touch AI at all because nobody said it was allowed. Both are reasonable guesses, and neither person was told.'),
      p('A ban looks safer and usually is not. People who find a tool useful tend to keep using it quietly on their phones, and then you cannot see what goes in. A short list of what is fine, and what never is, gives them an honest way to work.'),
      h2('What should the page say?'),
      p('Five rules. Copy this wording and change it to sound like your company. Keep it on one page, because the second page will not be read.'),
      ol(
        'Tools. We use the tools on the approved list, signed in with a company account. To try a new one, ask the owner of this page first.',
        'Never paste. Customer names, phone numbers, addresses and order details; passwords; bank or salary information; anything a customer or supplier gave us in confidence.',
        'Check. A person reads every AI output before it is sent, published or acted on. That person’s name is on the work.',
        'Be honest. We do not pass off AI images as real photographs of our products, people or projects, and we answer truthfully if a customer asks.',
        'Speak up. If something private goes into a tool, or a wrong answer goes out, tell the owner the same day. Nobody is punished for reporting.'
      ),
      sheet(
        'one-page-ai-rules',
        'One-page AI rules sheet for a small team with five rules, an approved tools list and spaces for the owner and the review date',
        'The five rules laid out as a page to print or pin in the team chat. Fill in the tools, the owner and the review date.'
      ),
      h2('How do people decide what is safe to paste?'),
      p('Give them three groups with examples from your own work. An abstract word like “confidential” leaves people guessing. “The Excel sheet Priya sends on Fridays” does not.'),
      table(
        ['Group', 'Examples', 'Rule'],
        ['Fine', 'Public web pages, our own published text, general questions', 'Use freely'],
        ['Remove details first', 'A customer email, a complaint, a quotation', 'Take out names, numbers and anything that identifies the person'],
        ['Never', 'Customer lists, ID documents, passwords, salary sheets, signed contracts', 'Does not go in, even for a minute']
      ),
      p('Removing the name is not always enough. “The hospital in Mysuru that returned two dialysis machines” has no name in it, and anybody in the trade will know who it is. Ask whether a stranger in your industry could guess.'),
      h2('Does it matter which account people use?'),
      p('Yes. The same product can treat your text differently depending on the plan. OpenAI, for example, says it [may use content from its individual plans to train models](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance) unless the user opts out, while its business plans are excluded by default. A personal account also leaves with the employee, along with everything they typed into it.'),
      p('So the approved list should name the tool and the plan. “ChatGPT” is not enough. “ChatGPT Business, company login” is.'),
      h2('What does Indian law have to do with it?'),
      p('Customer names and phone numbers are personal data. India’s Digital Personal Data Protection Rules were notified on 14 November 2025 with [an eighteen-month period for phased compliance](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655). The government’s own summary says organisations must explain the specific purpose for which they collect personal data, keep it reasonably secure, and tell affected people without delay when there is a breach.'),
      p('A one-page policy does not make you compliant. It does give you a record of what your team was told, and it stops the most ordinary leak, which is a helpful person in a hurry. The Journal’s [piece on the DPDP Act](/blog/dpdp-act-for-smes-using-ai-tools-2026) covers the rest.'),
      h2('How do you introduce it?'),
      p('In one meeting of about forty-five minutes. The rules are more likely to be followed if the people doing the work have argued about them.'),
      ol(
        'Ask who uses what today, and promise that nobody is in trouble. Go first with your own answer.',
        'Put six real examples on the table and sort them into the three groups together.',
        'Read the five rules aloud. Change any that nobody would actually follow.',
        'Name the owner. It should be someone people are comfortable asking.',
        'Put a review date three months away, and add the page to the first day of every new joiner.'
      ),
      h2('What happens when somebody breaks a rule?'),
      p('Treat the first honest mistake as information. Find out what they were trying to do, because it usually means an approved tool is missing or a rule is unclear. Delete the conversation where the tool allows it, note what was shared and when, and decide whether a customer has to be told. Save discipline for people who hide things or do it repeatedly.'),
      h2('Who needs more than one page?'),
      p('Any company that lets AI make decisions about people, such as hiring, credit or medical advice. So does any company whose customers ask for a formal security document. The [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) from the United States standards institute NIST is a voluntary guide, free to read, and a sensible place to look when the single page stops being enough.'),
    ],
    faqs: [
      {
        q: 'Should we ban AI tools until we have a policy?',
        a: 'A short pause on customer data is reasonable. A complete ban tends to push use onto personal phones. You can agree the five rules in one meeting this week, which is faster than enforcing a ban.',
      },
      {
        q: 'Do we have to tell customers when we use AI?',
        a: 'Check your contracts and any rules in your industry first. Beyond that, a fair test is whether the customer would feel misled if they found out later. A spelling correction is unlikely to bother anyone. An AI image presented as your finished project would.',
      },
      {
        q: 'Who should own the AI policy in a small company?',
        a: 'One named person who understands the daily work and answers quickly. It does not have to be the most technical person. If questions take a week to answer, people will stop asking and go back to guessing.',
      },
    ],
    takeaways: [
      'One page that people follow is better than ten they do not.',
      'Name the tool and the plan, not only the brand.',
      'Sort real examples into fine, remove details first, and never.',
      'Put a person’s name on every output that leaves the company.',
      'Make it safe to report a mistake on the same day.',
    ],
    cta: CTA_AI,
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
      {
        title: 'AI Risk Management Framework',
        publisher: 'National Institute of Standards and Technology',
        date: 'read December 2026',
        href: 'https://www.nist.gov/itl/ai-risk-management-framework',
      },
    ],
  },

  {
    slug: 'business-automation-tools-2027',
    tag: 'Automation',
    title: {
      before: 'Business Automation Tools in 2027: ',
      em: 'Ask What Happens When It Breaks',
    },
    plainTitle:
      'Business Automation Tools in 2027: Ask What Happens When It Breaks',
    standfirst:
      'Every automation tool looks good in a demo, because demos do not fail. Choose by what happens on the evening an order does not sync and the person who set it up is on leave.',
    description:
      'How to choose business automation tools: the four kinds, which to try first, and seven questions about failure, access and exit to ask before you pay.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/automation-tool-questions.png',
    related: [
      'why-business-automation-fails-2026',
      'automation-vs-ai-agent-which-do-you-need-2026', 'whatsapp-business-automation-2027', 'kaizen-examples-2027'],
    tldr:
      'There are four kinds of business automation tool: features inside software you already use, connectors that pass data between apps, workflow tools for approvals and forms, and custom code. Try them in that order, because each step adds something you must maintain. Before paying, ask how the tool tells you it has failed, who can fix it, whose account it runs on, and how you would leave. A tool that fails silently costs more than doing the work by hand.',
    body: [
      h2('What kinds of business automation tool are there?'),
      p('Four, and they differ mostly in how much you must look after them. The further down the table you go, the more freedom you get and the more you have to maintain.'),
      table(
        ['Kind', 'What it does', 'Good for', 'Who looks after it'],
        ['Built-in features', 'Rules inside one app: reminders, auto-replies, recurring invoices', 'Work that starts and ends in the same app', 'Whoever runs that app'],
        ['Connectors', 'When something happens in one app, do something in another', 'New enquiry to CRM, order to spreadsheet', 'One named person, a few hours a month'],
        ['Workflow tools', 'Forms, approvals and steps passed between people', 'Leave, purchase and discount approvals', 'An owner in operations'],
        ['Custom code', 'Whatever you can describe and pay for', 'Rules nobody else has', 'A developer you can still reach next year']
      ),
      p('Zapier is one example of a connector. Its [glossary](https://help.zapier.com/hc/en-us/articles/8496181725453) describes an automation as work that runs on its own, based on rules you set. That is a fair definition of the whole field, and “rules you set” is the part people skip.'),
      h2('Which kind should you try first?'),
      p('The features you already pay for. Open the settings of your accounting, CRM and email software and search for “automation”, “rules” or “workflow”. Payment reminders, enquiry assignment and follow-up tasks are often there, unused. Move down the table only when the work has to cross from one app to another.'),
      h2('What should you ask before you pay?'),
      p('Seven questions. Features come later, because most tools of the same kind do the basic job. They differ in how they behave on a bad day.'),
      ol(
        'How will I know it failed? You want a message to a person, not a red mark on a page nobody opens.',
        'What happens to the item that failed? It should wait to be retried, not vanish.',
        'Can it run twice by mistake? Ask what stops a customer getting two invoices.',
        'Whose account is it running on? If it is an employee’s own login, it may stop when they leave.',
        'Can somebody else understand it? Ask a colleague who did not build it to explain it back.',
        'How is it priced when we grow? Ask whether you pay per user, per run or per step, then work it out for your busiest month.',
        'How do we leave? Check what you can export, and in what form.'
      ),
      sheet(
        'automation-tool-questions',
        'Comparison sheet with seven questions down the side and columns for three automation tools',
        'A blank comparison sheet made for this article. Score a tool only after you have made it fail once in a trial.'
      ),
      h2('How do you test a tool properly?'),
      p('Break it on purpose. A trial that only shows the tool working has told you what the demo already did. Take one real workflow, run it beside the manual process for two weeks, and do these four things.'),
      ul(
        'Send an enquiry with a missing phone number.',
        'Send the same order twice.',
        'Disconnect one of the apps for an hour, then reconnect it.',
        'Ask the person who built it to stay silent while somebody else finds the fault.'
      ),
      p('Imagine a furniture dealer whose website enquiries go into a spreadsheet through a connector. Somebody renames a column on a Tuesday. The enquiries stop arriving, no alarm sounds, and the owner concludes that it has been a slow week. The tool may have logged the error correctly. Nobody was told to look.'),
      p('This is why question one comes first. Some products help here: Zapier, for example, lists an [Alerts page for workflows that have had issues](https://help.zapier.com/hc/en-us/articles/8496181725453), and a feature that retries steps which failed because of temporary errors. Whatever you use, make sure an alert reaches a person who knows what to do with it.'),
      h2('What should you write down for each automation?'),
      p('Five lines, kept where the whole team can find them. It takes ten minutes, and it is the difference between a system and a trick that one person knows.'),
      table(
        ['Line', 'Example, imagined'],
        ['What starts it', 'A new enquiry on the website form'],
        ['What it does', 'Adds a row to the enquiry sheet and messages the sales group'],
        ['What it must never do', 'Reply to the customer without a person reading first'],
        ['Owner and backup', 'Operations manager; accounts executive'],
        ['How to do it by hand', 'Open the form inbox, copy the enquiry, message the group']
      ),
      p('The last line matters most. If nobody remembers how to do the job by hand, a small fault becomes a closed shop.'),
      h2('When is a tool the wrong answer?'),
      p('When people do the job differently each time, when it happens a few times a month, or when a mistake would be expensive and hard to notice. Agree one way of doing it first. The Journal’s piece on [why automation fails](/blog/why-business-automation-fails-2026) covers choosing the first workflow and measuring whether it helped.'),
      note(
        'What I own',
        'I founded Distk.in, which builds automation for businesses. Nothing here depends on hiring it. The seven questions are just as fair when you put them to us.'
      ),
    ],
    faqs: [
      {
        q: 'Do small businesses need a developer for automation?',
        a: 'Not for the first two kinds. Built-in features and connectors can be set up by a careful non-technical person. Bring in a developer when the rules are unusual, when money moves without a person checking, or when a failure would affect many customers at once.',
      },
      {
        q: 'What is the difference between an automation tool and an AI tool?',
        a: 'An automation tool follows rules and should do the same thing every time. An AI tool interprets, so it can handle messy text, and it can also be wrong in new ways. Many products now combine both. Use rules wherever a rule is enough.',
      },
      {
        q: 'How many automations should we start with?',
        a: 'One. Run it beside the manual process for two weeks, write down the five lines, and hand it to a named owner. Start the second when the first has gone a month without needing its builder.',
      },
    ],
    takeaways: [
      'Use built-in features before buying another tool.',
      'Ask how it fails before you ask what it does.',
      'Break it on purpose during the trial.',
      'Run it on a company account, never a personal one.',
      'Keep the manual method written down.',
    ],
    cta: {
      heading: 'Bring one workflow',
      text: 'The automation programme starts with one process your team repeats and works out whether it should be automated at all.',
      label: 'See the training programmes',
      href: '/training',
    },
    sources: [
      {
        title: 'Zapier glossary',
        publisher: 'Zapier Help Center',
        date: 'read December 2026',
        href: 'https://help.zapier.com/hc/en-us/articles/8496181725453',
      },
    ],
  },

  {
    slug: 'how-to-brief-a-keynote-speaker-2027',
    tag: 'Speaking',
    title: {
      before: 'What a Keynote Speaker Does, and ',
      em: 'How to Brief One',
      after: ' in 2027',
    },
    plainTitle: 'What a Keynote Speaker Does, and How to Brief One in 2027',
    standfirst:
      'A weak talk often starts with a weak brief. If you tell a speaker only the date, the venue and the theme, you will get the talk they gave last month.',
    description:
      'What a keynote speaker does, how a keynote differs from a panel or a workshop, how to choose one for a business event, and a one-page brief to copy.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/speaker-brief.png',
    related: [
      'trainer-coach-or-consultant-2027',
      'how-to-prepare-for-a-podcast-interview-2026', 'virtual-keynote-speaker-2027', 'how-to-start-a-speech-2027'],
    tldr:
      'A keynote speaker gives the talk that sets the central idea of an event. The job is to give everyone in the room one shared thought to carry into the rest of the day. To get a good one, brief the speaker on who is in the room, what the audience already believes, what you want them to do afterwards, and what they are tired of hearing. Send it at least three weeks before, and have one call.',
    body: [
      h2('What does a keynote speaker do?'),
      p('Merriam-Webster defines a keynote speaker as [one who delivers a keynote address](https://www.merriam-webster.com/dictionary/keynote%20speaker), and gives the wider meaning of keynote as the central fact, idea or mood. That second meaning is the useful one. The keynote is not simply the longest talk or the most famous person. It is the talk that tells the audience what the day is about.'),
      p('It often opens the event, though it can also close it. An opening keynote frames the questions. A closing one gathers what people heard into something they can do next. Decide which you need before you look for a speaker, because they are different talks.'),
      h2('Keynote, panel or workshop: which do you need?'),
      p('Choose by what the audience should be able to do afterwards. If you want a shared idea, book a keynote. If you want to show honest disagreement, run a panel. If you want people to practise something, you need a workshop with fewer people and more time.'),
      table(
        ['Format', 'Best for', 'Common mistake'],
        ['Keynote', 'One idea for everybody', 'Asking it to cover five topics'],
        ['Panel', 'Different views on one question', 'Choosing people who all agree'],
        ['Fireside chat', 'A person’s real experience', 'Sending the answers in advance'],
        ['Workshop', 'Learning to do something', 'Putting 200 people in it']
      ),
      h2('How do you choose a speaker for a business audience?'),
      p('Look for somebody who has done the thing, can explain it simply, and will change the talk for your room. Fame helps sell tickets. It does not help a dealer from Rajkot decide what to do on Monday.'),
      ul(
        'Watch an unedited recording. A two-minute highlights reel shows the editor’s skill.',
        'Ask what they would change for your audience. “Nothing, it works everywhere” is an answer.',
        'Ask what the audience will be able to do afterwards, in one sentence.',
        'Ask what they do not speak about. A person with limits is easier to trust.',
        'Check the language. English slides with Hindi explanation suit some rooms and lose others.'
      ),
      p('Be fair about the fee as well. Tell the speaker your budget range early. It saves both sides a week of polite emails.'),
      h2('What goes in the brief?'),
      p('One page with nine answers. The fifth and sixth are the ones organisers leave out, and they do the most to change a talk.'),
      ol(
        'The event, the date, the place and the exact length of the slot, with question time separate.',
        'Who is in the room: roles, industries, number of people, language.',
        'Why they are coming. Did they pay, or were they told to attend?',
        'The one thing you want them to do or think differently afterwards.',
        'What they already believe about this subject.',
        'What they are tired of hearing.',
        'Who speaks before and after, and on what.',
        'The room: screen, microphone, stage or floor, recording.',
        'What the speaker must not do, such as sell, mention a competitor or discuss a sensitive matter.'
      ),
      sheet(
        'speaker-brief',
        'One-page keynote speaker brief with nine numbered boxes covering the event, the audience, the goal, the room and the limits',
        'A blank speaker brief made for this article. If box four is hard to fill, the event needs more thought before the speaker does.'
      ),
      p('Here is an imagined example of box six. A trade association writes: “They have heard three talks this year saying AI will change everything. Nobody has shown them one thing that works in a forty-person factory.” Any decent speaker will throw away half their slides after reading that, which is what you wanted.'),
      h2('When should you send it?'),
      table(
        ['When', 'What to do'],
        ['Six to eight weeks before', 'Agree the subject, the date, the fee and whether it will be recorded'],
        ['Three weeks before', 'Send the brief and hold one call of thirty minutes'],
        ['One week before', 'Ask for the main point in one sentence, not for all the slides'],
        ['The day before', 'Share the final running order and a phone number that will be answered'],
        ['The day after', 'Send honest feedback and the questions people asked']
      ),
      p('These timings are a sensible plan for a business event, not a rule. For a large conference, start much earlier.'),
      h2('How do you know if the talk worked?'),
      p('Not by the applause. Go back to box four and check whether anybody did it. A week later, ask ten people who were there what they remember and what they have done. If they remember the jokes and nothing else, it was entertainment, which is fine if that is what you paid for.'),
      h2('When do you not need a keynote?'),
      p('When the group is small enough to talk. For twenty people, a speaker on a stage wastes the best thing about the room. Start with a question, let them answer it, and bring in an expert to respond. When you need several people to learn a skill, book training.'),
      note(
        'My interest in this',
        'I speak at business events, so I would like you to book speakers. I would like it more if you sent them this brief, whoever they are.'
      ),
    ],
    faqs: [
      {
        q: 'How long should a keynote be?',
        a: 'Long enough for one idea and its examples. Many business events use a slot of thirty to forty-five minutes including questions. If you have less time, narrow the subject and keep the questions. If you have more, consider a working session after a shorter talk.',
      },
      {
        q: 'What is the difference between a keynote speaker and a motivational speaker?',
        a: 'A keynote is a place in the programme, and a motivational talk is a style. A keynote sets the central idea of the event. It may be motivating, practical or technical. Decide what you want the audience to do, and the style will usually follow.',
      },
      {
        q: 'Should we see the slides before the event?',
        a: 'Ask for the main point in one sentence and check any facts about your company. Reviewing every slide tends to produce a cautious talk. If the subject is legally sensitive, say so in the brief and agree how it will be reviewed.',
      },
    ],
    takeaways: [
      'A keynote gives the whole room one idea.',
      'Decide what people should do afterwards before you pick a speaker.',
      'Tell the speaker what the audience is tired of hearing.',
      'Watch an unedited recording.',
      'Measure it a week later, not by applause.',
    ],
    cta: {
      heading: 'Planning an event for business owners?',
      text: 'The speaking page lists the subjects, the formats and what to send first.',
      label: 'See the speaking page',
      href: '/speaking',
    },
    sources: [
      {
        title: 'Keynote speaker, and keynote',
        publisher: 'Merriam-Webster Dictionary',
        date: 'read December 2026',
        href: 'https://www.merriam-webster.com/dictionary/keynote%20speaker',
      },
    ],
  },

  {
    slug: 'how-to-start-a-business-podcast-2027',
    tag: 'Podcast',
    title: {
      before: 'How to Start a Business Podcast in 2027: ',
      em: 'Decide Who You Want to Meet',
    },
    plainTitle:
      'How to Start a Business Podcast in 2027: Decide Who You Want to Meet',
    standfirst:
      'Most advice starts with microphones. Start with the people you want to spend an hour with, because in the first year they matter more than the audience.',
    description:
      'How to start a business podcast as a founder: choose the guest before the microphone, plan six episodes, record simply, and make each one useful in text too.',
    ...PUBLISHED,
    readTime: '7 min read',
    image: '/journal/podcast-episode-plan.png',
    related: [
      'podcast-guesting-for-founders-2026',
      'how-to-prepare-for-a-podcast-interview-2026', 'podcast-script-2027', 'podcast-name-ideas-2027'],
    tldr:
      'Start a business podcast if you want regular, honest conversations with people your customers respect. Do not start one for quick leads. Pick one kind of guest and one question you always want answered. Record six episodes before you judge it. Good sound matters more than a studio. Publish the video, then a written page with timestamps, so people who prefer reading or searching can use it too.',
    body: [
      h2('Should a founder start a podcast at all?'),
      p('Yes, if you would enjoy the conversations even if few people listened at first. Early episodes often have a small audience. What you get straight away is an hour with someone you wanted to learn from, and a reason to call them.'),
      p('If you need enquiries this month, do something else. Being a guest on a show that already has listeners is quicker, and the Journal has [a piece on guesting for founders](/blog/podcast-guesting-for-founders-2026). Hosting is slower. It builds a body of work under your own name.'),
      table(
        ['Host your own show if', 'Be a guest instead if'],
        ['You are curious about other people’s work', 'You mainly want to tell your own story'],
        ['You can give it a few hours for every episode', 'You have one free afternoon a month'],
        ['You want to meet a particular kind of person', 'You want to reach an audience that exists already'],
        ['You will still like it at episode ten', 'You need a result by next quarter']
      ),
      h2('What should the show be about?'),
      p('One kind of guest, and one question you never get tired of. “Business and life” is not a subject. “How manufacturers in Gujarat got their first export order” is. A narrow show is easier to describe, easier to pitch to guests and easier to find.'),
      p('Write it as a sentence: “I ask [kind of person] about [the thing they rarely get asked].” If you cannot name ten people who fit, the idea is too narrow or you do not know the field yet. If you can name a thousand, it is too wide.'),
      h2('What makes an episode worth listening to?'),
      p('Detail that only the guest could give. Three published episodes of Curious with Mayank show how much this depends on the subject and the place.'),
      ul(
        'An episode recorded on site at the VRL terminal in Bengaluru has the designer pointing at the wall being discussed, and explaining [how a bus hit the rafters](/podcast/art-of-control) during the work. Nobody would think to say that in a studio.',
        'An architect was asked directly whether [people with small plots need an architect at all](/podcast/architects-blueprint). The blunt question got the most useful answer in the episode.',
        'A psychologist’s simplest example, [a child learning to hold a pencil](/podcast/the-signal-early-signs-in-children), explained early support better than any definition.'
      ),
      p('The pattern is the same each time: a real place, a direct question, a small example. None of these needs a budget. All of them need preparation.'),
      h2('What equipment do you need?'),
      p('A microphone close to each person, a quiet room and headphones to check the sound. People forgive an ordinary picture. They leave when they have to strain to hear. For remote guests, ask each person to use a microphone and to record on their own side if the software allows it.'),
      p('Record two minutes, stop, and listen on a phone speaker. Do this every time, before the real conversation begins. It is the cheapest insurance you can buy.'),
      h2('How do you prepare for each guest?'),
      ol(
        'Read or watch what they have already said, so you do not ask for it again.',
        'Have a fifteen-minute call. Listen for the story they tell when they think the interview has not started.',
        'Write five questions. The third should be the one you are slightly nervous to ask.',
        'Send the subjects, not the full list of questions. Rehearsed answers sound rehearsed.',
        'Agree what is off limits, and whether they will see it before it goes out.'
      ),
      sheet(
        'podcast-episode-plan',
        'One-page podcast episode plan with boxes for the guest, the one question, five prompts, limits, place, clips and the written page',
        'A blank episode plan made for this article. One sheet per guest, filled in before the recording.'
      ),
      h2('What do you do after recording?'),
      p('Publish more than the video. A conversation of thirty minutes contains answers that people search for, and most of them will never press play to find out. Make a page for every episode with a plain title, timestamps, a written summary and the guest’s links.'),
      p('Timestamps are easy to add on YouTube. Its [help page](https://support.google.com/youtube/answer/9884579) says to list the times in the description, starting with 00:00, and that each chapter must be at least ten seconds long. Write chapter names as questions or facts, not “Introduction” and “Discussion”.'),
      p('Then cut one or two short clips where the guest says something complete. If a clip needs explaining, it is the wrong clip.'),
      h2('How often should you publish?'),
      p('As often as you can keep it up for a year. One good conversation a month is better than four rushed ones followed by silence. Record two or three before you publish the first, so one cancelled guest does not break the schedule.'),
      h2('How do you know if it is working?'),
      p('Look at different things at different times. In the first six episodes, ask whether guests say yes, and whether they share the result. After that, ask whether people mention it when they contact you. Add “How did you find me?” to your enquiry form, because a person who listened for a month rarely clicks a link you can track.'),
      table(
        ['When', 'Ask'],
        ['After episode 3', 'Would I listen to this if I did not know the host?'],
        ['After episode 6', 'Are the people I hoped to meet saying yes?'],
        ['After episode 12', 'Has anyone mentioned an episode in a real conversation?'],
        ['Every episode', 'What did I learn that I did not know before?']
      ),
      h2('Who should not start one?'),
      p('Anyone who wants to interview customers in order to sell to them. Guests notice, and they tell others. Also anyone who finds it hard to let another person talk. The host’s main job is to be quiet at the right moment.'),
    ],
    faqs: [
      {
        q: 'How long should a business podcast episode be?',
        a: 'As long as it stays interesting. The three Curious with Mayank episodes with pages on this site run between 26 and 30 minutes. Start around half an hour, and cut whatever you would skip as a listener.',
      },
      {
        q: 'Video or audio only?',
        a: 'Video if the place or the object matters, or if you want short clips. Audio only if recording video would stop you from publishing at all. In both cases, put the sound first.',
      },
      {
        q: 'Should I pay guests or charge them?',
        a: 'Decide on a policy and be open about it. If money changes hands in either direction, tell the audience. A listener who finds out later will doubt every other episode too.',
      },
    ],
    takeaways: [
      'Choose the kind of person before the microphone.',
      'Ask the direct question you are nervous about.',
      'Record a two-minute test every time.',
      'Give every episode a written page with timestamps.',
      'Judge it after six episodes, not after one.',
    ],
    cta: {
      heading: 'Rather be a guest first?',
      text: 'Both shows are open to founders and operators who will be honest about how they built something.',
      label: 'Come on the podcast',
      href: '/podcast#be-guest',
    },
    sources: [
      {
        title: 'Video Chapters',
        publisher: 'YouTube Help',
        date: 'read December 2026',
        href: 'https://support.google.com/youtube/answer/9884579',
      },
    ],
  },

  {
    slug: 'how-to-run-a-branding-workshop-2027',
    tag: 'Brand',
    title: {
      before: 'How to Run a Branding Workshop in 2027: ',
      em: 'A Half-Day Plan for a Small Team',
    },
    plainTitle:
      'How to Run a Branding Workshop in 2027: A Half-Day Plan for a Small Team',
    standfirst:
      'A branding workshop goes wrong when it opens with colours and adjectives. Spend the morning on what customers said, and leave with decisions that somebody has signed.',
    description:
      'A half-day branding workshop plan for a small team: who to invite, the customer homework, five exercises with timings, and the decisions to leave with.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/branding-workshop-agenda.png',
    related: [
      'brand-positioning-2027',
      'what-founders-get-wrong-about-brand-2026', 'what-does-a-brand-consultant-do-2027', 'brand-guidelines-example-2027'],
    tldr:
      'A useful branding workshop for a small team takes about four hours, has four to eight people, and ends with written decisions. Before the day, speak to five customers and bring their exact words. On the day, compare how people describe the company, read what customers said, choose who you serve and what you refuse, write one sentence, and list what must change. Leave logos and colours for later, because those follow from the decisions.',
    body: [
      h2('What should a branding workshop decide?'),
      p('Four things: who you are for, what you want them to say about you, what you will stop doing, and who will make the changes. If the day ends with a wall of sticky notes and no decision, it was a pleasant morning and nothing more.'),
      p('It should not decide the logo. A designer can do much better work after these four answers exist, and much worse work before them.'),
      h2('Who should be in the room?'),
      p('Four to eight people, including the one who can say yes. Bring somebody who speaks to customers every day, somebody who delivers the work, and somebody who handles complaints. The person answering the phone often knows more about your brand than the person approving the brochure.'),
      p('If the founder cannot stay for the whole session, move the date. A decision made without the founder will be made again next week.'),
      h2('What homework comes first?'),
      p('Five customer conversations, held in the two weeks before. Without them, the team will spend four hours discussing its own opinions. Ask each customer the same questions, and write down the exact words. Do not tidy them.'),
      ol(
        'What was going on when you started looking for someone like us?',
        'What else did you consider, including doing nothing?',
        'What made you choose us?',
        'What nearly stopped you?',
        'If a friend asked what we do, what would you say?'
      ),
      p('Include one customer who left or one who said no. They are usually polite, and they will tell you something the others will not. Ask permission to use their words inside the team, and remove names if they prefer.'),
      h2('What is the plan for the day?'),
      p('Five exercises with a break. The timings are a starting plan for about six people. Protect the last one, because that is where most workshops run out of time.'),
      table(
        ['Time', 'Exercise', 'What you should have at the end'],
        ['0:00 to 0:30', 'Everyone writes, alone, what the company does and for whom. Read them all aloud', 'Proof of how different the answers are'],
        ['0:30 to 1:30', 'Read the customers’ words. Mark every phrase that two or more people used', 'A short list in the customers’ language'],
        ['1:30 to 1:45', 'Break', 'Quieter people get a chance to talk'],
        ['1:45 to 2:30', 'Choose the customer you most want more of, and the work you will turn down', 'One line for each, agreed by the decision maker'],
        ['2:30 to 3:15', 'Write the sentence, alone first, then in pairs, then together', 'One sentence, and two that were rejected'],
        ['3:15 to 4:00', 'List what has to change so the sentence is true', 'Five changes, each with a name and a date']
      ),
      sheet(
        'branding-workshop-agenda',
        'Branding workshop agenda sheet with five exercises, their timings and a space to record the decision from each',
        'A blank agenda and decision sheet made for this article. Fill in the last column during the session, in front of everyone.'
      ),
      h2('How do you stop the loudest person deciding?'),
      p('Write before you talk. Give everybody five quiet minutes for each question, then read the answers aloud without names. The most senior person speaks last. This feels slow for the first half hour, and then it saves the day.'),
      p('When two people disagree, ask what a customer said about it. If no customer said anything, note the disagreement as a question to go and ask. You do not have to settle it by volume.'),
      h2('What does a good result look like?'),
      p('An imagined example: a company that services lifts for apartment buildings. In the first exercise, six people write six different answers. Customers, though, keep using one phrase: “they pick up the phone”. The team had never mentioned it, because to them it was normal.'),
      p('Their sentence becomes “The lift company that answers the phone.” Then comes the hard list. Who answers at eleven at night? What happens on a public holiday? The five changes are about staffing and not about design. That is a good workshop.'),
      h2('What happens in the next thirty days?'),
      table(
        ['By', 'Do this'],
        ['Next day', 'Send one page with the decisions, the names and the dates'],
        ['Week 1', 'Change the first line of the home page and the sales introduction'],
        ['Week 2', 'Use the sentence on ten real calls and note what people reply'],
        ['Week 4', 'Meet for thirty minutes. Which of the five changes happened?']
      ),
      h2('Do you need an outside facilitator?'),
      p('It helps when people are related, when the founder has strong views, or when the team has argued about this before. An outsider can ask the obvious question without a history attached. If none of that applies, run it yourself with this plan.'),
      note(
        'My interest in this',
        'Brand building is one of the training programmes I offer, and Distk.in, which I founded, does brand identity work. You can run everything on this page without either.'
      ),
      h2('When is a workshop the wrong thing to do?'),
      p('When you already know the answer and want the team to agree with it. People can tell. Say what you have decided, explain why, and ask what could go wrong. That takes thirty minutes and is more respectful than a pretend discussion.'),
    ],
    faqs: [
      {
        q: 'How long should a branding workshop take?',
        a: 'About four hours is enough for a small team that has done the customer homework. Longer sessions tend to tire people without producing better decisions. If the company has several very different businesses, hold one session for each.',
      },
      {
        q: 'Can a branding workshop be done online?',
        a: 'Yes. Split it into two sessions of about two hours, on different days, and keep the writing time silent with cameras optional. Ask one person to record decisions in a shared document that everybody can see.',
      },
      {
        q: 'What is the difference between a branding and a marketing workshop?',
        a: 'A branding workshop decides what you want to be known for and by whom. A marketing workshop decides how those people will hear about you: channels, budget and calendar. Do the branding one first, or you will plan how to spread a message you have not agreed.',
      },
    ],
    takeaways: [
      'Talk to five customers before you book the room.',
      'Write first, talk second, and let the senior person speak last.',
      'Leave with decisions, names and dates.',
      'Do not discuss logos on the day.',
      'Check after thirty days what really changed.',
    ],
    cta: {
      heading: 'Want someone outside the family to run it?',
      text: 'The brand programme can be run as a working session on your own customers’ words.',
      label: 'See the training programmes',
      href: '/training',
    },
  },

  {
    slug: 'how-to-compare-sales-training-companies-2027',
    tag: 'Sales',
    title: {
      before: 'How to Compare Sales Training Companies in 2027: ',
      em: 'Seven Checks Before You Sign',
    },
    plainTitle:
      'How to Compare Sales Training Companies in 2027: Seven Checks Before You Sign',
    standfirst:
      'Three proposals can look identical: the same modules, the same photographs, the same promises. The differences are in what happens before the session and after it.',
    description:
      'How to compare corporate sales training proposals: seven checks on preparation, practice and follow-up, a scoring sheet, and warning signs to watch for.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/sales-training-scorecard.png',
    related: [
      'trainer-coach-or-consultant-2027',
      'how-to-train-a-sales-team-2026', 'virtual-sales-training-2027'],
    tldr:
      'Compare sales training companies on seven things: what they ask you before quoting, who will actually teach, how much of the day is practice, whether they use your own deals, what your manager gets, what happens after thirty days, and how both sides will judge it. Give each company the same one-page brief so the proposals can be compared. Be wary of anyone who guarantees a sales increase or sends a full agenda before asking a question.',
    body: [
      note(
        'Read this with one eye open',
        'I provide sales training, so I am one of the people you might be comparing. Use the seven checks on me first.'
      ),
      h2('Why are proposals so hard to compare?'),
      p('Because each company answers a different question. You asked for “sales training”, and one heard negotiation, another heard motivation and a third heard CRM. The prices differ because the work differs, and nobody can tell from the cover page.'),
      p('Fix this by sending everyone the same brief. One page is enough: what you sell, who sells it, how many people, where deals get stuck, what you want them to do differently, and your budget range. If you do not yet know where deals get stuck, find that out first. Moving your open deals onto [stages based on what the buyer did](/blog/sales-pipeline-stages-2027) will usually show you.'),
      h2('What are the seven checks?'),
      p('Score each from 0 to 2. Zero means no answer, one means a general answer, two means a specific answer about your company. The total matters less than where the zeros are.'),
      table(
        ['Check', 'Ask this', 'A strong answer sounds like'],
        ['1. Questions first', 'What do you need to know before you quote?', 'They ask about your buyers, your lost deals and your team'],
        ['2. The person', 'Who will be in the room, and can we speak to them?', 'A name and a call, not “one of our experts”'],
        ['3. Practice', 'How much of the time will our people be talking?', 'A clear share of the day, with an example exercise'],
        ['4. Your deals', 'Will you use our real cases?', 'They ask for them in advance and explain how names are protected'],
        ['5. The manager', 'What does our sales manager do afterwards?', 'A simple routine, and time to teach it'],
        ['6. Follow-up', 'What happens after thirty days?', 'A dated check on real calls or real deals'],
        ['7. Judging it', 'How will we both know if it worked?', 'A behaviour you can observe, not only a feedback form']
      ),
      sheet(
        'sales-training-scorecard',
        'Scorecard for comparing three sales training companies on seven checks, scored from zero to two',
        'A blank scorecard made for this article. Two people should score separately and then compare notes.'
      ),
      h2('Why does follow-up matter so much?'),
      p('Because people forget what they do not use. In a well-known study of memory, students who were [tested on a passage remembered more a week later](https://pubmed.ncbi.nlm.nih.gov/16507066/) than those who only read it again. A classroom is not a sales floor, but it is a fair reason to ask any trainer when and how your people will have to recall and use what they heard.'),
      p('A single day with no follow-up can still be worth buying, if your manager is ready to carry it on. If nobody will, spend less on the day and more on the month after it.'),
      h2('What should a proposal contain?'),
      ul(
        'Your problem, restated in their words, so you can see whether they understood.',
        'What people will do differently, written as behaviour you can observe.',
        'The plan for the session, with the time given to practice.',
        'What they need from you, and by when.',
        'The name of the trainer, and what happens if that person is unavailable.',
        'Everything the fee includes: travel, material, follow-up and taxes.',
        'What you may keep, record and reuse inside the company.'
      ),
      h2('What are the warning signs?'),
      table(
        ['What you hear', 'Why to slow down'],
        ['“We guarantee a 30 percent increase in sales”', 'They do not control your price, product or enquiries'],
        ['A full agenda in the first email', 'It was written for somebody else'],
        ['A long list of logos and no one you can call', 'Ask for one conversation with a past client'],
        ['“Our method works in every industry”', 'Ask what they would change for yours'],
        ['A discount if you sign today', 'The problem will still be there on Monday'],
        ['No questions about the manager', 'The learning will have no home after the day ends']
      ),
      h2('How do you test before you commit?'),
      p('Buy a small piece first. Ask for a paid half-day with one team, on one problem, and sit at the back. Watch your people and not the trainer. Are they talking? Are they working on real deals? Is the quietest person taking part?'),
      p('Two weeks later, listen to three calls, with permission to record. If you can hear the one thing that was practised, go ahead with the rest. If you cannot, talk to the trainer about why before you decide.'),
      h2('Is a large training company better than an individual?'),
      p('It depends on the size of the job. For hundreds of people in several cities, you need a company with many trainers and a standard method. For one team with a specific problem, an individual who prepares on your deals may suit you better. In both cases, judge the person who will be in the room.'),
      p('Being local matters less than it used to. In the room is better for practising aloud. Remote is good for short follow-ups. Many teams need one of the first and several of the second.'),
      h2('When should you not hire anyone?'),
      p('When nobody has yet listened to your own calls. Spend a week doing that. You may find the problem is a slow quotation, an unclear price or a product nobody can explain. Two of those are not training problems, and for the third, start with [your own product sheet](/blog/how-to-train-sales-team-on-products-2027).'),
    ],
    faqs: [
      {
        q: 'How much does corporate sales training cost in India?',
        a: 'It varies with the trainer, the group size, travel and preparation, so a single figure would mislead you. Give every company the same brief and ask for the same inclusions. Then compare the cost per person together with what happens after the session.',
      },
      {
        q: 'How many companies should we ask for a proposal?',
        a: 'Three is usually enough to see the differences. More than that takes time from everyone, including you, and the later ones begin to blur. Speak to each one before you ask for anything in writing.',
      },
      {
        q: 'Should we ask for references?',
        a: 'Yes, and ask the reference one useful question: what are people still doing differently today? “Everyone enjoyed it” is pleasant to hear, but it is not an answer to that question. Some trainers must keep client names private, so accept a call without a published testimonial.',
      },
    ],
    takeaways: [
      'Send every company the same one-page brief.',
      'Judge them by the questions they ask you.',
      'Meet the person who will teach.',
      'Pay attention to what happens after thirty days.',
      'Try half a day before you commit to a programme.',
    ],
    cta: {
      heading: 'Put my sales training through the same checks',
      text: 'The page lists who it suits, who it does not, and what I ask for before a session.',
      label: 'See the sales training',
      href: '/training/sales-training',
    },
    sources: [
      {
        title:
          'Test-enhanced learning: taking memory tests improves long-term retention',
        publisher: 'Roediger and Karpicke, Psychological Science (PubMed record)',
        date: '2006',
        href: 'https://pubmed.ncbi.nlm.nih.gov/16507066/',
      },
    ],
  },

  {
    slug: 'how-to-ask-a-client-for-payment-2027',
    tag: 'Sales',
    title: {
      before: 'How to Ask a Client for Payment in 2027: ',
      em: 'Messages to Send, and When the Law Helps',
    },
    plainTitle:
      'How to Ask a Client for Payment in 2027: Messages to Send, and When the Law Helps',
    standfirst:
      'Most late payments are not refusals. Somebody is waiting for a document, an approval or a phone call you have been putting off. Ask early, ask plainly, and know your rights before you need them.',
    description:
      'How to ask a client for payment without spoiling the relationship: messages for each stage, a follow-up ladder, and what Indian law gives small suppliers.',
    ...PUBLISHED,
    readTime: '7 min read',
    image: '/journal/payment-follow-up-ladder.png',
    related: ['sales-pipeline-stages-2027', 'how-to-write-an-sop-2027', 'working-capital-cycle-2027'],
    tldr:
      'Ask for payment before it is due, not after. Send a short message that names the invoice, the amount and the date, and ask one question: is anything stopping this? If the date passes, call the person who approves payments. Move up in small, agreed steps. In India, a registered micro or small supplier also has a legal limit of 45 days and a right to interest.',
    body: [
      note(
        'General information',
        'The legal part of this article describes the position in December 2026 for India. It is not legal or tax advice. Speak to a lawyer or chartered accountant before you act on it.'
      ),
      h2('Why do clients pay late?'),
      p('Find the reason before you choose the tone. A client who has lost the invoice needs a copy. A client who is unhappy with the work needs a conversation. Sending both of them the same stern message gets you nowhere with either.'),
      table(
        ['What is going on', 'How it sounds', 'What to do'],
        ['Paperwork is missing', '“It is with accounts”', 'Ask which document, then send it the same hour'],
        ['Nobody approved it', '“I will check and tell you”', 'Ask for the name of the person who approves'],
        ['They are not happy', 'Silence, or a new complaint', 'Settle the complaint first, in writing'],
        ['They have no money', '“Next week, definitely”', 'Agree part payments with dates'],
        ['It is a habit', '“Everybody waits 90 days”', 'Change the terms before the next order']
      ),
      h2('What should you say before the due date?'),
      p('Send this a week before. It is polite, because nobody is late yet, and it brings out missing paperwork while there is still time to fix it.'),
      note(
        'Message, 7 days before',
        'Hello [name], invoice [number] for [amount] is due on [date]. Do you have everything you need to process it? If a purchase order or delivery proof is missing, tell me today and I will send it.'
      ),
      h2('What should you say after the due date?'),
      p('Be short and stay factual. Do not apologise for asking, and do not write “gentle reminder”. Name the invoice, the number of days and the one thing you need back.'),
      note(
        'Message, 3 days after',
        'Hello [name], invoice [number] for [amount] was due on [date]. Is something holding it up? Please send me the date it will be paid, and I will note it here.'
      ),
      note(
        'Message, 15 days after, following a call',
        'Thank you for speaking to me. As agreed, you will pay [amount] by [date] and the rest by [date]. I will call on [day] to confirm. Until then we will hold the next dispatch.'
      ),
      p('Say the last line only if it is true and your agreement allows it. A warning you do not carry out teaches the client to ignore the next one.'),
      h2('When should you stop writing and call?'),
      p('After one unanswered message. Call the person who approves payments, who is often not the person you sold to. Ask for a date and then stop talking. After the call, write down what was agreed and send it to them, so both sides have the same record.'),
      sheet(
        'payment-follow-up-ladder',
        'Payment follow-up ladder with six steps from seven days before the due date to outside help, with spaces for the owner and the result',
        'A blank follow-up ladder made for this article. Agree the days and the names once, and use it for every client.'
      ),
      h2('What does Indian law give a small supplier?'),
      p('More than many owners know. Under the MSMED Act, a buyer who does not pay a micro or small enterprise within 45 days of accepting the goods or services owes [compound interest at three times the bank rate](https://www.dcmsme.gov.in/publications/LegalFramework.pdf) set by the Reserve Bank, added monthly. Where there is no written agreement about credit, [the limit is 15 days](https://taxguru.in/finance/business/msme-45-day-payment-rule-suppliers-guide-recovering-overdue-dues.html). Agreeing to 90 days on paper does not remove the 45-day limit.'),
      ul(
        'It covers micro and small enterprises with Udyam registration. Medium enterprises are not covered by this rule.',
        'Register before you supply. A later registration [does not reach back](https://desaidiwanji.com/insights/articles/from-protection-to-payment-architecture-the-msmed-amendment-act-2026) to cover earlier supplies.',
        'If you are a trader and not a manufacturer or service provider, take advice first. Most advisers do not treat traders as protected.',
        'The buyer has a tax reason to pay as well. Dues to micro and small enterprises paid after the limit can be deducted only in the year they are paid.'
      ),
      p('New complaints about delayed payment are filed on the [MSME ODR portal](https://odr.msme.gov.in/). The older Samadhaan site now sends new applicants there.'),
      h2('What changed in 2026?'),
      p('Parliament amended the Act in 2026, and it is starting in stages. According to [the ministry’s statement](https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2352404), some sections began on 15 October 2026 and one more on 15 December 2026. The amendment also sets time limits for mediation and arbitration, and allows awards to be recovered in the same way as land revenue dues. Lawyers reported in the autumn that those dispute sections did not yet have a start date, so check the position before you rely on them.'),
      h2('How do you stop it happening again?'),
      p('Settle payment at the time of sale, when everyone is still friendly. Many collection problems begin with a salesperson who mentioned the terms quickly, or did not mention them at all.'),
      ol(
        'Write the due date as a date. “30 days” invites a discussion about when the counting began.',
        'Ask on the first call: who approves payments, on which day, and what do they need to see?',
        'Take an advance for new clients, or bill in stages for long jobs.',
        'Get the delivery or completion signed on the day.',
        'Look at the list of unpaid invoices every week, sorted by age and not by size.'
      ),
      p('Once the steps are fixed, a tool can send the first reminder by itself. Keep a person on everything after that. The article on [automation tools](/blog/business-automation-tools-2027) explains how to decide what a machine should send.'),
      h2('When should you not push?'),
      p('When the client has a fair complaint about the work. Fix that first, because every reminder makes it worse. And if a good client of many years is going through a hard month, ask what they can pay and when. A written plan with small amounts is worth more than a large promise.'),
    ],
    faqs: [
      {
        q: 'How do you ask for payment politely?',
        a: 'Name the invoice, the amount and the due date, then ask whether anything is stopping it. That is polite because it is clear and gives the client an easy way to answer. Long apologies make the message harder to read and easier to leave for later.',
      },
      {
        q: 'Can I ask for payment on WhatsApp?',
        a: 'Yes, if that is where you normally talk. Attach the invoice and keep the message short. Send anything important, such as an agreed payment plan or a formal notice, by email as well, so there is a record both companies can find.',
      },
      {
        q: 'Should I stop work if a client has not paid?',
        a: 'Check your agreement first. If it lets you pause, say so in writing with a date, and give the client a chance to pay before it. Stopping without warning can turn a late payment into a dispute about your own delivery.',
      },
    ],
    takeaways: [
      'Write a week before the due date, not a week after.',
      'Find the reason before you choose the tone.',
      'After one unanswered message, call the person who approves.',
      'Register on Udyam before you supply, if you qualify.',
      'Agree how payment works while you are still selling.',
    ],
    cta: CTA_SALES,
    sources: [
      {
        title: 'Delayed Payments to Micro and Small Enterprises under the MSMED Act, 2006',
        publisher: 'Development Commissioner (MSME), Government of India',
        date: 'read December 2026',
        href: 'https://www.dcmsme.gov.in/publications/LegalFramework.pdf',
      },
      {
        title: 'Press release on the MSMED (Amendment) Act, 2026',
        publisher: 'Ministry of MSME, Press Information Bureau',
        date: 'December 2026',
        href: 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2352404',
      },
      {
        title: 'MSME 45-Day Payment Rule: A Supplier’s Guide to Recovering Overdue Dues',
        publisher: 'TaxGuru',
        date: '2026',
        href: 'https://taxguru.in/finance/business/msme-45-day-payment-rule-suppliers-guide-recovering-overdue-dues.html',
      },
      {
        title: 'From Protection to Payment Architecture: The MSMED (Amendment) Act, 2026',
        publisher: 'Desai & Diwanji',
        date: '2026',
        href: 'https://desaidiwanji.com/insights/articles/from-protection-to-payment-architecture-the-msmed-amendment-act-2026',
      },
      {
        title: 'MSME ODR Portal, and the notice on MSME Samadhaan',
        publisher: 'Ministry of MSME',
        date: 'read December 2026',
        href: 'https://samadhaan.msme.gov.in/MyMsme/MSEFC/MSEFC_Welcome.aspx',
      },
    ],
  },

  {
    slug: 'how-to-write-an-sop-2027',
    tag: 'Automation',
    title: {
      before: 'How to Write an SOP in 2027: ',
      em: 'One Page That People Will Use',
    },
    plainTitle: 'How to Write an SOP in 2027: One Page That People Will Use',
    standfirst:
      'If the same question reaches you every week, the answer is not written down. An SOP is that answer, on one page, in the words of the person who does the job.',
    description:
      'How to write an SOP for a small business: a one-page format, a filled example, the test that shows it works, and how to stop it going out of date.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/one-page-sop.png',
    related: ['why-business-automation-fails-2026', 'ai-policy-for-small-teams-2027', 'how-to-handle-angry-customers-2027', 'root-cause-analysis-example-2027'],
    tldr:
      'To write an SOP, watch somebody do the job, write down each step in order, and note what to do when something goes wrong. Keep it to one page: when to use it, who does it, the steps, the limits and who to call. Then give it to a person who has never done the job. Wherever they stop to ask a question, the SOP needs another line.',
    body: [
      h2('What is an SOP?'),
      p('SOP stands for standard operating procedure. It is a written way of doing a job, so the result does not depend on who is working that day. A recipe is an SOP. So is the card near a machine that says which switch to turn off first.'),
      h2('Which job should you write first?'),
      p('Start with the question you answer most often. For one week, make a mark each time somebody asks you how to do something. The job with the most marks goes first. Do not begin with the most important process in the company, because it will take a month and you will give up.'),
      p('A good first job happens every week, takes less than an hour, and causes trouble when the usual person is on leave.'),
      h2('What should an SOP include?'),
      table(
        ['Part', 'What to write', 'Keep it to'],
        ['When', 'What starts this job', 'One line'],
        ['Who', 'The role that does it, and who covers on leave', 'Two names or roles'],
        ['Before you start', 'What must be ready: files, keys, access, material', 'A short list'],
        ['Steps', 'One action in each line, starting with a verb', 'Ten or fewer'],
        ['If something goes wrong', 'The two or three usual problems and what to do', 'One line each'],
        ['Limits', 'What this person may decide, and when to ask', 'One or two lines'],
        ['Done means', 'How anybody can see it is finished', 'One line'],
        ['Owner and date', 'Who keeps it correct, and when it was last checked', 'One line']
      ),
      p('Leave out the purpose statement, the definitions and the history, unless a customer or a regulator asks for them. Nobody reads three paragraphs of introduction while a customer is waiting.'),
      sheet(
        'one-page-sop',
        'Blank one-page SOP with spaces for when, who, preparation, steps, problems, limits, what done means, and owner',
        'A blank one-page SOP made for this article. If the steps do not fit, it is probably two jobs.'
      ),
      h2('What does a finished one look like?'),
      p('This is an imagined example from a company that sells and installs water purifiers. The job is taking a service complaint on the phone.'),
      table(
        ['Part', 'Example'],
        ['When', 'A customer calls or messages about a machine that is not working'],
        ['Who', 'Front desk. The stores assistant covers on leave'],
        ['Before you start', 'Service calendar open, customer list open'],
        ['Steps', '1. Ask for the phone number and find the record. 2. Ask what the machine is doing. 3. Ask since when. 4. Repeat it back. 5. Offer the next two free slots. 6. Book one. 7. Send the time and the technician’s name by message'],
        ['If something goes wrong', 'No record found: take the address and a photo of the label. Water is leaking: tell them to close the inlet tap, then call the service head'],
        ['Limits', 'Can book any free slot. Cannot promise a free repair'],
        ['Done means', 'The visit is in the calendar and the customer has a message'],
        ['Owner and date', 'Service head, checked every three months']
      ),
      p('The most useful lines are the leaking tap and the free repair. They came from things that go wrong. You will not get those from an online template. You get them by asking the person who does the job, “What was the worst call you had this month?”'),
      h2('How do you write it without losing a week?'),
      ol(
        'Watch the job done once. Do not interrupt, just note each action.',
        'Record it, if that is easier. Ask the person to say aloud what they are doing. Leave out customer details.',
        'Turn the notes into steps. An AI tool can do the first draft, but it will also fill gaps with steps that sound right. Check every line against what you saw.',
        'Read it back to the person who does it. They will correct at least one thing.',
        'Give it to someone new, and watch in silence.'
      ),
      p('If you use an AI tool, follow your own [rules on what may be pasted into it](/blog/ai-policy-for-small-teams-2027). Recordings of real calls contain real names and numbers.'),
      h2('How do you know the SOP works?'),
      p('Somebody who has never done the job can finish it without asking you. That is the whole test. Every question they ask is a missing line, and every step they skip is probably one you do not need.'),
      h2('How do you get people to use it?'),
      p('Put it where the work happens: beside the machine, pinned in the group, or linked in the order form. When someone asks you a question it answers, send the page and not the answer. If the page does not cover it, fix the page while you are both looking at it.'),
      p('It also matters who writes it. People follow a page that has their own words in it. They work around one that was written about them.'),
      h2('How do you keep it up to date?'),
      p('Give every SOP one owner and one date. Check it when something goes wrong, when a tool or price changes, and otherwise every six months. Delete the ones nobody has opened. Ten correct pages are better than sixty that people have learned not to trust.'),
      h2('When should you not write an SOP?'),
      p('When the job needs judgement each time, such as handling an upset client or designing something new. Write a short checklist of what must not be missed, and leave the rest to the person. Also wait if the job itself is about to change. Fix the process first, then write it down. If you hope to automate it later, [an agreed process](/blog/why-business-automation-fails-2026) is where that starts too.'),
    ],
    faqs: [
      {
        q: 'What is the format of an SOP?',
        a: 'For a small business, one page with eight parts is enough: when it applies, who does it, what to prepare, the steps, common problems, limits, how you know it is done, and the owner with a date. Regulated work may need more, so follow the format your regulator or customer gives you.',
      },
      {
        q: 'Should an SOP be in English?',
        a: 'It should be in the language the team uses while working. A page in simple Hindi, Kannada or Gujarati that people follow is better than an English one they do not. Photos help in any language, especially for machines and packing.',
      },
      {
        q: 'What is the difference between an SOP and a checklist?',
        a: 'An SOP explains how to do a job to somebody who may not know it. A checklist reminds somebody who already knows it what must not be missed. Many small jobs need only the checklist once the team is experienced.',
      },
    ],
    takeaways: [
      'Write the answer you give most often, first.',
      'Keep it to one page and ten steps.',
      'Include what goes wrong and what the person may decide.',
      'Test it on somebody who has never done the job.',
      'Give it one owner and one date.',
    ],
    cta: {
      heading: 'Written it down, and wondering what to automate?',
      text: 'The automation programme starts with the process your team really follows, not with a tool.',
      label: 'See the training programmes',
      href: '/training',
    },
  },

  {
    slug: 'sales-interview-questions-2027',
    tag: 'Sales',
    title: {
      before: 'Sales Interview Questions in 2027: ',
      em: 'What to Ask When You Hire',
    },
    plainTitle: 'Sales Interview Questions in 2027: What to Ask When You Hire',
    standfirst:
      'Good salespeople interview well. So do some people who cannot sell. Ask everyone the same questions, give them something to do, and score it before you discuss it.',
    description:
      'Sales interview questions for founders who are hiring: eight questions with what to listen for, a short work test, a score sheet, and reference calls.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/sales-interview-scorecard.png',
    related: ['how-to-train-a-sales-team-2026', 'sales-incentive-plan-2027', 'employee-onboarding-checklist-2027', 'how-to-write-a-job-description-2027'],
    tldr:
      'Ask every candidate the same questions, in the same order, and score each answer before you talk to the other interviewers. Ask about things they have done, such as a deal they lost, not what they would do. Add a short task: let them sell you something they know, then give one piece of feedback and watch what changes. Before all this, write down what the person will sell, to whom, and with what support.',
    body: [
      h2('What should you settle before the interview?'),
      p('The job. Many sales hires fail because nobody defined it, and the new person was expected to work it out. Write one page before you write an advertisement.'),
      ul(
        'What will they sell, and to whom?',
        'Will enquiries come to them, or must they find their own?',
        'How long does a sale usually take?',
        'What will they have on the first day: price list, product sheet, samples, a list of accounts?',
        'What should be true after 30, 60 and 90 days?'
      ),
      p('If the founder has made every sale so far, write down how those sales happened. A new person cannot repeat something that exists only in your head.'),
      h2('Why ask everyone the same questions?'),
      p('Because it lets you compare people and not moods. Research supports this. A large review of hiring methods found that [structured interviews had the highest average validity](https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader) of the methods it compared, meaning they were the most closely related to how people later performed. Interviews without a structure did worse. The same authors point out that results vary between jobs, so treat it as a better guide and not a certainty.'),
      h2('Which questions should you ask?'),
      table(
        ['Ask', 'Listen for', 'Be careful if'],
        ['Tell me about a deal you lost. What happened?', 'A clear reason, and something they changed', 'It was always the price or the company'],
        ['Walk me through your last sale, from first contact to payment', 'Steps, dates and other people involved', 'It jumps from “I met them” to “they signed”'],
        ['Who was the customer, and what were they worried about?', 'The buyer’s words', 'Only product features'],
        ['How did you plan last week?', 'A routine they can describe', '“I am very hard working”'],
        ['What did you sell, against what target, over what period?', 'A number with its context, including the bad months', 'Only the best month'],
        ['Tell me about a customer who paid late', 'They stayed involved after the sale', '“That was accounts”'],
        ['When did you tell a customer not to buy?', 'An honest example', 'They have never thought of it'],
        ['What do you want to know about us?', 'Questions on customers, product and support', 'Only salary and leave']
      ),
      p('After each answer, ask “What happened next?” and then “What did you do yourself?” Those two follow-ups will tell you more than another ten questions.'),
      h2('How do you test someone who interviews well?'),
      p('Ask them to do a small part of the job. Twenty minutes is enough. Tell them about it in advance so that nerves are not what you are testing.'),
      ol(
        'Ask them to sell you something they already know well, perhaps from their last job. You play a customer who is interested but busy.',
        'Count the questions they ask before they start to explain.',
        'Give one piece of feedback. For example: “You told me the price before I asked. Try it again and find out first what I use today.”',
        'Let them try once more, and watch what changes.'
      ),
      p('The second try matters most. You will be coaching this person for years. Someone who listens and adjusts in five minutes is a safer choice than a polished person who repeats the same pitch.'),
      p('Do not ask candidates to do real work for free, such as calling your actual leads or writing your sales plan. If the task takes longer than an hour, pay for it.'),
      sheet(
        'sales-interview-scorecard',
        'Sales interview scorecard with seven things to score from zero to two for three candidates',
        'A blank score sheet made for this article. Each interviewer fills in their own before anybody speaks.'
      ),
      h2('How do you score the answers?'),
      p('Use 0, 1 and 2. Zero means no answer or a vague one. One means a general answer. Two means a real example with details. Score straight after each interview, before you talk to the others, because the first opinion spoken in the room has a way of becoming everyone’s.'),
      h2('What should you ask a reference?'),
      p('Ask the candidate for a former manager and, if possible, a former customer, with their permission. Do not contact their present employer without asking. Keep to three questions:'),
      ul(
        'What did they do without being told?',
        'What kind of support did they need?',
        'In which kind of sales job would you hire them again?'
      ),
      p('The last one is easy to answer honestly, because it does not ask anyone to criticise.'),
      h2('Should you hire from your own industry?'),
      p('Only if the knowledge takes years to learn. Industry people bring contacts, and also habits and sometimes promises to old customers. Somebody from outside who asks good questions can learn most products in weeks, if you have [a way to teach them](/blog/how-to-train-sales-team-on-products-2027). Look for the kind of selling and not the kind of product: long or short sales, new customers or existing ones, one buyer or five.'),
      h2('When should you not hire a salesperson yet?'),
      p('When you have not sold it yourself. A salesperson can repeat and improve a sale. They can rarely discover for you who the customer is. If ten people have not bought from you directly, spend another month selling. You will also interview better afterwards, because you will know what a good answer sounds like.'),
    ],
    faqs: [
      {
        q: 'What are the most useful questions in a sales interview?',
        a: 'Ask about a deal they lost, their last sale from start to payment, and how they planned last week. Each asks for something that happened, so it is hard to answer with a slogan. Follow every answer with “What did you do yourself?”',
      },
      {
        q: 'How many interview rounds does a sales hire need?',
        a: 'Two are usually enough for a small company: one for the questions, and one for the work test and meeting the team. More rounds lose good candidates, who often have other offers. Decide within a few days of the last one.',
      },
      {
        q: 'What if I have no experience of sales myself?',
        a: 'Then rely more on the work test. You know what it is like to be a customer, so play one. Ask yourself whether you felt understood, whether you were rushed, and whether you would take a second call from this person.',
      },
    ],
    takeaways: [
      'Define the job on one page before you advertise.',
      'Same questions, same order, for everybody.',
      'Ask what they did, not what they would do.',
      'Give feedback in the work test and watch the second try.',
      'Score before you discuss.',
    ],
    cta: CTA_SALES,
    sources: [
      {
        title:
          'Revisiting the design of selection systems in light of new findings regarding the validity of widely used predictors',
        publisher: 'Sackett, Zhang, Berry and Lievens, Industrial and Organizational Psychology',
        date: '2023',
        href: 'https://www.cambridge.org/core/product/A20984B138319E3D432E643978BF026D/core-reader',
      },
    ],
  },

  {
    slug: 'sales-kpis-for-small-teams-2027',
    tag: 'Sales',
    title: {
      before: 'Sales KPIs for a Small Team in 2027: ',
      em: 'Six Numbers and What Each One Tells You',
    },
    plainTitle:
      'Sales KPIs for a Small Team in 2027: Six Numbers and What Each One Tells You',
    standfirst:
      'A sales report with twenty numbers is usually read by nobody. Six are enough for a small team, as long as each one leads to a decision.',
    description:
      'Six sales KPIs for a small team, with how to count each one, a worked example, what to do when a number moves, and which popular numbers you can ignore.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/weekly-sales-numbers.png',
    related: ['sales-pipeline-stages-2027', 'sales-incentive-plan-2027', 'lead-qualification-2027', 'sales-forecasting-methods-2027', 'excel-dashboard-for-sales-2027'],
    tldr:
      'A small sales team can run on six numbers: new enquiries, time to first reply, real conversations, quotations sent, orders won, and money collected. Count them the same way every week and look at the steps between them. The step where most people drop out is where to work first. Do not track a number unless you know what you would do differently when it changes.',
    body: [
      h2('What is a sales KPI?'),
      p('A key performance indicator is a number you watch because it helps you decide something. That second part is often forgotten. “Calls made” is a number. It becomes useful only when you know what you will do if it falls.'),
      h2('Which six numbers should a small team track?'),
      table(
        ['Number', 'How to count it', 'What it tells you'],
        ['New enquiries', 'People who asked about buying this week. Not likes, not visitors', 'Whether enough people know you'],
        ['Time to first reply', 'From the enquiry to a reply by a person. Use the middle value, not the average', 'Whether you are losing people before you begin'],
        ['Real conversations', 'The buyer told you their problem', 'Whether enquiries are the right kind'],
        ['Quotations sent', 'Written, with a price and a date', 'Whether conversations lead somewhere'],
        ['Orders won', 'Order confirmed, or advance received', 'Whether your offer fits'],
        ['Money collected', 'In the bank this week', 'Whether the sales were real']
      ),
      p('Write the definitions down and keep them. If one person counts a phone call as a conversation and another counts only meetings, you are comparing two different things. The same rule applies to [pipeline stages](/blog/sales-pipeline-stages-2027): define them by what the buyer did.'),
      h2('How do you read the numbers?'),
      p('Look at the gaps between them. Here is an imagined month for a company that sells office furniture.'),
      table(
        ['Step', 'Count', 'Share of the step before'],
        ['Enquiries', '60', ''],
        ['Conversations', '30', '1 in 2'],
        ['Quotations', '15', '1 in 2'],
        ['Orders', '5', '1 in 3']
      ),
      p('The owner wants two more orders a month. At the present rate, one order needs twelve enquiries, so two more would need about 24 extra enquiries. That is an advertising budget. The other way is to win seven of the 15 quotations and not five. That may need nothing more than a phone call two days after each quotation.'),
      p('Neither answer is always right. But without the table, most teams choose more enquiries every time, because it is the only answer that does not involve looking at their own work.'),
      sheet(
        'weekly-sales-numbers',
        'Weekly sales numbers sheet with six rows, four weeks and a column for the decision taken',
        'A blank weekly sheet made for this article. The last column matters most. If it stays empty for a month, stop tracking that number.'
      ),
      h2('What do you do when a number moves?'),
      table(
        ['If this happens', 'Look here first'],
        ['Enquiries fall', 'Did an advertisement stop, a season end, or a form break? Send a test enquiry yourself'],
        ['First reply gets slower', 'Who covers evenings, Sundays and leave?'],
        ['Many enquiries, few conversations', 'Are the wrong people asking? Read ten of them'],
        ['Many conversations, few quotations', 'Is the quotation hard to prepare, or is nobody asking for the next step?'],
        ['Many quotations, few orders', 'Call five people who did not buy and ask why'],
        ['Orders up, money flat', 'Look at credit terms and [how you follow up payments](/blog/how-to-ask-a-client-for-payment-2027)']
      ),
      p('Do not react to one week. In a small team, a festival or one large order can move everything. Wait until you see the same direction for three or four weeks, unless something has clearly broken.'),
      h2('Which numbers can you ignore?'),
      ul(
        'Calls per day, for people who already sell well. It rewards short calls. It can help a beginner build a habit in the first month.',
        'Total value of the pipeline. It grows when nobody closes old deals.',
        'Average deal size, if you have ten deals. One large order makes it meaningless.',
        'A single win rate for the whole company, if new customers and old ones are mixed. Separate them.'
      ),
      h2('Should you set a target for each number?'),
      p('Set a target for the result, and watch the others. When a number becomes a target, people find a way to reach it. Ask for twenty quotations a week and you will get twenty quotations, some of them to people who never asked. If you link pay to any of these, read about [incentive plans](/blog/sales-incentive-plan-2027) first.'),
      h2('How do you use them in a weekly meeting?'),
      p('Keep it to twenty minutes. Put the sheet on the screen, and ask which gap is the worst this week and what one thing you will try. Do not read the numbers aloud person by person. If someone is struggling, talk to them alone.'),
      h2('Who should not start with KPIs?'),
      p('A founder with fewer than about five open deals. You do not need a sheet, you need to call those five people. Start counting when you can no longer hold every deal in your head, or when a second person begins to sell.'),
    ],
    faqs: [
      {
        q: 'What is the most important sales KPI?',
        a: 'For most small businesses it is money collected, because it is the only one that proves the sale was real. It tells you late, though. Watch time to first reply and quotations as well, since those are things you can improve this week.',
      },
      {
        q: 'Do we need software to track sales KPIs?',
        a: 'No. Six numbers a week fit in a shared spreadsheet. Move to a CRM when more than two or three people sell, or when follow-ups are being missed. The definitions you agreed on paper will make that change easier.',
      },
      {
        q: 'What is a good conversion rate?',
        a: 'It depends on your price, your product and where enquiries come from, so other people’s figures are a poor guide. Compare yourself with your own last three months. If you must compare people, make sure they receive the same kind of enquiry.',
      },
    ],
    takeaways: [
      'Six numbers are enough for a small team.',
      'Write down how each one is counted.',
      'Work on the step where most people drop out.',
      'Act on a trend, not on one week.',
      'Drop any number that never changes a decision.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'how-to-handle-sales-objections-2027',
    tag: 'Sales',
    title: {
      before: 'How to Handle Sales Objections in 2027: ',
      em: 'Find the Worry Behind the No',
    },
    plainTitle:
      'How to Handle Sales Objections in 2027: Find the Worry Behind the No',
    standfirst:
      'A clever reply can win the argument and lose the sale. Most objections are a worry the buyer has not said aloud, so the useful skill is asking and not answering.',
    description:
      'How to handle sales objections: a four-step method, what “too expensive” and “let me think” can mean, sample questions to ask, and when to accept the no.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/objection-sheet.png',
    related: ['how-to-train-a-sales-team-2026', 'brand-positioning-2027', 'how-to-write-a-quotation-2027', 'sales-script-2027'],
    tldr:
      'To handle a sales objection, do four things in order: stop and let the buyer finish, ask one question to find the real worry, answer only that worry with proof, and check whether it is settled. “Too expensive” can mean five different things, so a discount is often the answer to a question nobody asked. If the worry is real and you cannot fix it, say so.',
    body: [
      h2('What is an objection, really?'),
      p('It is a risk the buyer sees and you do not. They may have been let down by somebody like you before. They may have to explain this purchase to a partner. They may have no money until March. The words you hear, usually about price or time, are the polite version.'),
      p('An objection is also a good sign. People who are not interested rarely argue. They say “send me the details” and disappear.'),
      h2('What are the four steps?'),
      ol(
        'Stop. Let them finish, then wait for two more seconds. The second sentence is often the true one.',
        'Ask. One short question, with real curiosity: “What makes you say that?”',
        'Answer. Only the worry they named, with something they can check.',
        'Check. “Does that settle it, or is there something else?” Then be quiet again.'
      ),
      p('Most people skip the second step. They hear “expensive” and start defending the price, and the buyer learns that their real worry was not heard.'),
      h2('What does “it is too expensive” mean?'),
      p('At least five things. Each needs a different answer, and only one of them is a lower price.'),
      table(
        ['What they mean', 'How to find out', 'What may help'],
        ['More than I expected', '“What did you have in mind?”', 'Explain what is included, and what others leave out'],
        ['Another quotation is lower', '“May I see what theirs includes?”', 'Compare line by line, honestly'],
        ['I am not sure it will work', '“If the price were the same, would you go ahead?”', 'Proof: a trial, a visit, a customer to call'],
        ['I cannot pay it at once', '“Is it the total, or the timing?”', 'Payment in stages'],
        ['I do not have it', '“Is there a budget for this at all?”', 'A smaller job, or a later date']
      ),
      p('Ask before you discount. A quick discount tells the buyer that the first price was not serious, and they will remember it at the next order.'),
      h2('What about “let me think about it”?'),
      p('Agree with them, then ask what they will be thinking about. “Of course. So that I send you the right thing, what is the part you are least sure of?” If they can name it, talk about it now. If they cannot, they may be trying to say no politely, so make it easy for them.'),
      note(
        'Words you can use',
        '“It is fine if this is not for you. If it is a no, tell me and I will stop calling. If it is a maybe, tell me what would make it a yes.”'
      ),
      p('Then fix a day for the next call while you are still talking. “I will call you” is how warm deals go cold.'),
      h2('What do you say to “we already have someone”?'),
      p('Do not criticise the other supplier. The buyer chose them, so you would be criticising the buyer. Ask: “What do they do well? And if you could change one thing, what would it be?” If the answer is “nothing”, thank them and ask if you may call in six months. Loyal customers are the kind you want one day.'),
      h2('How do you answer with proof?'),
      p('Offer something the buyer can check without trusting you. A visit to a site you finished three years ago is strong proof. So is a phone number of a customer who has agreed to be called, a small paid trial, or a clear sentence in the contract. “Trust me” is not proof, and neither is “we are the market leader”.'),
      p('If you do not know an answer, say so and give a time: “I will find out and message you by four.” Then do it by three.'),
      h2('How does a team get better at this?'),
      p('Collect objections before you practise answers. For two weeks, ask everybody to write down the exact words customers use. You will probably find that a small number of them come up again and again. Take the most common one and practise only that, in pairs, for fifteen minutes.'),
      sheet(
        'objection-sheet',
        'Objection sheet with columns for the customer’s exact words, the worry behind them, the question to ask and the proof to offer',
        'A blank objection sheet made for this article. Fill in the first column with real words, not what you think customers say.'
      ),
      p('Watch for an objection that never goes away. If every second buyer asks about delivery, that is not a sales problem. Fix the delivery, or put the answer on the first page of the quotation.'),
      h2('When should you accept the no?'),
      p('When the worry is true. If the product does not fit, or the buyer cannot afford it, pushing will get you an unhappy customer or a late payment. Say, “I think you are right, this is not the one for you,” and suggest what might suit them. People remember that for a long time.'),
      p('Accept it too when you have asked twice and the answer is the same. Asking a third time is no longer curiosity. It is pressure.'),
    ],
    faqs: [
      {
        q: 'What are the most common sales objections?',
        a: 'Price, timing, trust, needing to ask someone else, and already having a supplier. They sound the same in most industries, but the worry behind them is different each time. Write down your own customers’ words for two weeks before you use anyone’s list.',
      },
      {
        q: 'Should I bring up an objection before the customer does?',
        a: 'Yes, if nearly everyone raises it. “People usually ask why we take longer than others. Here is the reason.” It shows you are not hiding it. Do not do this with a rare worry, or you will give the buyer a new one.',
      },
      {
        q: 'How do I handle objections on WhatsApp?',
        a: 'Use the message to arrange a call. Tone is lost in text, and a typed explanation of price can look like an argument. Try: “Good question, and it depends on two things. Can I call you for five minutes at four?”',
      },
    ],
    takeaways: [
      'An objection is a worry said politely.',
      'Ask one question before you answer anything.',
      '“Expensive” has at least five meanings.',
      'Offer proof the buyer can check without trusting you.',
      'If the worry is true, accept the no.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'sales-incentive-plan-2027',
    tag: 'Sales',
    title: {
      before: 'Sales Incentive Plan in 2027: ',
      em: 'How to Design One That Does Not Backfire',
    },
    plainTitle:
      'Sales Incentive Plan in 2027: How to Design One That Does Not Backfire',
    standfirst:
      'People will do what the plan pays for, including the parts you did not mean. Before you announce it, sit down and try to cheat it yourself.',
    description:
      'How to design a sales incentive plan for a small team: what to pay for, a worked example on discounts, a one-page format, and how to test it for loopholes.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/incentive-plan-test.png',
    related: ['sales-kpis-for-small-teams-2027', 'sales-interview-questions-2027', 'how-to-calculate-profit-margin-2027'],
    tldr:
      'A good sales incentive plan fits on one page, pays for one or two results the salesperson can control, and pays soon after the money arrives. Base it on margin or collected payment, not only on order value, or people will discount to win. Keep the fixed salary enough to live on. Before launch, work out three past months under the new rules and look for ways to cheat it.',
    body: [
      h2('What is a sales incentive plan for?'),
      p('To make one or two results clearly worth more effort. It cannot repair a weak product, a missing process or a poor manager. If your team does not know what to do on Monday morning, paying them more to do it will not help.'),
      h2('What should you pay for?'),
      p('Pay for the result closest to what the business needs, provided the salesperson can influence it. Each choice has a side effect, so choose the one you can live with.'),
      table(
        ['You pay on', 'It encourages', 'The side effect'],
        ['Order value', 'Bigger orders', 'Discounts, and promises that delivery cannot keep'],
        ['Gross margin', 'Holding the price', 'You must show the team the margin'],
        ['Payment collected', 'Careful choice of customer, and follow-up', 'The reward comes later, so it feels weaker'],
        ['New customers', 'Hunting for new business', 'Existing customers feel forgotten'],
        ['Number of calls or visits', 'Activity', 'Activity for its own sake']
      ),
      p('For many small companies, a share of the margin, paid when the customer pays, is a sensible place to start. It puts the salesperson and the owner on the same side of a discount.'),
      h2('Why does paying on order value cause discounts?'),
      p('Because the discount costs the company far more than it costs the salesperson. Here is an imagined order of ₹10 lakh, where the goods cost ₹8 lakh.'),
      table(
        ['', 'Full price', 'After a 10% discount'],
        ['Order value', '₹10,00,000', '₹9,00,000'],
        ['Cost of goods', '₹8,00,000', '₹8,00,000'],
        ['Margin', '₹2,00,000', '₹1,00,000'],
        ['Incentive at 2% of order value', '₹20,000', '₹18,000'],
        ['Incentive at 10% of margin', '₹20,000', '₹10,000']
      ),
      p('The discount halves the company’s margin. Under the first plan, the salesperson loses only a tenth of the incentive, so giving the discount is a reasonable decision for them. Under the second plan, both lose half. No lecture about discounts will work as well as that last line.'),
      h2('How large should the variable part be?'),
      p('Large enough to notice and small enough to live without. If rent depends on this month’s order, people will push a customer who is not ready, and you will meet that customer again as a complaint. The longer your sale takes, and the more people it involves, the larger the fixed part should be.'),
      p('Work out the total cost before you announce it. What do you pay if everyone reaches the target? What if one person doubles it? If the second answer frightens you, change the plan now. Do not put a limit on it after somebody has succeeded.'),
      h2('What should the plan say?'),
      p('One page, in the language your team speaks. A new person should be able to work out their own incentive with a calculator.'),
      ul(
        'What is paid, on what result, and at what rate.',
        'When it is earned, and on which date it is paid.',
        'What happens if the customer cancels, returns goods or does not pay.',
        'How it is shared when two people worked on the sale.',
        'What happens to pending incentives when someone leaves.',
        'How long the plan will run, and how much notice you will give before a change.'
      ),
      p('Pay, deductions and dues on leaving are also matters of employment law. Ask your accountant or labour consultant to read the page before you publish it.'),
      h2('How do you test it before launch?'),
      p('Try to break it. Take the last three months of real sales and work out what each person would have earned. Then ask the questions below, together with a salesperson you trust.'),
      sheet(
        'incentive-plan-test',
        'Incentive plan test with seven questions about loopholes, cost, clarity and fairness, and spaces to write the answer and the change',
        'A blank test sheet made for this article. Fill it in with somebody who will be paid under the plan.'
      ),
      h2('Should you reward the team or the individual?'),
      p('It depends on how the sale is made. If one person finds, sells and closes alone, reward that person. If a quotation needs a designer, a site visit and a coordinator, an individual prize will make people hide information from one another. In that case use a team pool, or a small individual part on top of a shared one.'),
      p('Do not forget those who support the sale. The person who sends the quotation at nine in the evening notices who got the bonus.'),
      h2('What can you use besides money?'),
      p('Better territory, training, a say in the product, a proper thank you in front of others. These work alongside fair pay, never as a replacement for it. A trophy given to someone who has waited two months for an incentive will be remembered for the wrong reason.'),
      h2('How often should you change the plan?'),
      p('Once a year at most, with notice. Every change tells people that the rules may move once they begin to win. If you made a mistake that hurts the company, admit it, pay what was earned under the old rules, and explain the new ones.'),
      h2('Who should not start an incentive plan?'),
      p('A company that cannot yet count its sales the same way every month. You will spend the time arguing about the figures. First agree [the six numbers](/blog/sales-kpis-for-small-teams-2027) and when a sale counts as a sale. Then attach money to one of them.'),
    ],
    faqs: [
      {
        q: 'What is a good commission percentage for sales?',
        a: 'There is no single figure, because margins differ so much. Work backwards. Decide what you can afford to pay if the target is met, divide it by the expected margin, and check that the result is large enough for the salesperson to care about.',
      },
      {
        q: 'Should incentives be paid monthly or quarterly?',
        a: 'Pay as close to the result as you can. Monthly suits short sales. For sales that take several months, pay part when the order is confirmed and part when the customer pays. Whatever you choose, never pay late.',
      },
      {
        q: 'What is the difference between an incentive and a commission?',
        a: 'A commission is usually a fixed share of each sale. An incentive is wider: it can be a bonus for reaching a target, a reward for new customers or a shared team pool. Many companies use both words for the same thing, so define yours in the plan.',
      },
    ],
    takeaways: [
      'Pay for one or two results a person can control.',
      'Link it to margin or collected money, and discounts will fall.',
      'Keep the plan to one page anyone can calculate.',
      'Try to cheat it before your team does.',
      'Pay on time, and do not change the rules when somebody wins.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'how-to-manage-distributors-2027',
    tag: 'Sales',
    title: {
      before: 'How to Manage Distributors in 2027: ',
      em: 'Start With Whether They Earn Enough',
    },
    plainTitle:
      'How to Manage Distributors in 2027: Start With Whether They Earn Enough',
    standfirst:
      'Manufacturers often ask why a distributor has gone quiet. The better question is what that distributor earned from you last month, after paying for the van, the stock and the credit.',
    description:
      'How to manage distributors as a small manufacturer: work out what they earn, choose new ones carefully, review them monthly, and avoid channel conflict.',
    ...PUBLISHED,
    readTime: '7 min read',
    image: '/journal/distributor-review.png',
    related: ['how-to-train-sales-team-on-products-2027', 'how-to-ask-a-client-for-payment-2027', 'key-account-management-2027', 'exhibition-stall-ideas-2027', 'product-catalogue-design-2027'],
    tldr:
      'Managing distributors well starts with their return, not your target. Work out what a distributor earns on the money they put into your stock and credit. If it is poor, no scheme will keep them interested. Choose new ones by visiting the shops they serve, write down territory and terms, and review the same few facts every month: what reached shops, what is stuck, and who is waiting for an answer.',
    body: [
      h2('What does a distributor want from you?'),
      p('A fair return with little trouble. A distributor buys your stock, keeps it, delivers it, gives credit to shops and waits for the money. Your brand is one of several competing for that same money and the same van. They will push the one that sells easily, pays reasonably and does not create problems.'),
      h2('How do you work out what a distributor earns?'),
      p('Look at the return on the money they have tied up, not only at the margin. This is an imagined distributor for a small snack company.'),
      table(
        ['Item', 'Amount'],
        ['Money in your stock', '₹6,00,000'],
        ['Credit given to shops', '₹4,00,000'],
        ['Total money tied up', '₹10,00,000'],
        ['Monthly sales', '₹8,00,000'],
        ['Margin at 6%', '₹48,000'],
        ['Share of van, staff, godown and damage', '₹28,000'],
        ['Left each month', '₹20,000'],
        ['Return in a year', '₹2,40,000, or 24%']
      ),
      p('Now see what happens if you push extra stock of ₹4 lakh at the end of the quarter and it does not sell. Sales stay the same, the money tied up rises to ₹14 lakh, and the return falls to about 17%. Your report shows a record month. Their notebook shows a reason to call another company.'),
      p('Do this sum with your distributor and not about them. You may be wrong on their costs, and asking shows that you care about the answer. It also changes the conversation from “give me more margin” to “how do we make the money turn faster?”'),
      h2('How do you choose a new distributor?'),
      p('Visit the shops before you visit the distributor. Ask ten shopkeepers in the area who delivers on time, who takes back damaged goods, and whose salesperson they like. The same names will come up.'),
      table(
        ['Check', 'How to see it'],
        ['Reach', 'Ride on the delivery route for a day'],
        ['Attention', 'How many brands do they carry, and where would you stand among them?'],
        ['Money', 'Can they hold your stock and give credit without delaying your payment?'],
        ['People', 'Who will sell your product, by name?'],
        ['Conflict', 'Do they already carry something very close to yours?'],
        ['Records', 'Can they tell you what was sold to which shop?']
      ),
      p('The largest distributor in town is not always the right one. A small brand can get lost in a big list. A mid-sized distributor who needs a product like yours may give you far more attention.'),
      h2('What should you agree in writing?'),
      ul(
        'The area, and whether anyone else can sell there, including you.',
        'Prices, margin, schemes, and who pays for a scheme.',
        'Credit days, and what happens when payment is late.',
        'Expired, damaged and slow stock: who takes it back, and by when.',
        'What sales information they will share, and how you will use it.',
        'Targets for the first six months, and how either side can leave.'
      ),
      p('Restrictions on territory, resale price or competing brands can raise legal questions. Have a lawyer check the agreement before you use it in several places.'),
      h2('What should you review every month?'),
      p('What the shops bought, more than what the distributor bought. If you only watch your own dispatches, you will find out about a problem when the godown is full. Sit together for thirty minutes with one page.'),
      sheet(
        'distributor-review',
        'Monthly distributor review sheet covering shop sales, stock, slow items, payments, open complaints and the actions for both sides',
        'A blank monthly review made for this article. Notice that both sides have a column for what they will do.'
      ),
      p('Begin with what you owe them: the pending claim, the replacement, the scheme money. If you settle those first, the rest of the meeting goes better. A distributor who has been waiting three months for a claim is not listening to your new launch.'),
      h2('How do you handle conflict between channels?'),
      p('Decide the rules before you sell online or directly to big buyers. A distributor who finds your product cheaper on a website will stop trusting your price list. You have a few honest choices: a different pack for each channel, the same price everywhere, or a payment to the distributor for direct sales in their area. Choose one and tell them before they find out.'),
      h2('How can you help them sell more?'),
      ol(
        'Go to the market with their salesperson one day a month. Carry the bag and listen.',
        'Teach their team one thing about one product. The [one-page product sheet](/blog/how-to-train-sales-team-on-products-2027) works here too.',
        'Take back what does not sell, quickly, and ask why it did not.',
        'Give them one person to call, who answers.',
        'Send orders in the quantity that moves in two weeks, even if it makes your month look smaller.'
      ),
      h2('When should you change a distributor?'),
      p('When you have done your part and the shops still do not get served. Before you decide, check whether claims were paid, whether the return was fair, and whether anyone told them clearly what was wrong. Give a written period to improve. If you do part, settle every rupee you owe. The next distributor will ask the last one about you.'),
      h2('Who does not need distributors?'),
      p('A business that sells a few large orders to a few buyers, or a product that has to be explained at length each time. Appointing distributors too early also hides your customer from you. Sell to the first shops or buyers yourself, until you know why they reorder. Then hand over something that already works.'),
    ],
    faqs: [
      {
        q: 'What is a good margin for a distributor in India?',
        a: 'It varies widely by category, order size and credit terms, so ask three distributors in your own category. More useful than the percentage is the yearly return on the money they tie up. A small margin that turns quickly can beat a large one that sits in a godown.',
      },
      {
        q: 'What is the difference between primary and secondary sales?',
        a: 'Primary sales are what you sell to the distributor. Secondary sales are what the distributor sells to shops. If primary is higher than secondary for several months, stock is piling up, and your next orders will fall.',
      },
      {
        q: 'Do I need distributor management software?',
        a: 'Not at first. With a few distributors, a shared sheet and a monthly meeting will do. Consider software when you cannot tell what shops are buying, or when claims get lost. Choose something the distributor’s staff will really fill in, because the information comes from them.',
      },
    ],
    takeaways: [
      'Work out the distributor’s yearly return before you set a target.',
      'Ask the shops before you appoint anybody.',
      'Watch what shops buy, not only what you dispatch.',
      'Settle claims first, then talk about growth.',
      'Decide the rules on direct and online sales in advance.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'how-to-handle-angry-customers-2027',
    tag: 'Sales',
    title: {
      before: 'How to Handle Angry Customers in 2027: ',
      em: 'What to Say in the First Five Minutes',
    },
    plainTitle:
      'How to Handle Angry Customers in 2027: What to Say in the First Five Minutes',
    standfirst:
      'An angry customer still wants something from you. The ones who have given up do not call. What you do in the first five minutes decides which of the two you will have tomorrow.',
    description:
      'How to handle angry customers: what to say first, words to avoid, a five-step complaint method for small teams, and how to stop the same problem returning.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/complaint-record.png',
    related: ['how-to-write-an-sop-2027', 'how-to-handle-sales-objections-2027'],
    tldr:
      'To handle an angry customer, let them finish, repeat the problem in their words, and say you are sorry for the specific thing that happened. Then give one next step with a time, and keep it. Do not explain your side first, and do not promise a result you cannot control. After it is solved, write down the cause, because the third complaint about the same thing is your fault and not bad luck.',
    body: [
      h2('What should you do first?'),
      p('Listen until they stop. It feels long, but most people run out of words in two or three minutes. If you interrupt to explain, they start again from the beginning, and louder.'),
      p('While they talk, write down three things: what happened, what it cost them, and what they want now. The second is the one people miss. A delivery that came a day late is a small matter, unless it was for a wedding.'),
      h2('What do you say?'),
      ol(
        'Repeat it: “So the cupboard came on Tuesday, one door is damaged, and your family arrives on Friday. Did I get that right?”',
        'Be sorry for that thing: “I am sorry. You planned around our date and we let you down.”',
        'Say what happens next, with a time: “I will speak to the workshop now and call you by four o’clock today.”',
        'Give a name and a number: “I am handling this myself. This is my number.”',
        'Call by four, even if you have no answer yet.'
      ),
      p('The fifth step is the one that repairs trust. “I do not have the part yet. I will know by eleven tomorrow” is a good call. Silence until you have good news is a second complaint.'),
      h2('Which words make it worse?'),
      table(
        ['Do not say', 'Why it hurts', 'Say this'],
        ['“Calm down”', 'It says the problem is their mood', '“Tell me what happened”'],
        ['“That is our policy”', 'It ends the conversation', '“This is what I can do today”'],
        ['“It is the courier’s fault”', 'They paid you, not the courier', '“We will sort it out with the courier”'],
        ['“Nobody else has complained”', 'It calls them difficult', '“Thank you for telling me”'],
        ['“We are sorry for any inconvenience”', 'It could be about anything', '“I am sorry the door was damaged”'],
        ['“I will look into it”', 'There is no time in it', '“I will call you by four”']
      ),
      h2('What if the customer is wrong?'),
      p('Still listen first, because you do not know it yet. Then show, do not argue. “Let me send you the photo we took at delivery, and we can look at it together.” Leave them a way to change their mind without losing face. If you prove someone wrong in front of their family, you will win the point and lose the family.'),
      p('Sometimes a customer is asking for something unfair. Say clearly what you can do and what you cannot, once, in a normal voice. You do not have to agree in order to be kind.'),
      h2('What if they become abusive?'),
      p('Anger about the problem is acceptable. Insults and threats to your staff are not. Agree on a sentence that everybody may use: “I want to help you with this. I cannot continue while you speak to me like this. I will call you in thirty minutes.” Then the owner or manager takes the call. Tell your team in advance that you will stand behind them if they use it.'),
      h2('Who should be allowed to fix things?'),
      p('The person who receives the complaint, up to a limit. If every small refund waits for the owner, a ten-minute problem becomes a three-day one. Set an amount that anyone at the front desk can spend to put something right without asking. Look at the list once a month, and adjust the amount if you need to.'),
      sheet(
        'complaint-record',
        'Complaint record sheet with columns for the customer’s words, what it cost them, the promised time, what was done and the cause',
        'A blank complaint record made for this article. Read the last column down the page once a month.'
      ),
      h2('What about a complaint in a public review?'),
      p('Reply once, in public, briefly. Then move to a call. Other people will read your reply to find out what you are like when things go wrong, so write it for them.'),
      note(
        'A reply you can adapt',
        'Thank you for writing this. The delivery was late and nobody called you, and that is on us. I have sent you a message with my number and would like to put it right. [Name, role]'
      ),
      p('Do not share order details, the customer’s number or your side of the argument in public. Do not offer a gift in exchange for removing the review. If the review is false, report it to the platform and still answer politely.'),
      h2('How do you stop the same complaint coming back?'),
      p('Ask what allowed it to happen, not who did it. This is an imagined example from a furniture shop.'),
      ul(
        'The door was damaged. Why? It had no corner protection.',
        'Why not? The packing team had run out of corners.',
        'Why did nobody order more? Nobody is responsible for packing material.',
        'The repair: one name, and a minimum quantity marked on the shelf.'
      ),
      p('A warning to the packer would have changed nothing. A line on the shelf changes it for everyone who will ever work there. Add what you learned to [the one-page SOP](/blog/how-to-write-an-sop-2027) for that job.'),
      h2('Should you use AI to answer complaints?'),
      p('Use it to sort them, to find the order and to suggest a first draft. Do not let it send the reply to somebody who is upset. A quick and polished answer that misses the point is more annoying than a slower one from a person. If you use a chatbot, make “talk to a person” easy to find.'),
      h2('When should you let a customer go?'),
      p('When they mistreat your people again after a clear warning, or when you truly cannot give them what they need. Finish what you owe, return what is fair, and say goodbye politely. Do not do it in the middle of the argument. Wait a day.'),
    ],
    faqs: [
      {
        q: 'What are the steps to handle a customer complaint?',
        a: 'Listen without interrupting, repeat the problem in their words, apologise for the specific thing, promise one next step with a time, and call back when you said you would. Once it is solved, record the cause and fix whatever allowed it to happen.',
      },
      {
        q: 'How do you calm an angry customer on the phone?',
        a: 'Slow down and lower your voice a little. Let them finish, then repeat what you heard and ask if it is right. People usually calm down when they are sure they have been understood. Avoid putting them on hold without saying for how long.',
      },
      {
        q: 'Should you always give a refund?',
        a: 'No. Ask what would put it right, because many people want the job finished properly and not the money. Where the law or your own terms give a right to a refund, do not make them fight for it.',
      },
    ],
    takeaways: [
      'Let them finish before you explain anything.',
      'Apologise for the actual thing that happened.',
      'Promise a time, and call even without news.',
      'Give the front desk a limit they can spend.',
      'Fix the cause so that nobody has to apologise again.',
    ],
    cta: {
      heading: 'Practise this with your own team',
      text: 'Bring three real complaints, with the names removed. The team works on what they would say.',
      label: 'See the training programmes',
      href: '/training',
    },
  },

  {
    slug: 'how-to-calculate-profit-margin-2027',
    tag: 'Sales',
    title: {
      before: 'How to Calculate Profit Margin in 2027: ',
      em: 'And What a 10% Discount Costs You',
    },
    plainTitle:
      'How to Calculate Profit Margin in 2027: And What a 10% Discount Costs You',
    standfirst:
      'Many owners add 30 percent to their cost and believe they make 30 percent. They make 23. The gap looks small until somebody asks for a discount.',
    description:
      'How to calculate profit margin with a worked example, the difference between margin and markup, and a table showing how much more to sell after a discount.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/margin-worksheet.png',
    related: ['sales-incentive-plan-2027', 'how-to-write-a-quotation-2027', 'how-to-price-a-product-2027', 'break-even-point-formula-2027'],
    tldr:
      'Profit margin is profit divided by the selling price, times 100. If something costs you ₹400 and sells for ₹500, the profit is ₹100 and the margin is 20%. Markup is the same ₹100 divided by the cost, which is 25%. Confusing the two makes you charge too little. With a 20% margin, a 10% discount means you must sell twice as much to earn the same profit.',
    body: [
      h2('What is the formula for profit margin?'),
      p('Margin = (selling price − cost) ÷ selling price × 100. Leave GST out of both figures, because it is not your money. It passes through you to the government.'),
      p('Remember what you are dividing by. Margin divides by the price the customer pays. Markup divides by what the item cost you.'),
      table(
        ['', 'Calculation', 'Result'],
        ['Selling price', '', '₹500'],
        ['Cost', '', '₹400'],
        ['Profit', '500 − 400', '₹100'],
        ['Margin', '100 ÷ 500', '20%'],
        ['Markup', '100 ÷ 400', '25%']
      ),
      h2('Which costs should you include?'),
      p('Every cost that appears only because you made this sale. This is where most margins go wrong. An imagined company makes cloth bags. The owner counts fabric and stitching, and stops there.'),
      table(
        ['Cost for one bag', 'Owner’s count', 'Full count'],
        ['Fabric', '₹240', '₹240'],
        ['Stitching', '₹90', '₹90'],
        ['Packing', 'left out', '₹20'],
        ['Delivery', 'left out', '₹30'],
        ['Payment and marketplace fees', 'left out', '₹20'],
        ['Total cost', '₹330', '₹400'],
        ['Margin at a price of ₹500', '34%', '20%']
      ),
      p('Nothing was hidden. The three missing lines were simply paid from another account. For services, the line usually left out is time: the site visits, the third revision and the calls after the job is finished.'),
      h2('What is the difference between gross and net margin?'),
      p('Gross margin counts the direct costs of what you sold. Net margin also takes away rent, salaries, interest and everything else it takes to stay open. Use gross margin to decide on a price or a discount. Use net margin to see whether the business is healthy. A shop can have a good gross margin on every item and still lose money, because it does not sell enough items to pay the rent.'),
      h2('How do you set a price for the margin you want?'),
      p('Divide the cost by one minus the margin. To earn 30% on a bag that costs ₹400, the price is 400 ÷ 0.70, which is about ₹571. If you just add 30% to the cost, you get ₹520, and the margin is only 23%.'),
      table(
        ['If you add this to the cost', 'Your margin is'],
        ['20%', '16.7%'],
        ['25%', '20%'],
        ['33.3%', '25%'],
        ['50%', '33.3%'],
        ['100%', '50%']
      ),
      p('Cost tells you the lowest price you can accept. It does not tell you what the product is worth to the buyer. Adding a fixed percentage to cost is a safe floor and a poor ceiling. If customers never hesitate at your price, it may be too low.'),
      h2('What does a discount really cost?'),
      p('It comes out of your profit and not out of the price. With a 20% margin, a 10% discount takes half of what you earn. The table shows how many more units you must sell to end up with the same rupees as before.'),
      table(
        ['Discount', 'If your margin is 20%', 'If it is 30%', 'If it is 40%'],
        ['5%', '33% more', '20% more', '14% more'],
        ['10%', '100% more', '50% more', '33% more'],
        ['15%', '300% more', '100% more', '60% more']
      ),
      p('To calculate your own, divide the discount by the margin minus the discount. For 10% off a 30% margin, that is 10 ÷ 20, or 50% more. Then ask honestly: will this discount bring half as many orders again?'),
      sheet(
        'margin-worksheet',
        'Margin worksheet with rows for every direct cost, selling price, profit, margin and the lowest price to accept',
        'A blank margin worksheet made for this article. Fill it in for the three things you sell most.'
      ),
      h2('What can you offer in place of a discount?'),
      ul(
        'A lower price for a smaller job. Take something out, and say what you took out.',
        'A better price for full payment in advance, if early cash helps you.',
        'Something that costs you little and matters to them, such as an earlier date.',
        'A price for a real quantity, ordered now, not promised for later.'
      ),
      p('Each of these gives a reason for the lower price. A discount without a reason tells the buyer that the first price was invented. If the request is really about something else, the piece on [handling objections](/blog/how-to-handle-sales-objections-2027) shows how to find out.'),
      h2('What happens if you raise the price?'),
      p('The same sum works in the other direction. With a 20% margin, a 5% increase means you could lose a fifth of your orders and still earn what you do now. Most owners imagine they will lose everybody. Try it with new customers first, and tell existing ones in advance, with a date.'),
      h2('How often should you check?'),
      p('Every three months for your main items, and whenever a supplier changes a price. Look at the actual margin on finished jobs, not at the one in the quotation. The difference between those two will tell you which costs you keep forgetting.'),
      h2('When is margin the wrong thing to look at?'),
      p('When speed matters more. An item with a small margin that sells every week can earn more in a year than one with a large margin that waits on the shelf. Margin also says nothing about whether you were paid. Look at it together with how fast stock moves and [when the money arrives](/blog/how-to-ask-a-client-for-payment-2027). For tax and accounts, let your accountant decide what goes where.'),
    ],
    faqs: [
      {
        q: 'What is a good profit margin for a small business?',
        a: 'It depends on the trade. A grocery shop lives on small margins and fast sales, while a design studio needs large ones because it sells few jobs. Compare yourself with your own last year, and check that the total covers your rent, salaries and your own pay.',
      },
      {
        q: 'Is margin the same as markup?',
        a: 'No. Both use the same profit, but margin divides it by the selling price and markup divides it by the cost. A 25% markup is a 20% margin. When a supplier or distributor quotes a percentage, ask which one they mean.',
      },
      {
        q: 'Should GST be included when calculating margin?',
        a: 'Usually not. If you are registered and can claim credit on your purchases, work out both price and cost without GST. If you cannot claim that credit, the tax you pay on purchases is a real cost. Ask your accountant which applies to you.',
      },
    ],
    takeaways: [
      'Divide by the selling price, not by the cost.',
      'Count packing, delivery, fees and your time.',
      'For a 30% margin, divide the cost by 0.70.',
      'With a 20% margin, 10% off means selling double.',
      'Change what is included before you change the price.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'how-to-write-a-quotation-2027',
    tag: 'Sales',
    title: {
      before: 'How to Write a Quotation in 2027: ',
      em: 'So That It Gets an Answer',
    },
    plainTitle: 'How to Write a Quotation in 2027: So That It Gets an Answer',
    standfirst:
      'Your quotation will be read by someone you have never met, next to two others, probably on a phone. Write it for that person.',
    description:
      'How to write a quotation that gets an answer: what to include, a sample layout, how to show options and exclusions, and when to follow up after sending it.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/quotation-checklist.png',
    related: ['how-to-calculate-profit-margin-2027', 'sales-pipeline-stages-2027', 'business-proposal-format-2027'],
    tldr:
      'A good quotation begins with the customer’s problem in one line, then states what they will get, what is not included, the price with tax, the payment terms, the timing and the date until which it is valid. Keep it to one or two pages. Before you send it, fix a time to talk about it. Then call on that day. Many quotations are lost because nobody called.',
    body: [
      h2('What should you know before you quote?'),
      p('Four answers. If you cannot fill them in, you are guessing, and so is your price.'),
      ul(
        'What does the customer want to be different afterwards?',
        'Who else will read this, and who approves it?',
        'When do they need it, and why then?',
        'Do they have an amount in mind?'
      ),
      p('Some buyers will not tell you the last one. Offer a range and watch: “Jobs like this usually fall between these two amounts. Is that near what you expected?” It may save both of you a week.'),
      h2('What should a quotation include?'),
      table(
        ['Part', 'What to write'],
        ['Heading', 'Your business name, address, phone, GSTIN if registered, quotation number and date'],
        ['For', 'The customer’s name, company and site or delivery address'],
        ['The need', 'One or two lines on what they want to achieve, in their words'],
        ['What you will supply', 'Item, size, brand or grade, quantity, rate and amount'],
        ['Not included', 'What they may assume is included but is not'],
        ['Total', 'Amount before tax, tax, and the final figure'],
        ['Payment', 'How much, and at which point'],
        ['Time', 'Start, finish, and what you need from them first'],
        ['Valid until', 'A date'],
        ['Next step', 'How to say yes, and a person to call']
      ),
      h2('What does the opening look like?'),
      p('Most quotations open with a paragraph about the supplier. Open with the customer. Here are two imagined versions for the same office air conditioning job.'),
      table(
        ['Usual opening', 'Better opening'],
        ['“With reference to your esteemed enquiry, we are pleased to submit our most competitive offer.”', '“Your second floor gets too warm after two in the afternoon, and you want it fixed before April without closing the office. This is how we would do it.”']
      ),
      p('The second one shows that you listened. It also helps the person who met you explain the job to the person who did not.'),
      h2('Why write what is not included?'),
      p('Because every buyer who compares quotations is comparing different things without knowing it. If yours includes removing the old units and another does not, say so. If yours leaves out the electrical work, say that too. An honest “not included” list loses a few jobs, and it prevents the argument that ruins the rest.'),
      h2('Should you give options?'),
      p('Two or three, when there is a real choice to make. Name each one by what it does and not by a metal: “Repair the existing units”, “Replace the two oldest”, “Replace all, with a five-year service plan”. Say which one you would choose and why. Do not add a bad option just to make another look better. People notice, and then they doubt the rest.'),
      sheet(
        'quotation-checklist',
        'Quotation checklist with ten points to check before sending, and spaces for yes, no and the missing detail',
        'A blank checklist made for this article. Ask somebody who did not write the quotation to go through it.'
      ),
      h2('How do you show the price?'),
      p('Clearly, once, with the tax. If the final amount appears only after three pages, the reader will go looking for it and skip everything else. Do not quote a low figure and add transport and fitting later. If a cost depends on something you do not know yet, say what it depends on and give the likely range.'),
      p('Before you decide the figure, work out [your real margin](/blog/how-to-calculate-profit-margin-2027). It is hard to hold a price when you are not sure of it yourself.'),
      h2('How do you send it?'),
      ol(
        'Agree a time to discuss it before you send it: “I will send it by five today. Can we go through it at eleven tomorrow?”',
        'Send a PDF with a clear file name, such as the customer’s name and the job.',
        'Put the total, the date and one key point in the message itself.',
        'Go through it on the call. Watch where they stop.',
        'End with a question: “What would you need to see to go ahead?”'
      ),
      p('Sending it without a call feels efficient. It also means you will not know which line worried them.'),
      h2('How do you follow up?'),
      p('With something useful each time and not with “any update?”. After two days, answer a question they raised. After a week, share a photo or a contact from a similar job, with permission. Near the end of the validity date, ask plainly whether to keep it open. After that, close it and tell them so. A clear no is worth having, because it lets you plan.'),
      h2('Is a quotation legally binding?'),
      p('It can become part of an agreement once the customer accepts it, depending on the wording and on what happened between you. Write the validity date and the conditions clearly, and get the acceptance in writing. For large or unusual jobs, ask a lawyer to look at your standard terms once. This is general information and not legal advice.'),
      h2('When should you not send a quotation?'),
      p('When somebody asks for “just a rough price” and will not answer two questions. Give a range on the phone and stop there. Also when you know you are the third quotation needed for a file. If you suspect it, ask: “Is there someone you already prefer?” You may lose an afternoon’s work, and keep the afternoon.'),
    ],
    faqs: [
      {
        q: 'What is the difference between a quotation and an estimate?',
        a: 'A quotation states a price for a defined job, usually valid until a date. An estimate is a considered guess that may change as you learn more. Write which one it is at the top, because customers often use the two words for the same thing.',
      },
      {
        q: 'What is the difference between a quotation and an invoice?',
        a: 'A quotation comes before the customer agrees, and offers a price. An invoice comes after the sale and asks for payment. In India a tax invoice has its own required details under GST, so do not use a quotation in place of one.',
      },
      {
        q: 'How long should a quotation be valid?',
        a: 'As long as you can hold your costs. Two to four weeks suits many small businesses. Use less when material prices move quickly, and say why. Write the actual date, since “valid for 30 days” makes the reader count.',
      },
    ],
    takeaways: [
      'Open with the customer’s need, not your history.',
      'Say what is not included.',
      'Show one clear total with tax.',
      'Fix the call before you send the file.',
      'Follow up with something useful, then close it.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'cross-selling-and-upselling-2027',
    tag: 'Sales',
    title: {
      before: 'Cross-Selling and Upselling in 2027: ',
      em: 'How to Suggest More Without Being Pushy',
    },
    plainTitle:
      'Cross-Selling and Upselling in 2027: How to Suggest More Without Being Pushy',
    standfirst:
      'The shopkeeper who asks “do you have the right screws for that?” is not being pushy. You would be annoyed to reach home without them. That is the whole idea.',
    description:
      'Cross-selling and upselling explained with simple examples: the difference, when to suggest, what to say, how to measure it, and the line you should not cross.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/what-goes-with-what.png',
    related: ['how-to-train-sales-team-on-products-2027', 'how-to-handle-sales-objections-2027'],
    tldr:
      'Cross-selling means suggesting something that goes with what the customer is buying, such as screws with a shelf. Upselling means suggesting a better or larger version of the same thing. Both work when the suggestion helps the customer use what they came for. Suggest one thing, give the reason, and accept a no. Never add anything to a bill without asking. In India, doing that online is listed as an unfair practice.',
    body: [
      h2('What is the difference between the two?'),
      table(
        ['', 'Cross-selling', 'Upselling'],
        ['What it is', 'Something that goes with the purchase', 'A better or bigger version of it'],
        ['Shop', 'A cover with the phone', 'The phone with more storage'],
        ['Service company', 'Tank cleaning with a water purifier service', 'A yearly plan in place of one visit'],
        ['B2B supplier', 'Spare blades with a cutting machine', 'The machine that handles thicker sheets'],
        ['Good reason to suggest it', 'They will need it to use what they bought', 'What they chose will not do the job they described']
      ),
      h2('When does a suggestion help?'),
      p('When the customer would thank you for it a month later. Ask yourself: if I say nothing, will they have a problem? A person who buys paint and no primer will be back, unhappy, in six months. Staying silent is not politeness. It is poor service.'),
      p('The same test tells you when to keep quiet. If the only person who gains is you, do not say it.'),
      h2('What do you say?'),
      p('One suggestion, one reason, and an easy way out. These are imagined examples.'),
      ul(
        'Hardware shop: “That shelf needs wall plugs for a hollow wall. Do you have some at home?”',
        'Software company: “You said five people will use this. The plan you chose allows three. Would you like to see the next one?”',
        'Caterer: “For eighty people outdoors in May, most hosts add a second water counter. Shall I include it?”',
        'Going down, not up: “Honestly, for one room you do not need the larger machine.”'
      ),
      p('Say the last one whenever it is true. A customer who has once been talked out of spending more will believe your next suggestion.'),
      h2('When in the sale should you say it?'),
      p('Suggest the better version early, while the customer is still choosing. After they have decided, it sounds as if you are saying they chose badly. Suggest the item that goes with it after the main decision, when they are thinking about how they will use it. And suggest repeat items after delivery, when you know how it is working for them.'),
      h2('How do you teach it to a team?'),
      p('Make a list of what goes with what. Do not write a script. For each of your ten best-selling items, ask the person who handles returns and complaints: what do people forget to buy, and what do they wish they had chosen? They know better than the sales team.'),
      sheet(
        'what-goes-with-what',
        'Sheet listing a main product, what customers forget to buy with it, the reason in one line and when not to suggest it',
        'A blank sheet made for this article. The last column, when not to suggest it, keeps it honest.'
      ),
      p('Then practise the reason and not the product name. “Do you want anything else?” gets a no almost every time, because it gives the customer all the work. A particular item with a reason gives them something to decide. The [one-page product sheet](/blog/how-to-train-sales-team-on-products-2027) is a good place to keep these lines.'),
      h2('Where is the line you should not cross?'),
      p('Consent. In 2023 India’s consumer protection authority issued [guidelines that list 13 dark patterns](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1983994), which are designs that push people into choices they did not mean to make. One of them is [basket sneaking](https://en.vikaspedia.in/viewcontent/social-welfare/social-awareness/consumer-education/the-guidelines-for-prevention-and-regulation-of-dark-patterns-2023?lgn=en): adding items, services or a donation at checkout without consent, so that the customer pays more than the price of what they chose.'),
      p('The guidelines concern platforms, advertisers and sellers. The principle is a good one for a shop counter too:'),
      ul(
        'Never tick a box for the customer.',
        'Never put an extra item on the bill and wait to see if they notice.',
        'Never make the “no” button embarrassing: “No, I do not care about my family’s safety.”',
        'Never say “only today” if it is also true tomorrow.'
      ),
      p('Ask a lawyer to check your website if you sell online. This is a short summary and not legal advice.'),
      h2('How do you measure it?'),
      p('Not only by the size of the bill. Watch three things together: the average order, how many added items come back, and how many customers buy again. If the first rises and the third falls, you are selling people things they regret.'),
      p('Be careful with incentives as well. If you pay staff for every added item, they will add items. Pay on [something that includes returns](/blog/sales-incentive-plan-2027), or leave it out of the plan.'),
      h2('Can AI do the suggesting?'),
      p('A shop system can show what is often bought together, and that is useful as a hint. It does not know that this customer has a hollow wall. Use the machine for the list and a person for the reason. If your website suggests products, check the suggestions yourself once a month. Some will be silly.'),
      h2('When should you not do either?'),
      p('When the customer is already unhappy, when they have told you their limit, or when you have not yet delivered the first thing properly. Also when you do not know the answer to “why would they need it?”. Finish the job they came for. The next sale starts there.'),
    ],
    faqs: [
      {
        q: 'What is an example of cross-selling and upselling?',
        a: 'Someone buys a basic printer. Suggesting ink and paper is cross-selling, because they go with it. Suggesting a printer that also scans, because the customer mentioned sending documents, is upselling. In both cases the reason comes from something the customer said.',
      },
      {
        q: 'Which is better for a small business, cross-selling or upselling?',
        a: 'Cross-selling is usually easier to begin with, because the extra item is small and the reason is plain. Upselling needs a better understanding of what the customer wants to do. Start with your ten most common sales and what people forget to buy with them.',
      },
      {
        q: 'How many suggestions should you make?',
        a: 'One, perhaps two if the second is needed to use the first. After a no, stop. A customer who feels they have to defend their wallet at your counter will choose another counter next time.',
      },
    ],
    takeaways: [
      'Suggest what they would thank you for in a month.',
      'One item, one reason, and an easy no.',
      'Suggest the better version early and the extras later.',
      'Never add anything without asking.',
      'Watch returns and repeat orders, not only bill size.',
    ],
    cta: CTA_SALES,
    sources: [
      {
        title:
          'Central Consumer Protection Authority issues Guidelines for Prevention and Regulation of Dark Patterns, 2023',
        publisher: 'Press Information Bureau, Government of India',
        date: '8 December 2023',
        href: 'https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1983994',
      },
      {
        title: 'The Guidelines for Prevention and Regulation of Dark Patterns, 2023',
        publisher: 'Vikaspedia, Government of India',
        date: 'read December 2026',
        href: 'https://en.vikaspedia.in/viewcontent/social-welfare/social-awareness/consumer-education/the-guidelines-for-prevention-and-regulation-of-dark-patterns-2023?lgn=en',
      },
    ],
  },

  {
    slug: 'lead-qualification-2027',
    tag: 'Sales',
    title: {
      before: 'Lead Qualification in 2027: ',
      em: 'Five Questions Before You Spend a Week on a Lead',
    },
    plainTitle:
      'Lead Qualification in 2027: Five Questions Before You Spend a Week on a Lead',
    standfirst:
      'The busiest salesperson in a small company is often the one chasing people who were never going to buy. Qualifying is how you find that out on day one and not in week six.',
    description:
      'Lead qualification for small sales teams: five questions to ask, what BANT gets right and misses, a simple way to sort leads, and how to say no politely.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/lead-qualification-card.png',
    related: ['sales-pipeline-stages-2027', 'how-to-handle-sales-objections-2027', 'b2b-cold-email-rules-by-country-2027'],
    tldr:
      'Lead qualification means finding out early whether a person has a problem you can solve, a reason to solve it now, and a way to decide and pay. Ask five questions: what is happening, why now, what have you tried, who else decides, and what happens if you do nothing. Then sort leads into now, later and no. Reply to all three, because “later” is where much of next year’s work comes from.',
    body: [
      h2('What does it mean to qualify a lead?'),
      p('It means deciding, together with the buyer, whether it makes sense to go on. It is not an exam they must pass. A good first call also lets them decide that you are not right for them, and that saves both of you a month.'),
      h2('What is BANT, and is it still useful?'),
      p('BANT is an old sales checklist: budget, authority, need and timing. The four subjects are right. The order is the trouble. If your first question to a stranger is “what is your budget?”, you will get a careful answer or none.'),
      table(
        ['BANT word', 'What goes wrong', 'A better way in'],
        ['Budget', 'Asked before the buyer sees any value', '“What does this problem cost you now?”'],
        ['Authority', '“Are you the decision maker?” is a little rude', '“Who else will want to look at this?”'],
        ['Need', 'Taken as proved because they called', '“What made you look for this now?”'],
        ['Timing', '“When will you buy?”', '“Is there a date this has to be ready by?”']
      ),
      p('Begin with need, then timing, then who decides, then money. By the fourth, you will have earned an honest answer.'),
      h2('Which five questions should you ask?'),
      ol(
        'What is going on at the moment? Let them describe it. Listen for something you have solved before.',
        'Why now? Something changed: a complaint, a new branch, a deadline. If nothing did, the purchase may wait forever.',
        'What have you already tried? You learn what they will compare you with, and what disappointed them.',
        'Who else will be part of this decision? In a family business it may be someone who never joins the call.',
        'What happens if you do nothing? If the honest answer is “not much”, there is no deal yet.'
      ),
      p('The fifth is the most useful, and it feels the most uncomfortable to ask. Ask it with curiosity and wait. Either they explain to themselves why it matters, or you both learn that it does not.'),
      h2('How do you sort the leads?'),
      p('Into three groups. More than three, and people start discussing the label and forget the customer.'),
      table(
        ['Group', 'It means', 'What you do'],
        ['Now', 'A real problem, a reason for the date, and you can reach the person who decides', 'Fix the next meeting before the call ends'],
        ['Later', 'A real problem, but no reason to act yet', 'Agree when to speak again, and put it in the calendar'],
        ['No', 'Not something you do well, or not affordable for them', 'Say so the same day, and suggest someone if you can']
      ),
      p('Then put only the “now” group into your [pipeline](/blog/sales-pipeline-stages-2027). If you add everyone who ever filled in a form, the total will look wonderful and tell you nothing.'),
      sheet(
        'lead-qualification-card',
        'Lead qualification card with five questions, space for the buyer’s own words, and a choice of now, later or no with the next date',
        'A blank card made for this article. Write what the buyer said, not what you concluded.'
      ),
      h2('What does it sound like in practice?'),
      p('An imagined call. A school owner asks a furniture maker for the price of 200 desks.'),
      ul(
        '“What is happening at the school?” They are adding a floor.',
        '“Is there a date it has to be ready?” The new session starts in June.',
        '“What do you use now?” Desks from another supplier. The welds broke within a year.',
        '“Who else will look at this?” The two trustees meet on the first Monday.',
        '“And if the desks are not ready by June?” They would have to rent, and the parents would notice.'
      ),
      p('In five minutes, the price is no longer the main subject. The date, the welds and a trustees’ meeting are. A quotation that speaks about those three will stand out from one that gives a rate per desk.'),
      h2('Should you score leads with points?'),
      p('Not until you have a lot of them. Giving 10 points for a job title and 5 for opening an email looks scientific, but the points are usually invented. With fewer than about fifty new leads a month, let a person ask the five questions. If you do score later, use your own records: what did the customers who bought have in common?'),
      h2('Can AI qualify leads for you?'),
      p('It can do the first part. A form or a chat assistant can ask what the person needs, where they are and by when, and pass on a neat summary. Tell people it is an assistant, and offer a person. Leave the fifth question to a human. Nobody explains their real worry to a form.'),
      p('Collect only what you will use. Names, numbers and budgets are personal or sensitive details, and [India’s data protection rules](/blog/dpdp-act-for-smes-using-ai-tools-2026) apply to small companies as well.'),
      h2('How do you say no to a lead?'),
      note(
        'Words you can use',
        '“Thank you for explaining it so clearly. I do not think we are the right people for this, because we mostly do larger jobs. You may want a local workshop that takes small orders. If things change, please call me.”'
      ),
      p('It takes two minutes. People remember it, and they send others to you, because you are the one who told them the truth.'),
      h2('When should you not qualify too hard?'),
      p('When you are new. In the first year, speak to almost everyone, since you are still learning who your customer is. The same is true when enquiries are few. Strict rules make sense when you have more leads than hours. Before that, they are a tidy way to avoid difficult conversations.'),
    ],
    faqs: [
      {
        q: 'What is the difference between a lead and a prospect?',
        a: 'People use the words differently, so agree on a meaning within your team. A common one is that a lead has shown some interest, while a prospect is a lead you have spoken to and who has a real need you can meet.',
      },
      {
        q: 'How quickly should you contact a new lead?',
        a: 'As soon as a person can do it properly, ideally the same hour during working time. The person has the problem in mind now and may have written to others. If you cannot call, send a short reply that says when you will.',
      },
      {
        q: 'Who should qualify leads in a small company?',
        a: 'The person who will handle the sale, if there are not many leads. If somebody else takes the first call, let them use the same five questions and pass on the buyer’s exact words, so that the customer does not have to start again.',
      },
    ],
    takeaways: [
      'Start with the need, and leave budget for last.',
      'Ask what happens if they do nothing.',
      'Sort into now, later and no.',
      'Answer everyone, including the noes.',
      'Do not use points until you have the numbers.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'key-account-management-2027',
    tag: 'Sales',
    title: {
      before: 'Key Account Management in 2027: ',
      em: 'Look After the Few Customers You Cannot Lose',
    },
    plainTitle:
      'Key Account Management in 2027: Look After the Few Customers You Cannot Lose',
    standfirst:
      'In many small companies, three or four customers pay most of the salaries. They usually get the least attention, because they never complain. Then one of them leaves.',
    description:
      'Key account management for small companies: how to pick your key customers, a one-page plan for each, a review meeting that helps, and early warning signs.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/key-account-plan.png',
    related: ['how-to-manage-distributors-2027', 'sales-kpis-for-small-teams-2027', 'customer-retention-strategies-2027'],
    tldr:
      'Key account management means giving planned attention to the few customers your business depends on. Choose three to five, not only by sales but by margin, payment and future. Write one page for each: what they are trying to do, who matters, what could go wrong and what you will do this quarter. Know at least three people there. Meet twice a year about their business, not about your order book.',
    body: [
      h2('What is a key account?'),
      p('A customer whose leaving would change your plans for the year. That is usually a large buyer. It can also be a smaller one who brings you others, or who asks for things that make you better at your work.'),
      h2('How do you choose them?'),
      p('Take your ten largest customers and answer the five questions below. The result may surprise you. The biggest name on your list can turn out to be a customer you serve at a loss.'),
      table(
        ['Question', 'Why ask'],
        ['What margin is left after all the extra work?', 'Large customers ask for large favours'],
        ['Do they pay on time?', 'Late money is a cost that you carry'],
        ['Is their business growing?', 'You will grow or shrink with them'],
        ['Do they treat you as a partner or as a rate?', 'It decides whether effort will be returned'],
        ['How hard would it be to replace them?', 'It shows how exposed you are']
      ),
      p('Choose three to five. If you call twenty customers “key”, none of them is.'),
      h2('How much depends on one customer?'),
      p('Work it out before you do anything else. Here is an imagined packaging supplier with a yearly margin of ₹60 lakh and fixed costs of ₹45 lakh.'),
      table(
        ['', 'Today', 'If the largest customer leaves'],
        ['Margin from the largest customer', '₹24 lakh', '0'],
        ['Margin from everyone else', '₹36 lakh', '₹36 lakh'],
        ['Fixed costs', '₹45 lakh', '₹45 lakh'],
        ['What is left', '₹15 lakh', 'A loss of ₹9 lakh']
      ),
      p('One customer brings in 40% of the margin and all of the profit. So this owner has two jobs: look after that customer very well, and find others so that the answer changes by next year. Doing only the first makes the risk larger.'),
      h2('What goes into a one-page account plan?'),
      ul(
        'Their goal this year, in their words. If you do not know it, that is your first task.',
        'The people: who uses what you supply, who pays, who decides, and who would prefer another supplier.',
        'What they buy, and what they buy elsewhere that you could supply.',
        'What went wrong in the last six months, and whether it was really fixed.',
        'Two things you will do for them this quarter, with a name and a date.',
        'What would make them leave.'
      ),
      sheet(
        'key-account-plan',
        'One-page key account plan with boxes for the customer’s goal, people, purchases, problems, actions and the reason they might leave',
        'A blank account plan made for this article. Keep it to one page so that somebody will read it.'
      ),
      h2('Why should you know more than one person?'),
      p('Because people change jobs. If your whole relationship is one friendly purchase manager, it leaves when they do. Get to know at least three people: someone who uses the product, someone in accounts, and someone senior. On your side, let two people know the customer as well. If your salesperson leaves tomorrow, who will the customer call?'),
      h2('What do you talk about in a review meeting?'),
      p('Twice a year, ask for forty-five minutes. Do not bring a presentation about yourselves. Bring one page and four questions.'),
      ol(
        'What has changed in your business since we last spoke?',
        'Where did we make your work harder?',
        'What are you worried about for the next six months?',
        'If you were starting again, would you choose us? Why?'
      ),
      p('Then stop talking. Send a short note the next day with what you heard and what you will do. At the next meeting, begin with that list. Few suppliers do so, and customers notice.'),
      h2('What are the early signs that a customer is leaving?'),
      table(
        ['You notice', 'It may mean', 'Do this'],
        ['Orders are smaller or less regular', 'They are testing someone else', 'Ask directly, without blame'],
        ['A new person asks for all the old rates', 'A review has started', 'Meet them this week and start from the beginning'],
        ['They have stopped complaining', 'They have stopped expecting better', 'Visit the people who use your product'],
        ['Payments slow down', 'A dispute, or trouble at their end', 'Call accounts, then your main contact'],
        ['Your calls are returned later', 'You matter less than you did', 'Bring something useful, not a request']
      ),
      h2('How do you grow a key account honestly?'),
      p('Solve the next problem, not the next target. Walk around their site, with permission. See what your product sits beside. The question is, “What do your people still have to work around?” If you can fix it, tell them. If you cannot, tell them who can. The piece on [suggesting more without being pushy](/blog/cross-selling-and-upselling-2027) covers what to say.'),
      p('Be careful with exclusive deals and special prices. A discount given to keep a customer is hard to take back, and others will hear of it.'),
      h2('Do you need a key account manager?'),
      p('Not in a small company. You need a name beside each account and time in the calendar. For the two or three largest, that name is probably the founder’s. Do not hand them to a new employee with a list and good wishes. Go together for the first few months.'),
      h2('Who should not bother with this?'),
      p('A business with many small customers, where no one of them matters much, such as a busy shop. There the better investment is a service that works the same for all. And do not start on this while deliveries are late. A review meeting does not repair a late truck.'),
    ],
    faqs: [
      {
        q: 'What is the difference between sales and key account management?',
        a: 'Sales is mostly about winning a customer. Key account management is about keeping and growing one that you already have. The skills overlap, but the second needs more patience, more people on both sides, and a view of a year and not of a month.',
      },
      {
        q: 'How many key accounts can one person handle?',
        a: 'It depends on how much work each needs, but a handful is realistic if the attention is to be real. Count the hours: visits, reviews, problems and planning. If there is no time to know the people there, the list is too long.',
      },
      {
        q: 'How much business from one customer is too much?',
        a: 'There is no fixed limit. Ask whether you could pay salaries for six months if they left tomorrow. If the answer is no, start finding other customers now, while things are going well with this one.',
      },
    ],
    takeaways: [
      'Choose three to five, by margin and future, not only size.',
      'Work out what happens if the largest one leaves.',
      'Know three people there, and let two of yours know them.',
      'Ask where you made their work harder.',
      'Treat silence as a warning sign.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'whatsapp-business-automation-2027',
    tag: 'Automation',
    title: {
      before: 'WhatsApp Business Automation in 2027: ',
      em: 'What to Automate and What to Answer Yourself',
    },
    plainTitle:
      'WhatsApp Business Automation in 2027: What to Automate and What to Answer Yourself',
    standfirst:
      'Your customers already write to you on WhatsApp, at night, on Sundays, and all in one chat. You can automate part of that. The rules on what you may send are stricter than most owners think.',
    description:
      'WhatsApp business automation for small companies: app or platform, the 24-hour rule, opt-in, how Meta charges, five messages to automate and what to avoid.',
    ...PUBLISHED,
    readTime: '7 min read',
    image: '/journal/whatsapp-message-plan.png',
    related: ['business-automation-tools-2027', 'automation-vs-ai-agent-which-do-you-need-2026', 'ai-for-customer-service-2027'],
    tldr:
      'Start with the free WhatsApp Business app and its greeting, away and quick replies. Move to the WhatsApp Business Platform when several people must answer from one number or messages must come from your own system. There you need the customer’s permission, you can reply freely for 24 hours after they write, and after that you may send only approved templates. Automate confirmations and reminders. Keep complaints and prices with a person.',
    body: [
      note(
        'Checked in December 2026',
        'The rules and charges below come from WhatsApp’s own pages, read in December 2026. They change often. Look at the linked pages before you build anything.'
      ),
      h2('Do you need the app or the platform?'),
      p('There are two different products with similar names. The app is something you use on a phone. The platform is for software to use, and you normally reach it through a provider or a developer.'),
      table(
        ['', 'WhatsApp Business app', 'WhatsApp Business Platform'],
        ['Suits', 'An owner and one or two helpers', 'A team, or messages sent from your system'],
        ['Automation', 'Greeting, away message, saved quick replies', 'Order updates, reminders, routing, chat assistants'],
        ['Cost', 'Free to use', 'Meta charges per message, and most providers add a fee'],
        ['Setting up', 'An hour', 'Days or weeks, including templates for approval'],
        ['Move on when', 'Messages are missed even when people try', 'Not applicable']
      ),
      p('Many small companies need only the app and some discipline: labels, five good quick replies, and one person who is responsible each day. Try that for a month first. You will also learn what is worth automating.'),
      h2('What are the rules for sending messages?'),
      p('Three matter most, and all of them are in the [WhatsApp Business Policy](https://business.whatsapp.com/policy).'),
      ul(
        'Permission. You may contact people only if they gave you their number and agreed to receive messages from you. A bought list fails this test, and so does a list of visiting cards from an exhibition.',
        'The 24-hour window. When a customer writes, you can reply freely for 24 hours, and each new message from them starts the time again. After that, you may send only message templates that WhatsApp has approved.',
        'A way to reach a person. You may use automation in that window, but you must offer a clear route out of it, such as a human in the chat, a phone number or an email.'
      ),
      p('You must also respect every request to stop, whether it was made on WhatsApp or somewhere else. Keep one list of people who said no, and let every system read it.'),
      h2('How does Meta charge?'),
      p('By the message, on the platform. According to [Meta’s pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), it charges for messages that are delivered from a business to a customer. The rate depends on the country and on the type: marketing, utility, authentication or service. Messages that customers send to you are not charged. Since 1 October 2026, replies in the service category are charged too, after the first 1,000 each month for each number.'),
      p('That last change matters. A chat assistant that sends six short messages where one would do now costs more once you pass the free limit. Ask your provider for a quotation with their own fee and Meta’s charge on separate lines.'),
      h2('Which messages should you automate?'),
      p('The ones where the customer wants a fact, quickly, and the fact is already in your system.'),
      table(
        ['Message', 'When it goes', 'What it needs to work'],
        ['We have your enquiry', 'Immediately', 'A true time for the reply'],
        ['Your visit is on Tuesday at 11', 'On booking, and the day before', 'A calendar that is up to date'],
        ['Your order has left', 'On dispatch', 'Somebody marks the dispatch'],
        ['Your invoice is due on the 10th', 'A week before', 'Correct payment records'],
        ['Is everything working?', 'A week after delivery', 'A person ready to answer if it is not']
      ),
      p('Look at the third column. If the calendar is wrong, automation will tell people the wrong time, politely and at once. Correct records come first.'),
      h2('Which messages should a person send?'),
      ul(
        'A reply to someone who is upset.',
        'A price that depends on the job.',
        'A second reminder about payment. The first can be automatic, and [after that you should call](/blog/how-to-ask-a-client-for-payment-2027).',
        'Bad news, such as a delay or a cancellation.',
        'Anything about health, money or family matters.'
      ),
      sheet(
        'whatsapp-message-plan',
        'WhatsApp message plan with columns for the message, what starts it, whether permission was given, who takes over and how to stop it',
        'A blank message plan made for this article. If you cannot fill in who takes over, do not automate that message.'
      ),
      h2('How do you write a message people do not block?'),
      p('Say who you are, say one thing, and make it easy to stop. An imagined example from a service company:'),
      note(
        'Example',
        'Hello Asha, this is Clearwater Service. Your purifier visit is tomorrow, Tuesday, between 11 and 12. The technician is Ravi. Reply 1 to confirm or 2 to change the time. To speak to someone, call [number].'
      ),
      p('It has a name, a fact, a choice and a person. It has no banner, no emoji parade and no offer hidden at the end. If you add an offer to a service message, it may be treated as marketing, and customers will stop reading your reminders.'),
      h2('Should you put an AI assistant on WhatsApp?'),
      p('Perhaps, once you know your twenty most common questions and have written the right answers. Let it answer those and pass on the rest. It should say that it is an assistant, and it should never invent a price or a date. Test it by asking the strangest things your customers have asked. The [permission sheet for agents](/blog/automation-vs-ai-agent-which-do-you-need-2026) helps you decide what it may do alone.'),
      p('Customer chats contain personal details. Find out where the provider stores them and who can read them. The [guide to the DPDP Act](/blog/dpdp-act-for-smes-using-ai-tools-2026) explains why that is your responsibility.'),
      h2('How do you start?'),
      ol(
        'For one week, write down why each person contacted you.',
        'Pick the one factual question that comes up most.',
        'Write the answer in two lines and use it as a quick reply for two weeks.',
        'If people stop asking a second question after it, automate it.',
        'Read ten chats every week, from beginning to end.'
      ),
      h2('Who should not automate WhatsApp?'),
      p('Anyone with fewer than about twenty messages a day, because a person can answer those better. Also anyone who mainly wants to send offers to thousands of people who never asked. It breaks the rules, it costs money for every message, and enough people pressing “block” can cost you the number that your real customers use.'),
      note(
        'My interest in this',
        'Business automation is one of the training programmes I offer. No tool or provider paid to be mentioned, and that is why I have not named any.'
      ),
    ],
    faqs: [
      {
        q: 'Is WhatsApp Business automation free?',
        a: 'The simple tools in the WhatsApp Business app, such as greeting and away messages, are free. The WhatsApp Business Platform charges for delivered messages by country and type, and providers usually add their own fee. Check the current rates on Meta’s page before you decide.',
      },
      {
        q: 'Can I send bulk messages on WhatsApp?',
        a: 'Only to people who gave you their number and agreed to hear from you, and on the platform you must use approved templates to start a conversation. Tools that promise unlimited bulk sending outside the official routes put your number at risk.',
      },
      {
        q: 'What is the 24-hour rule on WhatsApp?',
        a: 'On the WhatsApp Business Platform, you can reply freely for 24 hours after a customer’s last message. Each new message from them restarts the time. Once it has passed, you may send only approved templates until they write to you again.',
      },
    ],
    takeaways: [
      'Use the free app well before you pay for the platform.',
      'Get permission, and keep one list of people who said stop.',
      'Automate facts. Let people handle feelings and prices.',
      'Correct your records before you automate a reminder.',
      'Always show how to reach a person.',
    ],
    cta: {
      heading: 'Not sure what is worth automating?',
      text: 'The automation programme starts with your own messages and records, before any tool is chosen.',
      label: 'See the training programmes',
      href: '/training',
    },
    sources: [
      {
        title: 'WhatsApp Business Policy',
        publisher: 'WhatsApp',
        date: 'read December 2026',
        href: 'https://business.whatsapp.com/policy',
      },
      {
        title: 'Pricing on the WhatsApp Business Platform',
        publisher: 'Meta for Developers',
        date: 'updated 15 December 2026',
        href: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing',
      },
    ],
  },

  {
    slug: 'how-to-write-a-case-study-2027',
    tag: 'Brand',
    title: {
      before: 'How to Write a Case Study in 2027: ',
      em: 'A Customer Story That Is True and Useful',
    },
    plainTitle:
      'How to Write a Case Study in 2027: A Customer Story That Is True and Useful',
    standfirst:
      'Most case studies say the client was delighted and the results were outstanding. Nobody believes them. The one that admits what went wrong in week three gets read to the end.',
    description:
      'How to write a business case study: questions to ask the customer, a simple structure, how to be honest about results, permission, and a one-page template.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/case-study-interview.png',
    related: ['brand-positioning-2027', 'what-founders-get-wrong-about-brand-2026', 'how-to-write-a-brand-story-2027'],
    tldr:
      'A case study tells how one customer moved from a problem to a result, so that a similar buyer can decide whether you suit them. Interview the customer for twenty minutes, write it in five parts (situation, choice, work, difficulty, result), and use numbers only when you can say where they came from. Get written permission for the name, the quotes and the photos. If they refuse, tell the story without the name and say so.',
    body: [
      h2('What is a case study for?'),
      p('It answers the question every careful buyer has: “Have you done this for somebody like me?” It is not a trophy. If a reader cannot tell what the customer was worried about, it is only an advertisement with a longer text.'),
      h2('Which customer should you choose?'),
      p('The one who is most like the customers you want next. That is often not the most famous name. A small factory owner learns little from your work for a large airline. They learn a lot from your work for another small factory.'),
      p('Also choose a job that is finished and has been in use for some time. A story written on the day of delivery can only say that you delivered.'),
      h2('What should you ask the customer?'),
      p('Talk for twenty minutes, and record it with permission. Do not send a form. On a form, people write what they think you want.'),
      ol(
        'What was going on before you called us?',
        'What had you tried already?',
        'What nearly stopped you from choosing us?',
        'What was harder than you expected?',
        'What is different now? How do you know?',
        'What would you tell somebody who is thinking about doing this?'
      ),
      p('The third and fourth are the ones that make people believe the rest. If the customer says, “I thought you were too expensive”, keep it. The next reader is thinking the same.'),
      sheet(
        'case-study-interview',
        'Case study interview sheet with six questions, space for the customer’s exact words, and boxes for proof and permission',
        'A blank interview sheet made for this article. The permission boxes come before the writing, not after.'
      ),
      h2('How should you structure it?'),
      table(
        ['Part', 'What it answers', 'Length'],
        ['Heading', 'Who, and what changed', 'One line'],
        ['Situation', 'What was happening, and what it cost them', 'A paragraph'],
        ['Choice', 'What they considered, and why this', 'A paragraph'],
        ['Work', 'What was done, by whom, in what time', 'Two paragraphs or a list'],
        ['Difficulty', 'What went wrong, and how it was handled', 'A paragraph'],
        ['Result', 'What is different, with the source of any number', 'A paragraph'],
        ['Next', 'Who this suits, and who it does not', 'Two lines']
      ),
      h2('What does it sound like?'),
      p('Both versions below are imagined. The company installs shelving for warehouses.'),
      table(
        ['Usual version', 'Useful version'],
        ['“We delivered a world-class storage solution that transformed the client’s operations.”', '“Two people used to spend the first hour of every day looking for cartons. The racks went up over two Sundays. We got the aisle width wrong for the trolley, and moved one row in the second week. The morning search now takes about ten minutes, by the store manager’s own count.”']
      ),
      p('The second is stronger although it admits a mistake. In fact, it is stronger because of it. It has a place, a time, an error and a number that somebody counted.'),
      h2('How do you write honestly about results?'),
      ul(
        'Say where the number came from: “from their billing records, April to June”.',
        'Say what it was before. “40% faster” means nothing without the starting point.',
        'Mention what else changed. If they also hired two people, the result is not all yours.',
        'If nobody measured, say what people noticed, and do not turn it into a percentage.',
        'Do not present one good result as what everybody will get.'
      ),
      p('If you have no number, you can still write a good story. “The owner went on leave for a week in May, for the first time in three years” is a result, provided the owner told you so.'),
      h2('What permission do you need?'),
      p('Ask in writing, and be exact. Show the finished page before it goes live, and agree on each of these separately: company name, person’s name, logo, photographs, quotes and figures. Agree also where it will be used. A yes for the website is not a yes for an advertisement.'),
      p('Tell the reader if the customer received a discount or anything else for taking part, or if there is a family or business connection. If you cannot name the customer, write “a packaging company in western India, name withheld at their request”. Do not invent a name to fill the gap.'),
      h2('Can AI write your case study?'),
      p('It can turn a transcript into a first draft and suggest cuts. It should not supply facts. AI tools like to add tidy percentages and pleasant quotes that nobody said. Check each sentence against the recording. If it is not there, it goes. The same page also helps [AI search tools understand who you serve](/blog/how-to-get-recommended-by-chatgpt-and-google-ai-mode-2026), and that is one more reason to keep it accurate.'),
      h2('Where should you use it?'),
      p('Send it to one person at a time. A salesperson who says, “This company had the same doubt as you, here is what happened” will do more with it than any page of logos. Put it on your site as text, not only as a PDF, with a heading that names the problem. Then pick one honest sentence from the customer and use it where people are deciding.'),
      h2('When should you not write one?'),
      p('When the job did not go well and the customer is only being polite. When you would have to hide something important. And when you have no finished work yet. In that case, write clearly about how you work and what the customer can check at each step. A new company can be believed without a case study. It will not be believed after a false one.'),
    ],
    faqs: [
      {
        q: 'How long should a case study be?',
        a: 'Between 400 and 800 words is enough for most small businesses, with one or two photos. Put a three-line summary at the top for people who are in a hurry. Make it longer only if the buyer needs technical detail to decide.',
      },
      {
        q: 'What is the difference between a case study and a testimonial?',
        a: 'A testimonial is the customer’s opinion in a line or two. A case study explains what happened and why, usually with evidence. They work well together: the testimonial makes somebody curious, and the case study answers their questions.',
      },
      {
        q: 'What if the customer does not want to be named?',
        a: 'Respect it. Describe the type of company and the region, leave out details that would identify them, and say that the name is withheld. Show them the text first anyway. You can offer to connect a serious buyer by phone, if the customer agrees.',
      },
    ],
    takeaways: [
      'Choose a customer like the ones you want next.',
      'Talk to them. Do not send a form.',
      'Include what was difficult.',
      'Give every number a source and a starting point.',
      'Get written permission for each thing you use.',
    ],
    cta: {
      heading: 'Want your brand to be believed?',
      text: 'The brand programme works from what your customers say, in their words.',
      label: 'See the training programmes',
      href: '/training',
    },
  },
];
