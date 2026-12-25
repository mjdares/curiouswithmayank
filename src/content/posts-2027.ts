import type { Block, Post } from './posts';

/**
 * Posts written to the Curious with Mayank master template, 2027 edition.
 *
 * No invented customers, results or personal stories. Illustrations say they
 * are imagined. If Mayank adds a real story to a piece, it must come from him.
 */

const PUBLISHED = { date: '25 December 2026', isoDate: '2026-12-25' };

/** Worksheets are rendered at 1600 x 1000. */
const sheet = (name: string, alt: string, caption: string): Block => ({
  t: 'figure',
  src: `/journal/${name}.png`,
  alt,
  caption,
  width: 1600,
  height: 1000,
});

const p = (text: string): Block => ({ t: 'p', text });
const h2 = (text: string): Block => ({ t: 'h2', text });
const ul = (...items: string[]): Block => ({ t: 'ul', items });
const ol = (...items: string[]): Block => ({ t: 'ol', items });
const table = (head: string[], ...rows: string[][]): Block => ({
  t: 'table',
  head,
  rows,
});
const note = (label: string, text: string): Block => ({
  t: 'callout',
  label,
  text,
});

const CTA_SALES = {
  heading: 'Work on this with your own deals',
  text: 'The sales training session moves your real pipeline onto stages like these, with your team in the room.',
  label: 'See the sales training',
  href: '/training/sales-training',
};

const CTA_AI = {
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
      'how-to-train-sales-team-on-products-2027',
    ],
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
      'how-to-find-product-market-fit-2026',
    ],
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
    related: ['how-to-train-a-sales-team-2026', 'brand-positioning-2027'],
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
      'how-to-integrate-ai-into-a-small-business-2026',
    ],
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
      'how-to-train-a-sales-team-2026',
    ],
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
      'dpdp-act-for-smes-using-ai-tools-2026',
    ],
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
      'automation-vs-ai-agent-which-do-you-need-2026',
    ],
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
      'how-to-prepare-for-a-podcast-interview-2026',
    ],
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
      'how-to-prepare-for-a-podcast-interview-2026',
    ],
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
      'what-founders-get-wrong-about-brand-2026',
    ],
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
      'how-to-train-a-sales-team-2026',
    ],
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
];
