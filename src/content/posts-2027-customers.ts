import type { Post } from './posts';
import { CTA_SALES, h2, note, ol, p, sheet, table, ul } from './posts-2027';
import { CTA_TRAINING } from './posts-2027-working';

/**
 * Customers, choices and delegation. Same rules as posts-2027.ts: one page
 * per question, nothing invented, every example company labelled as imagined.
 */

const PUBLISHED = { date: '27 December 2026', isoDate: '2026-12-27' };

export const posts2027Customers: Post[] = [
  {
    slug: 'crm-for-small-business-2027',
    tag: 'Automation',
    title: { before: 'CRM for a Small Business in 2027: ', em: 'Do You Need One, and How to Choose' },
    plainTitle: 'CRM for a Small Business in 2027: Do You Need One, and How to Choose',
    standfirst:
      'The most expensive CRM is the one that nobody fills in. The second most expensive is the salesperson’s memory, on the day the salesperson leaves.',
    description:
      'CRM for a small business: signs that you need one, what it must do, how to test two in two weeks, what it really costs, and how to get the team to use it.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/crm-test-sheet.png',
    related: ['excel-dashboard-for-sales-2027', 'sales-pipeline-stages-2027'],
    tldr:
      'A small business needs a CRM when customers are forgotten, when two people call the same one, or when somebody leaves and takes the history along. Before you buy, keep one shared sheet for a month to learn which details you really use. Then test two systems for two weeks with real enquiries on a phone. Choose the one that your least patient salesperson keeps up to date. The important question is not what it can do but what people will enter.',
    body: [
      h2('What is a CRM?'),
      p('CRM stands for customer relationship management. In practice it is a shared list: who the customers are, what was said, what they bought, and what happens next. Everything else, such as emails, reports and automatic messages, is built on that list. If the list is empty or wrong, the rest is decoration.'),
      h2('How do you know that you need one?'),
      table(
        ['What happens', 'A sheet is enough', 'Time for a CRM'],
        ['Number of open enquiries', 'Up to about 30', 'More than you can see on one screen'],
        ['People who talk to customers', 'One or two', 'Three or more'],
        ['Follow-ups', 'You remember them', 'Customers remind you'],
        ['When someone is ill', 'You can take over', 'Nobody knows what was promised'],
        ['Where enquiries arrive', 'One place', 'Phone, website, messages, fairs']
      ),
      p('Two or more in the right-hand column is a good reason to look. The numbers are rough guides and not limits.'),
      h2('What should you do before you buy?'),
      ol(
        'Keep a shared sheet for four weeks: name, need, amount, stage, next date, owner.',
        'Look at which columns people filled in. Those are the ones you need.',
        'Agree on the [stages](/blog/sales-pipeline-stages-2027), named by what the buyer did.',
        'Clean the customer list. Remove doubles, and people who asked not to be contacted.',
        'Write down three questions the system has to answer on Monday morning.'
      ),
      p('If the sheet was not filled in for four weeks, a CRM will not be either. Find out why first. It is usually too many columns, or no visible use for the person who types.'),
      h2('What must it be able to do?'),
      ul(
        'Add an enquiry on a phone in under a minute, standing in a car park.',
        'Show each person what is due today.',
        'Keep the whole history of a customer in one place.',
        'Let you decide who sees what.',
        'Export everything into a file, at any time, without asking anybody.',
        'Connect with the channel your enquiries really come from.'
      ),
      p('Everything else is “nice to have”. Test the export on the first day. It is the emergency exit.'),
      sheet(
        'crm-test-sheet',
        'CRM test sheet comparing two systems on adding an enquiry, today’s list, history, export, cost for a year and days it was filled in',
        'A blank test sheet made for this article. The last row, days it was really filled in, decides.'
      ),
      h2('How do you test it?'),
      p('Take two systems, not seven. Give each two weeks, or let two people use each one. Enter only real enquiries. Include the person who likes computers least. At the end, do not ask “Which one do you like?” Count: how many enquiries came in, how many are in the system, and how many have a next date? An imagined result: in system A 38 of 40, in system B 21 of 40. B had the nicer charts.'),
      h2('What does it really cost?'),
      table(
        ['Cost', 'Ask'],
        ['Licence for each person', 'Which plan includes what we tested? What after the first year?'],
        ['Setting it up', 'Who does it, and in how many days?'],
        ['Connections to other systems', 'Included, or extra each month?'],
        ['Time', 'Ten minutes a day for each person'],
        ['Leaving', 'In which format do we get our data?']
      ),
      p('For five people, ten minutes a day are more than four hours a week. That is often the largest cost, so each field you leave out saves money.'),
      h2('How do you get the team to use it?'),
      p('Make it useful for them before it is useful for you. The system reminds them, finds the phone number and writes the quotation. Then set one rule: “If it is not in there, we do not talk about it in the meeting.” The owner follows it too. And do not use it to count calls and scold people. They will enter calls, and you will have many calls.'),
      h2('What about customers’ data?'),
      p('You are now keeping personal data in one place, which is good for order and attractive to thieves. Give everyone their own login. Remove it on the day someone leaves. Collect only what you need, and do not write remarks that you would not show to the customer. Check the data protection rules that apply to you.'),
      h2('When should you not buy one?'),
      p('If you have twenty regular customers who order every week, a good order list is better. If everyone in the shop pays and leaves, you need a till. And if sales are poor because the offer is unclear, a CRM will only show you that more neatly.'),
      note(
        'My interest in this',
        'I run sales training, and Distk.in, which I founded, does automation work, which can include connecting such systems. I have named no product here, so that you can test without a favourite.'
      ),
    ],
    faqs: [
      {
        q: 'Can I use Excel as a CRM?',
        a: 'Yes, as long as one or two people keep it up to date and you can see all open enquiries at a glance. It is also the best preparation, because you learn which details you need. Change when people overwrite each other or forget follow-ups.',
      },
      {
        q: 'Is a free CRM good enough?',
        a: 'It may be, for a small team. Check how many users and contacts are included, whether you can export your data, and what the next plan costs. A free system that you outgrow within six months still costs you the time to move.',
      },
      {
        q: 'How long does it take to introduce a CRM?',
        a: 'For a small team, plan about a month: a week to clean the list and set up stages, two weeks of testing with real enquiries, and a week to correct what annoyed people. Move only active customers at first. Old ones can follow later.',
      },
    ],
    takeaways: [
      'Keep a shared sheet for a month first.',
      'Test two systems with real enquiries.',
      'Count what was entered, not the features.',
      'Try the export on day one.',
      'Make it useful for the person who types.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'delegation-of-work-2027',
    tag: 'Growth',
    title: { before: 'Delegation of Work in 2027: ', em: 'How to Hand It Over and Not Take It Back' },
    plainTitle: 'Delegation of Work in 2027: How to Hand It Over and Not Take It Back',
    standfirst:
      '“It is quicker if I do it myself.” True. It was true yesterday as well, and it will be true every day until you retire.',
    description:
      'Delegation of work for owners and managers: what to hand over first, five levels of freedom, what to say, how to check without hovering, and what to keep.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/delegation-sheet.png',
    related: ['how-to-write-an-sop-2027', 'how-to-coach-a-salesperson-2027', 'skill-matrix-2027'],
    tldr:
      'Good delegation of work means handing over a result and the right to decide. Start with a task that comes back every week and that someone else could do 80 percent as well. Say what a good result looks like, what they may decide alone, by when, and when you will both look at it. Then stay out of it. If it comes back to you with a question, ask, “What would you do?” Keep people, money and direction for yourself.',
    body: [
      h2('Why is it so hard?'),
      p('Because you are good at it. Because it went wrong once. Because it feels lazy. And because being needed is pleasant. All of this is human. The price is that nothing can be decided while you are in the dentist’s chair.'),
      h2('What should you hand over first?'),
      p('Write down for one week what you do, in half hours. Then sort.'),
      table(
        ['Kind of work', 'What to do with it'],
        ['Comes back often, and can be explained', 'Hand it over first'],
        ['Someone else does it better', 'Hand it over today'],
        ['Would teach somebody something', 'Hand it over with time to learn'],
        ['Nobody would miss it', 'Stop doing it'],
        ['Hiring, dismissing, pay, large promises, direction', 'Keep it'],
        ['A conflict that you caused', 'Keep it. Really']
      ),
      p('Do not hand over only what you hate. People notice, and they are right.'),
      h2('How much freedom do you give?'),
      p('Most quarrels about delegation are about this. You thought that they would ask. They thought that they could decide. So say the level aloud.'),
      table(
        ['Level', 'What you say'],
        ['1', '“Find out about it and tell me. I will decide.”'],
        ['2', '“Suggest something. We will decide together.”'],
        ['3', '“Decide, and tell me before you do it.”'],
        ['4', '“Do it, and tell me afterwards.”'],
        ['5', '“It is yours. I only want to know if something is on fire.”']
      ),
      p('A new person may start at 2. The aim is to move up a level every few weeks. If someone has been at level 2 for two years, one of you is afraid.'),
      h2('What do you say when you hand it over?'),
      note(
        'An imagined example',
        '“Nisha, I would like you to take over ordering the packing material. The result is that we never run out, and never have more than a month’s worth. You may spend up to ₹40,000 a month without asking. Above that, call me. The two suppliers know about you. Let us look at it on the first Monday of each month. What do you need from me in order to start?”'
      ),
      p('It contains a result, a limit, a contact and a date. It does not describe how. If the way really matters, there is a [written procedure](/blog/how-to-write-an-sop-2027).'),
      sheet(
        'delegation-sheet',
        'Delegation sheet with the task, the result, who takes it, the level of freedom, the limit, the first look and what was learned',
        'A blank sheet made for this article. Fill in the limit in rupees, and half of the questions will never be asked.'
      ),
      h2('How do you check without hovering?'),
      p('Agree on the dates beforehand. Then you do not have to ask in between, and they do not have to wonder. Look at the result and not at the way. If it is good, but different from how you would have done it, say “Good” and bite your tongue. If it is not good, ask what they saw and what they would change, before you say anything.'),
      h2('What do you do when it comes back to you?'),
      p('It will. Somebody puts their head round the door: “Sir, the supplier has raised the price. What should I do?” If you answer, you have the job again. Ask, “What would you do?” Usually they know. Say, “Do that.” After five such talks, the door stays closed.'),
      p('There is one exception. If they lack information that only you have, give it to them. And next time, give it to them earlier.'),
      h2('What if something goes wrong?'),
      p('Begin with small things, so that it can. Protect the person towards the customer: “We made a mistake.” Later, talk about it in private: what happened, what do we change? Then give the same job back to the same person. If you take it away after the first mistake, the whole company has learned that it is safer not to accept anything from you.'),
      h2('How do you delegate to people who are busy already?'),
      p('Ask what should stop. “If you take this, what can we leave out?” Delegating without taking something away is only passing on your overtime. And if the new task is worth more than the old one, that belongs in the next talk about pay.'),
      h2('Can you delegate to AI?'),
      p('Parts of a task: a first draft, a list, a summary. Not the responsibility for it. Someone has to check it and put their name to it. So the question “Who is this handed to?” still needs a person as an answer.'),
      h2('When should you not delegate?'),
      p('In an emergency that you have seen before and others have not. When you want to get rid of an unpleasant conversation. When you do not know yourself what you want: think first, then hand it over. And if you have nobody, the first task is not delegation. It is [describing the job](/blog/how-to-write-a-job-description-2027) that you want to fill.'),
    ],
    faqs: [
      {
        q: 'What is delegation of work?',
        a: 'Giving another person responsibility for a result, together with the information, the time and the right to decide what they need for it. If you hand over the work but keep every decision, you have not delegated. You have found an extra pair of hands.',
      },
      {
        q: 'What tasks should a manager not delegate?',
        a: 'Hiring and dismissing, pay, praise and criticism of your own team, large promises to customers, and the direction of the company. You can let others prepare these. The decision, and the conversation, stay with you.',
      },
      {
        q: 'How do I delegate without losing control?',
        a: 'Agree on the result, a limit for money or risk, and fixed dates to look at it. Say clearly what has to be reported at once. You then know more than someone who asks every hour, because people tell you things before they become problems.',
      },
    ],
    takeaways: [
      'Hand over the result and not the steps.',
      'Say aloud how much freedom there is.',
      'Set a limit in rupees.',
      'Answer “What should I do?” with “What would you do?”',
      'After a mistake, give the job back to the same person.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'customer-journey-map-example-2027',
    tag: 'Growth',
    title: { before: 'Customer Journey Map Example for 2027: ', em: 'Walk It Before You Draw It' },
    plainTitle: 'Customer Journey Map Example for 2027: Walk It Before You Draw It',
    standfirst:
      'On the map, there is an arrow from “Enquiry” to “Quotation”. In real life, there is a Thursday, a Friday, a weekend, and a customer who has stopped waiting.',
    description:
      'A customer journey map example for a small company, with the steps, waits and doubts at each stage, how to make one in a morning and what to repair first.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/journey-sheet.png',
    related: ['customer-persona-2027', 'customer-retention-strategies-2027', 'lead-time-vs-cycle-time-2027'],
    tldr:
      'A customer journey map shows, step by step, what a customer does, waits for and worries about, from the first thought to buying again. For a small company, six to eight steps on one sheet are enough. Make it by going through it yourself as a customer, with a watch, and by asking five real ones. Mark the longest wait and the greatest doubt. Repair one of them this month. A map that does not change anything is a drawing.',
    body: [
      h2('What is a customer journey map?'),
      p('A table or drawing of the way a customer goes with you. The important thing is the point of view. Your process begins with an enquiry. Theirs began weeks earlier, when the tap started to drip. Yours ends with the payment. Theirs ends when they use the thing, or curse it.'),
      h2('What does an example look like?'),
      p('An imagined company that installs water softeners.'),
      table(
        ['Step', 'What the customer does', 'Waits', 'Doubts'],
        ['1. Notices', 'White marks on the taps, a neighbour mentions it', '', 'Is it harmful?'],
        ['2. Looks', 'Searches on the phone, finds four companies', '', 'Who is honest?'],
        ['3. Asks', 'Fills in a form on Thursday evening', '4 days', 'Did it arrive?'],
        ['4. Visit', 'Takes half a day off', '3 hours', 'Will they come today?'],
        ['5. Decides', 'Receives a price, asks the family', '6 days', 'What does it cost each year?'],
        ['6. Installation', 'Clears out the cupboard', '1 day', 'Will the wall be damaged?'],
        ['7. Uses it', 'Salt has to be refilled', '', 'Which salt, and when?'],
        ['8. After a year', 'Nobody calls', '', 'Whom do I ask?']
      ),
      p('The company thought that its weak point was the price. The map shows something else. After the form, the customer hears nothing for four days, and in that time, two others have called.'),
      h2('How do you make one in a morning?'),
      ol(
        'Choose one kind of customer and one purchase. Not “our customers”.',
        'Do it yourself. Fill in your own form. Call your own number at 6:10 in the evening. Order something.',
        'Write down each step with the time.',
        'Listen to five customers: “What happened then? How long did it take? What did you wonder?”',
        'Put the steps on a wall, one sheet of paper for each. Add the wait and the doubt.',
        'Ask those who do the work where it usually gets stuck.',
        'Mark the longest wait in red, and the greatest doubt in blue.'
      ),
      p('The second step is the one people leave out, because it is embarrassing. That is why it is worth it.'),
      sheet(
        'journey-sheet',
        'Customer journey sheet with step, what the customer does, how long they wait, their doubt, who is responsible and what we change',
        'A blank sheet made for this article. Fill in the column for the wait with a watch and not from memory.'
      ),
      h2('What should you repair first?'),
      p('The place where people leave. If you do not have figures, take the longest wait before the purchase. In the example, one message is enough: “We have your enquiry. Farah will call you tomorrow between 10 and 12.” It costs nearly nothing and answers the doubt “Did it arrive?”'),
      p('After that, look at the end. The last part is almost always empty, because no one in the company is responsible for it. A call after three weeks, and one after eleven months, turn step 8 into a new step 1, for the neighbour.'),
      h2('How do you use the doubts?'),
      p('Each doubt is a question that you can answer before it is asked. “What does it cost each year?” belongs beside the price. “Will the wall be damaged?” is a photograph. “Will they come today?” is a message when the technician sets off. You do not need a campaign. You need eight sentences in eight places.'),
      h2('What mistakes are common?'),
      ul(
        'Drawing your own departments and calling it a journey.',
        'Making it up in a meeting. Then it shows how you hope it is.',
        'Small faces with moods that nobody asked about.',
        'Putting five kinds of customers on one map.',
        'Hanging it up and leaving it there. Look again after three months, with a watch.'
      ),
      h2('Do you need software for it?'),
      p('No. Paper, a pen and a wall. Take a photograph at the end. If several places have to work with it, copy it into a table. Special programs make it prettier, and prettier maps are changed less often.'),
      h2('When is a map not useful?'),
      p('If customers walk in, buy bread and leave, stand at the counter for an hour instead. If you already know what is broken, repair it. And if you cannot change anything about the steps, for instance because a dealer owns them, make the map together with the dealer, or leave it.'),
      note(
        'My interest in this',
        'I run brand and sales sessions, and walking through the customer’s way is a good beginning for both. You can do it on your own by lunchtime.'
      ),
    ],
    faqs: [
      {
        q: 'What are the stages of a customer journey map?',
        a: 'Often they are called awareness, consideration, purchase, use and loyalty. For a small company, plain words are more useful: notices, looks, asks, decides, receives, uses, comes back. Use the steps your customers really go through, even if there are eight.',
      },
      {
        q: 'What is the difference between a customer journey and a sales pipeline?',
        a: 'The pipeline shows how far a deal has come from your side. The journey shows what the customer goes through, including the time before they contact you and after they have paid. A deal can look healthy in the pipeline while the customer is losing patience.',
      },
      {
        q: 'How long does it take to make a customer journey map?',
        a: 'A morning for a first version, if you go through the steps yourself, and a few days to talk to five customers. If it takes months, it has become a project of its own. The first repair should happen within the same month.',
      },
    ],
    takeaways: [
      'Begin before the enquiry, and end after the payment.',
      'Go through it yourself, with a watch.',
      'Write down the wait and the doubt.',
      'Repair the longest wait first.',
      'Look again after three months.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'competitor-analysis-example-2027',
    tag: 'Brand',
    title: { before: 'Competitor Analysis Example for 2027: ', em: 'One Page, Fair Means, One Decision' },
    plainTitle: 'Competitor Analysis Example for 2027: One Page, Fair Means, One Decision',
    standfirst:
      'You know your competitor’s new logo, their Diwali offer and what they paid for the stall. Do you know why your last customer chose them?',
    description:
      'A competitor analysis example for a small company: who your real competitors are, what to compare, fair ways to find out, a filled table and what to do next.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/competitor-sheet.png',
    related: ['market-research-for-small-business-2027', 'unique-selling-proposition-2027', 'swot-analysis-example-2027'],
    tldr:
      'A useful competitor analysis compares you with the three alternatives your customers really consider, and “do nothing” is often one of them. Compare what matters to the buyer: price for the whole job, speed, risk, proof and service afterwards. Find out by buying, reading reviews and asking customers who chose someone else. Never pretend to be somebody you are not. End with one decision: what we will do better, what we will leave to them, and what we will say.',
    body: [
      h2('Who are your real competitors?'),
      p('Not everyone in your trade. Ask your last ten customers, “What would you have done if we did not exist?” The answers usually include one company you know, one you have never heard of, and two that are not companies at all: a cousin who can do it, and leaving it as it is.'),
      table(
        ['Kind', 'Example for an imagined office cleaning company'],
        ['Direct', 'Another cleaning company in the same area'],
        ['Different solution', 'Employing a cleaner directly'],
        ['Do it yourself', 'The office boy does it on Saturday'],
        ['Do nothing', '“It is not that dirty”']
      ),
      p('The last two win more often than people think, and nobody studies them.'),
      h2('What should you compare?'),
      p('What the buyer compares. Leave out number of employees, founding year and followers, unless customers mention them.'),
      h2('What does a filled example look like?'),
      p('The same imagined cleaning company, seen from the view of an office with 40 people.'),
      table(
        ['What matters', 'We', 'Company B', 'Own cleaner'],
        ['Cost a month, everything included', '₹32,000', '₹26,000', '₹19,000 plus leave and material'],
        ['When someone is ill', 'Replacement the same day', 'Next day, sometimes', 'Nobody comes'],
        ['Who checks', 'A supervisor, weekly', 'When you complain', 'You do'],
        ['Contract', '1 month notice', '12 months', 'Employment'],
        ['What reviews praise', 'Reliable', 'Cheap, friendly', ''],
        ['What reviews complain about', 'Slow to send invoices', 'Staff changes', '']
      ),
      p('Now you can see it. Company B is cheaper, and will remain so. The strong point is the day when somebody is ill, and the short notice. And your own weak point is written there as well: the invoices.'),
      sheet(
        'competitor-sheet',
        'Competitor sheet with what matters to the buyer, our company, two alternatives, doing nothing, the source of each fact and the decision',
        'A blank sheet made for this article. If you cannot name a source for an entry, write a question mark.'
      ),
      h2('How do you find out by fair means?'),
      ul(
        'Buy something from them, under your own name, and judge it honestly.',
        'Read their website and their conditions the way a customer does.',
        'Read reviews, both theirs and yours, and sort the complaints.',
        'Ask customers who came from them, “What made you change?” And do not ask for papers.',
        'Ask customers you lost, “What did they do better?”',
        'Listen to suppliers and dealers, without pressing them.',
        'Walk past at different hours.'
      ),
      p('Do not do the following: ask for a quotation under a false name, ask a new employee for their old customer list, or look at papers that were sent to you by mistake. It may be against the law. It is also how trust in your trade is lost, and you live in that trade.'),
      p('Never agree with a competitor on prices, areas or customers. That is against competition law in most countries, even if it is only said over tea.'),
      h2('What do you do with the result?'),
      ol(
        'Choose one thing that matters to buyers and in which you can be clearly better. Improve it further.',
        'Choose one thing you leave to the others. You do not have to be the cheapest as well.',
        'Repair one complaint about yourself. Here it is the invoices.',
        'Put it into one sentence that customers understand, and prove it. See [unique selling proposition](/blog/unique-selling-proposition-2027).'
      ),
      p('If no decision comes out of it, you have been gossiping with a table.'),
      h2('What do you say about competitors to a customer?'),
      p('Something fair. “They are a good choice if price comes first and you do not mind changes in staff. If you need someone to be there each morning, talk to us.” You will win trust, and lose only those who would have been unhappy with you. Speaking badly of others makes people wonder what you say about them.'),
      h2('How often should you do it?'),
      p('Once a year properly, and briefly when you lose three orders in a row to the same company. Do not look at their page every morning. It makes you nervous, and you begin to copy. Spend that time with a customer.'),
      h2('Can AI do the analysis?'),
      p('It can summarise public reviews and suggest questions. It may invent prices, or mix up two companies with similar names. Check each fact on the original page, and write the date beside it. Do not publish a comparison with a named competitor unless you can prove every line. There are laws about that too.'),
      h2('When is it a waste of time?'),
      p('When you have five customers and need fifty. Then your competitor is that nobody knows you. And when the result is certain beforehand, because the boss only wants to hear that they are worse. Use the afternoon to call three customers you lost. It is the same work, only honest.'),
    ],
    faqs: [
      {
        q: 'What should a competitor analysis include?',
        a: 'The three alternatives that customers really consider, the five or six things that matter to them, facts with a source and a date, what reviews praise and criticise, and a decision about what you will change. One page is enough for a small company.',
      },
      {
        q: 'How do I find out a competitor’s prices?',
        a: 'Look at their public prices, buy something, or ask customers what they paid in total, if they want to tell you. Do not ask for quotations under a false name. And never talk about prices with the competitor. That can be illegal.',
      },
      {
        q: 'What is the difference between competitor analysis and SWOT?',
        a: 'A competitor analysis compares you with others through the eyes of a buyer. A SWOT lists your own strengths, weaknesses, opportunities and threats. The first gives you facts for the second. Without it, “good quality” appears under strengths every year.',
      },
    ],
    takeaways: [
      'Ask customers what else they considered.',
      'Include “do nothing”.',
      'Write a source beside each fact.',
      'Use only fair means, and never discuss prices.',
      'Finish with one decision.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'customer-feedback-questions-2027',
    tag: 'Growth',
    title: { before: 'Customer Feedback Questions for 2027: ', em: 'Twenty That Get More Than “Good”' },
    plainTitle: 'Customer Feedback Questions for 2027: Twenty That Get More Than “Good”',
    standfirst:
      '“How was everything?” “Good, good.” You asked a question that has only one polite answer, and you got it.',
    description:
      'Twenty customer feedback questions for a form, a call or a visit, sorted by moment, with tips on length, timing, wording and what to do with the answers.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/feedback-sheet.png',
    related: ['net-promoter-score-calculation-2027', 'how-to-handle-angry-customers-2027', 'testimonial-examples-2027'],
    tldr:
      'Good customer feedback questions ask about one particular experience and allow a critical answer. “What nearly stopped you from ordering?” brings more than “Were you satisfied?” Ask no more than three questions at a time, soon after the event, and always include one open question. Read the answers every week, reply to the unhappy ones within two days, and tell customers what you have changed. If you do not have time to react, do not ask.',
    body: [
      h2('Which questions should you ask?'),
      p('Take two or three from the group that fits the moment. Do not send all twenty to anyone.'),
      table(
        ['Moment', 'Questions'],
        ['After an enquiry', '1. What made you contact us today? 2. What did you not find on our website? 3. How long did you wait for an answer, and was that all right?'],
        ['After a purchase', '4. What nearly stopped you from ordering? 5. What else did you consider? 6. Which part was more complicated than you expected?'],
        ['After delivery or a visit', '7. Did we come when we said? 8. What did we leave behind that we should not have? 9. What would you have liked to know beforehand?'],
        ['After a month of use', '10. What do you use it for most? 11. What do you no longer use? 12. What did you have to find out by yourself?'],
        ['After a complaint', '13. Is the problem solved, in your view? 14. How many times did you have to explain it? 15. What should have happened on the first day?'],
        ['When they order again', '16. What made you come back? 17. What has become worse?'],
        ['When they have left', '18. When did you decide to go? 19. What did you miss? 20. What do the others do better?']
      ),
      p('Number 14 is a small treasure. A number above one tells you exactly what to repair.'),
      h2('How do you phrase a good question?'),
      table(
        ['Weak', 'Why', 'Better'],
        ['“Were you satisfied with our excellent service?”', 'It gives the answer', '“How did the visit go?”'],
        ['“Was the staff friendly and fast?”', 'Two questions in one', '“Did we come when we said?”'],
        ['“Would you buy again?”', 'It asks about the future', '“What would you change before you buy again?”'],
        ['“Any suggestions?”', 'It is too wide', '“What is one thing we should fix first?”']
      ),
      h2('How long may a form be?'),
      p('Three questions, one minute. One with a scale, so that you can compare, one open, and one that asks whether you may call. Say at the top how long it takes, and keep to it. Long forms are completed by the very angry and the very bored.'),
      sheet(
        'feedback-sheet',
        'Feedback sheet with the moment, the question asked, the customer’s words, the kind of problem, who replies and what was changed',
        'A blank sheet made for this article. Write down the customer’s own words before you put them in a box.'
      ),
      h2('Form, message, call or face to face?'),
      ul(
        'Form: for many customers and the same simple questions.',
        'Message: for one question right after the event. Only to those who agreed to be contacted.',
        'Call: for unhappy customers and large ones. You hear the pause.',
        'Face to face: the best, when a different person asks than the one who did the work.',
        'A box on the counter: for those who do not want to say it to your face. Empty it every day.'
      ),
      h2('When should you ask?'),
      p('As soon as they can judge it. After a meal, that is at once. After a repair, a few days. After a training session, two weeks, when you can see whether anything has stayed. Do not ask while they are paying, and never by asking them to give you five stars.'),
      h2('What do you do with the answers?'),
      ol(
        'Read them each week, aloud, with the people who do the work.',
        'Answer the unhappy ones within two days. A person, with a name.',
        'Sort the words into five heaps. Count them each month.',
        'Choose one heap and repair one thing.',
        'Tell customers: “Several of you told us that nobody could find the entrance. There is a sign now.”'
      ),
      p('The fifth step brings the next answers. People stop giving feedback when they believe that it falls into a hole.'),
      h2('May you offer something in return?'),
      p('A small thank you to everyone who answers, whether they are pleased or not, is fine. A gift for a good review is not. Review sites forbid it, and in several countries it is against the law. Do not ask only your happy customers for public reviews and send the others to a private form either.'),
      h2('What about data?'),
      p('Say why you are asking and what you will do with it. Do not ask for a name if you do not need it. If you want to quote someone publicly, ask separately, and show them the exact text.'),
      h2('When should you not ask?'),
      p('When you already know the answer. If everyone complains about parking, find a place to park. When you cannot change anything about it: do not ask about opening hours if they are fixed. And when you have asked the same people last month. Silence is also an answer. Sometimes it means, “You did not do anything with the last one.”'),
    ],
    faqs: [
      {
        q: 'What are good questions to ask for customer feedback?',
        a: 'Questions about one particular event, such as “What nearly stopped you from ordering?”, “Did we come when we said?” and “What should we fix first?” They can be answered honestly without being rude. General questions bring general praise.',
      },
      {
        q: 'How many questions should a feedback form have?',
        a: 'Three are enough for most purposes: one with a scale, one open question, and one asking whether you may get in touch. If you need to know more, call five customers. You will learn more in those calls than from ten additional boxes.',
      },
      {
        q: 'How do I get more customers to give feedback?',
        a: 'Ask soon after the event, ask one thing, let a person ask, and show what has changed because of earlier answers. Tell them how long it takes. A reminder after a few days is all right. A third one is not.',
      },
    ],
    takeaways: [
      'Ask about one event and not about everything.',
      'Three questions at most.',
      'Allow a critical answer.',
      'Reply to unhappy customers within two days.',
      'Tell people what you changed.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'minimum-viable-product-examples-2027',
    tag: 'Growth',
    title: { before: 'Minimum Viable Product Examples for 2027: ', em: 'Test the Doubt, Not the Whole Idea' },
    plainTitle: 'Minimum Viable Product Examples for 2027: Test the Doubt, Not the Whole Idea',
    standfirst:
      'A first version is not a bad version of everything. It is a good version of the one thing you are not sure about.',
    description:
      'Minimum viable product examples for shops, services, factories and software, how to choose the smallest honest test, set a limit and decide what comes next.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/mvp-sheet.png',
    related: ['how-to-find-product-market-fit-2026', 'market-research-for-small-business-2027', 'how-to-sell-a-product-2027'],
    tldr:
      'A minimum viable product is the smallest honest offer that shows whether people will really pay for your idea. Begin with your greatest doubt: do they want it, can we deliver it, or will they pay enough? Then choose a test for that doubt, such as doing the work by hand, taking orders in advance or selling one product for two Saturdays. Set the limit and the number that means “stop” beforehand. Be honest with customers that it is a trial.',
    body: [
      h2('What is a minimum viable product?'),
      p('Take the words from the back. Product: somebody gets something and pays for it. Viable: it really helps them. Minimum: nothing more than is needed to learn. If you leave out “viable”, you annoy people. If you leave out “minimum”, you have built a whole company on a guess.'),
      h2('What do examples look like?'),
      p('All imagined. The method matters and not the company.'),
      table(
        ['Idea', 'Greatest doubt', 'Smallest honest test'],
        ['A bakery without sugar', 'Will people come back?', 'One cake, two Saturdays at a market, count who returns'],
        ['An app that finds tutors', 'Will parents trust us?', 'Ten families by phone, matched by hand, paid by the hour'],
        ['A spare part made of a new material', 'Does it last?', 'Twenty pieces with three customers for 60 days, old part ready beside it'],
        ['Office lunches by subscription', 'Will they pay for a month in advance?', 'One building, one menu, four weeks'],
        ['A course on export papers', 'Is it worth the price?', 'One evening for eight people, full price, money back if it does not help'],
        ['Software for clinics', 'Which part do they need?', 'Do the job for two clinics in a spreadsheet'],
        ['A second branch', 'Is there enough demand?', 'A stall or a rented corner for six weeks']
      ),
      p('None of them needs an app, a logo or a loan. And in each, somebody pays.'),
      h2('How do you find your greatest doubt?'),
      ol(
        'Finish this sentence: “This only works if …” Write down as many endings as you can.',
        'Put a cross beside those you have only assumed.',
        'Which of them would end the whole idea if it were wrong?',
        'That is your doubt. Test it first, even if another one would be more fun.'
      ),
      p('Technical people like to test whether it can be built. The question is usually whether anybody wants it.'),
      sheet(
        'mvp-sheet',
        'First version sheet with the greatest doubt, the smallest honest test, who it is for, limit in time and money, stop number and result',
        'A blank sheet made for this article. Fill in the box “We stop if” before the first customer has said anything nice.'
      ),
      h2('What makes a test honest?'),
      ul(
        'Customers know that it is a trial, and what is not ready yet.',
        'If you take money in advance, say when you will deliver, and give it back if you cannot.',
        'If a person does the work behind the scenes, do not claim that it is a machine.',
        'Nobody is put at risk. For food, health, children, electricity and money, you need the licences and the safety from the first piece on.',
        'You do not show invented customers or numbers.'
      ),
      p('The third point has a good side. If you do the work by hand for ten customers, you learn more about it than from any plan.'),
      h2('How do you set the limit?'),
      p('Before you start, write three lines. “We will spend at most ₹40,000 and six weeks. We go on if at least 12 of 30 come back and pay full price. We stop if it is fewer than 5.” What lies in between means: change one thing and try once more. Without the line for stopping, every result can be explained as encouraging. People are very talented at that.'),
      h2('What counts as a result?'),
      table(
        ['Weak', 'Stronger'],
        ['“Great idea!”', 'They paid'],
        ['200 likes', 'They came a second time'],
        ['“I would buy it”', 'They asked when they could have more'],
        ['Friends bought it', 'Strangers bought it'],
        ['They took it for free', 'They paid the full price']
      ),
      h2('What do you do next?'),
      p('If it worked, do not build everything now. Ask what the next doubt is. It is often, “Can we do this for a hundred without me?” Then test that. If it did not work, talk to those who said no and to those who came only once. Sometimes the idea was right and the customer was wrong. When many come back without being asked, you are getting close to [product market fit](/blog/how-to-find-product-market-fit-2026).'),
      h2('How do established companies use it?'),
      p('In the same way, and it is harder, because there is a name to lose. Test with a few trusted customers. Use a different label if necessary. Give it to a small team that does not have to ask six people. And protect them if the result is no. A clear no after six weeks is one of the cheapest things a company can buy.'),
      h2('When should you not start small?'),
      p('When half of it is dangerous. A bridge, a medicine or a lift has no first version for customers. When the law requires the complete thing. And when it is only useful as a whole, such as a phone network with a single phone. Even then, you can test on paper whether people want it. Ask a specialist before you test anything that could harm someone.'),
      note(
        'My interest in this',
        'I work with founders on sales, brand and automation. At this stage, ten conversations with customers will help you more than I can.'
      ),
    ],
    faqs: [
      {
        q: 'What is a simple example of a minimum viable product?',
        a: 'Somebody wants to build an app that finds tutors. Before that, they match ten families with tutors by phone and take a fee. If the families pay and come back, the app is worth thinking about. If not, they have saved the cost of the app.',
      },
      {
        q: 'What is the difference between an MVP and a prototype?',
        a: 'A prototype shows whether something works or how it feels, and usually only you and a few testers see it. An MVP is sold to real customers, who use it and pay. The prototype answers “Can we?” The MVP answers “Does anybody want it?”',
      },
      {
        q: 'How much should a minimum viable product cost?',
        a: 'As little as possible to answer one question, and never more than you could lose without harm. Many tests for services and shops need more time than money. If the first version needs a loan, look for a smaller question.',
      },
    ],
    takeaways: [
      'Start with the greatest doubt.',
      'Do it by hand before you build it.',
      'Write down “We stop if” first.',
      'Payment and return count, praise does not.',
      'No experiments with people’s safety.',
    ],
    cta: CTA_TRAINING,
  },
];
