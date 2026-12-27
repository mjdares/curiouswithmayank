import type { Post } from './posts';
import { CTA_AI, CTA_SALES, h2, note, ol, p, sheet, table, ul } from './posts-2027';

/**
 * Meetings, money, stock, speaking and customer care. Topics with search
 * demand that the rest of the Journal does not cover. Same rules as
 * posts-2027.ts: one page per question, nothing invented, and every example
 * company labelled as imagined.
 */

const PUBLISHED = { date: '26 December 2026', isoDate: '2026-12-26' };

export const CTA_TRAINING = {
  heading: 'Want to work on this with your team?',
  text: 'The training page lists each programme, who it suits and what I ask for first.',
  label: 'See the training programmes',
  href: '/training',
};

export const CTA_SPEAKING = {
  heading: 'Planning an event for business owners?',
  text: 'The speaking page lists the subjects, the formats and what I need from an organiser.',
  label: 'See the speaking page',
  href: '/speaking',
};

export const CTA_PODCAST = {
  heading: 'Hear how the conversations turn out',
  text: 'The podcast talks to founders and specialists about how they built what they built.',
  label: 'Listen to the podcast',
  href: '/podcast',
};

export const posts2027Working: Post[] = [
  {
    slug: 'minutes-of-meeting-format-2027',
    tag: 'Growth',
    title: { before: 'Minutes of Meeting Format for 2027: ', em: 'One Page That People Act On' },
    plainTitle: 'Minutes of Meeting Format for 2027: One Page That People Act On',
    standfirst:
      'Nobody has ever reread four pages of who said what. They look for their own name, and what they promised.',
    description:
      'A simple minutes of meeting format with a filled example: what to write, what to leave out, how to record decisions and tasks, and when to send them out.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/minutes-sheet.png',
    related: ['meeting-agenda-format-2027', 'how-to-write-an-sop-2027', 'email-etiquette-2027'],
    tldr:
      'A good minutes of meeting format fits on one page and has five parts: the basics (date, people, purpose), decisions, tasks with one name and one date each, open questions, and the next meeting. Write decisions and tasks during the meeting, read them aloud before people leave, and send them the same day. Leave out who said what, unless there is a legal reason to keep it. Board and shareholder meetings have their own rules.',
    body: [
      h2('What are minutes of a meeting?'),
      p('A short written record of what was decided and who will do what. They are not a transcript. They exist for three readers: the person who has a task, the person who was absent, and you in three months, when somebody says, “We never agreed to that.”'),
      h2('What is the format?'),
      table(
        ['Part', 'What to write', 'Length'],
        ['Basics', 'Date, purpose, who was there, who was absent', 'Three lines'],
        ['Decisions', 'What was settled, in full sentences', 'One line each'],
        ['Tasks', 'What, who, by when', 'One row each'],
        ['Open questions', 'What was not settled, and what is needed to settle it', 'One line each'],
        ['Next meeting', 'Date, or “none needed”', 'One line']
      ),
      sheet(
        'minutes-sheet',
        'Minutes of meeting format with date, purpose, people, decisions, tasks with owner and due date, and open questions',
        'A blank format made for this article. If a task has two names beside it, it has no owner.'
      ),
      h2('What do filled minutes look like?'),
      p('An imagined example from a furniture workshop with fourteen people.'),
      note(
        'Weekly delivery meeting, Monday 11 January, 10:00 to 10:25',
        'Purpose: to stop late deliveries in the west zone. Present: Asha, Imran, Joseph. Absent: Kavya. Decided: from 18 January, no order is promised in under nine days. Decided: Friday loading moves to 4 pm. Open: do we need a second driver? We need last month’s overtime figures first.'
      ),
      table(
        ['Task', 'Who', 'By'],
        ['Tell the six customers with January orders about the new time', 'Imran', 'Wed 13 Jan'],
        ['Bring the overtime figures for December', 'Kavya', 'Mon 18 Jan'],
        ['Change the delivery line on the quotation', 'Asha', 'Tue 12 Jan']
      ),
      p('Kavya was absent and still got a task. So somebody has to phone her. A task given to a person who was not in the room is only a wish until they have said yes.'),
      h2('How do you write minutes while the meeting is going on?'),
      ol(
        'Prepare the page beforehand, with the date, the names and the agenda.',
        'Listen for two kinds of sentence: “So we will” and “Can you”. The first is a decision and the second is a task.',
        'When a talk ends without either, ask: “What did we decide?”',
        'Write the task with a verb. “Call the supplier”, not “Supplier issue”.',
        'Take the last three minutes to read the decisions and tasks aloud.'
      ),
      p('The fifth step prevents most arguments. If somebody understood it differently, you find out while everyone is still sitting down.'),
      h2('What should you leave out?'),
      ul(
        'Who argued with whom. Record the result.',
        'Compliments, jokes and the history of the problem.',
        'Private details about a person’s health, pay or family.',
        'Anything you would not want a customer or a court to read.'
      ),
      p('There is one exception. If a person asks for their disagreement to be recorded, record it, in one neutral line.'),
      h2('Who should write them?'),
      p('Not always the youngest person, and not the one who leads the talk. Let the job move round. People who have written minutes speak more clearly in the next meeting, because they have seen how hard it is to find the decision in ten minutes of opinions.'),
      h2('Can AI write the minutes?'),
      p('It can help. A recording and a summary save typing. But a tool cannot tell a decision from a loud suggestion with any certainty, and it may give a task to the wrong person. Ask everyone before you record, check what the tool does with the audio, and let a person confirm every decision and name. Do not record meetings about pay, health or discipline this way.'),
      h2('When should you send them?'),
      p('The same day, in the message itself and not as an attachment that nobody opens. Put the tasks at the top. Begin the next meeting with that list: done, not done, or no longer needed. If you never look at the tasks again, people learn within three weeks that minutes do not matter.'),
      h2('When do you need formal minutes?'),
      p('Company law sets rules for board meetings and general meetings, about what has to be recorded, who signs and how long it is kept. Societies, trusts and housing associations usually have rules too. Ask your company secretary or accountant for the right format. This page is for ordinary working meetings.'),
      h2('When can you skip minutes?'),
      p('For a five-minute check in the morning, a list on the wall is enough. And if a meeting regularly ends with nothing to write, the problem is not the format. Try a month without that meeting.'),
    ],
    faqs: [
      {
        q: 'What should be included in minutes of a meeting?',
        a: 'The date, the purpose, who was present and absent, the decisions, the tasks with one name and a date each, open questions and the next meeting. One page is enough for most working meetings. Leave out long accounts of the discussion.',
      },
      {
        q: 'What is the difference between an agenda and minutes?',
        a: 'The agenda is written before and says what should be decided. The minutes are written during and after, and say what was decided. If you put the same headings in both, the minutes are half finished before the meeting begins.',
      },
      {
        q: 'How soon should minutes be sent?',
        a: 'On the same day, while people can still remember and correct them. After two days, everybody has their own version. If you need longer than twenty minutes to finish them, you are probably writing too much.',
      },
    ],
    takeaways: [
      'One page: basics, decisions, tasks, questions, next date.',
      'Every task gets one name and one date.',
      'Read the tasks aloud before people leave.',
      'Send them the same day, in the message.',
      'Start the next meeting with the old list.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'meeting-agenda-format-2027',
    tag: 'Growth',
    title: { before: 'Meeting Agenda Format for 2027: ', em: 'Write Questions, Not Topics' },
    plainTitle: 'Meeting Agenda Format for 2027: Write Questions, Not Topics',
    standfirst:
      '“Marketing” is not an agenda item. It is a department. “Do we take the stall in Pune, yes or no?” is an agenda item.',
    description:
      'A meeting agenda format that ends in decisions: write each item as a question, give it a time and an owner, with examples for weekly, client and sales meetings.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/agenda-sheet.png',
    related: ['minutes-of-meeting-format-2027', 'sales-workshop-agenda-2027', 'daily-standup-meeting-2027'],
    tldr:
      'A useful meeting agenda format has one purpose sentence and a short list of items, each written as a question with a time, an owner and the kind of result you want: decide, discuss or inform. Put the hardest decision first. Send it a day earlier with anything people have to read. If you cannot write a question for an item, take it out. If no question is left, cancel the meeting and send a message.',
    body: [
      h2('What is the format?'),
      p('Begin with one sentence: “By the end of this meeting we will have …”. If you cannot finish the sentence, you do not need the meeting yet. Then add the items.'),
      table(
        ['Question', 'Result', 'Who leads', 'Minutes'],
        ['Do we take the stall in Pune in March?', 'Decide', 'Neha', '15'],
        ['Why did four customers leave in the autumn?', 'Discuss', 'Vikram', '15'],
        ['What changes in the leave policy?', 'Inform', 'Sunil', '5'],
        ['Who does what by when?', 'Record', 'Whoever writes the minutes', '5']
      ),
      p('That is an imagined forty-minute meeting. The third item could have been a message. Keep it only if people are likely to have questions.'),
      sheet(
        'agenda-sheet',
        'Meeting agenda format with one purpose sentence and rows for the question, result wanted, leader, minutes and reading',
        'A blank format made for this article. The first line is the test. Finish it, or cancel.'
      ),
      h2('Why write questions?'),
      p('A topic invites people to talk. A question tells them when they can stop. Compare these.'),
      table(
        ['Topic', 'Question'],
        ['Website', 'Which of the two home pages do we use?'],
        ['Hiring', 'Do we offer the job to the second candidate or search again?'],
        ['Complaints', 'What will we change this month so that parcels do not arrive wet?'],
        ['Budget', 'Which ₹50,000 do we cut?']
      ),
      h2('In what order should the items go?'),
      p('Hard decisions first, while people are awake and everybody is still there. News last, because it can be cut. Many agendas do it the other way round. They spend twenty-five minutes on updates and then rush the only thing that mattered.'),
      h2('How much time should each item get?'),
      p('Guess, write it down, and compare it afterwards. Five minutes for news, fifteen for a decision with two clear options, thirty for a problem nobody understands yet. When the time is up, the leader asks: “Can we decide now, or what are we missing?” If something is missing, somebody gets the job of finding it, and you move on.'),
      h2('What should people receive beforehand?'),
      p('The agenda and anything longer than half a page, a day earlier. If you suspect that nobody has read it, begin with five silent minutes of reading. It feels strange the first time. It is faster than explaining the paper to six people who say that they have read it.'),
      h2('What do agendas for common meetings look like?'),
      ul(
        'Weekly team meeting, 25 minutes: last week’s tasks, done or not. What is stuck? What is the one thing for this week? Who does what?',
        'First client meeting, 45 minutes: what made you call us? What have you tried? What would a good result look like in six months? What happens next?',
        'Sales meeting, 30 minutes: which deals moved because the buyer did something? Which one do we stop? Who needs help on a call?',
        'One to one, 30 minutes: what is on your mind? What is in your way? What should I do differently? The employee’s questions come first.',
        'Review after a project, 45 minutes: what did we expect? What happened? What will we do differently, starting when?'
      ),
      h2('Who should be invited?'),
      p('Those who decide, those who know something the others do not, and those who will do the work. Everyone else can read [the minutes](/blog/minutes-of-meeting-format-2027). Let people leave after their item, and say so on the agenda, so that nobody feels rude.'),
      h2('What do you do when talk wanders off?'),
      p('Keep a corner of the board for “not today”. Write the point there, thank the person, and return to the question. At the end, give each of those points a name or cross it out. People let go of a subject when they can see that it has been written down.'),
      h2('When should you not hold the meeting?'),
      p('When only one person will speak. When the person who decides is not coming. When you want an opinion from each person: ask them separately, since the second speaker will always be influenced by the first. And when the true reason is that it is Monday and there has always been a meeting on Monday.'),
    ],
    faqs: [
      {
        q: 'How do you write a meeting agenda?',
        a: 'Write one sentence that says what you will have by the end. Add three to five items as questions, each with a leader, a time and the result you want. Put the hardest decision first, leave five minutes for tasks, and send it a day before.',
      },
      {
        q: 'How many items should be on an agenda?',
        a: 'Three to five for a meeting of up to an hour, and fewer if one of them is a difficult decision. If you have nine items, you probably have two meetings, or six messages that could simply be sent.',
      },
      {
        q: 'Who should prepare the agenda?',
        a: 'The person who called the meeting. They can ask others for items, but each item needs a question and a person to lead it. An open list to which everybody adds a topic becomes a long meeting with no owner.',
      },
    ],
    takeaways: [
      'Finish the sentence “By the end we will have …”.',
      'Write each item as a question.',
      'Hard decision first, news last.',
      'Send the reading a day early.',
      'No question left means no meeting.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'break-even-point-formula-2027',
    tag: 'Growth',
    title: { before: 'Break Even Point Formula in 2027: ', em: 'Worked Out for a Small Business' },
    plainTitle: 'Break Even Point Formula in 2027: Worked Out for a Small Business',
    standfirst:
      'There is a day each month when your business stops working for the landlord and starts working for you. It is worth knowing the date.',
    description:
      'The break even point formula explained with one worked example: units, sales value and per day, what happens if costs or prices change, and common mistakes.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/break-even-sheet.png',
    related: ['how-to-price-a-product-2027', 'working-capital-cycle-2027', 'unit-economics-2027'],
    tldr:
      'The break even point formula is: fixed costs ÷ (price per unit − variable cost per unit). It tells you how many units you must sell to cover all your costs. With fixed costs of ₹90,000 a month, a price of ₹120 and a variable cost of ₹75, you need 2,000 units. For the answer in rupees, divide fixed costs by the contribution margin: ₹90,000 ÷ 37.5 percent is ₹2,40,000. Then turn it into units per working day.',
    body: [
      h2('What is the break even point?'),
      p('The level of sales at which you make neither a profit nor a loss. Below it, each month eats your savings. Above it, each extra sale adds to your profit.'),
      h2('What is the formula?'),
      note(
        'Break even point',
        'In units: fixed costs ÷ (price − variable cost per unit). In rupees: fixed costs ÷ contribution margin, where contribution margin is (price − variable cost) ÷ price.'
      ),
      p('The part in brackets is called the contribution. It is what each sale contributes towards the rent. When the rent and the other fixed costs are paid, it becomes profit.'),
      h2('Which costs are fixed and which are variable?'),
      table(
        ['Cost', 'Fixed or variable?', 'How to tell'],
        ['Rent, salaries, insurance, software', 'Fixed', 'You pay it if you sell nothing'],
        ['Material, packing, delivery, card fees', 'Variable', 'It grows with each sale'],
        ['Electricity', 'Often both', 'Take a quiet month as the fixed part'],
        ['A salesperson with commission', 'Both', 'Salary is fixed, commission is variable'],
        ['The owner’s own pay', 'Fixed', 'Include it, even if you do not take it']
      ),
      p('The last line is the most forgotten. If you leave yourself out, your break even point is the point at which you work for nothing.'),
      h2('How does it work in an example?'),
      p('An imagined kitchen delivers lunch boxes. Fixed costs are ₹90,000 a month. A box sells for ₹120. Food, box and delivery cost ₹75. All figures are without GST.'),
      ol(
        'Contribution per box: ₹120 − ₹75 = ₹45.',
        'Break even in boxes: ₹90,000 ÷ ₹45 = 2,000 a month.',
        'Break even in rupees: 2,000 × ₹120 = ₹2,40,000.',
        'With 26 working days: about 77 boxes a day.'
      ),
      p('The last number is the one to put on the kitchen wall. Nobody can feel 2,000 a month. Everybody can count to 77.'),
      sheet(
        'break-even-sheet',
        'Break even sheet with fixed costs, price, variable cost, contribution, units per month and per day, and three what-if columns',
        'A blank sheet made for this article. Fill in the first column from your bank statement and not from memory.'
      ),
      h2('What happens if something changes?'),
      table(
        ['Change', 'New contribution', 'Break even per month'],
        ['As it is today', '₹45', '2,000 boxes'],
        ['Price goes up by ₹10', '₹55', '1,637 boxes'],
        ['Food costs ₹5 more', '₹40', '2,250 boxes'],
        ['Rent goes up by ₹9,000', '₹45', '2,200 boxes'],
        ['You want ₹45,000 profit', '₹45', '3,000 boxes']
      ),
      p('Look at the second and third rows. A small change in price or material moves the line further than most people expect. That is why a discount of ₹10 is not “just ten rupees”. The last row uses the same formula: add the profit you want to the fixed costs.'),
      h2('What if you sell many products?'),
      p('Use the version in rupees with an average contribution margin. Add up last month’s sales, subtract all variable costs, and divide by the sales. If you sold for ₹5,00,000 and the variable costs were ₹3,00,000, the margin is 40 percent. With fixed costs of ₹1,60,000, you break even at ₹4,00,000. Remember that this changes when the mix changes. Selling more of the thin product moves the point upwards, even if total sales look the same.'),
      h2('How do you use it for a decision?'),
      p('Before you hire, rent or buy a machine, ask how many more units it needs. A new helper at ₹18,000 a month in this kitchen needs 400 more boxes a month, or about 15 a day. Is there demand for 15 more a day? That is a much better question than “Can we afford a helper?”'),
      h2('What are the common mistakes?'),
      ul(
        'Using the price with GST. That part is not yours.',
        'Forgetting waste, returns and platform fees.',
        'Leaving out loan interest and your own pay.',
        'Working it out once and never again. Do it when a price or a cost changes.',
        'Confusing it with cash. You can be above break even and still have an empty account, if customers pay late. That is the subject of the [working capital cycle](/blog/working-capital-cycle-2027).'
      ),
      h2('When is the formula not much use?'),
      p('For a business with a few large, different projects, a yearly plan by project tells you more. In the first weeks of a new idea, the figures are guesses, so use the formula to see which guess matters most. And it never tells you whether people will buy. It only tells you how many would have to. For loans and tax, work with your accountant.'),
    ],
    faqs: [
      {
        q: 'How do you calculate the break even point in rupees?',
        a: 'Divide fixed costs by the contribution margin. The contribution margin is price minus variable cost, divided by price. With a price of ₹120 and a variable cost of ₹75, it is 37.5 percent. Fixed costs of ₹90,000 divided by 0.375 give ₹2,40,000.',
      },
      {
        q: 'What is a good break even point?',
        a: 'One you pass comfortably in a normal month. Compare it with your actual sales. If you break even at ₹4,00,000 and usually sell ₹5,00,000, sales can fall by 20 percent before you lose money. That gap is called the margin of safety.',
      },
      {
        q: 'How can I lower my break even point?',
        a: 'There are three ways: reduce fixed costs, reduce the variable cost of each unit, or raise the price. A small rise in price often helps the most, if customers accept it. Selling more does not lower the point. It only takes you past it.',
      },
    ],
    takeaways: [
      'Fixed costs ÷ (price − variable cost).',
      'Count your own pay as a fixed cost.',
      'Turn the answer into units per day.',
      'Test a price change before you test a new customer.',
      'Break even is about profit, not cash.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'net-promoter-score-calculation-2027',
    tag: 'Growth',
    title: { before: 'Net Promoter Score Calculation in 2027: ', em: 'And What a Small Company Should Do With It' },
    plainTitle: 'Net Promoter Score Calculation in 2027: And What a Small Company Should Do With It',
    standfirst:
      'The score takes one minute to work out. The phone calls to people who gave you a four take an afternoon. Only one of these improves anything.',
    description:
      'Net promoter score calculation step by step with an example, what counts as a good score, why small samples mislead, and what to do with the answers you get.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/nps-sheet.png',
    related: ['customer-retention-strategies-2027', 'how-to-handle-angry-customers-2027'],
    tldr:
      'For the net promoter score calculation, ask customers how likely they are to recommend you, from 0 to 10. Those who answer 9 or 10 are promoters, 7 or 8 are passives, and 0 to 6 are detractors. Subtract the percentage of detractors from the percentage of promoters. If 56 percent are promoters and 18 percent are detractors, the score is 38. It can run from −100 to +100. With few answers, read the comments and ignore the number.',
    body: [
      h2('What is the net promoter score?'),
      p('A number that sums up how willing your customers are to recommend you. It comes from one question: “How likely are you to recommend us to a friend or colleague, from 0 to 10?” It is popular because it is short, and because everyone from the owner to the driver can understand it.'),
      h2('How do you calculate it?'),
      table(
        ['Answer', 'Group', 'In the calculation'],
        ['9 or 10', 'Promoters', 'Added'],
        ['7 or 8', 'Passives', 'Counted in the total only'],
        ['0 to 6', 'Detractors', 'Subtracted']
      ),
      p('An imagined pest control company receives 50 answers.'),
      ol(
        'Promoters: 28 of 50, or 56 percent.',
        'Passives: 13 of 50, or 26 percent.',
        'Detractors: 9 of 50, or 18 percent.',
        'Score: 56 − 18 = 38. It is written as a number, without a percent sign.'
      ),
      p('In a spreadsheet, with the answers in A2 to A51, this does it: =(COUNTIF(A2:A51,">=9")-COUNTIF(A2:A51,"<=6"))/COUNT(A2:A51)*100'),
      sheet(
        'nps-sheet',
        'NPS sheet with counts of promoters, passives and detractors, the score, the reasons given and who will call back',
        'A blank sheet made for this article. The two right-hand columns are where the value is.'
      ),
      h2('What is a good score?'),
      p('Above zero, you have more promoters than detractors. Beyond that, be careful with comparisons. Scores differ by trade and by country, because people in some places rarely give a ten, however happy they are. They also depend on how you ask. A question asked by the technician while standing at the door gets kinder answers than an email. Compare yourself with yourself, asked in the same way, half a year ago.'),
      h2('How many answers do you need?'),
      p('More than most small companies have. If two people out of 20 change their mind from a 9 to a 6, the score falls by 20 points. Nothing has happened, except that two people were in a different mood. With fewer than about a hundred answers, do not celebrate or panic over ten points. Read what they wrote.'),
      h2('What should you ask after the number?'),
      p('One open question: “What is the main reason for your answer?” It is worth more than the score. Sort the reasons into five or six heaps: price, delay, quality, people, communication, other. The largest heap among the detractors is your work for the next quarter.'),
      h2('What do you do with each group?'),
      table(
        ['Group', 'Do this', 'Within'],
        ['Detractors', 'Call. Listen, fix what you can, say what you will change', 'Two days'],
        ['Passives', 'Ask what would have made it a nine', 'A week'],
        ['Promoters', 'Thank them. Ask whether they know somebody with the same problem', 'A week']
      ),
      p('Let the person who can fix the problem make the first call, and not the one who will defend it. There is help in the article on [angry customers](/blog/how-to-handle-angry-customers-2027). For the last group, see [how to ask for referrals](/blog/how-to-ask-for-referrals-2027).'),
      h2('When should you ask?'),
      p('A few days after the customer has had time to see the result. For a repair, that may be a week. For software, a month. Do not ask the same person more than twice a year, and only write to people who have agreed to hear from you.'),
      h2('How is the score spoiled?'),
      ul(
        'By paying staff for it. You will get begging: “Please give me a ten, sir.”',
        'By asking only happy customers.',
        'By sending the question before the work is finished.',
        'By hiding it when it goes down.',
        'By collecting it for a year and never calling anybody.'
      ),
      h2('Who does not need it?'),
      p('If you have thirty customers, phone them. Ask: “What nearly made you leave this year?” You will learn more in five calls than from a score. And if you already know what customers are unhappy about, fix that first. Asking again without changing anything makes it worse.'),
    ],
    faqs: [
      {
        q: 'What is the formula for net promoter score?',
        a: 'Percentage of promoters minus percentage of detractors. Promoters answer 9 or 10, and detractors answer 0 to 6. Passives, who answer 7 or 8, are part of the total but are neither added nor subtracted.',
      },
      {
        q: 'Can a net promoter score be negative?',
        a: 'Yes. If you have more detractors than promoters, the score falls below zero, and −100 would mean that everybody is a detractor. A negative score is a reason to call people quickly. It is not a reason to change the question.',
      },
      {
        q: 'What is the difference between NPS and customer satisfaction?',
        a: 'Satisfaction questions usually ask about one visit or one purchase. NPS asks whether somebody would put their own name behind you. A customer can be satisfied with today’s repair and still not recommend you, because it was the third repair this year.',
      },
    ],
    takeaways: [
      'Promoters minus detractors, in percent.',
      'Always ask for the reason.',
      'Call the low scores within two days.',
      'Compare with yourself and not with an industry.',
      'With few answers, read and do not count.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'company-profile-format-2027',
    tag: 'Brand',
    title: { before: 'Company Profile Format for 2027: ', em: 'Four Pages a Buyer Will Read' },
    plainTitle: 'Company Profile Format for 2027: Four Pages a Buyer Will Read',
    standfirst:
      'The purchase manager has nine company profiles open. All of them were “established with a vision”. Yours is the one that says how many people work the night shift.',
    description:
      'A company profile format for small businesses: what goes on each of four pages, words to replace with facts, an example, and what different readers look for.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/company-profile-plan.png',
    related: ['how-to-write-a-brand-story-2027', 'product-catalogue-design-2027'],
    tldr:
      'A company profile format that works has four pages: what you do and for whom, what you can deliver (capacity, people, places, machines), proof (work done, certificates, references), and the practical facts (registration, contacts, terms). Put the facts a buyer needs to approve you before the mission statement. Replace every adjective with a number or a photograph. Keep one master version, and change the first page for each important reader.',
    body: [
      h2('What is a company profile for?'),
      p('To help a stranger decide whether it is safe to deal with you. A buyer, a bank, a landlord or a partner asks for it when they are already interested. So it does not have to persuade like an advertisement. It has to answer the questions that would otherwise stop the file on somebody’s desk.'),
      h2('What goes on each page?'),
      table(
        ['Page', 'Content', 'The question it answers'],
        ['1. Who and what', 'One sentence on what you do, for whom, since when, where', 'Is this the right kind of company?'],
        ['2. What you can deliver', 'Capacity, team, machines, areas served, usual delivery time', 'Can they do it?'],
        ['3. Proof', 'Three jobs with details, certificates, two references', 'Have they done it before?'],
        ['4. Practical facts', 'Legal name, registration numbers, address, contacts, payment terms', 'Can we put them in our system?']
      ),
      p('If you need more, add sheets for each product. Do not make the main document longer.'),
      sheet(
        'company-profile-plan',
        'Company profile plan with eight boxes for the opening line, capacity, team, three jobs, certificates, references, facts and contact',
        'A blank plan made for this article. Fill it in with facts, and give the design to somebody afterwards.'
      ),
      h2('How do you replace empty words?'),
      table(
        ['Instead of', 'Write (imagined)'],
        ['“State of the art facility”', '“Six injection machines, 80 to 350 tonnes, in two shifts”'],
        ['“Highly experienced team”', '“34 people. Nine have been here for more than ten years”'],
        ['“Timely delivery”', '“Usual delivery: 12 working days. Urgent: 5, at extra cost”'],
        ['“Pan-India presence”', '“We deliver to nine states. We have service staff in Surat and Indore”'],
        ['“Customer satisfaction is our motto”', '“Two customers you may call”, with names and numbers they agreed to share']
      ),
      p('Only write numbers that you can show. A buyer who visits will count the machines.'),
      h2('What does a first page look like?'),
      note(
        'An imagined example',
        'Narmada Springs makes compression and torsion springs for pump and valve makers. We are in Vadodara, 34 people, working since 1996. We are a good choice for orders of 500 to 50,000 pieces with drawings. We do not make springs for vehicles or medical devices.'
      ),
      p('The last sentence surprises people. It saves both sides a phone call, and it makes the rest more believable.'),
      h2('What do different readers look for?'),
      ul(
        'A purchase department: capacity, certificates, registration, a second contact person.',
        'A bank: how long you have existed, who owns the company, main customers, premises.',
        'An overseas buyer: standards, language, packing, export experience if you have it.',
        'A future employee: people, place, how the work is done.',
        'A distributor: range, margins on request, support, area.'
      ),
      p('Keep the four pages, and change the opening and the three jobs to suit the reader. It takes twenty minutes and it shows.'),
      h2('What about the mission, vision and values?'),
      p('If they are real, one line is enough: something you refuse to do, for example. If they were written because the format had a box for them, leave them out. No order was ever lost because of a missing vision statement.'),
      h2('How should it look?'),
      ol(
        'Real photographs of your place, taken on an ordinary day. Never pictures of someone else’s factory.',
        'A PDF of a few megabytes, which opens on a phone.',
        'Text that can be selected and searched, not a picture of text.',
        'A file name with your company name and the month.',
        'The same facts as on your website and on your registration papers.'
      ),
      p('Put the text on your website as well. Search engines and AI assistants read pages more easily than attachments, and so do people on a train.'),
      h2('What should you not put in?'),
      p('Customer names or logos without permission. Bank account numbers, since they invite fraud, so send those with the invoice. Copies of identity documents. Awards that were paid for. And growth forecasts that nobody asked about.'),
      h2('How often should you update it?'),
      p('Once a year, and whenever an address, a certificate or a contact changes. Put a reminder in the calendar. An expired certificate on page three undoes pages one and two.'),
      h2('When do you not need one?'),
      p('If you sell to people who walk in, a good page on a map service with photographs and opening hours is more useful. And if a client asks for “a profile” when they really want a price, send the [quotation](/blog/how-to-write-a-quotation-2027) with four lines about you at the top.'),
      note(
        'My interest in this',
        'Distk.in, which I founded, does brand work, and that can include documents like this. If the facts are right, a plain layout made by you is good enough.'
      ),
    ],
    faqs: [
      {
        q: 'How long should a company profile be?',
        a: 'About four pages for a small company. The reader wants to approve or reject you quickly. Put details on separate product sheets, so that you can add them when somebody asks. A forty-page profile is usually printed once and opened never.',
      },
      {
        q: 'What is the difference between a company profile and a brochure?',
        a: 'A brochure tries to interest someone in a product. A profile helps them check the company behind it. The profile needs legal name, capacity, references and contacts. A brochure needs the product, its benefits and a way to order.',
      },
      {
        q: 'Can a new company have a company profile?',
        a: 'Yes. Say plainly when you started, and use the experience of the people in it, a sample, a trial order or a reference from a former employer. Do not invent customers or years. Being new is not a problem. Being found out is.',
      },
    ],
    takeaways: [
      'Four pages: who, capacity, proof, facts.',
      'Swap each adjective for a number or a photo.',
      'Say what you do not do.',
      'Change page one for each important reader.',
      'Check the certificates every year.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'product-catalogue-design-2027',
    tag: 'Brand',
    title: { before: 'Product Catalogue Design in 2027: ', em: 'Help the Buyer Choose, Then Order' },
    plainTitle: 'Product Catalogue Design in 2027: Help the Buyer Choose, Then Order',
    standfirst:
      'A catalogue has one job that a website and a salesperson cannot do. It lies on the counter at nine at night, when the dealer is making a list.',
    description:
      'Product catalogue design for small manufacturers and dealers: how to group products, what each entry needs, photographs, prices, PDF or print, and a checklist.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/catalogue-entry-sheet.png',
    related: ['company-profile-format-2027', 'how-to-manage-distributors-2027'],
    tldr:
      'Good product catalogue design starts with how people buy and not with how you make things. Group products by use, begin each group with a short guide to choosing, and give every item the same six facts: code, photo with scale, sizes, material, pack quantity and delivery time. Keep prices on a separate dated list. Test a draft with three customers by asking them to order something. Where they hesitate, change the page.',
    body: [
      h2('Who uses your catalogue, and when?'),
      p('Watch before you design. A dealer searches for a code while a customer waits. An architect wants to compare finishes. A purchase clerk copies codes into a form. Each needs something different, and none of them reads from page one. Choose the most important of them, and design for that person.'),
      h2('How should you group the products?'),
      p('By what they are used for. A factory thinks in processes: cast, forged, machined. A customer thinks in problems: “something for the bathroom that does not rust”.'),
      table(
        ['Grouped by', 'Helps', 'Example (imagined hardware maker)'],
        ['Use', 'Most buyers', 'Doors, windows, kitchens, gates'],
        ['Problem', 'New buyers', 'Near the sea, heavy doors, quiet closing'],
        ['Size', 'Repeat buyers', '75 mm, 100 mm, 125 mm'],
        ['Factory process', 'Your own team', 'Avoid it as the main order']
      ),
      p('Use one main order and add an index of codes at the end for those who know what they want.'),
      h2('What does each product need?'),
      ol(
        'A code that is short, and never used twice.',
        'A clear photograph, with something that shows the size.',
        'Sizes in a table, always in the same order and the same units.',
        'Material and finish, in words a customer uses.',
        'How many in a pack, and the smallest order.',
        'Delivery: in stock, or how many days.'
      ),
      p('Then one line that says when to choose it, and when not to: “For indoor doors up to 35 kg. For heavier doors, see page 12.” That line does the work of a salesperson.'),
      sheet(
        'catalogue-entry-sheet',
        'Catalogue entry sheet with columns for code, photo done, sizes, material, pack, delivery and when to choose it',
        'A blank sheet made for this article. Complete it for all products before anyone opens a design program.'
      ),
      h2('What belongs at the start of each group?'),
      p('A small guide to choosing. Three questions are enough: where will it be used, how much weight must it carry, which finish? Lead people to two or three products. A page with forty similar hinges and no guide sends the reader back to the supplier they already know.'),
      h2('Should you print prices?'),
      p('Not in the catalogue itself. Prices change before the paper does. Use a separate list with a date, the period it covers, and a note about tax and freight. Keep the same codes and the same order in both. If your prices differ by customer, send the list personally.'),
      h2('How do you take the photographs?'),
      ul(
        'The same background, light and angle for all products.',
        'One picture that shows the whole, and one that shows the detail that matters.',
        'One picture in use, for the most important items.',
        'The real colour. Hold the product next to the screen and the print proof.',
        'No pictures taken from other makers. It is a legal risk, and customers will expect that product.'
      ),
      p('A phone with a window and a white sheet is enough for a first version. Sameness looks more professional than an expensive camera used in six different ways.'),
      h2('PDF, print or web?'),
      table(
        ['Form', 'Good for', 'Watch out for'],
        ['PDF', 'Sending in a message, printing single pages', 'Large files, and old versions that live for years'],
        ['Print', 'Counters, fairs, architects', 'Cost, and mistakes you cannot correct'],
        ['Web pages', 'Being found, always up to date', 'Slow to browse for a buyer with a list'],
        ['Catalogue in a chat app', 'Small ranges and repeat orders', 'Long tables of sizes']
      ),
      p('Many small makers do well with a web page for each group and a PDF made from the same data. Print a few hundred copies for the counters that really use them.'),
      h2('How do you test it?'),
      p('Give a draft to three customers and a new employee. Ask: “Please order what you need for a bathroom door in a house near the sea.” Say nothing, and watch where they turn the pages back. Correct those places. Then ask your own dispatch person to read every code aloud against the stock list. One wrong digit will be ordered a hundred times.'),
      h2('How do you keep it up to date?'),
      p('One sheet with all product data, and one person who may change it. Put the month on the cover and on every page. When a new version is out, tell people what has changed in five lines, and ask dealers to throw the old one away.'),
      h2('When should you not make a catalogue?'),
      p('When you make everything to order: show finished jobs in a [case study](/blog/how-to-write-a-case-study-2027) and explain how to ask for a price. When you have fewer than about ten products, one good sheet is enough. And when the range changes every month, use a web page.'),
    ],
    faqs: [
      {
        q: 'What should a product catalogue include?',
        a: 'A short line on who you are, an index, a guide to choosing for each group, and the same facts for every product: code, photo, sizes, material, pack quantity and delivery. Add how to order, your contacts and the date of the version.',
      },
      {
        q: 'How do I design a catalogue without a designer?',
        a: 'Finish the product data in a sheet first. Then choose one simple layout with two to six products on a page, and repeat it without changes. Use one typeface, two sizes and plenty of space. Consistency matters more than decoration.',
      },
      {
        q: 'How many products should be on one page?',
        a: 'It depends on how different they are. For products that need explaining, one or two. For similar items in many sizes, one photograph with a table is clearer than twenty small pictures. Keep the same number throughout a group.',
      },
    ],
    takeaways: [
      'Group by use and not by factory process.',
      'Give each product the same six facts.',
      'Begin each group with a guide to choosing.',
      'Keep prices on a separate, dated list.',
      'Test it by asking someone to order.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'how-to-start-a-speech-2027',
    tag: 'Speaking',
    title: { before: 'How to Start a Speech in 2027: ', em: 'Seven Openings and the Ones to Avoid' },
    plainTitle: 'How to Start a Speech in 2027: Seven Openings and the Ones to Avoid',
    standfirst:
      '“Respected chief guest, dignitaries on the dais, my dear friends …” Forty seconds have gone, and so has the third row.',
    description:
      'How to start a speech at a business event: seven openings with examples, what to do in the first 30 seconds, how to handle formal greetings and what to avoid.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/speech-opening-card.png',
    related: ['how-to-overcome-stage-fear-2027', 'how-to-brief-a-keynote-speaker-2027', 'welcome-speech-for-event-2027'],
    tldr:
      'To start a speech well, wait two seconds, look at one person, and say something about the audience before you say anything about yourself. Good openings are a short scene, a question they can answer in their heads, a surprising fact with a source, an object in your hand, or a plain promise of what they will get. Keep greetings to one sentence. Learn the first two sentences by heart, and speak the rest from notes.',
    body: [
      h2('What has to happen in the first 30 seconds?'),
      p('The audience is deciding one thing: is this about me? They are not judging your degree. So the first sentences should be about their day, their problem or something they can see. Your name is on the screen behind you, and someone has just introduced you.'),
      h2('Which openings work?'),
      table(
        ['Opening', 'Example, for a talk on late payments'],
        ['A scene', '“It is the 29th. Salaries are on the 1st. You are looking at your phone, and you are trying to decide whom to call first.”'],
        ['A question to think about', '“If every customer who owes you money paid tonight, what would you do tomorrow?”'],
        ['A question with hands', '“Who has somebody who is more than 90 days late? Keep your hand up if you are still delivering to them.”'],
        ['An object', 'Hold up a thick file. “This is one customer.”'],
        ['A promise', '“In twenty minutes you will have three sentences that you can send tonight.”'],
        ['A confession', 'A true mistake of your own that belongs to the subject'],
        ['A sentence they disagree with', '“Late payment is mostly our own fault.” Then explain why']
      ),
      p('Choose one. Two openings in a row feel like a car that will not start.'),
      p('A fact can also work, if it is surprising, true and you name the source. If you found it on a picture with a sunset behind it, leave it there.'),
      h2('What about formal greetings?'),
      p('At many Indian events, greeting the chief guest and the hosts is good manners. Do it, in one sentence, without the list of titles. Or begin with your scene, and greet people after it. “Good morning, Madam President, and all of you who closed the shop early to be here” is polite and is already about them.'),
      h2('How do you begin physically?'),
      ol(
        'Walk to the place where you will stand before you say anything.',
        'Put your notes down. Look up.',
        'Wait two seconds. It feels like ten. The room becomes quiet by itself.',
        'Look at one friendly face, and say the first sentence to that person.',
        'Say the second sentence to somebody on the other side.'
      ),
      p('Do not test the microphone with “Hello, hello, am I audible?” Test it before people come in.'),
      sheet(
        'speech-opening-card',
        'Speech opening card with who is in the room, their problem, three possible openings, the first two sentences and the last line',
        'A blank card made for this article. Write three openings, say each aloud, and keep the one that made someone look up.'
      ),
      h2('Which openings should you avoid?'),
      ul(
        '“I was told to speak about …” It sounds as though you would rather not.',
        '“I am not a good speaker.” They had not noticed until now.',
        'An apology for the time, the slides or the heat.',
        'A joke you found yesterday. If it fails, you have eighteen minutes left with a silent room.',
        'A dictionary definition.',
        'Your company’s history.',
        'A quotation from someone famous that they have all received as a forward.'
      ),
      h2('How do you find an opening for your own subject?'),
      p('Ask the organiser two questions a week earlier: “What did people complain about over tea last time?” and “What happened in their trade this month?” Then write down the moment when somebody in the audience feels the problem. Where are they? What time is it? What is on the table? That is your scene.'),
      h2('How do you connect the start with the end?'),
      p('Come back to it. If you began with the 29th and the phone, finish with the 29th: “So next month, on the 29th, you will know whom to call, and what to say.” The audience feels that the talk is complete, and you do not have to finish with “That is all from my side.”'),
      h2('Should you learn the beginning by heart?'),
      p('The first two sentences and the last one, yes. In between, use a card with five or six words. People who learn everything sound like a recording, and they get lost when a phone rings. If you are nervous, the article on [stage fear](/blog/how-to-overcome-stage-fear-2027) has a plan for the ten minutes before.'),
      h2('When does a plain beginning work better?'),
      p('With bad news. If people are waiting to hear about jobs or money, tell them in the first minute, without a story. And in a short update for five colleagues, begin with the result. “We are two weeks late. Here is why, and here is what I need.” That is a perfectly good opening.'),
      note(
        'My interest in this',
        'Speaking at business events is part of my work. You do not need to hire a speaker to use any of this.'
      ),
    ],
    faqs: [
      {
        q: 'What is the best first line for a speech?',
        a: 'One that is about the people in front of you. Describe a moment they know, or ask a question they will answer silently. There is no line that suits every room. If you could use the same first line for a different audience, keep looking.',
      },
      {
        q: 'How do I start a speech after being introduced?',
        a: 'Thank the person by name in a few words, wait for the room to settle, and begin with your first sentence. Do not repeat what they said about you. If they left out something important, mention it later, where it belongs.',
      },
      {
        q: 'How long should the introduction of a speech be?',
        a: 'About a tenth of your time, so two minutes in a twenty-minute talk. In those two minutes, show the problem and say what people will take home. If you are still introducing after three minutes, you have started a second speech.',
      },
    ],
    takeaways: [
      'Begin with them and not with yourself.',
      'Wait two seconds before the first word.',
      'One opening is enough.',
      'Learn two sentences by heart.',
      'Return to your opening at the end.',
    ],
    cta: CTA_SPEAKING,
  },

  {
    slug: 'how-to-overcome-stage-fear-2027',
    tag: 'Speaking',
    title: { before: 'How to Overcome Stage Fear in 2027: ', em: 'A Plan for the Week, the Hour and the First Minute' },
    plainTitle: 'How to Overcome Stage Fear in 2027: A Plan for the Week, the Hour and the First Minute',
    standfirst:
      'Your hands are cold, your mouth is dry, and you have suddenly forgotten the name of your own product. Good. You are normal, and you have a week.',
    description:
      'How to overcome stage fear before a business talk: what to do in the week before, the last hour and the first minute, and what helps if your mind goes blank.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/stage-fear-plan.png',
    related: ['how-to-start-a-speech-2027', 'how-to-prepare-for-a-podcast-interview-2026', 'public-speaking-tips-2027'],
    tldr:
      'To overcome stage fear, do not try to remove it. Make it smaller by practising aloud, on your feet, in front of one person and then three. Know your first two sentences by heart. In the last hour, see the room, test the microphone and breathe out slowly. In the first minute, speak to one friendly face. Keep a card with five words in case your mind goes blank. Speaking often, in small rooms, helps more than any trick.',
    body: [
      h2('Why do you get stage fear?'),
      p('Because many people are looking at you, and your body treats that as danger. The heart beats faster and the breath gets short. It happens to people who have spoken for years. The difference is that they expect it, and know that it usually eases after the first minutes.'),
      p('A part of it is useful. It makes you prepare. The aim is to be nervous and still able to speak.'),
      h2('What should you do in the week before?'),
      table(
        ['Day', 'Do this', 'Why'],
        ['7 days before', 'Write the talk as five points on a card', 'Five are possible to remember'],
        ['6', 'Say it aloud, alone, standing up', 'Reading silently is not practice'],
        ['5', 'Say it to one person', 'Now there are eyes'],
        ['4', 'Record it on the phone, and watch it once', 'It is rarely as bad as it felt'],
        ['3', 'Say it to three people, with one interrupting', 'You learn to find your way back'],
        ['2', 'Only the first minute and the last', 'They carry the rest'],
        ['1', 'Lay out clothes, card, charger. Sleep', 'Changes made at midnight do not help']
      ),
      p('If you have only one day, do the second, third and sixth lines.'),
      h2('What helps in the last hour?'),
      ol(
        'Go into the room while it is empty. Stand where you will stand.',
        'Test the microphone and the slides yourself.',
        'Drink some water. Do not try coffee for courage.',
        'Talk to two or three people who arrive early. Then you will be speaking to people you know.',
        'Breathe in normally and out slowly, about twice as long, for two minutes.',
        'Say your first two sentences aloud, somewhere private.'
      ),
      sheet(
        'stage-fear-plan',
        'Stage fear plan with the five points, first two sentences, friendly faces, rescue sentence and what went well afterwards',
        'A blank plan made for this article. Fill in the last box the same evening, before your memory edits it.'
      ),
      h2('What should you do in the first minute?'),
      p('Stand with both feet on the floor. Wait for two seconds. Look for the person who nods, since there is always one, and say the first sentence to them. Speak more slowly than feels natural, because nervous people hurry. If your hands shake, put the card on the table. Nobody will notice your knees.'),
      h2('What if your mind goes blank?'),
      p('Stop. Drink some water. Look at the card. To the audience, five seconds of silence look like thinking. If that does not help, use a sentence you prepared earlier:'),
      ul(
        '“Let me say that again in a simpler way.” Repeat the last point, and the next one usually comes.',
        '“Before I go on, what questions do you have so far?”',
        '“I have lost my thread. Give me a moment.” People smile, and they are on your side.'
      ),
      p('What you must not do is apologise for a minute. They had forgotten it, and now they will remember.'),
      h2('Should you tell them that you are nervous?'),
      p('Usually not. It turns their attention from the subject to your hands. The exception is a small room of people who know you, where one honest sentence can relax everybody.'),
      h2('What helps in the long run?'),
      p('Many small occasions. Offer to give the five-minute update on Monday. Introduce a visitor. Ask the first question at an event. Speak for three minutes at a trade association evening. A person who speaks for three minutes every week will be calmer after three months than one who prepares a single large talk for a year.'),
      p('It also helps to look at it from the other side. The people in the room want it to go well. Nobody drove forty minutes through traffic in the hope of watching you suffer.'),
      h2('How can a manager help an employee who is afraid?'),
      p('Give them a small part first, sit where they can see you, and tell them beforehand which questions you will ask. Afterwards, mention one thing that worked before anything else. Do not surprise people with “Come on, say a few words.” For some, that one moment is the reason they still avoid a stage at forty.'),
      h2('When is it more than stage fear?'),
      p('If the fear stops you from doing your job, if you have panic attacks, or if you worry about ordinary conversations for days, please speak to a doctor or a psychologist. There is effective help for it. Do not take somebody else’s tablets before a talk. This page is practical advice and not medical advice.'),
      h2('When is it fine to say no?'),
      p('When you know nothing about the subject, or have no time to prepare. Fear is then good judgement. Suggest a colleague, or offer to answer questions in a conversation with a host. Many people who hate speeches are excellent in an interview.'),
    ],
    faqs: [
      {
        q: 'Can stage fear be removed completely?',
        a: 'For most people it becomes smaller and does not disappear. Experienced speakers often still feel it before they start. What changes is that they know what to do with it and trust that it will pass. Aim to speak well while nervous.',
      },
      {
        q: 'How can I stop my voice from shaking?',
        a: 'Breathe out fully before the first word, start a little lower and slower than usual, and keep the first sentence short. Speak to someone at the back, which makes you use more air. The shaking normally eases once you are into the first story.',
      },
      {
        q: 'Should I memorise my whole speech?',
        a: 'No. Learn the first two sentences and the last one. For the rest, remember five points and tell them in your own words. If you learn every word, a single forgotten one can stop you, and the audience hears that you are reciting.',
      },
    ],
    takeaways: [
      'Practise aloud and standing, not in your head.',
      'One listener, then three, then the room.',
      'Know the first two sentences by heart.',
      'Prepare a rescue sentence.',
      'Speak for three minutes, often.',
    ],
    cta: CTA_SPEAKING,
  },

  {
    slug: 'podcast-script-2027',
    tag: 'Podcast',
    title: { before: 'Podcast Script for 2027: ', em: 'What to Write Down and What to Leave Open' },
    plainTitle: 'Podcast Script for 2027: What to Write Down and What to Leave Open',
    standfirst:
      'If you write every word, it sounds like a school assembly. If you write nothing, it sounds like a family phone call. There is a page in between.',
    description:
      'A podcast script template for interviews and solo episodes: the opening, the questions, links between parts and the ending, with an example and timings.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/podcast-run-sheet.png',
    related: ['how-to-start-a-business-podcast-2027', 'how-to-prepare-for-a-podcast-interview-2026'],
    tldr:
      'A podcast script should be written in full in only three places: the first 30 seconds, the introduction of the guest, and the ending. For everything in between, use a one-page plan with the main question, five or six smaller ones, and the story you hope to hear. For a solo episode, write short sentences and read them aloud before you record. If a sentence is hard to say, it is wrong, however good it looks.',
    body: [
      h2('Do you need a script for a podcast?'),
      p('You need a plan. How much of it is written out depends on the format.'),
      table(
        ['Format', 'Write in full', 'Write as notes'],
        ['Interview', 'Opening, introduction, ending', 'Questions, and what you want to find out'],
        ['Solo, teaching something', 'Opening, key explanations, ending', 'Examples and stories'],
        ['Two hosts', 'Opening and ending', 'Three subjects, and who leads each'],
        ['Told as a story', 'Nearly everything', 'Reactions and pauses']
      ),
      h2('What goes into the first 30 seconds?'),
      p('A reason to stay. Not the music, not the weather, not “Welcome to another exciting episode”. Say what happened, or what the listener will be able to do.'),
      note(
        'An imagined opening',
        '“In 2019, Meera’s largest customer cancelled on a Friday afternoon. By Monday she had closed one of her two factories. Today she says that it was the best thing that could have happened, and I wanted to know whether she really means it.”'
      ),
      p('Three sentences. We know who it is, what happened and which question the episode will answer.'),
      h2('How do you introduce the guest?'),
      p('Two sentences: what they do, in words a neighbour would understand, and why you invited them. Check the name, how it is pronounced, and the job title with the guest before you record. Do not read out a CV. The awards can go in the notes under the episode.'),
      h2('How do you write the questions?'),
      ol(
        'Write down the one thing you want to understand. Everything else serves it.',
        'Begin with something the guest can see: “Take me to the morning when …”',
        'Move from what happened to why, and then to what they think today.',
        'Keep the difficult question for the second half, when there is trust.',
        'End with something the listener can use.'
      ),
      p('Write five or six questions and not twenty. You will not need them all, because the best question is usually “What happened then?” Listen for the sentence that the guest says a little faster than the rest. Go back to it.'),
      sheet(
        'podcast-run-sheet',
        'Podcast run sheet with time, part, words written in full, notes and the question behind the episode',
        'A blank run sheet made for this article. The top line, the question behind the episode, decides everything else.'
      ),
      h2('What does a 35-minute interview look like on one page?'),
      table(
        ['Minutes', 'Part', 'What is on the page'],
        ['0 to 1', 'Opening', 'Written in full'],
        ['1 to 2', 'Guest', 'Two sentences, in full'],
        ['2 to 10', 'The event', 'Two questions, and the date it happened'],
        ['10 to 22', 'Why, and what it cost', 'Two questions, and one fact to check'],
        ['22 to 32', 'What others can use', 'Two questions'],
        ['32 to 35', 'Ending', 'Last question, thanks, one request']
      ),
      h2('How do you write a solo episode?'),
      p('Write as you talk. Short sentences. One thought in each. Say “you”, and imagine a particular person. Read it aloud, and change every place where you stumble. Mark the pauses. As a rough guide, many people speak about 130 to 150 words a minute, so ten minutes is around 1,400 words. Record one minute of yourself and count, because your own speed is the one that matters.'),
      p('Then try recording from notes only. Many people sound better that way after they have written it out once.'),
      h2('How should it end?'),
      p('With one request, and not five. “If you know somebody who has just lost a big customer, send them this.” A listener who hears “like, share, subscribe, comment and visit our website” does none of them. After that, stop. Do not summarise the whole episode.'),
      h2('Should the guest see the script?'),
      p('Send the subject, the length and three or four of the questions. Do not send every question, or you will hear prepared answers. Always say beforehand which subject could be sensitive, and agree on what to leave out. There is a page for guests on [how to prepare](/blog/how-to-prepare-for-a-podcast-interview-2026).'),
      h2('Can AI write the script?'),
      p('It can suggest questions, shorten a paragraph and find a gap. It does not know what your guest is like, and it may state things about them that are not true. Check each fact with the guest. And never let it write a quotation for a person who did not say it.'),
      h2('When should you throw the script away?'),
      p('When the guest says something you did not expect, and it is better than your plan. Put the page down, and follow. You can record the missing part afterwards. You cannot ask someone to be surprised a second time.'),
      note(
        'Where this comes from',
        'I host the Curious with Mayank podcast. The people in the examples above are imagined and are not guests of the show.'
      ),
    ],
    faqs: [
      {
        q: 'How do you write a podcast script for beginners?',
        a: 'Write the opening, the introduction and the ending in full. Between them, write one main question and five smaller ones. Read the written parts aloud and simplify them. After two or three episodes, you will know which notes you really look at.',
      },
      {
        q: 'How many words is a 10-minute podcast script?',
        a: 'Roughly 1,300 to 1,500 words, if you speak at an ordinary speed. It varies a lot from person to person, so read one page aloud with a timer. For an interview, you need far fewer, because the guest does most of the talking.',
      },
      {
        q: 'Should a podcast sound scripted?',
        a: 'No. Use the script to be clear at the start and the end, and use notes in between. If you must read, write the way you speak, look up from the page often, and record difficult sentences again instead of saying them perfectly the first time.',
      },
    ],
    takeaways: [
      'Write the start, the introduction and the end in full.',
      'One main question, five smaller ones.',
      'Begin with what happened.',
      'Read everything aloud before you record.',
      'Follow the guest when they surprise you.',
    ],
    cta: CTA_PODCAST,
  },

  {
    slug: 'exit-interview-questions-2027',
    tag: 'Growth',
    title: { before: 'Exit Interview Questions for 2027: ', em: 'Twelve That Get an Honest Answer' },
    plainTitle: 'Exit Interview Questions for 2027: Twelve That Get an Honest Answer',
    standfirst:
      '“Better opportunity” is what people write on the form. The reason is usually something that happened on a Tuesday in March, and nobody asked.',
    description:
      'Twelve exit interview questions for a small company, who should ask them, how to get honest answers, what to do with them, and when to ask before people leave.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/exit-interview-sheet.png',
    related: ['employee-onboarding-checklist-2027', 'sales-interview-questions-2027', 'performance-appraisal-form-2027'],
    tldr:
      'Good exit interview questions ask about moments and not about opinions. Start with “When did you first think about leaving?” and “What happened that week?” Let somebody other than the direct manager ask, explain what will be passed on, and keep it to about 30 minutes. Do not argue or try to change their mind. One interview is a story. The same reason from three people is a job for you, with a name and a date beside it.',
    body: [
      h2('What is an exit interview for?'),
      p('To learn something you can change for those who stay. It is not a last attempt to keep the person, and it is not a formality for the file. If you do not intend to act on the answers, save everybody the half hour.'),
      h2('Which questions should you ask?'),
      table(
        ['Question', 'What it can show'],
        ['When did you first think about leaving?', 'The real date, often months earlier'],
        ['What happened around that time?', 'The event'],
        ['Did you tell anyone? What did they say?', 'Whether people feel safe to speak'],
        ['How was the job different from what we described?', 'A problem in hiring'],
        ['What took up your time that should not have?', 'Broken processes'],
        ['When did you feel that your work mattered?', 'What to protect'],
        ['What did your manager do that helped? What did not?', 'Training that a manager needs'],
        ['What does the new job offer that you could not get here?', 'Pay, growth, distance, respect'],
        ['What would you tell a friend who is about to join us?', 'The honest summary'],
        ['Whom should we look after better?', 'Who may be next'],
        ['What should we fix first?', 'Their priority and not yours'],
        ['Would you come back one day? Under what condition?', 'Whether the door is open']
      ),
      p('You will not need all twelve. Begin with the first three. If they open up, put the list away and listen.'),
      h2('Who should ask them?'),
      p('Someone who is not the direct manager. In a small company it could be the owner, a manager from another department or a trusted outsider. If the owner is the reason, only an outsider will hear it. The person who asks should be known for keeping quiet.'),
      h2('When and where?'),
      p('In the last week, but not on the last day, when everyone is thinking about cake and paperwork. Choose a private place away from the desk. Finish the talk about final pay, leave and documents separately and beforehand. Nobody is frank while they are wondering whether their last salary will arrive.'),
      h2('How do you get an honest answer?'),
      ol(
        'Say what will happen with it: “I will pass on subjects and not names, unless you allow me to.”',
        'Say what you cannot keep secret. If they report harassment, theft or danger, you have to act.',
        'Ask, and then stay silent for longer than is comfortable.',
        'Write down their words, not your interpretation.',
        'Do not defend anything. “Thank you, tell me more” is enough.',
        'Finish by thanking them for one particular thing they did here.'
      ),
      p('With three people in a department, they can guess who said what. Then wait until you have heard it from several people, or ask the leaver what may be repeated.'),
      sheet(
        'exit-interview-sheet',
        'Exit interview sheet with the first thought of leaving, what happened, what helped, what to fix, what may be shared and the action taken',
        'A blank sheet made for this article. The last box is for you and not for the person who is leaving.'
      ),
      h2('What do you do with the answers?'),
      p('Keep a simple list with the month, the department and the reason in five words. Look at it every quarter. An imagined list after a year: seven people left, and four of them mentioned that shifts were changed the evening before. That is not about seven people. That is about one habit, and it can be changed on Monday.'),
      p('Tell the team what you changed. “Several people told us this, so from now on the plan is fixed on Thursday.” Then those who stay learn that speaking up has an effect.'),
      h2('What should you never do?'),
      ul(
        'Hold back papers or pay until they have answered. The interview is voluntary.',
        'Ask where they are going and then call that company.',
        'Repeat what they said about a colleague.',
        'Use it to tell them that they are making a mistake.',
        'Ask about health, family plans or religion.'
      ),
      h2('Why wait until people leave?'),
      p('You should not. Ask those who stay the same kind of questions twice a year: “What would make you start looking?” “What nearly made you leave this year?” Fifteen minutes over tea is enough. It is the only version of this interview in which you can still keep the person. Another good moment is [day 30](/blog/employee-onboarding-checklist-2027), when they can still see what is odd about your company.'),
      h2('When is an exit interview pointless?'),
      p('When you have dismissed the person: that is a different conversation, and you may need advice about it. When someone leaves after two weeks, look at your hiring instead. And when you already know the reason. If five people have said that the pay is below what others offer, a sixth interview will not make it cheaper.'),
    ],
    faqs: [
      {
        q: 'What are the most important exit interview questions?',
        a: 'Three are enough if time is short. When did you first think about leaving? What happened around that time? What should we fix first? They lead to a real event and an action, while “Why are you leaving?” usually leads to a polite answer.',
      },
      {
        q: 'Should an exit interview be written or spoken?',
        a: 'Spoken, if the person is willing, because the useful part comes after the first answer. Offer a short written form to those who prefer it. A call two or three months after they have left can be more honest than either.',
      },
      {
        q: 'Can an employee refuse an exit interview?',
        a: 'Treat it as voluntary, and accept a no without a comment. Ask whether they would prefer another person or a later date. If many people refuse, that is an answer too: they do not believe that it is safe or that it will change anything.',
      },
    ],
    takeaways: [
      'Ask when they first thought of leaving.',
      'The direct manager should not ask.',
      'Say what you will pass on, and to whom.',
      'Act when you hear the same thing three times.',
      'Ask the people who stay as well.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'working-capital-cycle-2027',
    tag: 'Growth',
    title: { before: 'Working Capital Cycle in 2027: ', em: 'Why a Profitable Business Runs Out of Cash' },
    plainTitle: 'Working Capital Cycle in 2027: Why a Profitable Business Runs Out of Cash',
    standfirst:
      'The accountant says it was a good year. The bank balance says ₹11,000. Both are right, and the difference is standing in your store room and in other people’s accounts.',
    description:
      'The working capital cycle explained with a formula and a worked example: how many days your money is away, how much is stuck, and how to bring it home sooner.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/cash-cycle-sheet.png',
    related: ['how-to-ask-a-client-for-payment-2027', 'break-even-point-formula-2027', 'cash-flow-forecast-2027'],
    tldr:
      'The working capital cycle is the number of days between paying for material and being paid by your customer. The formula is: stock days + days customers take to pay − days you take to pay suppliers. With 45 days of stock, 60 days of waiting for customers and 30 days of supplier credit, your money is away for 75 days. The longer the cycle, the more cash you need in order to grow, even when each sale is profitable.',
    body: [
      h2('What is the working capital cycle?'),
      p('Follow one ₹500 note. You buy material with it. It lies in the store as material, then as a finished product. A customer takes the product and promises to pay. One day the money arrives. The cycle is the time that the note was away from home. Until it returns, you have to pay salaries and rent from something else.'),
      h2('What is the formula?'),
      note(
        'Working capital cycle, in days',
        'Stock days + customer days − supplier days. Stock days = stock ÷ yearly cost of goods × 365. Customer days = money owed to you ÷ yearly sales × 365. Supplier days = money you owe suppliers ÷ yearly cost of goods × 365.'
      ),
      p('Some people use purchases instead of the cost of goods in the last part. Choose one way, and stay with it, so that you can compare one quarter with the next.'),
      h2('How does it look with real numbers?'),
      p('An imagined maker of school bags. Yearly sales are ₹1,09,50,000, or ₹30,000 a day. The goods cost ₹73,00,000, or ₹20,000 a day.'),
      table(
        ['Part', 'Amount today', 'Per day', 'Days'],
        ['Stock', '₹9,00,000', '₹20,000', '45'],
        ['Owed by customers', '₹18,00,000', '₹30,000', '60'],
        ['Owed to suppliers', '₹6,00,000', '₹20,000', '30']
      ),
      p('The cycle is 45 + 60 − 30 = 75 days. The money tied up is ₹9 lakh plus ₹18 lakh minus ₹6 lakh, which is ₹21 lakh. This is why the owner cannot find the profit. It exists. It is in the form of bags and promises.'),
      sheet(
        'cash-cycle-sheet',
        'Cash cycle sheet with stock, customer and supplier amounts, days for each, the total cycle and one action for each part',
        'A blank sheet made for this article. Do it on the last day of each quarter, with the same method each time.'
      ),
      h2('Why does growth make it worse?'),
      p('If this company doubles its sales and nothing else changes, it needs about ₹42 lakh in the cycle and not ₹21 lakh. The extra ₹21 lakh has to come before the profit does. This is how a company with a full order book can fail to pay salaries. Before you accept a very large order, work out how much money it needs, and for how many days.'),
      h2('How do you shorten the cycle?'),
      table(
        ['Lever', 'What to do', 'In this example'],
        ['Customers', 'Invoice on the day of delivery, take a part in advance, remind before the due date', '15 days fewer brings ₹4,50,000'],
        ['Stock', 'Buy smaller lots more often, sell what is lying still', '10 days fewer brings ₹2,00,000'],
        ['Suppliers', 'Agree longer terms openly, for regular orders', '5 days more brings ₹1,00,000']
      ),
      p('Start with the first. It is usually the largest, and part of the delay is often your own. How many days pass between delivery and invoice? If the answer is six, you can win six days without asking anyone for anything. There are message examples in the article on [asking a client for payment](/blog/how-to-ask-a-client-for-payment-2027).'),
      p('Be careful with the third. In India there are rules on how quickly registered small suppliers have to be paid, and the same article explains them. Paying late without an agreement also costs you goodwill, and you will need that when material is short.'),
      h2('How do you use it when you agree on terms?'),
      p('Each promise has a price. If a customer asks for 90 days and not 60 on ₹3 lakh a month, about ₹3 lakh more will be tied up, for as long as you work with them. If that money comes from a loan at an imagined 14 percent, it costs about ₹3,500 a month. So put it in the price, or offer a small discount for paying in 30 days. Compare the two before the meeting and not during it.'),
      h2('What is a good number of days?'),
      p('It depends on the trade. A tea stall has almost no cycle. A maker of machines may wait for half a year. In some businesses the customer pays before the supplier is paid, and the number is negative, as with many subscriptions. Compare with your own last quarter first. If it is growing while sales stay the same, something is slipping.'),
      h2('What does the number hide?'),
      ul(
        'One customer who pays after 150 days, behind an average of 60.',
        'Stock that will never be sold. See [dead stock](/blog/dead-stock-2027).',
        'Seasons. A maker of school bags looks very different in May and in September.',
        'Tax and loan payments, which are outside this formula. For those you need a cash forecast by week.'
      ),
      h2('When should you not try to shorten it?'),
      p('When it would cost you more than it brings. Do not empty the store so far that you miss orders, and do not press a loyal customer who has always paid on day 45 to gain three days. And if the business loses money on each sale, a faster cycle only gets you to the end sooner. First check the price. For loans and formal accounts, talk to your accountant.'),
    ],
    faqs: [
      {
        q: 'What is the formula for the working capital cycle?',
        a: 'Stock days plus customer days minus supplier days. Work out each one by dividing the amount by the yearly cost of goods or yearly sales, and multiplying by 365. If the result is 75, your money is away for 75 days on average.',
      },
      {
        q: 'Is a short working capital cycle always better?',
        a: 'Usually, because you need less money to run the business. But it can be too short. If you have no stock when a customer calls, or squeeze suppliers until they serve others first, you save cash and lose sales. Look for days that nobody would miss.',
      },
      {
        q: 'What is the difference between profit and cash flow?',
        a: 'Profit is counted when you sell. Cash is counted when money moves. If you sell in January and are paid in April, January shows a profit and an emptier bank account. The working capital cycle tells you roughly how long that gap lasts.',
      },
    ],
    takeaways: [
      'Stock days + customer days − supplier days.',
      'Growth needs cash before it brings any.',
      'Invoice on the day you deliver.',
      'Long payment terms belong in the price.',
      'Compare with your own last quarter.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'reorder-level-formula-2027',
    tag: 'Growth',
    title: { before: 'Reorder Level Formula in 2027: ', em: 'When to Order, Before You Run Out' },
    plainTitle: 'Reorder Level Formula in 2027: When to Order, Before You Run Out',
    standfirst:
      'Most small stores reorder when somebody shouts. The shout comes four days too late, and the supplier needs seven.',
    description:
      'The reorder level formula with a worked example: average use, lead time and safety stock, plus minimum and maximum levels and a two-bin method without software.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/reorder-sheet.png',
    related: ['dead-stock-2027', 'working-capital-cycle-2027', 'abc-analysis-of-inventory-2027'],
    tldr:
      'The reorder level formula is: (average daily use × average lead time in days) + safety stock. If you use 20 pieces a day, the supplier takes 7 days and you keep 140 pieces for safety, order again when 280 are left. Safety stock covers the bad weeks, when you use more or the supplier is late. Another common version, maximum daily use × maximum lead time, gives the same answer when safety stock is worked out as shown here.',
    body: [
      h2('What is the reorder level?'),
      p('The quantity at which you place the next order. It is not the quantity you order, and it is not zero. It answers “when”. How much to order is a separate question.'),
      h2('What is the formula?'),
      note(
        'Reorder level',
        '(Average daily use × average lead time) + safety stock. One simple way to set safety stock: (maximum daily use × maximum lead time) − (average daily use × average lead time).'
      ),
      p('Lead time begins when you notice that you need something and ends when it is on the shelf, checked. It includes the day the order waits for a signature. Many people count only the days in the truck.'),
      h2('How does it work in an example?'),
      p('An imagined bakery uses cake boxes.'),
      table(
        ['What', 'Average', 'Maximum', 'Minimum'],
        ['Boxes used per day', '20', '28', '12'],
        ['Days until delivery', '7', '10', '5']
      ),
      ol(
        'Normal need while waiting: 20 × 7 = 140 boxes.',
        'Need in the worst case: 28 × 10 = 280 boxes.',
        'Safety stock: 280 − 140 = 140 boxes.',
        'Reorder level: 140 + 140 = 280 boxes.'
      ),
      p('So when 280 boxes are left, somebody orders. That is the same as maximum use times maximum lead time, which is why you will find both versions in textbooks.'),
      h2('What are minimum and maximum levels?'),
      table(
        ['Level', 'Formula', 'In the example'],
        ['Minimum', 'Reorder level − (average use × average lead time)', '280 − 140 = 140'],
        ['Maximum', 'Reorder level + order quantity − (minimum use × minimum lead time)', '280 + 400 − 60 = 620']
      ),
      p('This assumes that the bakery orders 400 at a time. If you fall below the minimum, phone the supplier. If you are above the maximum, somebody has ordered twice or sales have dropped.'),
      sheet(
        'reorder-sheet',
        'Reorder sheet with item, average and maximum daily use, lead time, safety stock, reorder level, order quantity and supplier',
        'A blank sheet made for this article. Start with the ten items that would stop your work if they were missing.'
      ),
      h2('How do you find the numbers?'),
      p('Take the last three months of purchases or sales, and divide by the working days. For lead time, look at the dates of the last five orders and deliveries, and not at what the supplier promises. Use the same kind of days for both. If you count working days for use, count working days for delivery.'),
      h2('Is so much safety stock really necessary?'),
      p('Not for everything. The method above is careful, because it assumes that the busiest days and the slowest delivery come together. Use it for items that stop the work. For cheap extras that can be bought round the corner, keep a few days’ worth. For expensive items, spend an hour on a faster or second supplier. Shortening the lead time from ten days to six frees more money than any formula.'),
      h2('How do you do this without software?'),
      p('Use two boxes. Put the reorder quantity in the second box and close it with a card. Work from the first one. When it is empty, open the second and hand the card to the person who orders. Write the item, the quantity and the supplier on the card. It works for screws, labels, tea and cake boxes, and it does not need a password.'),
      p('With a spreadsheet, if stock is in B2 and the reorder level in C2, this shows what to order: =IF(B2<=C2,"Order","")'),
      h2('When should you change the level?'),
      ul(
        'Before festivals, the monsoon or the wedding season, by using last year’s figures for those weeks.',
        'When you change supplier.',
        'When a product becomes popular, or stops selling.',
        'Otherwise, look at the most important items every three months.'
      ),
      p('A level that nobody has touched for two years is probably wrong, and somebody has already learned to ignore it.'),
      h2('How much should you order?'),
      p('Balance two costs: ordering often, and storing a lot. Begin with the supplier’s minimum, a price step that is worth it, and the space on the shelf. Do not order six months’ worth for a discount of three percent. The money, the space and the risk of being left with it usually cost more. That is how [dead stock](/blog/dead-stock-2027) is born.'),
      h2('When does the formula not help?'),
      p('For products you make once for one customer, order for the job. For new products there is no history, so buy small and look every week. For items with a short life, such as cream or medicines, the date matters as much as the quantity. And if the count in the book does not match the shelf, count first. A perfect formula on wrong stock figures gives you a precise mistake.'),
    ],
    faqs: [
      {
        q: 'What is the difference between reorder level and reorder quantity?',
        a: 'The level tells you when to order, and the quantity tells you how much. In the example, the bakery orders when 280 boxes are left, and it orders 400. They are worked out separately, and changing one does not automatically change the other.',
      },
      {
        q: 'How do you calculate safety stock?',
        a: 'A simple way is maximum daily use × maximum lead time, minus average daily use × average lead time. There are statistical methods for large stores. For a small one, this version is easy to explain and errs on the careful side.',
      },
      {
        q: 'What is lead time in inventory?',
        a: 'The time from noticing that you need an item until it is ready to use. It includes approval, the supplier’s work, transport, unloading and checking. Measure it from real dates for the last few orders, because promised times are usually shorter.',
      },
    ],
    takeaways: [
      'Average use × lead time, plus safety stock.',
      'Measure lead time from real orders.',
      'Be careful with items that stop your work.',
      'Two boxes and a card can replace software.',
      'Review before every season.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'dead-stock-2027',
    tag: 'Growth',
    title: { before: 'Dead Stock in 2027: ', em: 'How to Find It, Clear It and Stop Buying It' },
    plainTitle: 'Dead Stock in 2027: How to Find It, Clear It and Stop Buying It',
    standfirst:
      'It is behind the good stock, under a sheet. Everyone knows it is there. Nobody mentions it, because somebody in the room bought it.',
    description:
      'What dead stock is, how to find it in one afternoon, what it really costs, eight ways to clear it, what to watch with tax, and how to stop it building again.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/dead-stock-sheet.png',
    related: ['reorder-level-formula-2027', 'how-to-price-a-product-2027', 'inventory-turnover-ratio-2027'],
    tldr:
      'Dead stock is stock that has not sold for a long time and is unlikely to sell at its normal price. To find it, list every item by the date of its last sale, and look at anything older than about six months, or two seasons for seasonal goods. Clear it in steps: tell old customers, bundle it, reduce the price, return it, sell it in one lot, donate or recycle it. The money you paid is gone. Decide by what you can get today.',
    body: [
      h2('What is dead stock?'),
      p('Goods that nobody is asking for. It may be an old model, a colour that went out of fashion, parts for a machine you no longer sell, or the result of a very good discount. It is different from slow stock, which still sells a little, and from safety stock, which you keep on purpose.'),
      h2('How do you find it in one afternoon?'),
      ol(
        'Print a list with item, quantity, cost and the date of the last sale. If you have no system, walk along the shelves with a notebook.',
        'Sort it by the date of the last sale, oldest first.',
        'Mark everything that has not moved for six months. For seasonal goods, use two seasons.',
        'Go and look. Is it still there, whole and usable?',
        'Write beside each: sell, return, use, or let go.'
      ),
      p('Let two people do it, one of whom did not buy any of it. The buyer will remember why each item was a good idea.'),
      sheet(
        'dead-stock-sheet',
        'Dead stock sheet with item, quantity, cost, last sale, condition, decision, lowest price, person and date',
        'A blank sheet made for this article. The column for the lowest price is best filled in before the first offer comes.'
      ),
      h2('What does it cost you to keep?'),
      p('More than the space. An imagined tile shop has ₹4,00,000 in old designs. The owner says, “It does not eat anything.” But it does.'),
      table(
        ['Cost', 'For one year (imagined)'],
        ['Money that could have paid off a loan at 12 percent', '₹48,000'],
        ['A quarter of a store that rents for ₹12,000 a month', '₹36,000'],
        ['Breakage, moving and counting', '₹10,000'],
        ['Together', '₹94,000']
      ),
      p('After about four years, the shop will have paid for the tiles a second time. If somebody offers ₹1,60,000 for the lot today, it feels like losing ₹2,40,000. In truth that money was lost on the day the design went out of fashion. The choice now is between ₹1,60,000 and a yearly bill.'),
      h2('How do you clear it?'),
      table(
        ['Step', 'Good for'],
        ['1. Call customers who bought it before', 'Spare parts, matching pieces'],
        ['2. Offer it as a useful addition to a good seller', 'Accessories, small items'],
        ['3. Show it properly, with a new photo and a clear label', 'Things that were only hidden'],
        ['4. Ask the supplier to take it back or exchange it', 'Unopened boxes, good relationships'],
        ['5. Lower the price once, clearly, with an end date', 'Retail'],
        ['6. Use it yourself, or change it into something else', 'Fabric, wood, metal'],
        ['7. Sell it in one lot to a trader', 'When you need the space'],
        ['8. Donate or recycle it', 'What is usable but not sellable']
      ),
      p('Set a time for each step. Two weeks, then the next one. Without dates, step one lasts until next year. And tell customers honestly why it is cheap: “Last pieces, old design, no exchange.” Do not sell anything that is expired or unsafe, at any price.'),
      h2('Does a clearance sale harm your brand?'),
      p('It can, if it never ends. Keep it separate: another table, another page, a fixed week. Do not mix it with your new range. If you sell through dealers, tell them first, or they will discover that you are cheaper than they are.'),
      h2('What should you ask your accountant?'),
      p('Three things, before you throw away or donate anything. How do we show the loss in value in the books? Do we have to give back the GST credit we took on goods that are written off, destroyed or given away free? What proof should we keep, such as photographs, a list and a receipt? The rules are specific, and it is easier to ask before the truck leaves.'),
      h2('Why did it happen?'),
      p('Ask this for the five largest items, without looking for someone to blame.'),
      ul(
        'We bought more than we needed for a discount.',
        'A customer cancelled, and we had taken no advance.',
        'We ordered from a feeling and not from last season’s figures.',
        'The new model came, and nobody planned how to sell the old one.',
        'It was in the wrong place, and nobody knew that we had it.'
      ),
      h2('How do you stop it?'),
      ol(
        'Look at a list of items without a sale for 90 days, every month. Ninety days is early enough to act kindly.',
        'Buy new items in small lots, even if each piece costs more.',
        'Take an advance for anything made or ordered specially.',
        'Before a new model arrives, set a date and a price for the last of the old.',
        'Work with a [reorder level](/blog/reorder-level-formula-2027), and leave shouting out of it.'
      ),
      h2('When should you keep old stock?'),
      p('When it is a part you have promised to supply, for a machine that customers still use. When the last piece of a set would make the rest worthless. Or when it really gains value, which happens far less often than owners say. Give it a label with a reason and a date, and look at it again on that date.'),
    ],
    faqs: [
      {
        q: 'What is the difference between dead stock and slow moving stock?',
        a: 'Slow stock still sells, only less often than you would like. Dead stock has stopped. Slow stock may need a smaller order or a better place on the shelf. For dead stock you need a decision and a date.',
      },
      {
        q: 'How long before stock is considered dead?',
        a: 'There is no fixed rule. Six months without a sale is a sensible sign for many goods. Food and fashion need much less, and spare parts for machines may need years. Choose a limit for each group, and look at everything that passes it.',
      },
      {
        q: 'Should I sell dead stock below cost?',
        a: 'Often, yes, once other ways have failed. What you paid does not come back, whichever way you decide. Compare the offer with what it will cost to keep the goods for another year. Check the tax treatment with your accountant.',
      },
    ],
    takeaways: [
      'Sort by date of last sale.',
      'What you paid is gone. Decide by today’s value.',
      'Give each clearing step two weeks.',
      'Ask about GST before you write off or donate.',
      'Look at the 90-day list every month.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'vendor-evaluation-form-2027',
    tag: 'Growth',
    title: { before: 'Vendor Evaluation Form for 2027: ', em: 'Score Suppliers on What They Did' },
    plainTitle: 'Vendor Evaluation Form for 2027: Score Suppliers on What They Did',
    standfirst:
      'You know exactly which supplier is the cheapest. Do you know which one cost you two Sundays and a customer?',
    description:
      'A vendor evaluation form for small companies: six things to score, how to give them weight, a worked example, and how to talk to a supplier about the result.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/vendor-form.png',
    related: ['reorder-level-formula-2027', 'how-to-write-an-sop-2027', 'purchase-order-format-2027'],
    tldr:
      'A simple vendor evaluation form scores each supplier from 1 to 5 on six things: quality, delivery on time, total cost, answers when something goes wrong, paperwork, and risk. Give each a weight that adds up to 100, use facts from the last six months, and compare. Use a separate short form for new suppliers, with a trial order. Look at your most important suppliers twice a year, and share the result with them.',
    body: [
      h2('What should the form measure?'),
      table(
        ['Criterion', 'Weight', 'Fact to use'],
        ['Quality', '30', 'Pieces rejected out of pieces received'],
        ['Delivery on time', '25', 'Orders that came on the promised day'],
        ['Total cost', '20', 'Price plus freight, waste and extra work'],
        ['Help with problems', '10', 'Days until a complaint was solved'],
        ['Paperwork', '5', 'Invoices that were right the first time'],
        ['Risk', '10', 'One owner, one machine, one location?']
      ),
      p('The weights are an example. If a late part stops your whole line, put more on delivery. Agree on them before you score anybody, or you will find weights that let your favourite win.'),
      h2('How do you give points?'),
      p('Write down what a 1, a 3 and a 5 mean, so that two people arrive at the same number. For delivery, for instance: 5 is at least 95 of 100 orders on time, 3 is about 85, and 1 is under 70. Without this, the form measures how much you like the salesperson.'),
      h2('What does it look like in practice?'),
      p('An imagined maker of lamps compares two suppliers of glass.'),
      table(
        ['Criterion', 'Weight', 'Supplier A', 'Supplier B'],
        ['Quality', '30', '3', '5'],
        ['Delivery', '25', '2', '4'],
        ['Total cost', '20', '5', '3'],
        ['Help', '10', '3', '4'],
        ['Paperwork', '5', '4', '4'],
        ['Risk', '10', '4', '3'],
        ['Score out of 5', '100', '3.3', '4.0']
      ),
      p('To get the score, multiply each point by its weight, add them up and divide by 100. A is cheaper on the invoice. B is better for the business. But the owner now also sees that B has only one furnace. So the decision is B for the main orders, and A for a small regular quantity, in order to stay in contact.'),
      sheet(
        'vendor-form',
        'Vendor evaluation form with criterion, weight, the fact used, points from 1 to 5 and notes for the conversation',
        'A blank form made for this article. No points without a fact in the third column.'
      ),
      h2('What should you check for a new supplier?'),
      ol(
        'Is the company real? Registration number, address, and a visit or a video call from the shop floor.',
        'Two customers of about your size, whom you phone yourself.',
        'A sample, and then a small paid order made in normal production. Anybody can make one good sample.',
        'What happens when goods are wrong, in writing.',
        'Who answers when your contact is on leave.',
        'Any licences, safety rules or labour rules that matter for this product.'
      ),
      p('Before a first payment, or if a supplier writes to say that their bank account has changed, phone a number you already had and ask. This is a common way for companies to be cheated.'),
      h2('What is the total cost?'),
      p('The invoice is only the beginning. An imagined example: A charges ₹100 for a glass and B charges ₹108. Of A’s glasses, eight in 100 are rejected and not replaced. So 100 usable ones cost about ₹10,870 from A. From B, with one in 100 rejected, they cost about ₹10,910. The difference of ₹8 has almost disappeared, and nobody has yet counted the hours of sorting.'),
      h2('How do you talk to the supplier about it?'),
      p('Share the form. “You were on time in 14 of 20 orders. What gets in the way?” Then be quiet, because some of the reasons will be yours: late drawings, changed quantities, invoices paid after 80 days. Agree on one thing each side will change, and look at it again in three months. A good supplier likes this. They seldom hear anything except complaints.'),
      p('Ask them to score you as well. The customers who pay on time and plan ahead are served first when material is short.'),
      h2('How often should you do it?'),
      p('Twice a year for the five or six who matter most. Once a year for the rest, if at all. You do not need a form for the shop that sells you tea and pens. Note late deliveries and rejects as they happen, on one shared sheet. Then the evaluation takes half an hour, and no one has to rely on memory.'),
      h2('When should you change suppliers?'),
      p('When the same serious problem comes back after an honest talk and a second chance. When they hide something. When the risk is too great. Start the new supplier with small orders before you stop with the old one. And pay the old one in full. Your trade is smaller than you think.'),
      h2('When is a form the wrong tool?'),
      p('If only one company can supply the item, a score changes nothing. Work on the relationship, the stock and an alternative material. And with a supplier who has stood by you for twenty years, begin with a conversation. Use the facts, and leave the form in the drawer.'),
    ],
    faqs: [
      {
        q: 'What are the main criteria for vendor evaluation?',
        a: 'Quality, delivery on time, total cost, help when something goes wrong, paperwork and risk. Some products also need checks on safety, licences or the way workers are treated. Choose six at most. A form with thirty lines is completed once.',
      },
      {
        q: 'How do you calculate a vendor score?',
        a: 'Give each criterion a weight so that the total is 100. Give the supplier 1 to 5 points for each, multiply by the weight, add up the results and divide by 100. You get a number between 1 and 5 that you can compare.',
      },
      {
        q: 'What is the difference between vendor selection and vendor evaluation?',
        a: 'Selection happens before you buy, with samples, references and a trial order. Evaluation happens afterwards and uses what the supplier really did. Use the same criteria for both, so that you can see whether you chose well.',
      },
    ],
    takeaways: [
      'Agree the weights before you score.',
      'A fact beside every point.',
      'Compare total cost, not the invoice price.',
      'Phone to confirm any change of bank account.',
      'Ask the supplier to score you too.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'root-cause-analysis-example-2027',
    tag: 'Automation',
    title: { before: 'Root Cause Analysis Example for 2027: ', em: 'Using 5 Whys Without Blaming Anyone' },
    plainTitle: 'Root Cause Analysis Example for 2027: Using 5 Whys Without Blaming Anyone',
    standfirst:
      '“Human error” is where most investigations stop. It is where a good one starts. Why was it so easy to make the mistake?',
    description:
      'A root cause analysis example using the 5 whys, step by step: how to state the problem, check each answer, find more than one cause and make the fix last.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/five-whys-sheet.png',
    related: ['kaizen-examples-2027', 'how-to-write-an-sop-2027', 'quality-control-checklist-2027'],
    tldr:
      'Root cause analysis means asking why a problem happened until you reach something you can change so that it does not come back. The 5 whys is the simplest method: state the problem with numbers, ask why, check the answer with evidence, and ask again. Five is a guide and not a rule. Stop when the next answer would be a person’s character. Look for a second cause, change the process, and check after 30 days whether it worked.',
    body: [
      h2('What is root cause analysis?'),
      p('A way to repair the reason and not only the damage. If a parcel goes to the wrong address, sending another one solves today. Finding out why the address was wrong solves next month.'),
      h2('What does a 5 whys example look like?'),
      p('An imagined company sells kitchen mixers. The problem, stated properly: “In November, 9 of 240 orders were sent with the wrong jar. In October it was one.”'),
      table(
        ['Why?', 'Answer', 'How we checked'],
        ['1. Why did customers get the wrong jar?', 'The packer took it from the wrong shelf', 'Looked at nine packing slips'],
        ['2. Why the wrong shelf?', 'Two jars now stand next to each other and look alike', 'Went and looked'],
        ['3. Why are they next to each other?', 'The shelves were moved before Diwali to make space', 'Asked the store keeper'],
        ['4. Why did nobody notice?', 'The slip shows a code, and the shelf shows only a name', 'Compared slip and shelf'],
        ['5. Why is there no code on the shelf?', 'Nobody is responsible for labels when shelves are moved', 'No one could name a person']
      ),
      p('The easy answer was at the first why: “Tell the packer to be careful.” It would have worked for about a week. The useful answers are at four and five: put the code on the shelf, and make one person responsible for labels whenever something moves.'),
      sheet(
        'five-whys-sheet',
        'Five whys sheet with the problem in numbers, each why with answer and evidence, the change, the owner and the check date',
        'A blank sheet made for this article. The evidence column is what separates an analysis from a guess.'
      ),
      h2('How do you do it step by step?'),
      ol(
        'Write the problem with a number, a place and a time. “Quality is bad” cannot be analysed.',
        'Make things safe and help the customer first. The analysis can wait until the afternoon.',
        'Bring in the people who do the work, and go to the place where it happened.',
        'Ask why, and write down one answer.',
        'Check it. Can you see it, count it or find it on paper?',
        'Ask why again about that answer.',
        'Stop when you reach something you can change and that would have prevented the problem.',
        'Read it backwards with “therefore”. If it sounds wrong, a step is missing.'
      ),
      h2('How do you ask without blaming?'),
      p('Say at the beginning: “We assume that everyone wanted to do it right. What made it hard?” Ask what happened and what was different that day. If an answer is “because Raju forgot”, go on: “What would have helped anybody in his place to remember?” When people expect punishment, you will hear a story and not a cause. And the next small error will be hidden until it is a large one.'),
      h2('What if there is more than one cause?'),
      p('There usually is. The mixers went out wrong because the jars were confused, and also because nobody checked before the box was closed. Ask two lines of whys: why did it happen, and why did we not catch it? The second is often easier to fix quickly.'),
      p('For bigger problems, draw a fishbone: the problem at the head, and bones for people, machine, material, method, measurement and surroundings. It helps a group to look beyond the first idea. Then use the whys on the two likeliest bones.'),
      h2('What makes a good fix?'),
      table(
        ['Strength', 'Kind of fix', 'In the example'],
        ['Weak', 'Remind, train again, put up a poster', '“Please pay attention”'],
        ['Better', 'A check, or a list', 'Compare the code before closing the box'],
        ['Strong', 'Make the right way easier', 'Jars on separate shelves, with codes'],
        ['Strongest', 'Make the mistake impossible', 'Scan the jar, and no label prints if it is wrong']
      ),
      p('Choose the strongest one that is worth the money. For nine jars a month, codes and separate shelves are enough. You do not need a scanner.'),
      h2('How do you know that it worked?'),
      p('Before you change anything, write down what you expect: “No more than one wrong jar in December.” Put a date in the calendar. If it did not work, you have not failed. You have found out that this was not the cause, or not the only one.'),
      h2('Where can you use it outside a factory?'),
      ul(
        'A deal was lost: why did we hear about the other supplier only in the last week?',
        'A client paid late: why did the invoice reach the wrong person?',
        'A new employee left after a month: why was the job a surprise?',
        'An automatic message went out twice: why could the system send it again?'
      ),
      h2('When are 5 whys not enough?'),
      p('When people were hurt, or could have been. When the law requires an investigation. When a machine or a building failed in a way you do not understand. Then you need specialists and a more thorough method. And do not hold an analysis for each small thing. Choose the problem that comes back, or the one that costs the most, and do one properly each month.'),
    ],
    faqs: [
      {
        q: 'Do you always need five whys?',
        a: 'No. Sometimes you reach something you can change after three, and sometimes it takes seven. Stop when the cause is something in the way you work, you can change it, and changing it would have prevented the problem.',
      },
      {
        q: 'What is the difference between a symptom and a root cause?',
        a: 'If you remove a symptom, the problem comes back in another form. If you remove a root cause, it stays away. Wrong jars in a box are a symptom. Shelves that are moved without anyone looking after the labels are a cause.',
      },
      {
        q: 'Who should take part in a root cause analysis?',
        a: 'Those who do the work, someone from the step before or after, and a person who can approve a change. Four or five people are enough. Hold it where the work happens. In a meeting room, people explain how it should be done.',
      },
    ],
    takeaways: [
      'State the problem with a number.',
      'Check every answer with evidence.',
      'Go beyond “somebody forgot”.',
      'Ask also why nobody caught it.',
      'Look again after 30 days.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'kaizen-examples-2027',
    tag: 'Automation',
    title: { before: 'Kaizen Examples for 2027: ', em: 'Fifteen Small Changes for a Small Company' },
    plainTitle: 'Kaizen Examples for 2027: Fifteen Small Changes for a Small Company',
    standfirst:
      'Somebody in your company walks forty steps to fetch the tape, thirty times a day. They have thought of a better way. They are waiting to be asked.',
    description:
      'Fifteen kaizen examples for offices, shops, workshops and sales teams, how to start with one change a week, and why suggestion boxes usually stay empty.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/kaizen-card.png',
    related: ['root-cause-analysis-example-2027', 'business-automation-tools-2027', '5s-in-workplace-2027'],
    tldr:
      'Kaizen is a Japanese word for improvement. In a company it means many small changes, made all the time by the people who do the work. Examples are moving tools closer, marking a place for each item, removing a signature nobody needs, or saving a standard reply. Start with one team and one change a week. Try it for a few days, measure one thing, keep it or undo it. Answer every suggestion within two days, or they will stop.',
    body: [
      h2('What is kaizen?'),
      p('A habit of improving a little and often. It became known through Japanese manufacturers, and it works just as well at a reception desk. It is the opposite of the large project that begins with a consultant and ends with a folder. The change is small, cheap and easy to undo, so nobody has to ask for a budget.'),
      h2('What are some examples?'),
      p('These are typical small changes, written as examples and not as reports from particular companies.'),
      table(
        ['Place', 'Before', 'After'],
        ['Workshop', 'Tools in a drawer, all mixed', 'A board with the outline of each tool'],
        ['Workshop', 'Tape and labels on another floor', 'A set at each packing table'],
        ['Workshop', 'Settings known only to one operator', 'A photo of the right setting on the machine'],
        ['Store', '“Where is it?” ten times a day', 'Shelf numbers, and a list at the door'],
        ['Store', 'New goods in front, old behind', 'Load from the back, so that the oldest goes first'],
        ['Shop', 'Customers ask the same three questions', 'The answers on a small sign at eye level'],
        ['Shop', 'Coins run out at noon', 'A coin check at 11, on the opening list'],
        ['Office', 'Five signatures under ₹500', 'One signature, and a monthly look'],
        ['Office', 'Files called “final_new_2”', 'Date first, then the customer’s name'],
        ['Office', 'A report every Monday that nobody reads', 'Stopped for a month to see who complains'],
        ['Sales', 'Each person writes their own quotation', 'One form with three blanks'],
        ['Sales', 'Follow-ups kept in the head', 'Next date written before the call ends'],
        ['Service', 'The technician returns for a missing part', 'A photo from the customer before the visit'],
        ['Service', '“When will you come?”', 'A message when the technician sets off'],
        ['Kitchen', 'Everyone looks for the scissors', 'A string']
      ),
      p('The last one costs nothing, and nobody will ever give a talk about it.'),
      h2('How do you start?'),
      ol(
        'Choose one team that wants to try it.',
        'Ask one question on Monday: “What annoyed you last week?”',
        'Pick one thing that the team can change by itself.',
        'Write down how it is now. Count something: steps, minutes, mistakes.',
        'Try the change until Friday.',
        'Look at the number. Keep it, alter it or go back.',
        'If you keep it, take a photograph and write it down, so that the new way becomes the normal way.'
      ),
      sheet(
        'kaizen-card',
        'Kaizen card with what annoys us, how it is now, the small change, what we count, who tries it, the result and keep or undo',
        'A blank card made for this article. If the change does not fit in the box, it is too large for this week.'
      ),
      h2('Why do suggestion boxes stay empty?'),
      p('Because a box does not answer. People put in an idea, nothing happens, and they learn. So make a rule: every idea gets an answer within two days. Yes, no with a reason, or “Try it, and tell us on Friday.” Most should get the third. The person with the idea is the one who tries it. That also keeps people from suggesting work for others.'),
      h2('Should you pay for ideas?'),
      p('Be careful. Large rewards make people hide ideas until they are big enough, and quarrel about whose they were. Thanks in front of the team, the name on the photograph, and a small thing for everyone when a number improves usually work better. If a change saves serious money, share some of it with the whole team.'),
      p('One promise matters more than any reward: nobody loses their job because they made it easier. If you break that once, kaizen is over.'),
      h2('How is it different from automation?'),
      p('It should come first. If you automate forty steps, you get a fast machine for thirty unnecessary ones. Remove what is not needed, put the rest in a sensible order, and then see [what is worth automating](/blog/business-automation-tools-2027). Often there is less left than you thought.'),
      h2('How do you keep it going?'),
      ul(
        'Fifteen minutes at the same time each week, standing, at the place of work.',
        'A wall with before and after photographs.',
        'The owner makes one change to their own work each month, and shows it.',
        'Count the changes tried, and not only the ones that worked.'
      ),
      p('It normally fades after two months, when the easy things are done. Then change the question: “What did a customer have to ask twice?” That will keep you busy for another year.'),
      h2('When is kaizen the wrong answer?'),
      p('When something is dangerous, act today, and do not wait for Friday’s meeting. When the product itself is no longer wanted, small improvements make you very good at the wrong thing. And when people are already working twelve hours, they will hear “improvement” as “more”. Take something away first. That can be the first example.'),
    ],
    faqs: [
      {
        q: 'What is a simple example of kaizen?',
        a: 'Marking a place for each tool so that a missing one is seen at once. It takes an hour, costs little, and saves minutes every day. A good first example is something that annoys the whole team and that they can change without asking for money.',
      },
      {
        q: 'What is the difference between kaizen and 5S?',
        a: '5S is a method for keeping a workplace sorted, tidy and standard. Kaizen is the wider habit of improving anything, a little at a time. 5S is often a good place to begin, because you can see the result by the evening.',
      },
      {
        q: 'Can kaizen work in an office?',
        a: 'Yes. Offices are full of small waste: approvals, searching for files, copying numbers from one system to another, meetings without a decision. It is harder to see than on a shop floor. Follow one invoice from desk to desk, and write down where it waits.',
      },
    ],
    takeaways: [
      'Small, cheap and easy to undo.',
      'Ask what annoyed people last week.',
      'Answer each idea within two days.',
      'Improve first, and automate afterwards.',
      'Nobody may lose their job because of an idea.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'excel-dashboard-for-sales-2027',
    tag: 'Automation',
    title: { before: 'Excel Dashboard for Sales in 2027: ', em: 'Build One Page in an Afternoon' },
    plainTitle: 'Excel Dashboard for Sales in 2027: Build One Page in an Afternoon',
    standfirst:
      'A sales dashboard with 26 charts is wallpaper. The good ones make somebody pick up the phone before the tea is cold.',
    description:
      'How to build an Excel dashboard for sales: the data sheet, six numbers to show, the exact formulas to use, which charts help, and mistakes that spoil it.',
    ...PUBLISHED,
    readTime: '7 min read',
    image: '/journal/dashboard-plan.png',
    related: ['sales-kpis-for-small-teams-2027', 'chatgpt-for-excel-2027'],
    tldr:
      'To build an Excel dashboard for sales, start with one clean data sheet: one row for each quotation, with date, customer, salesperson, amount, stage and next date. Turn it into a table called Deals. On a second sheet, use SUMIFS and COUNTIFS to show six numbers for the month you choose. Add one chart of monthly sales and a list of overdue follow-ups. The list is the most useful part, because it tells people what to do today.',
    body: [
      h2('What should the dashboard answer?'),
      p('Decide on the questions before you open Excel. For a small team, four are enough: are we on the way to this month’s target, where do deals stop, who needs help, and what is overdue? If a chart answers none of them, leave it out.'),
      h2('How should you set up the data?'),
      p('One sheet, one row for each quotation, no empty rows, no merged cells, no colours that mean something. Use these columns.'),
      table(
        ['Column', 'Example', 'Rule'],
        ['QuoteDate', '04-01-2027', 'A real date, not text'],
        ['Customer', 'Patel Traders', 'Always spelled the same'],
        ['Owner', 'Nisha', 'From a drop-down list'],
        ['Amount', '85000', 'Number only, without GST'],
        ['Stage', 'Open, Won or Lost', 'From a drop-down list'],
        ['ClosedDate', '19-01-2027', 'Empty while it is open'],
        ['NextDate', '11-01-2027', 'Never empty for an open deal']
      ),
      p('Click inside the data and press Ctrl+T to make it a table. On the Table Design tab, name it Deals. New rows are then included in your formulas automatically. Use Data Validation for the two drop-down lists. Most broken dashboards are caused by “Won”, “won ” and “WON!!”.'),
      h2('Which formulas do you need?'),
      p('On a new sheet, type the first day of the month in cell B1, for example 01-01-2027. Then add these six numbers.'),
      table(
        ['Number', 'Formula'],
        ['Sales won in the month', '=SUMIFS(Deals[Amount], Deals[Stage], "Won", Deals[ClosedDate], ">="&B1, Deals[ClosedDate], "<"&EDATE(B1, 1))'],
        ['Quotes sent in the month', '=COUNTIFS(Deals[QuoteDate], ">="&B1, Deals[QuoteDate], "<"&EDATE(B1, 1))'],
        ['Value of open quotes', '=SUMIFS(Deals[Amount], Deals[Stage], "Open")'],
        ['Success rate, all time', '=IFERROR(COUNTIFS(Deals[Stage], "Won")/(COUNTIFS(Deals[Stage], "Won")+COUNTIFS(Deals[Stage], "Lost")), 0)'],
        ['Average order, all time', '=IFERROR(AVERAGEIFS(Deals[Amount], Deals[Stage], "Won"), 0)'],
        ['Overdue follow-ups', '=COUNTIFS(Deals[Stage], "Open", Deals[NextDate], "<"&TODAY())']
      ),
      p('To see one person’s figures, put a name in B2 and add Deals[Owner],B2 to the conditions. In some regional settings Excel expects a semicolon in place of a comma.'),
      sheet(
        'dashboard-plan',
        'Dashboard plan with the question, the number that answers it, the column it needs and the action when it is bad',
        'A blank plan made for this article. If the last column is empty, you do not need the number.'
      ),
      h2('How do you show the overdue list?'),
      p('In a recent version of Excel, one formula fills the whole list: =FILTER(Deals,(Deals[Stage]="Open")*(Deals[NextDate]<TODAY()),"Nothing overdue"). In an older version, use the filter arrows on the table. Put this list at the top of the page. It is the only part that people can act on within five minutes.'),
      h2('Which charts are worth having?'),
      ul(
        'Columns for sales by month, with a line for the target.',
        'Horizontal bars for open value by salesperson or by stage.',
        'Nothing else to begin with.'
      ),
      p('Avoid speedometers, three-dimensional pies and red for everything below 100 percent. Use one colour, and a second one for what needs attention. Write the message as the title: “January is ₹40,000 behind plan”, and not “Sales chart”.'),
      h2('How do you keep it correct?'),
      ol(
        'One person owns the file, and others only enter rows.',
        'Lock the dashboard sheet so that no formula is typed over by accident.',
        'Every Friday, compare one figure with the invoices.',
        'Save a copy at the end of each month.',
        'Keep phone numbers and private notes out of a file that everyone can open.'
      ),
      h2('How do you use it in a meeting?'),
      p('Ten minutes, standing. Look at the overdue list first, then at the month. Ask, “What do you need?” and not “Why is this red?” If people are blamed for a number, they will correct the number. Which figures deserve attention is the subject of [sales KPIs for small teams](/blog/sales-kpis-for-small-teams-2027).'),
      h2('When have you outgrown Excel?'),
      p('When three people need to edit at the same moment and overwrite each other, when nobody knows which copy is the right one, or when you need reminders on a phone. A shared online sheet solves the first two. For the third, look at a simple CRM. Take the same columns with you, since they are the real work you have done.'),
      h2('When should you not build one?'),
      p('With fewer than about fifteen open deals, a list on the wall is quicker. And if the team does not enter data today, a dashboard will not change that. Begin with the seven columns, for four weeks. If they are filled in, build the page. If they are not, ask why, and make it easier.'),
    ],
    faqs: [
      {
        q: 'How do I create a sales dashboard in Excel for beginners?',
        a: 'Make a table with one row for each deal. On a second sheet, use SUMIFS for sales won and COUNTIFS for the number of quotes and overdue follow-ups. Add one chart by month. Use it for four weeks before you add anything else.',
      },
      {
        q: 'Should I use pivot tables or formulas?',
        a: 'Formulas are good for a fixed page with a few numbers, because they update by themselves. Pivot tables are good for exploring, such as sales by product and region. They have to be refreshed. Many people use formulas for the page and a pivot table for questions.',
      },
      {
        q: 'Can I build the same dashboard in Google Sheets?',
        a: 'Yes, with small changes. SUMIFS, COUNTIFS, EDATE and FILTER exist there too, although references to tables may be written differently. It is a good choice when several people enter data at the same time. Check who can open the file.',
      },
    ],
    takeaways: [
      'One row for each deal, with clean columns.',
      'Six numbers and one chart.',
      'Put the overdue list at the top.',
      'Write the message as the chart title.',
      'Use the seven columns for four weeks first.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'chatgpt-for-excel-2027',
    tag: 'AI',
    title: { before: 'ChatGPT for Excel in 2027: ', em: 'What to Ask, and How to Check the Answer' },
    plainTitle: 'ChatGPT for Excel in 2027: What to Ask, and How to Check the Answer',
    standfirst:
      'It will write you a formula in four seconds. Whether it is the right formula is still your job, and that takes a minute.',
    description:
      'How to use ChatGPT for Excel at work: prompts for formulas, cleaning data and explaining errors, a five-step check, and what you should never paste into it.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/excel-prompt-card.png',
    related: ['excel-dashboard-for-sales-2027', 'ai-policy-for-small-teams-2027', 'conditional-formatting-excel-2027'],
    tldr:
      'ChatGPT is most useful for Excel when you ask it to write or explain a formula, and then test the formula yourself. Tell it your columns, one or two made-up rows, the result you expect and your Excel version. Ask for one formula and an explanation. Then try it on five rows for which you already know the answer. Do not ask it to add up numbers in its head, and do not paste customer names, salaries or bank details into it.',
    body: [
      h2('What is it good at, and what is it bad at?'),
      table(
        ['Task', 'Use it?', 'Why'],
        ['Write a formula from a description', 'Yes', 'Quick, and easy to test'],
        ['Explain a formula you inherited', 'Yes', 'It turns brackets into sentences'],
        ['Find the mistake in a formula', 'Yes', 'Give it the error and the formula'],
        ['Suggest a layout for a sheet', 'Yes', 'A good start that you can change'],
        ['Write a macro', 'With care', 'Test on a copy, and never run code nobody understands'],
        ['Add up or compare pasted numbers', 'No', 'Let Excel do the arithmetic'],
        ['Decide what the figures mean', 'No', 'It does not know your business']
      ),
      p('What the different versions and plans can do, such as opening files or working inside a spreadsheet, changes often. Look at the provider’s own help page. The method below works even with a plain chat window.'),
      h2('How do you ask for a formula?'),
      p('Most disappointing answers come from a question with something missing. Give it five things.'),
      note(
        'A prompt you can adapt',
        'I use Excel 2021. Column A has the invoice date, B the customer, C the amount, D the date paid, which is empty if unpaid. Row 2 is: 05-01-2027, Customer A, 12000, empty. In E2 I want “Follow up” if the invoice is unpaid and more than 30 days old, otherwise nothing. Give me one formula, and explain each part in one line.'
      ),
      p('You should receive something close to this: =IF(AND(D2="",TODAY()-A2>30),"Follow up",""). Now you can read it, test it and copy it down.'),
      p('The version matters. Newer functions such as XLOOKUP and FILTER do not exist in older versions, and you would get a #NAME? error.'),
      h2('How do you check the answer?'),
      ol(
        'Try it on a copy of the file.',
        'Test five rows for which you know the answer.',
        'Test the awkward ones: an empty cell, a zero, exactly 30 days, a date typed as text.',
        'Ask: “When would this formula give a wrong result?” The reply is often the most useful part.',
        'Compare the total with a figure from another place, such as your invoices.'
      ),
      p('A wrong formula does not look wrong. It gives a neat number. In the example, does “more than 30 days” include day 30? The formula has made a decision for you, and you should know which.'),
      sheet(
        'excel-prompt-card',
        'Prompt card for Excel with version, columns, a made-up row, the result wanted, the formula received and five test rows',
        'A blank card made for this article. Fill in the expected results before you look at the formula.'
      ),
      h2('Which other questions are worth asking?'),
      ul(
        '“Explain this formula to someone who only knows SUM.” Then paste the formula, not the data.',
        '“This gives #VALUE!. What are the three likeliest reasons, and how do I test for each?”',
        '“These names are written in different ways: P. Kumar, Kumar P, kumar p. How can I find such pairs in a list of 500?”',
        '“Suggest columns for a sheet that tracks machine repairs. Ask me three questions first.”',
        '“Which steps in this monthly routine could Excel do without a macro?” Then describe the routine.',
        '“Turn this into a simpler formula, and tell me what I lose.”'
      ),
      h2('What should you never paste?'),
      p('Names, phone numbers, salaries, bank details, health information, passwords, or anything that a customer gave you in confidence. You seldom need to. The tool needs the shape of the data and not the data. Replace the real rows with two invented ones. “Customer A, 12000” produces the same formula as the real name does.'),
      p('If your company pays for a business version, read what it says about storage and training, and write your own rule. There is a [one-page example](/blog/ai-policy-for-small-teams-2027) in the Journal.'),
      h2('What about macros?'),
      p('A macro can change or delete a thousand rows in a second, and Undo will usually not bring them back. Ask for comments on each line. Run it on a copy. Let somebody who can read it look at it. If nobody in the company can, use a formula or a built-in feature such as Power Query, or pay a person for an hour.'),
      h2('How do you learn from it and not only copy?'),
      p('After you have a working formula, close the chat and try to write it again. Or ask for a small exercise: “Give me three tasks with SUMIFS, from easy to hard, and wait for my answer.” People who understand five functions well need the tool less, and notice more quickly when it is wrong.'),
      h2('When should you not use it?'),
      p('For tax, payroll or loan calculations that nobody checks. For a file that a customer or a bank relies on, unless a person has tested it. And when Excel already does the job: sorting, removing duplicates, splitting a column and simple pivot tables each take a few clicks. Look in the menu before you write a prompt.'),
      note(
        'My interest in this',
        'I run AI training for teams, and spreadsheet work like this is a typical task in it.'
      ),
    ],
    faqs: [
      {
        q: 'Can ChatGPT create Excel formulas?',
        a: 'Yes, and it is one of its more reliable uses at work, because you can test the result at once. Give your Excel version, the columns, one made-up row and the result you want. Then check it on rows where you already know the answer.',
      },
      {
        q: 'Is it safe to upload an Excel file to ChatGPT?',
        a: 'Not if it holds personal or confidential data, unless your company has approved that tool for it. Remove names and numbers, or describe the columns and use two invented rows. Check the provider’s current terms on storage and on using your data for training.',
      },
      {
        q: 'Why does a formula from ChatGPT not work in my Excel?',
        a: 'Usually because your version lacks the function, your regional settings need semicolons, or your dates and numbers are stored as text. Tell the tool the exact error and your version. Click on the cell and check whether the date is really a date.',
      },
    ],
    takeaways: [
      'Describe the columns, version and expected result.',
      'Test on five rows you already know.',
      'Let Excel do the arithmetic.',
      'Use invented rows and never real customers.',
      'Run macros only on a copy.',
    ],
    cta: CTA_AI,
  },

  {
    slug: 'customer-retention-strategies-2027',
    tag: 'Growth',
    title: { before: 'Customer Retention Strategies for 2027: ', em: 'Notice Before They Leave' },
    plainTitle: 'Customer Retention Strategies for 2027: Notice Before They Leave',
    standfirst:
      'Customers rarely slam the door. They order a little less, answer a little later, and one day you notice that it has been five months.',
    description:
      'Customer retention strategies for small companies: how to measure it, early signs that a customer is leaving, eight habits that keep them and a call to make.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/retention-sheet.png',
    related: ['net-promoter-score-calculation-2027', 'key-account-management-2027', 'whatsapp-marketing-message-2027'],
    tldr:
      'The most useful customer retention strategies for a small company are simple habits: know who bought last year and has not bought this year, call when an order is late, fix the first weeks after a sale, solve complaints quickly, and tell customers about problems before they find them. Measure how many of last year’s customers bought again. Start by calling ten who have gone quiet, and ask what changed. Loyalty cards and discounts come much later.',
    body: [
      h2('How do you measure retention?'),
      note(
        'Customer retention rate',
        '(Customers at the end of the period − new customers in the period) ÷ customers at the start × 100.'
      ),
      p('An imagined water filter service had 200 customers in January. In December it has 210, and 50 of those are new. So 160 of the first 200 are still there, and the rate is 80 percent. The total went up, and everyone was pleased. Nobody had noticed that 40 households had left.'),
      p('If you sell things that people buy now and then, choose a sensible period. For a tyre shop, a year is too short.'),
      h2('What are the early signs?'),
      table(
        ['Sign', 'What to do this week'],
        ['The order is later than usual', 'Call: “You normally order around the 10th. Is everything all right?”'],
        ['Orders are getting smaller', 'Ask what they now buy elsewhere, and why'],
        ['Your contact has left', 'Visit the new person. For them you are a stranger'],
        ['They stopped complaining', 'They may have given up. Ask'],
        ['They ask for all past invoices or data', 'They may be comparing. Offer a conversation'],
        ['Payments have become slow', 'It could be trouble on their side. Ask kindly']
      ),
      p('To see the first sign, you need a list with each customer’s last order and usual interval. A sheet is enough. Colour the ones who are late by half their usual time.'),
      sheet(
        'retention-sheet',
        'Retention sheet with customer, usual interval, last order, days late, the sign, who calls and what was learned',
        'A blank sheet made for this article. Start with your twenty largest customers and not with all of them.'
      ),
      h2('Which strategies work for a small company?'),
      ol(
        'Get the first month right. A customer who had a poor start needs only a small reason to leave. Call a week after delivery.',
        'Be easy to reach. One name, one number, and an answer on the same day, even if it is “I will know tomorrow”.',
        'Tell them bad news first. “Your order will be two days late, and here is what we are doing” keeps more trust than a perfect apology afterwards.',
        'Remember things. The size, the last problem, the daughter’s exam. Write them down, if the customer would not mind you knowing.',
        'Remind them usefully. When the filter is due, and not every Friday.',
        'Make buying again shorter than buying the first time.',
        'Show the value once a year: what you did, what went wrong, what comes next.',
        'Fix one thing a year that many customers complain about, and tell them that you did.'
      ),
      p('None of these needs an app. They need somebody whose job it is.'),
      h2('How do you call a customer who has gone quiet?'),
      p('Without a sales pitch. “Mrs Fernandes, you have not ordered since June, and I wanted to ask whether we did something wrong.” Then listen. Some will have closed or moved. Some will say, “No, no, I just forgot,” and order. And some will tell you about a rude driver in May. That is worth more than the order.'),
      p('Try ten calls. An imagined result: three had no need, three had forgotten, two were unhappy about the same thing, and two did not answer. You now have three orders and one thing to repair.'),
      h2('Do loyalty programmes and discounts help?'),
      p('Sometimes, for things people buy often and that are much the same everywhere, such as coffee. But a discount rewards many who would have come anyway, and teaches others to wait. Before you print cards, ask why people leave. If the reason is late delivery, a tenth cup free will not help.'),
      h2('Should you try to keep everyone?'),
      p('No. Some customers cost more than they bring, are rude to your people, or need something you no longer do well. Help them to find somebody else, politely. And make it easy to leave. Hiding the exit or making people phone three times keeps the money for a month and gives you an enemy for years.'),
      h2('Who should be responsible?'),
      p('One person for the list, and the owner for the largest customers. In many companies, there is a bonus for new customers and only silence for old ones. If that is so with you, look at what your [incentive plan](/blog/sales-incentive-plan-2027) rewards. For your most important customers, see [key account management](/blog/key-account-management-2027).'),
      h2('When is retention not your main problem?'),
      p('When you have very few customers yet: find more, and learn. When people buy only once by nature, such as a wedding hall, work on [recommendations](/blog/how-to-ask-for-referrals-2027). And when many leave for the same reason, and that reason is the product, no strategy will hold them. Fix the product.'),
    ],
    faqs: [
      {
        q: 'What is a good customer retention rate?',
        a: 'It depends on what you sell and how often people need it, so figures from other industries mislead. Work out your own for the last two years. A rate that rises by a few points each year, in the same kind of customer, is good news.',
      },
      {
        q: 'What is the difference between customer retention and loyalty?',
        a: 'Retention means that they still buy. Loyalty means that they would stay even if someone else were a little cheaper or nearer. You can have the first without the second, when changing is troublesome. Then you lose them as soon as it becomes easy.',
      },
      {
        q: 'How can I win back a lost customer?',
        a: 'Ask why they left, and listen without defending yourself. If you have really fixed the cause, say so in one sentence and offer a small order to test it. If you have not fixed it, do not call yet. If they say no, thank them.',
      },
    ],
    takeaways: [
      'Count how many of last year’s customers are still there.',
      'Watch for the order that is late.',
      'Call ten quiet customers without selling.',
      'Tell bad news first.',
      'Find the reason before you print loyalty cards.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'how-to-ask-for-referrals-2027',
    tag: 'Sales',
    title: { before: 'How to Ask for Referrals in 2027: ', em: 'The Moment, the Words and the Thank You' },
    plainTitle: 'How to Ask for Referrals in 2027: The Moment, the Words and the Thank You',
    standfirst:
      '“Do let us know if anyone needs anything” has never once made anybody think of a name. “Does your brother-in-law still run the school in Anand?” does.',
    description:
      'How to ask for referrals from happy customers: when to ask, exact words to use, a message they can forward, what to do with the name, and whether to pay.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/referral-sheet.png',
    related: ['customer-retention-strategies-2027', 'lead-qualification-2027', 'thank-you-message-to-customer-2027'],
    tldr:
      'To ask for referrals, choose a moment when the customer has just said something good, and ask for one particular kind of person: “Who else do you know that runs a clinic and still does this on paper?” Offer a short message they can forward, so that it costs them no effort. Contact the person within two days, mention who sent you, and tell your customer what happened. Say thank you whether or not it became an order.',
    body: [
      h2('Why do happy customers not recommend you?'),
      p('Usually because they never think of it. They are busy, they do not know that you want more customers, or they cannot describe whom you help. And some are afraid that you will embarrass them. You can solve all four.'),
      h2('When should you ask?'),
      table(
        ['Good moment', 'Bad moment'],
        ['They have just thanked you', 'With the first invoice'],
        ['You solved a problem quickly', 'While a complaint is open'],
        ['They have seen the result', 'Before they have used it'],
        ['They order for the second time', 'In every message, in the signature'],
        ['They ask how business is going', 'When you need money this week. They notice']
      ),
      p('If nobody has said anything good, do not ask yet. Ask how it is going. The answer will tell you which side of the table you are on.'),
      h2('What do you say?'),
      p('Make the circle small. People cannot search their memory for “anyone”. They can search it for “somebody at your association who has just opened a second shop”.'),
      table(
        ['Weak', 'Better'],
        ['“Please refer us to your friends”', '“Who else in your building has trouble with the lift contract?”'],
        ['“Do you know anyone?”', '“You mentioned your cousin’s factory in Morbi. Would this be useful there?”'],
        ['“We are looking for new clients”', '“We have time for two more schools this term. Is there a principal you would trust us with?”']
      ),
      p('Only say that you have room for two if it is true. And then add the sentence that takes the pressure away: “If nobody comes to mind, that is absolutely fine.”'),
      h2('How do you make it easy for them?'),
      p('Write the message for them. They only have to forward it.'),
      note(
        'A message they can forward (imagined)',
        'Hi Rohan, the people who fixed our cold room are good, and they came the same evening. You said yours keeps failing in May. This is Salim’s number, if you want to talk to him: [number]. No need to answer if it is sorted.'
      ),
      p('It is better if Rohan calls you than if you receive Rohan’s number. He has not agreed to hear from you. If your customer offers the number, ask them to check with Rohan first.'),
      sheet(
        'referral-sheet',
        'Referral sheet with customer, good moment, the person or type to ask about, date asked, contact made, result and thank you sent',
        'A blank sheet made for this article. The last column has to be filled in even when nothing came of it.'
      ),
      h2('What do you do when you get a name?'),
      ol(
        'Make contact within two days, and mention your customer in the first sentence.',
        'Ask about their problem. Do not assume that it is the same one.',
        'If you are not the right company, say so and suggest somebody. Your customer’s name is on this.',
        'Tell your customer what happened: “We spoke yesterday. Thank you. I am visiting on Monday.”',
        'Tell them again at the end, in one line, without private details about the other person.'
      ),
      p('The fourth step is the one almost everyone forgets. A person who sends you a name and hears nothing will not send a second.'),
      h2('Should you pay for referrals?'),
      p('Often a sincere thank you is better. If a friend recommends you and you later find out that they were paid, how do you feel? If you do offer something, tell both people about it, keep it small, and check the rules. In some professions, such as medicine and law, paying for referrals is restricted or forbidden. With employees of a customer, a gift can look like a bribe, or be one.'),
      p('Good ways to say thank you: a handwritten note, a useful introduction in return, a small gift that has nothing to do with the size of the order, or an hour of your help.'),
      h2('Who else can recommend you?'),
      ul(
        'Businesses that serve the same customers and do something else. An interior designer and a carpenter, for example.',
        'Suppliers, who know everyone in the trade.',
        'Former employees who left on good terms.',
        'People you could not help, but to whom you were honest.',
        'Your accountant or bank manager, if they have seen how you work.'
      ),
      p('With such partners, begin by sending them somebody. Asking is easier afterwards, and you will know whether they look after people well.'),
      h2('How do you turn it into a habit?'),
      p('Choose two customers each week who have had a good result. Write down whom you want to ask about before you call. That makes about a hundred conversations a year. Keep count of how many names you receive and what became of them, so that you can see which moment works best.'),
      h2('When should you not ask?'),
      p('When the work is not good enough yet. A recommendation brings people faster, and that includes the ones who will be disappointed. If two of your last ten customers were unhappy, work on [keeping customers](/blog/customer-retention-strategies-2027) first. And if a customer has said that they prefer to stay private, respect it for good.'),
    ],
    faqs: [
      {
        q: 'How do you politely ask for a referral?',
        a: 'Wait for a moment when the customer is pleased. Name the kind of person you can help, ask whether somebody comes to mind, and add that it is fine if not. Offer a short message that they can forward. Then leave it, and do not ask again next week.',
      },
      {
        q: 'What is the difference between a referral and a testimonial?',
        a: 'A testimonial is a statement that strangers can read. A referral is a personal introduction to one person. The referral is usually stronger, because the listener knows who is speaking. A customer who prefers not to be quoted may still be happy to make a call.',
      },
      {
        q: 'How often should I ask the same customer?',
        a: 'Once after a good result, and again only when there is a new reason, such as another finished job. If they have already sent you somebody, tell them how it went before you think of asking again. Two or three times a year is plenty.',
      },
    ],
    takeaways: [
      'Ask just after they have said something good.',
      'Name one kind of person.',
      'Write the message they can forward.',
      'Report back within days.',
      'Thank them even when nothing came of it.',
    ],
    cta: CTA_SALES,
  },
];
