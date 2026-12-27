import type { Post } from './posts';
import { CTA_SALES, h2, note, ol, p, sheet, table, ul } from './posts-2027';

/**
 * Selling, pricing and people posts, chosen from the India keyword data.
 * Same rules as posts-2027.ts: one page per question, nothing invented, and
 * every example company labelled as imagined.
 */

const PUBLISHED = { date: '26 December 2026', isoDate: '2026-12-26' };

const CTA_TRAINING = {
  heading: 'Want to work on this with your team?',
  text: 'The training page lists each programme, who it suits and what I ask for first.',
  label: 'See the training programmes',
  href: '/training',
};

export const posts2027Selling: Post[] = [
  {
    slug: 'sales-presentation-2027',
    tag: 'Sales',
    title: { before: 'Sales Presentation in 2027: ', em: 'Seven Slides, and When to Use None' },
    plainTitle: 'Sales Presentation in 2027: Seven Slides, and When to Use None',
    standfirst:
      'Slide one: your building. Slide two: your founder. Slide three: a map with dots. By slide four the buyer is reading messages under the table.',
    description:
      'How to make a sales presentation a buyer listens to: seven slides in order, what to leave out, how to open, how to handle questions and what to send later.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/sales-presentation-plan.png',
    related: ['how-to-handle-sales-objections-2027', 'how-to-write-a-case-study-2027', 'elevator-pitch-examples-2027'],
    tldr:
      'A good sales presentation is about the buyer’s problem and takes about ten minutes. Use seven slides: what you understood, what the problem costs, what changes, how it works, proof, price and terms, and the next step. Put your company history last or leave it out. Before you open the laptop, ask whether anything has changed since you last spoke. If you do not know the problem yet, do not present. Ask questions.',
    body: [
      h2('What is a sales presentation for?'),
      p('To help a group of people agree on something. One person can decide after a conversation. Three people need to look at the same page. So the test of a presentation is what they say to one another after you have left, and not how good you looked.'),
      h2('Which seven slides do you need?'),
      table(
        ['Slide', 'What it says', 'Common mistake'],
        ['1. What we understood', 'Their situation, in their words', 'Starting with your own company'],
        ['2. What it costs today', 'Time, waste, lost orders. Their figures', 'Using a figure from the internet'],
        ['3. What changes', 'One picture of the day after', 'A list of twenty features'],
        ['4. How it works', 'Steps, dates, and who does what', 'Hiding the work they have to do'],
        ['5. Proof', 'One customer like them, or a sample', 'Forty logos and no story'],
        ['6. Price and terms', 'The number, what is in it and what is not', '“We will send it later”'],
        ['7. Next step', 'One action, one name, one date', '“Thank you” in large letters'],
      ),
      p('The first slide does most of the work. If they say “Yes, that is exactly it”, they will listen to the rest. If they say “Not quite”, you have learned something in minute two and not in week six.'),
      h2('What does slide one look like?'),
      note(
        'An imagined example, for a packaging supplier',
        '“You send out about 400 boxes a day. Around 12 come back crushed each week, mostly from the southern route. Your team repacks them on Saturday. You want this to stop before the festival season. Is that right, and what did we miss?”'
      ),
      p('Four facts and a question. Nobody can write it without a proper conversation first, which is the point.'),
      sheet(
        'sales-presentation-plan',
        'Sales presentation plan with seven boxes from what we understood to the next step',
        'A blank plan made for this article. If the first two boxes are empty, book a call and not a presentation.'
      ),
      h2('What should you leave out?'),
      ul(
        'The history of the company, unless they ask. Put it at the back.',
        'The organisation chart.',
        'Your whole range. Show what fits this problem.',
        'Any slide you would introduce with “You cannot read this, but”.',
        'Criticism of a competitor. The buyer may have chosen them last time.'
      ),
      h2('How do you begin the meeting?'),
      ol(
        'Ask who is new in the room, and what each person would like to leave with.',
        'Ask whether anything has changed since you last spoke. Sometimes the budget has.',
        'Say how long you will take: “Ten minutes, then your questions.”',
        'Show slide one, and stop talking.'
      ),
      h2('How do you deal with questions in the middle?'),
      p('Answer them then. A question is the first sign that somebody is thinking about buying. Go to the slide that helps, answer, and ask, “Does that settle it?” If someone asks for the price on slide two, give it. Refusing makes ten minutes feel like a trick. Say, “It is this much, and I will show you what is inside it.”'),
      p('When you do not know, say so and write it down where they can see it. The guide to [objections](/blog/how-to-handle-sales-objections-2027) covers the harder ones.'),
      h2('How is it different on a video call?'),
      p('Shorter, with less on each slide. Stop sharing the screen after slide three so that you can see faces again. Ask a named person for an opinion, since silence tells you nothing on a call. And keep a phone number ready in case the line fails.'),
      h2('What do you send afterwards?'),
      p('One page, the same day: what you agreed about the problem, the price, the open questions with names, and the next date. The person who liked your idea now has to explain it to somebody who was not there. That page is what they will use. Do not send forty slides and hope.'),
      h2('How should you practise?'),
      p('Present to a colleague from another department and ask them to repeat the problem, the change and the next step. If they remember only the photographs, cut the photographs. Then practise once without slides. Projectors fail, and the best meetings often happen on a sheet of paper.'),
      h2('When should you not present at all?'),
      p('When you do not know the problem. When only one person is in the room and would rather talk. When a sample on the table explains it better. And when somebody asks you to “just send the presentation”. Ask two questions first, or you will be compared with four others by someone you have never met.'),
      note(
        'My interest in this',
        'I run sales training, where teams rebuild their presentation around a real deal. You can do the same with the sheet above and one honest colleague.'
      ),
    ],
    faqs: [
      {
        q: 'How long should a sales presentation be?',
        a: 'Plan about ten minutes of presenting in a meeting of thirty to forty-five. The rest is for questions, which is where people decide. If you were given an hour, do not fill it. Finishing early is one of the kindest things you can do for a buyer.',
      },
      {
        q: 'Should the price be in the sales presentation?',
        a: 'Yes, if you know enough to give one. Show what is included, what is not, and the terms. If you cannot fix it yet, give a range and say what would move it up or down. Leaving it out makes people wonder what you are hiding.',
      },
      {
        q: 'Can I use the same presentation for every customer?',
        a: 'Keep the order and change the first three slides each time. How it works and the proof can often stay. If nothing changes from one customer to the next, you have a brochure, and it is better to send it as one.',
      },
    ],
    takeaways: [
      'Begin with their problem, in their words.',
      'Seven slides and about ten minutes.',
      'Give the price when they ask for it.',
      'End with one action, one name and one date.',
      'No problem known, no presentation.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'employee-onboarding-checklist-2027',
    tag: 'Growth',
    title: { before: 'Employee Onboarding Checklist for 2027: ', em: 'The First Day to Day Ninety' },
    plainTitle: 'Employee Onboarding Checklist for 2027: The First Day to Day Ninety',
    standfirst:
      'You spent two months finding them. On Monday there is no chair, the password does not work, and the person who was going to explain things is on leave.',
    description:
      'An employee onboarding checklist for small companies: what to prepare before day one, the first week, and what to check at 30, 60 and 90 days, with a sheet.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/onboarding-checklist.png',
    related: ['sales-interview-questions-2027', 'how-to-write-an-sop-2027', 'exit-interview-questions-2027', 'employee-retention-strategies-2027'],
    tldr:
      'A useful employee onboarding checklist covers five moments: before they arrive, day one, the first week, day 30 and day 90. Before day one, prepare the desk, the logins, the papers and one named helper. In the first week, let them finish one small real task. At day 30, ask what confuses them. At day 90, decide together whether it is working. Most of it costs time and care, and very little money.',
    body: [
      h2('What should be ready before day one?'),
      p('Everything that would embarrass you if it were missing. Give one person the job of checking it two days earlier.'),
      ul(
        'A place to work, a computer or tools, and logins that somebody has tested.',
        'The appointment letter, with pay, hours, leave and notice in writing.',
        'A list of the documents you need from them, sent a week earlier.',
        'The name of a helper who is not their manager.',
        'A plan for the first five days, on one page.',
        'A message with the address, the time, whom to ask for, and what people do about lunch.'
      ),
      p('Lunch sounds trivial. It is what many people worry about on the way in.'),
      p('Registrations for provident fund, state insurance and tax depend on your size and place. Ask your accountant for the current list, and add it to your own checklist.'),
      h2('What should happen on the first day?'),
      ol(
        'Someone meets them at the door, by name.',
        'The manager spends thirty minutes on one question: what will this job look like when it is going well?',
        'They meet the people they will work with, a few at a time.',
        'They see the product being made, sold or used.',
        'They do one small thing that is real, even if it is only answering one enquiry with help.',
        'Before they leave, the manager asks: “What was different from what you expected?”'
      ),
      p('Do not hand over a two-hundred-page manual. Nobody has ever learned a company by reading in a corner.'),
      h2('What does the full checklist look like?'),
      table(
        ['When', 'They should be able to', 'You should'],
        ['Day 1', 'Find people, log in, say what we sell', 'Be there'],
        ['Week 1', 'Finish one small task from start to end', 'Talk for ten minutes every day'],
        ['Day 30', 'Do the main task with someone checking', 'Ask what is confusing'],
        ['Day 60', 'Do it alone, and know when to ask', 'Check the work, not the hours'],
        ['Day 90', 'Improve one thing', 'Decide together how it is going'],
      ),
      sheet(
        'onboarding-checklist',
        'Employee onboarding checklist from before day one to day 90 with the owner and date for each step',
        'A blank checklist made for this article. The owner column matters most. “HR” is not a name.'
      ),
      h2('Who should be the helper?'),
      p('Someone who does similar work, is patient, and joined within the last two years or so. They still remember what was strange. Their job is to answer the questions a new person does not want to ask the manager: how to claim travel money, who is really in charge of the store room, whether “urgent” means today. Tell the helper that this counts as work, and take something else off their list.'),
      h2('What should you ask at day 30?'),
      ul(
        '“What takes longer than it should?”',
        '“Which instruction did two people explain in two different ways?”',
        '“What did you think you would be doing that you are not?”',
        '“What do we do that seems odd to you?”'
      ),
      p('Write the answers down. A new person sees your company clearly for about six weeks. After that they are used to it, like everyone else. If the same confusion comes up twice, it needs [a one-page procedure](/blog/how-to-write-an-sop-2027) and not another explanation.'),
      h2('How do you onboard someone in sales?'),
      p('Slowly at first. Let them listen to ten calls before they make one. Then they call with a colleague beside them, then alone with a review. Teach the customer’s problem before the price list. An imagined timetable for a tile company: week one in the showroom, week two on site visits, week three calling old customers, week four with their own enquiries. Nobody has a full target in the first month.'),
      h2('How do you onboard someone who works from home?'),
      p('Everything above, plus more contact. Have a video call at the start and end of each day in the first week. Send the equipment early. Write down which tool is for what, and how fast an answer is expected. If you can afford one visit in the first month, make it. People ask questions more freely when they have met.'),
      h2('What if it is not working?'),
      p('Say so at day 30, with an example and a date. “The quotations go out with mistakes. Let us check them together for two weeks.” It is unfair to stay silent for three months and then end it. Also look honestly at your own part. Was the job the one you described in the interview? Did anybody teach it?'),
      h2('When is a checklist not enough?'),
      p('When the manager has no time. A checklist reminds you to have a conversation, but it cannot have one for you. If the person’s manager will be travelling for the first two weeks, move the start date. And if people keep leaving within three months, look at the job, the pay and the manager before you improve the welcome.'),
    ],
    faqs: [
      {
        q: 'How long should employee onboarding take?',
        a: 'Plan for ninety days, with most of the attention in the first two weeks. Simple jobs take less time, and senior or technical ones take more. The first day is a welcome. Onboarding ends when the person can do the main work alone and knows whom to ask.',
      },
      {
        q: 'What is the difference between induction and onboarding?',
        a: 'Induction is usually the first day or two: papers, safety, introductions and rules. Onboarding is the longer process of becoming useful and settled. A company can have a cheerful induction and still leave the person alone from the third day.',
      },
      {
        q: 'Who is responsible for onboarding in a small company?',
        a: 'The person’s direct manager. Someone else can prepare the desk and the papers, and a helper can answer daily questions. The manager explains what good work looks like, checks it and has the conversations at day 30, 60 and 90.',
      },
    ],
    takeaways: [
      'Test the logins two days before.',
      'Give every new person one named helper.',
      'Let them finish a real task in week one.',
      'Ask what seems odd before they get used to it.',
      'Raise problems at day 30, not at day 90.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'how-to-write-a-brand-story-2027',
    tag: 'Brand',
    title: { before: 'How to Write a Brand Story in 2027: ', em: 'With Examples You Can Take Apart' },
    plainTitle: 'How to Write a Brand Story in 2027: With Examples You Can Take Apart',
    standfirst:
      '“Founded with a passion for excellence” is not a story. Nothing happened in it. A story begins when something went wrong and somebody minded.',
    description:
      'How to write a brand story for a small business: the five parts, three imagined examples, the questions that find your real story, and where to use it.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/brand-story-sheet.png',
    related: ['brand-positioning-2027', 'unique-selling-proposition-2027', 'storytelling-techniques-2027'],
    tldr:
      'A brand story is a short, true account of why your company exists and what that means for the customer. It has five parts: a person, a problem, a decision, what it cost, and what the customer gets because of it. Keep it to about 100 words. Use real details, such as a place, a year or an object. If you cannot prove a line, take it out. If customers would not repeat it, it is not finished.',
    body: [
      h2('What is a brand story?'),
      p('The answer to “Why do you do it this way?”, told as something that happened. It is not your history from 1987 to today. A history lists events. A story chooses the one event that explains how you work now.'),
      h2('What are the five parts?'),
      table(
        ['Part', 'Question', 'Weak', 'Stronger'],
        ['A person', 'Who was there?', '“Our visionary founder”', '“A school bus driver”'],
        ['A problem', 'What went wrong?', '“A gap in the market”', '“Children were fainting in April”'],
        ['A decision', 'What did they do?', '“We innovated”', '“They fitted a fan and a water tank”'],
        ['A cost', 'What did they give up?', 'Usually missing', '“Two seats on every bus”'],
        ['A meaning', 'What do I get?', '“World-class service”', '“No child rides without water”'],
      ),
      p('The fourth part is the one that companies leave out, and it is what makes the rest believable. A choice that cost nothing tells the customer nothing.'),
      h2('What do brand story examples look like?'),
      p('These three companies are imagined. Look at the structure, and do not copy the facts.'),
      note(
        'A spice maker',
        'Leela’s first customers complained that her chilli powder was not red enough. The red ones in the market had colour added. She kept hers brown, and lost two shops that month. Today the packet says “It is meant to look like this”, and the date of grinding is written on it by hand.'
      ),
      note(
        'A lift repair company',
        'In 2014 a customer waited nine hours on the fourth floor with a wheelchair. We had taken the call and written “tomorrow”. Since then, one van does no planned work. It costs us a day’s income every day. If somebody cannot leave their home, that van goes.'
      ),
      note(
        'An accounts firm',
        'We used to send reports of thirty pages. A bakery owner told us she kept them under the oven to make it level. Now every client gets one page on the fifth of each month, and we phone to go through it. We turn away clients who only want the thirty pages.'
      ),
      p('Each has a detail you could draw: brown powder, a van, an oven. That is what people carry to the next conversation.'),
      h2('How do you find your own story?'),
      p('Not in a meeting room. Ask these questions of the founder, the oldest employee and two long-standing customers, and record the answers.'),
      ol(
        'What made you angry enough to start?',
        'When did you nearly stop, and why did you not?',
        'Which customer do you still talk about?',
        'What do you refuse to do, although it would make money?',
        'What do new employees find strange here?',
        'What did you use to do that you are glad you stopped?'
      ),
      p('The fourth and sixth usually produce the story. Listen for the moment when the person stops sounding like a brochure.'),
      sheet(
        'brand-story-sheet',
        'Brand story sheet with boxes for the person, problem, decision, cost, meaning, proof, the detail to remember and the short version',
        'A blank story sheet made for this article. Leave the cost box empty until you have a true answer.'
      ),
      h2('How do you write it?'),
      ol(
        'Tell it aloud to someone outside the company, and record it.',
        'Write down what you said. Keep your own words.',
        'Cut everything before the problem.',
        'Remove every adjective that praises you.',
        'Finish with what it means for the customer today.',
        'Read it to three customers, and ask them to tell it back a day later.'
      ),
      p('What they remember is your story. What they forget was decoration.'),
      h2('What if you have no dramatic beginning?'),
      p('Most companies do not, and there is no need to invent one. “My father ran the shop, and I took it over” is a perfectly good start. Then look for a decision: a supplier you left, a product you dropped, a promise you kept when it was expensive. Small and true is better than large and doubtful.'),
      p('Never make up a grandmother. If the story is false, one person will find out, and then they will tell a better story than yours.'),
      h2('Where do you use it?'),
      table(
        ['Place', 'Version'],
        ['About page', 'About 100 words, with one real photograph'],
        ['Packet or shop wall', 'One sentence'],
        ['Sales meeting', 'Thirty seconds, when they ask why you do it this way'],
        ['Job interview', 'The part about the cost'],
        ['New employee’s first day', 'The whole of it, told by someone who was there'],
      ),
      h2('Who does not need a brand story?'),
      p('A customer whose lift is stuck wants a phone number. Put the story where people have time to be curious, and never in front of the price, the address or the button. And if customers do not understand what you sell, work on [your position](/blog/brand-positioning-2027) first. A lovely story about something unclear is still unclear.'),
      note(
        'My interest in this',
        'I run brand sessions, and Distk.in, which I founded, does brand work. A recorder and the six questions above will take you most of the way without either.'
      ),
    ],
    faqs: [
      {
        q: 'How long should a brand story be?',
        a: 'About 100 words for a website, one sentence for a packet, and thirty seconds when spoken. Write the 100-word version first, because it forces you to choose. A longer version is fine for an interview or a talk, once people have asked for it.',
      },
      {
        q: 'What is the difference between a brand story and an About page?',
        a: 'The story is one part of the page. Visitors also want to know who runs the company, where it is, what it does and how to reach someone. Give them those facts plainly, and let the story explain why you work the way you do.',
      },
      {
        q: 'Can AI write my brand story?',
        a: 'It can shorten and tidy what you recorded. It was not there, so it cannot know what happened, and it will fill gaps with something that sounds right. Bring the facts yourself, and check every line in the result against what you know to be true.',
      },
    ],
    takeaways: [
      'Something has to go wrong in the story.',
      'Say what the decision cost you.',
      'Keep one detail that people could draw.',
      'Ask customers to tell it back the next day.',
      'Never invent a line of it.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'unique-selling-proposition-2027',
    tag: 'Brand',
    title: { before: 'Unique Selling Proposition Examples for 2027: ', em: 'And How to Test Your Own' },
    plainTitle: 'Unique Selling Proposition Examples for 2027: And How to Test Your Own',
    standfirst:
      'Quality, service, trust. Put your competitor’s name above your USP. If it is still true, it is not yours.',
    description:
      'Unique selling proposition examples for small businesses, weak and strong side by side, with four tests, a way to find yours and what to do if you have none.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/usp-tester.png',
    related: ['brand-positioning-2027', 'how-to-write-a-brand-story-2027', 'packaging-design-ideas-2027'],
    tldr:
      'A unique selling proposition is one clear reason to buy from you that a customer cares about and a competitor cannot honestly claim today. “Best quality” fails, because everyone says it. “We replace a broken part within 24 hours, or that month’s service is free” can be checked. Test yours with four questions: is it true, does the customer care, could a competitor say it, and can you prove it?',
    body: [
      h2('What is a unique selling proposition?'),
      p('A promise with an edge. It tells a particular customer what they will get from you that they will not get next door. It does not have to be unique in the world. It has to be different from the two or three others your customer is comparing you with this week.'),
      h2('What do weak and strong examples look like?'),
      p('These companies are imagined. Every strong version would only be allowed if the company really did it.'),
      table(
        ['Business', 'Weak', 'Stronger'],
        ['Printer', '“High quality printing”', '“See a printed proof the same day, before we run the job”'],
        ['Dentist', '“Caring and experienced”', '“You are told the price before you sit in the chair”'],
        ['Paint dealer', '“Wide range of colours”', '“We paint a one-metre sample on your wall first”'],
        ['Coaching class', '“Expert faculty”', '“Twelve students in a class, and parents get a call every fortnight”'],
        ['Machine maker', '“Robust and reliable”', '“Every wearing part is in stock in Rajkot”'],
        ['Software for shops', '“Easy to use”', '“Your staff can bill a customer on the first day”'],
        ['Caterer', '“Delicious food”', '“If we are late, you do not pay for the starters”'],
      ),
      p('The strong ones have something in common. You can picture them, and you could catch the company out if it were not true. That risk is what makes them worth saying.'),
      h2('Which four tests should you use?'),
      ol(
        'Is it true today, on a bad day, with your newest employee?',
        'Does the customer care? Would they pay a little more, or wait a little longer, because of it?',
        'Could your nearest competitor say it honestly? Check their website.',
        'Can you prove it in under a minute?'
      ),
      p('If it fails the first test, stop. If it fails the second, you have found something you are proud of and nobody needs. If it fails the third, keep looking. If it fails the fourth, collect the proof before you print the sentence.'),
      sheet(
        'usp-tester',
        'USP tester sheet with five candidate promises checked for true, wanted, different and provable',
        'A blank tester made for this article. Write five candidates. The first one is usually “quality”.'
      ),
      h2('How do you find yours?'),
      p('Ask ten customers one question: “What would you miss if we closed?” Do not ask what they like about you, because they will be polite. Then look in these places.'),
      ul(
        'Complaints about others in your trade. What does everybody put up with?',
        'Something you do as a matter of course that surprises new customers.',
        'A kind of customer you understand far better than others do.',
        'A step you do yourself that others buy in.',
        'A guarantee nobody else dares to give.',
        'Something you refuse to do.'
      ),
      p('Often it is a small habit. An imagined curtain maker sends the fitter with a vacuum cleaner. The owner never mentioned it, and six customers out of ten did.'),
      h2('Is a low price a USP?'),
      p('Only if your costs really are lower. Otherwise it lasts until somebody is more desperate than you. If you do have the lower cost, say why: “We sell from the factory, so there is no showroom to pay for.” A low price with a reason is believable. Without one, people suspect the quality.'),
      h2('What if you honestly have nothing unique?'),
      p('That is common, and you can create it. Choose the complaint that annoys customers in your trade the most, and arrange your work so that you can promise the opposite. If every carpenter comes late, become the one who gives a time and sends a message when leaving. It is not glamorous. It has to be done every day, and that is why others will not copy it soon.'),
      h2('How is a USP different from positioning and a tagline?'),
      table(
        ['Term', 'What it is', 'Example for an imagined tailor'],
        ['Positioning', 'Who you are for, and against what', 'For people who hate shopping, instead of a mall'],
        ['USP', 'The one checkable reason', '“One fitting, at your office. Ready in five days”'],
        ['Tagline', 'A short line to remember', '“Measured at your desk”'],
      ),
      p('Start with [positioning](/blog/brand-positioning-2027). A reason to buy depends on who is buying.'),
      h2('Where should it appear?'),
      p('First line of the website, first page of the quotation, and in the mouth of whoever answers the phone. Then look at the work itself. If the promise is 24 hours, somebody must own the clock. Write down what happens when you miss it, and pay up without an argument. The first time you do, the customer will tell more people than your advertisement would.'),
      h2('When should you not worry about a USP?'),
      p('If you have more good work than you can do, and customers come from recommendations, you already have one. Ask them what it is, and protect it. And if you have sold to fewer than ten people, it is too early. Sell first, and listen to why they said yes.'),
      note(
        'My interest in this',
        'I run brand sessions, and this exercise is one part of them. The ten customer calls are the part that matters, and only you can make them.'
      ),
    ],
    faqs: [
      {
        q: 'What is a good example of a unique selling proposition?',
        a: 'A good one can be checked, such as an imagined dentist who says, “You are told the price before you sit in the chair.” It answers a real worry, a competitor who does not do it cannot say it, and a patient would notice at once if it were untrue.',
      },
      {
        q: 'Can a business have more than one USP?',
        a: 'You may have several strengths, but lead with one. People remember one thing. If you serve two very different kinds of customer, each may need its own reason. Keep the others for the conversation that follows.',
      },
      {
        q: 'What should I do if a competitor copies my USP?',
        a: 'Check whether they really do it or only say it. If they only say it, show your proof more clearly: dates, records, a guarantee. If they do it as well, thank them for raising the standard, and go back to your customers’ next complaint.',
      },
    ],
    takeaways: [
      'If a competitor could say it, keep looking.',
      'Ask what customers would miss if you closed.',
      'Make a promise that people can check.',
      'No USP? Fix the complaint everyone in your trade ignores.',
      'Give one person the job of keeping the promise.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'how-to-price-a-product-2027',
    tag: 'Growth',
    title: { before: 'How to Price a Product in 2027: ', em: 'Cost Plus Pricing, and Where It Stops Helping' },
    plainTitle: 'How to Price a Product in 2027: Cost Plus Pricing, and Where It Stops Helping',
    standfirst:
      'Cost plus twenty percent is easy, quick and fair. It also ignores the only person who has to agree with the number.',
    description:
      'How to price a product: cost plus pricing with a worked example, the costs people forget, pricing by value and by market, and how to test and raise a price.',
    ...PUBLISHED,
    readTime: '7 min read',
    image: '/journal/price-worksheet.png',
    related: ['how-to-calculate-profit-margin-2027', 'how-to-write-a-quotation-2027', 'cost-sheet-format-2027'],
    tldr:
      'To price a product, use three numbers. Your full cost sets the floor. What the customer would otherwise pay or lose sets the ceiling. The prices of similar products show where people expect you to be. Cost plus pricing only gives you the floor: add up every cost, then add a markup. Use it to be sure that you do not lose money, and then ask what the product is worth to the buyer before you decide.',
    body: [
      h2('What is cost plus pricing?'),
      p('You add up what the product costs you and add a fixed percentage on top. If it costs ₹640 and you add 25 percent, the price is ₹800. It is simple, and easy to explain to a buyer or a partner. It works well for contract work, for tenders, and where the buyer asks to see your costs.'),
      h2('How do you calculate it properly?'),
      p('The mistake is seldom in the percentage. It is in the cost. Here is an imagined wooden stool.'),
      table(
        ['Cost per stool', '₹', 'Often forgotten?'],
        ['Wood, screws, polish', '310', 'No'],
        ['Labour', '140', 'No'],
        ['Wood that is cut badly or thrown away', '25', 'Yes'],
        ['Packing', '35', 'Sometimes'],
        ['Share of rent, power and salaries', '80', 'Yes'],
        ['Returns and free repairs, on average', '20', 'Yes'],
        ['Cost of being paid 60 days late', '10', 'Yes'],
        ['Shop’s card and platform fees', '20', 'Yes'],
        ['Full cost', '640', ''],
      ),
      p('The two obvious lines come to ₹450. Add 25 percent to that, and you would charge ₹562.50 and lose ₹77.50 on every stool. The more you sold, the worse it would get.'),
      p('Remember that a markup of 25 percent is a margin of 20 percent, because ₹160 is one fifth of ₹800. The article on [profit margin](/blog/how-to-calculate-profit-margin-2027) explains the difference. All figures here are before GST.'),
      sheet(
        'price-worksheet',
        'Price worksheet with every cost, the floor, the customer’s alternative, similar prices, the chosen price and the test',
        'A blank worksheet made for this article. Fill in the floor first, and do not stop there.'
      ),
      h2('What is wrong with cost plus pricing?'),
      ul(
        'The customer does not care what it cost you. They compare it with what else they could do.',
        'If you become more efficient, your price falls, and you punish yourself.',
        'If you waste material, your price rises, and the customer is asked to pay for it.',
        'The share of rent depends on how many you sell, and that depends on the price. You are guessing in a circle.'
      ),
      p('So use it as a floor. Below this number, say no, or at least know why you are saying yes.'),
      h2('How do you find what it is worth?'),
      p('Ask what the customer does today, and what that costs them. An imagined example: a restaurant replaces its cheap stools every eight months at ₹500 each. Yours lasts four years. Over four years it would buy six of the cheap ones, for ₹3,000. Your stool at ₹1,400 is a good deal for the restaurant, and a much better one for you than ₹800.'),
      p('To a student who is moving out next summer, the same stool is worth less than the cheap one. That is not a reason to lower the price. It tells you whom to sell to.'),
      h2('Which pricing methods can you choose from?'),
      table(
        ['Method', 'Begins with', 'Good when', 'Weak when'],
        ['Cost plus', 'Your costs', 'Contract work, tenders', 'You save the customer a lot'],
        ['Market price', 'Similar products', 'Buyers can compare easily', 'You are really different'],
        ['Value', 'What the customer gains', 'You can show the gain', 'You have not asked them'],
        ['Good, better, best', 'Three versions', 'Customers differ in need', 'The versions are confusing'],
      ),
      p('Most small companies need two of these: cost for the floor, and value or market for the price.'),
      h2('How do you test a price?'),
      ol(
        'Choose the next ten new enquiries, not your old customers.',
        'Quote the new price without explaining or apologising.',
        'Write down what each one says, and whether they buy.',
        'Compare the total profit, not the number of orders.'
      ),
      p('With the stool, an old price of ₹800 leaves ₹160. At ₹900 it leaves ₹260. If ten buyers become seven, you earn ₹1,820 and not ₹1,600, with less work. If ten become five, you earn ₹1,300, and you should go back. Ten enquiries are a hint and not proof, so repeat the test before you change everything.'),
      h2('How do you raise a price for existing customers?'),
      p('Tell them early, in writing, with a date. Give the reason in one line. Honour the orders already placed. Offer something real to those who find it hard, such as a simpler version or a longer order at the old price. Do not hide the rise in a smaller packet. People notice, and then they check everything else.'),
      h2('What about discounts?'),
      p('Ask for something in return: payment in advance, a larger order, a longer agreement. A discount for nothing teaches the customer that the first price was not serious. On an ₹800 stool, ten percent off takes ₹80 from a profit of ₹160. That is half of what you earn, for one sentence.'),
      h2('When is cost plus the right answer?'),
      p('When the buyer has a formula and will not move from it, when the job is unusual and nobody can say what it is worth, or when you repair and supply for a long-standing partner and both of you prefer to be open. Then agree in writing what counts as a cost. And if the honest floor is above what anyone will pay, the answer is not in the price. Change the product, the customer or the way you make it.'),
    ],
    faqs: [
      {
        q: 'What is the formula for cost plus pricing?',
        a: 'Price equals full cost multiplied by one plus the markup. With a cost of ₹640 and a markup of 25 percent, that is 640 × 1.25, or ₹800. Use the full cost, with waste, overheads, fees and returns, and add GST afterwards.',
      },
      {
        q: 'How much markup should I add?',
        a: 'There is no single right figure, because it differs by trade, speed of sale and risk. Start with the profit your business needs in a year, divide it by the units you can realistically sell, and see what that adds to each. Then check whether customers find the price reasonable.',
      },
      {
        q: 'Should I show my costs to the customer?',
        a: 'Only when the contract is based on them, or when you both gain from being open. Otherwise the talk moves to your costs and away from what they receive. You can explain what is included in a price without opening your books.',
      },
    ],
    takeaways: [
      'Your full cost is the floor, not the price.',
      'Count waste, returns, fees and late payment.',
      'Ask what the customer does today, and what it costs.',
      'Compare total profit when you test a price.',
      'Never give a discount for nothing.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'sales-forecasting-methods-2027',
    tag: 'Sales',
    title: { before: 'Sales Forecasting Methods for 2027: ', em: 'Four Simple Ways for a Small Team' },
    plainTitle: 'Sales Forecasting Methods for 2027: Four Simple Ways for a Small Team',
    standfirst:
      'Every month begins with a hopeful number and ends with an explanation. A forecast is useful when it is a little boring, and quite often right.',
    description:
      'Four sales forecasting methods a small team can use without software, a worked example, how to give a range, how to check yourself, and mistakes to avoid.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/forecast-sheet.png',
    related: ['sales-pipeline-stages-2027', 'sales-kpis-for-small-teams-2027'],
    tldr:
      'Small teams can use four sales forecasting methods: last year’s same month, repeat orders customer by customer, open quotations multiplied by your usual success rate, and a deal-by-deal list based on what the buyer has done. Use repeat orders plus open quotations for next month, and last year’s pattern for the year. Give a range and not one figure. Then write down how far off you were each month, because that is how a forecast improves.',
    body: [
      h2('What is a sales forecast for?'),
      p('Decisions. How much material to buy, whether to hire, whether the salaries are safe in March. It is not a target. A target is what you want. A forecast is what you honestly expect. If you use one number for both, people will tell you what you want to hear.'),
      h2('Which four methods can a small team use?'),
      table(
        ['Method', 'You need', 'Good for', 'Weak when'],
        ['Same month last year', 'Twelve months of sales', 'The year, seasons, festivals', 'The business has changed'],
        ['Repeat orders', 'A list of regular customers', 'Next month in trade and supply', 'You mostly sell once'],
        ['Quotes × success rate', 'Count of quotes and wins', 'Many similar deals', 'You have three large deals'],
        ['Deal by deal', 'Honest notes on each deal', 'A few large deals', 'People mark hope as progress'],
      ),
      h2('How does it work in practice?'),
      p('An imagined label printer wants to know what May will bring.'),
      ol(
        'Repeat orders. Thirty regular customers. The team goes down the list and expects ₹3,00,000 from them, based on what each one ordered in the last three months.',
        'Open quotations. Of the last 40 quotes, 10 became orders. That is 25 percent. There are 12 quotes open, at ₹80,000 on average. So 12 × ₹80,000 × 25 percent is ₹2,40,000.',
        'Together that is ₹5,40,000.',
        'Check against last May, which was ₹4,60,000. Is there a reason to expect 17 percent more? There is: two new regular customers. Good.'
      ),
      p('Some of the open quotes will turn into orders in June and not in May. If your orders usually take six weeks, count only the quotes that are old enough. This is the most common reason for a forecast that is right about the amount and wrong about the month.'),
      sheet(
        'forecast-sheet',
        'Forecast sheet with repeat orders, open quotes, success rate, low, likely and high figures and the actual result',
        'A blank forecast sheet made for this article. The last column, what really happened, is the one that teaches you.'
      ),
      h2('Why should you give a range?'),
      p('Because one number sounds like knowledge. Give three.'),
      table(
        ['Figure', 'What it includes', 'Use it for'],
        ['Low', 'Orders in hand, and customers who never miss', 'Salaries, rent, loan payments'],
        ['Likely', 'The calculation above', 'Material and planning'],
        ['High', 'Likely, plus one large deal that may close', 'Checking whether you could deliver it'],
      ),
      p('If the low figure does not cover your fixed costs, you know it four weeks before the bank does.'),
      h2('How do you forecast a few large deals?'),
      p('Percentages do not help with three deals. A ₹20 lakh deal at 50 percent is never ₹10 lakh. It is twenty or nothing. For each one, ask what the buyer has done, and not what they have said.'),
      ul(
        'Has the person who pays spoken to us?',
        'Have they given a date, and a reason for the date?',
        'Have they sent anything that cost them effort, such as drawings, a draft order or a site visit?',
        'What still has to happen, and who does it?'
      ),
      p('If a deal has no action from the buyer in the last three weeks, take it out of the month. It can come back. [Stages named by what the buyer did](/blog/sales-pipeline-stages-2027) make this almost automatic.'),
      h2('How do you get honest numbers from the team?'),
      p('By how you react. If someone says “This one is slipping” and receives a lecture, you will not hear it again until the thirty-first. Thank them, and ask what they need. Praise the person whose forecast was closest, as well as the one whose sales were highest. And keep incentives away from the forecast, or people will aim low so that they can beat it.'),
      h2('How do you know whether your forecast is any good?'),
      p('Write it down on the first of the month, and do not change it. At the end, note the difference. If you forecast ₹5,40,000 and sold ₹4,86,000, you came in 10 percent under your forecast. After six months you will see a pattern. Many teams are always too high by about the same amount, and that is easy to correct.'),
      h2('What should you not forget?'),
      ul(
        'Festivals, monsoon, exams, the end of the financial year.',
        'Fewer working days in some months.',
        'A customer who makes up a third of your sales. Show them on a separate line.',
        'The difference between an order, an invoice and money in the bank. Say which one you are forecasting.'
      ),
      h2('Do you need software or AI for this?'),
      p('Not to begin with. A sheet and a monthly half hour are enough for most small teams. Software helps when you have hundreds of deals and people who keep them up to date. If the notes are wishful, a clever tool will give you a precise wrong answer.'),
      h2('When is forecasting a waste of time?'),
      p('In your first months, when you have no history. Then plan with the money you have, and count conversations. And if a forecast takes two days each month and nobody decides anything because of it, make it shorter or stop.'),
      note(
        'My interest in this',
        'I run sales training, and cleaning up the pipeline is part of it. The sheet above needs no trainer.'
      ),
    ],
    faqs: [
      {
        q: 'What is the easiest sales forecasting method?',
        a: 'Start with the same month last year, and adjust it for what has changed. It takes ten minutes. If most of your sales are repeat orders, going down the customer list is nearly as quick and usually closer to the truth for next month.',
      },
      {
        q: 'How accurate should a sales forecast be?',
        a: 'Accurate enough for the decision you are making. Many small, repeat orders are easier to predict than a few large ones. Do not chase a figure from somebody else’s industry. Measure your own error each month, and try to make it smaller.',
      },
      {
        q: 'What is the difference between a sales forecast and a sales target?',
        a: 'A target is what you want to reach, and it can be ambitious. A forecast is what you expect to happen, and it must be honest. Compare them. The gap between them is the work you need to plan this month.',
      },
    ],
    takeaways: [
      'Keep the target and the forecast apart.',
      'Use your own success rate, not a guess.',
      'Give a low, a likely and a high figure.',
      'Large deals: count what the buyer did.',
      'Write down how far off you were.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'sales-script-2027',
    tag: 'Sales',
    title: { before: 'Sales Script for 2027: ', em: 'A Cold Calling Script That Sounds Like a Person' },
    plainTitle: 'Sales Script for 2027: A Cold Calling Script That Sounds Like a Person',
    standfirst:
      '“Good morning sir, am I speaking with the concerned person?” They have put the phone down before the word “concerned”.',
    description:
      'A sales script you can adapt for cold calls: the first 20 seconds, questions, replies to common answers, voicemail and how to practise without sounding read.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/call-script-card.png',
    related: ['how-to-handle-sales-objections-2027', 'lead-qualification-2027'],
    tldr:
      'A good sales script is a card and not a speech. It holds five things: who you are, why you are calling this person, one question about their situation, a reply to the three most common answers, and a small next step. Say the first part in under 20 seconds, then stop. Write it the way you talk, practise it aloud, and change it after every twenty calls. Check your country’s calling rules before you call strangers.',
    body: [
      h2('Do you need a sales script at all?'),
      p('For the beginning and the difficult moments, yes. Most people do not run out of things to say. They say too much, in the wrong order, when they are nervous. A card gives you the first twenty seconds, so that you can listen to the rest. Nobody needs a script for the middle of a real conversation.'),
      h2('What should you check before you call?'),
      ul(
        'The rules. In India, commercial calls are regulated by TRAI, and people can register not to receive them. Other countries have do-not-call lists. Ask your telecom provider or a lawyer what applies to you.',
        'The reason. Write one line: why this company, why now?',
        'The person. Do they deal with the problem you solve?',
        'The time. A restaurant at one o’clock will not thank you.'
      ),
      p('Without a reason, do not dial. “We are calling all the factories in the area” is a reason for you and not for them.'),
      h2('What does a cold calling script look like?'),
      p('An imagined example. The caller sells weighing-scale service to food factories.'),
      table(
        ['Part', 'Words', 'Why'],
        ['Who', '“Mr Shah, this is Farida from a scale repair company in Vapi.”', 'Name, place, plain job'],
        ['Honest', '“You do not know me. May I say why I am calling, and you tell me if it is useful?”', 'It gives them control'],
        ['Why you', '“You pack by weight on three lines, and I think your scales have to be checked every year.”', 'It shows you looked'],
        ['Question', '“What happens to the line on the day of the check?”', 'It is about their day'],
        ['Stop', '(Silence)', 'It is their turn'],
      ),
      p('Read it aloud. It takes less than twenty seconds up to the question. There is no “How are you today?”, because both of you know that it is not meant.'),
      h2('What do you say after that?'),
      p('It depends on what they say, so listen. Then use small questions: “How often does that happen?” “What do you do then?” “Who is annoyed by it?” When you hear a real problem, repeat it in their words. If there is none, thank them and go. You have saved an hour for both.'),
      h2('How do you answer the usual replies?'),
      table(
        ['They say', 'You can say'],
        ['“I am busy”', '“Of course. Is it better at five today, or should I leave it?”'],
        ['“Send me an email”', '“Gladly. So that it is not a brochure, what should it answer?”'],
        ['“We already have someone”', '“Good. What would they have to get wrong for you to look around?”'],
        ['“How much is it?”', '“Usually between this and this. It depends on the number of lines. How many have you got?”'],
        ['“Not interested”', '“Understood. Thank you for telling me.” Then stop, and make a note'],
        ['“Where did you get my number?”', 'The truth, in one sentence. And an offer to remove it'],
      ),
      p('Do not try to win the last two. A person who asks not to be called should not be called again, by you or by a colleague next month. For real objections later in the sale, see [this guide](/blog/how-to-handle-sales-objections-2027).'),
      sheet(
        'call-script-card',
        'Call script card with who, why you, the question, three likely replies, the next step and notes after twenty calls',
        'A blank card made for this article. If it does not fit on the card, it is too long to say.'
      ),
      h2('What should you ask for at the end?'),
      p('Something small and clear. “May I come on Thursday at eleven and look at one line? It takes fifteen minutes.” Not “Can we explore a partnership?” Agree the day while you are on the phone, and send a message with the time straight afterwards.'),
      h2('How do you handle a receptionist?'),
      p('As a colleague, because they know more than you do. “I would like to talk to whoever looks after the packing machines. Who would that be, and when is a good time?” Never pretend to be a friend of the owner, or say that they are expecting you. It works once, and it is remembered for years.'),
      h2('What do you leave as a message?'),
      p('Fifteen seconds: name, reason, number, and what you will do. “I will try once more on Tuesday morning.” Then do exactly that. Two or three attempts over a couple of weeks are enough. After that, silence is an answer.'),
      h2('How do you stop it sounding like a script?'),
      ol(
        'Say it to a friend first, and write down what you really said.',
        'Use short sentences. Take out any word you would not use at home.',
        'Write key words on the card and not whole sentences.',
        'Stand up when you call, and slow down on your name.',
        'Record yourself, if the law where you are allows it, and listen to one call a day.',
        'After every twenty calls, change one line and see what happens.'
      ),
      h2('When should you not use cold calls?'),
      p('When you can get an introduction, use that. When you sell something cheap to private people, calls annoy more of them than they win. And do not give a script to a new person and send them away to make a hundred calls. Sit next to them for the first ten. They will learn more from your bad call than from a good script.'),
      note(
        'My interest in this',
        'I run sales training, where teams write and practise their own card. One evening and a patient colleague will get you a long way too.'
      ),
    ],
    faqs: [
      {
        q: 'What should you say first in a cold call?',
        a: 'Your name, where you are from and what you do, in plain words. Then say honestly that they do not know you, give the reason you chose them, and ask one question about their work. Keep it under twenty seconds and then be quiet.',
      },
      {
        q: 'Is cold calling still worth it?',
        a: 'It can be when each customer is valuable, you have a real reason to call that company, and the rules allow it. It is a poor choice for long bought lists. Measure conversations and visits, not dials, and compare it with asking your customers for introductions.',
      },
      {
        q: 'Should every salesperson use the same script?',
        a: 'They should share the facts, the main question and the promises you can keep. The words should be their own. Let each person write a card, and compare the cards once a month. The best lines usually come from someone’s real call.',
      },
    ],
    takeaways: [
      'Have a reason for calling this person.',
      'Under 20 seconds, one question, then silence.',
      'Ask for something small with a date.',
      'When they say no, thank them and note it.',
      'Change one line after every twenty calls.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'exhibition-stall-ideas-2027',
    tag: 'Sales',
    title: { before: 'Exhibition Stall Ideas for 2027: ', em: 'How to Come Home With Orders, Not Visiting Cards' },
    plainTitle: 'Exhibition Stall Ideas for 2027: How to Come Home With Orders, Not Visiting Cards',
    standfirst:
      'Three days, two hundred cards in a plastic box, and one rubber band. In April somebody finds the box behind the printer.',
    description:
      'Exhibition stall ideas for small companies: what to show, how to staff it, what to ask visitors, how to sort leads on the spot and how to follow up in days.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/stall-lead-card.png',
    related: ['lead-qualification-2027', 'sales-presentation-2027'],
    tldr:
      'The best exhibition stall ideas let a visitor do something in one minute: cut, lift, compare, taste or measure. Write the problem you solve in large letters above head height, not only your name. Invite your twenty most wanted customers before the event. On the stall, ask every visitor two questions and sort them on the spot into today, this month or later. Call the first group within two days. The follow-up decides whether the stall paid for itself.',
    body: [
      h2('What should you decide before you book?'),
      p('One result that you can count. “Fifteen visits booked with factories in the north” is a result. “Visibility” is what you say afterwards when there were none. Then add up the full cost: space, stall, printing, travel, hotels, samples, and the days your people are not selling. Divide it by your profit on an average order. If you would need forty orders to break even and usually win five, visit the fair as a guest and save the money.'),
      h2('Which stall ideas work for a small space?'),
      table(
        ['Idea', 'What the visitor does', 'Suits'],
        ['Try to break it', 'Pulls, scratches or drops your product', 'Hardware, bags, surfaces'],
        ['Side by side', 'Holds yours and an ordinary one', 'Anything with hidden quality'],
        ['Cut it open', 'Looks inside a product sawn in half', 'Pumps, doors, mattresses'],
        ['Bring your own', 'Hands you a part or a bill for a quick check', 'Service, machining, software'],
        ['One-minute race', 'Does a task the old way, then your way', 'Tools, billing, packing'],
        ['The failure shelf', 'Sees broken parts, with the reason for each', 'Maintenance, spare parts'],
        ['Guess the weight', 'Guesses, then lifts it', 'Light materials'],
        ['A real worker', 'Watches somebody make it, and asks', 'Craft, food, textiles'],
      ),
      p('What they share is that the hand is busy before the mouth. A person who has just tried to scratch your tile is already in the conversation, and you did not have to say “Good morning sir” to a moving back.'),
      p('Compare with an ordinary product without a name on it. Do not put a competitor on the table.'),
      h2('What should the stall say?'),
      ol(
        'The problem, high up and in large letters: “Pumps that run dry?” It has to be readable from ten steps away.',
        'What you do about it, in one line.',
        'Your name, smaller.',
        'Nothing else at eye level except the thing they can touch.'
      ),
      p('Leave the front open. A table across the entrance is a wall, and two people sitting behind it with their phones are a lock.'),
      h2('What should you do before the event?'),
      ul(
        'List the twenty people you most want to see. Call them, and offer a time.',
        'Tell your present customers that you will be there. A happy customer on the stall is the best salesperson you have.',
        'Practise the first two questions with everybody, including the person from accounts.',
        'Prepare the follow-up message now. You will be too tired later.',
        'Test the demonstration in noise and poor light.'
      ),
      h2('What do you say to visitors?'),
      p('Not “Can I help you?” The answer is “Just looking.” Point to the object and say, “Try to pull that apart.” Then ask two questions.'),
      ul(
        '“What do you use for this now?”',
        '“What would you change about it?”'
      ),
      p('After that you know whether to go on. If they are not a buyer, be friendly and brief. Students, suppliers and people collecting pens are all part of a fair, and each of them may know someone.'),
      h2('How do you sort the leads?'),
      p('At once, while the person is still in sight. A visiting card without a note is worth nothing on Monday.'),
      table(
        ['Mark', 'Meaning', 'What happens'],
        ['A', 'Has the problem, can decide, gave a date', 'Call within two days'],
        ['B', 'Has the problem, no date yet', 'Personal message within a week'],
        ['C', 'Was polite, or curious', 'One short thank you, if they agreed to hear from you'],
      ),
      sheet(
        'stall-lead-card',
        'Stall lead card with the visitor’s present solution, what they would change, the A, B or C mark, the promise and the date',
        'A blank lead card made for this article. Print it on thick paper, and staple the visiting card to it.'
      ),
      p('Use the stapler. It is the most profitable machine on the stall. For the questions behind the marks, see [lead qualification](/blog/lead-qualification-2027).'),
      h2('How do you follow up?'),
      p('Call the A group within two days, even if you are still unpacking. Mention something they said: “You told me the seals go every monsoon.” They met sixty companies, and most will send the same email with a catalogue. Block the two days after the event in the calendar before you leave, or ordinary work will eat them.'),
      p('Send messages only to people who agreed to receive them, and make it easy to stop. A card in a bowl for a lucky draw is not permission to be called every month.'),
      h2('How do you staff it?'),
      p('Two people at a time for a small stall, in shifts of about two hours. One should know the product deeply. Give them comfortable shoes, water and a proper break. At the end of each day, spend fifteen minutes on three questions: what did people ask, what stopped them, and what do we change tomorrow?'),
      h2('How do you know whether it was worth it?'),
      p('Count after 30 days, and again after 90 or after your usual time to an order. How many A leads, visits, quotations, orders, and how much profit? Compare it with the full cost. Then decide about next year with that sheet, and not with the memory of a crowded Saturday.'),
      h2('Who should not take a stall?'),
      p('A company that cannot follow up, since it will pay to disappoint people. A company whose buyers do not go there: ask ten customers which fairs they visit. And if this is your first time, walk around the event for a day as a visitor. You will see which stalls are full, and it is seldom the ones with the biggest screen.'),
    ],
    faqs: [
      {
        q: 'How can I make a small exhibition stall attractive?',
        a: 'Give people one thing to do with their hands, one large line about their problem, and an open front. Light the product and not the wall. Remove half of what you planned to bring. A small stall with one clear idea beats a small stall with a whole catalogue.',
      },
      {
        q: 'What should I give away at an exhibition?',
        a: 'Something useful that belongs to your work, such as a sample, a gauge or a printed chart people will keep near the machine. Give it after a conversation and not from a bowl. Pens and bags attract people who want pens and bags.',
      },
      {
        q: 'How soon should I follow up after an exhibition?',
        a: 'Call the most serious visitors within two days, and write to the next group within a week. Mention something particular from your talk. If you wait a month, they will have forgotten your name, and somebody else will have been to see them.',
      },
    ],
    takeaways: [
      'Give the visitor something to do in one minute.',
      'Put the problem in large letters, not your name.',
      'Invite twenty people before you go.',
      'Mark every card A, B or C on the spot.',
      'Block two days for calls before the event starts.',
    ],
    cta: CTA_SALES,
  },
];
