import type { Post } from './posts';
import { CTA_AI, CTA_SALES, h2, note, ol, p, sheet, table, ul } from './posts-2027';
import { CTA_PODCAST, CTA_SPEAKING, CTA_TRAINING } from './posts-2027-working';

/**
 * AI by department, people, planning and brand basics. Same rules as
 * posts-2027.ts: one page per question, nothing invented, and every example
 * company labelled as imagined. Real cases carry a source.
 */

const PUBLISHED = { date: '26 December 2026', isoDate: '2026-12-26' };

export const posts2027Office: Post[] = [
  {
    slug: 'ai-for-accounting-2027',
    tag: 'AI',
    title: { before: 'AI for Accounting in 2027: ', em: 'What to Hand Over and What to Sign Yourself' },
    plainTitle: 'AI for Accounting in 2027: What to Hand Over and What to Sign Yourself',
    standfirst:
      'AI will read 200 bills without a tea break. It will also put a wedding present under “machinery” and be perfectly calm about it.',
    description:
      'AI for accounting in a small business: which tasks suit it, which to keep with a person, how to run a safe one-month trial, and what to ask your accountant.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/ai-accounts-sorter.png',
    related: ['chatgpt-for-excel-2027', 'cash-flow-forecast-2027'],
    tldr:
      'AI for accounting works best on reading and sorting: taking details from bills, suggesting a category, matching payments to invoices, and drafting reminders. Keep tax decisions, payments, payroll and final accounts with a person who is responsible for them. Start with one task for one month, next to the old way, and count the mistakes. The person who signs is still answerable, whatever the software suggested. Ask your accountant before you choose a tool.',
    body: [
      h2('What can AI do in accounts?'),
      table(
        ['Task', 'Suitable?', 'What a person still does'],
        ['Read bills and fill in date, amount, supplier', 'Yes', 'Checks a sample, and all large amounts'],
        ['Suggest a category for an expense', 'Yes', 'Approves, and corrects the pattern'],
        ['Match bank entries with invoices', 'Yes', 'Looks at what did not match'],
        ['Draft payment reminders', 'Yes', 'Reads them before they go to an old customer'],
        ['Point out unusual entries', 'Yes, as a hint', 'Finds out whether it is a mistake'],
        ['Decide on tax treatment', 'No', 'Your accountant decides'],
        ['Release payments', 'No', 'Two people, as before'],
        ['Prepare final accounts alone', 'No', 'A qualified person prepares and signs']
      ),
      p('The rule behind the table is simple. If a mistake is easy to see and to correct, let the software try. If it leads to a penalty or a payment that cannot be called back, do not.'),
      h2('Is this really AI, or ordinary automation?'),
      p('Often ordinary automation, and that is good news. A bank rule such as “everything from this supplier is electricity” is more reliable than a clever guess. Use fixed rules for what is always the same, and AI for what varies, such as bills in forty different layouts. Your accounting software may already offer both. Look there before you buy something new.'),
      h2('How do you try it safely?'),
      ol(
        'Choose one boring task with many repeats. Purchase bills are a good start.',
        'Write down how long it takes now, and how many mistakes you find.',
        'For one month, do it both ways. Let the tool suggest and a person enter.',
        'Compare. Which mistakes did the tool make? Were they random, or always the same kind?',
        'Decide what may pass without a check, for example small bills from known suppliers.',
        'Check a sample of 20 each month, for as long as you use it.'
      ),
      sheet(
        'ai-accounts-sorter',
        'Sheet to sort accounting tasks by how often they happen, what a mistake costs, who checks and whether AI may help',
        'A blank sheet made for this article. The third column, what a mistake would cost, decides the last one.'
      ),
      h2('What kinds of mistakes should you expect?'),
      ul(
        'A smudged 1 that becomes a 7.',
        'The due date read as the invoice date.',
        'The same bill entered twice, once from the email and once from a photo.',
        'Tax included in the amount, or left out.',
        'A likely category that is wrong for your business.',
        'A confident explanation of a tax rule that is out of date, or from another country.'
      ),
      p('The last one is the most dangerous, because it reads so well. Never answer a tax question with a chat tool alone. Ask it to help you write a better question for your accountant.'),
      h2('What about data?'),
      p('Accounts contain salaries, bank details and your customers’ business. Use tools your company has approved, with a contract that says where data is kept and whether it is used for training. Do not paste a bank statement into a free chat window. Give each person their own login, and take it away when they leave.'),
      h2('What should you ask your accountant?'),
      ol(
        'Which records must we keep in the original, and for how long?',
        'Will you accept the entries this tool makes, and in which format?',
        'Where do you find most of our mistakes today?',
        'Which figures do you want to see each month, and by which date?'
      ),
      p('The third question often shows that the problem is not typing. It is the bills that lie in somebody’s car until March. No software reads a glove compartment.'),
      h2('Will it replace the bookkeeper?'),
      p('It changes the work. There is less typing and more checking, asking and explaining. Tell your bookkeeper this before the trial, and let them lead it. They know which supplier writes the invoice number in the wrong place. If they are afraid of the tool, they will quietly do everything twice.'),
      h2('When is it not worth it?'),
      p('With thirty bills a month, a tidy folder and an hour on Friday are enough. If nobody can explain your present system, clean it up first. AI will learn your disorder and repeat it faster. And if you would use it in order to have no accountant, please do not. The advice is what you pay for, not the typing.'),
      note(
        'My interest in this',
        'I run AI training for teams. I am not an accountant, and this is general information and not tax advice.'
      ),
    ],
    faqs: [
      {
        q: 'Can AI do my accounts?',
        a: 'It can do parts of the work: reading bills, suggesting categories, matching payments. It cannot take responsibility. Somebody has to check the entries, decide on tax and sign. Think of it as a quick assistant in its first month, whose work you look over.',
      },
      {
        q: 'Can I ask ChatGPT about GST?',
        a: 'Use it to understand a term or to prepare questions, and never as the final answer. Rules and rates change, and it may mix up dates or countries. Check the official GST site or ask your chartered accountant before you act on it.',
      },
      {
        q: 'What is the best first use of AI in accounting?',
        a: 'Reading purchase bills. There are many of them, the work is dull, and a mistake is easy to spot when you compare it with the paper. Run it beside your present method for a month before you rely on it.',
      },
    ],
    takeaways: [
      'Let it read and sort, and let people decide and pay.',
      'Use fixed rules for what never changes.',
      'Run both ways for a month and count mistakes.',
      'Never settle a tax question in a chat window.',
      'Let the bookkeeper lead the trial.',
    ],
    cta: CTA_AI,
  },

  {
    slug: 'elevator-pitch-examples-2027',
    tag: 'Speaking',
    title: { before: 'Elevator Pitch Examples for 2027: ', em: 'Say What You Do So That People Ask More' },
    plainTitle: 'Elevator Pitch Examples for 2027: Say What You Do So That People Ask More',
    standfirst:
      '“We provide end-to-end integrated solutions.” The other person nods, looks at the samosas and is gone.',
    description:
      'Elevator pitch examples for founders, salespeople and job seekers, a simple three-part formula, how to test yours on a stranger, and mistakes that end the talk.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/pitch-card.png',
    related: ['unique-selling-proposition-2027', 'how-to-start-a-speech-2027'],
    tldr:
      'An elevator pitch is what you say in about 20 seconds when somebody asks what you do. Its aim is one more question and not a sale. Use three parts: who you help, what goes wrong for them, and what is different afterwards. Then ask something. For example: “You know how small hotels lose bookings at night? We answer their phone until morning. Do you get calls after ten?” Say it aloud to a stranger, and change it until they can repeat it.',
    body: [
      h2('What is an elevator pitch for?'),
      p('To find out whether there is something to talk about. That is all. Nobody buys a machine between the third floor and the lobby. If the other person says, “Oh, how does that work?”, you have succeeded. If they say, “Very nice”, you have not.'),
      h2('What is the formula?'),
      ol(
        'Who: a kind of person the listener can picture.',
        'What goes wrong: a moment, in plain words.',
        'What changes: the result, and not the method.',
        'A question, so that it is their turn.'
      ),
      p('Leave out the name of your method, the year you were founded and the word “solutions”.'),
      h2('What do good examples look like?'),
      p('These people and companies are imagined.'),
      table(
        ['Who speaks', 'What they say'],
        ['A maker of factory doors', '“Cold rooms lose money each time a door stays open. Ours close by themselves in four seconds. How often do your people go in and out?”'],
        ['An accountant', '“I work with doctors who see their accounts once a year and get a shock. Mine get one page each month. When did you last look at yours?”'],
        ['A software company', '“When a school bus is late, forty parents ring the office. We send them the location, and the phone stays quiet. Do you have children at school?”'],
        ['A job seeker', '“I turn messy stock rooms into ones where people find things. In my last job, we went from two days for a count to four hours. What is yours like?”'],
        ['A founder looking for investors', '“Small bakeries throw away bread every evening. We tell them how much to bake tomorrow. Eleven bakeries pay us today. Do you invest this early?”'],
        ['A charity', '“Girls here leave school at thirteen because the next one is nine kilometres away. We lend them bicycles. Would you like to meet one of them?”']
      ),
      p('Each one contains something you can see: a door, a phone, bread, a bicycle. If you use a number, as three of them do, it has to be true and you have to be able to explain it.'),
      h2('How do you repair a weak pitch?'),
      table(
        ['Before', 'After'],
        ['“We are a leading HR consultancy”', '“When a shop loses its manager, we find the next one within a month”'],
        ['“I am in insurance”', '“I sit with families after a fire and make sure the claim is paid”'],
        ['“We do digital transformation”', '“We help workshops stop writing the same order three times”']
      ),
      sheet(
        'pitch-card',
        'Pitch card with who you help, the moment it goes wrong, what changes, the question, and what three strangers repeated',
        'A blank card made for this article. The last boxes are for what strangers understood and not for what you said.'
      ),
      h2('How do you test it?'),
      p('Say it to somebody outside your trade: a neighbour, a cousin, the person next to you on a train. Then ask them, “What would you tell someone else that I do?” Do not help. If they say something true, you are finished. If they say, “Something with computers”, start again. Test it on three people, because the first may be polite.'),
      h2('How long should it be?'),
      p('Between 15 and 30 seconds, or about 40 to 70 words. But prepare three lengths: one sentence for an introduction round, twenty seconds for a conversation, and two minutes for “Tell me more”. Most people only prepare the last one, and use it for everything.'),
      h2('How do you adapt it?'),
      p('Keep the problem, and change the person. To a dealer you speak about returns, to a factory about stops, to a bank about steady orders. If you know something about the listener, start there. “You run a clinic, so you will know this” is worth more than a perfect sentence.'),
      h2('What should you do after it?'),
      p('Listen. Ask two questions about them for every one they ask about you. If it fits, suggest one small step: “May I send you the one-page sheet?” If it does not fit, say so with a smile, and ask whom they came to meet. People remember those who introduced them to someone.'),
      h2('When should you not pitch at all?'),
      p('At a funeral, obviously, and at most weddings. When the person is on the way somewhere. When someone has just told you about a problem of theirs: stay with it. And in a group where three people have already pitched, the one who asks a good question will be remembered.'),
    ],
    faqs: [
      {
        q: 'What are the three parts of an elevator pitch?',
        a: 'Who you help, what goes wrong for them, and what is different afterwards. Add a question at the end, so that it becomes a conversation. Your name and company can come first or last. They matter only once the person is interested.',
      },
      {
        q: 'How do I write an elevator pitch for a job?',
        a: 'Say what kind of problem you solve, give one true result, and ask about their situation. Leave out adjectives such as hard-working. “I turn messy stock rooms into ones where people find things” tells more than three lines about your qualities.',
      },
      {
        q: 'Should I memorise my elevator pitch?',
        a: 'Remember the order, and one or two exact phrases. If you recite it, people hear it, and they stop listening. Say it in slightly different words each time. When you are nervous, the first sentence is worth knowing by heart.',
      },
    ],
    takeaways: [
      'Aim for one more question.',
      'Who, what goes wrong, what changes, a question.',
      'Use something people can picture.',
      'Ask a stranger to repeat it.',
      'Prepare one sentence, twenty seconds and two minutes.',
    ],
    cta: CTA_SPEAKING,
  },

  {
    slug: 'email-etiquette-2027',
    tag: 'Growth',
    title: { before: 'Email Etiquette in 2027: ', em: 'How to Write a Professional Email That Gets a Reply' },
    plainTitle: 'Email Etiquette in 2027: How to Write a Professional Email That Gets a Reply',
    standfirst:
      'Good email manners are not about “Warm Regards”. They are about not making eleven people read something that was meant for one.',
    description:
      'Email etiquette for work: how to write a professional email with a clear subject, one request and a date, with before and after examples and rules for CC.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/email-checklist.png',
    related: ['minutes-of-meeting-format-2027', 'how-to-ask-a-client-for-payment-2027', 'memo-format-2027'],
    tldr:
      'Good email etiquette means making it easy for the other person. Write a subject that says what you need and by when. Put the request in the first two lines, and the background below it. Ask for one thing in each email. Copy only people who have to know. Never write in anger: save it, and read it again the next morning. If it needs more than three replies, or could hurt somebody, use the phone.',
    body: [
      h2('What does a professional email look like?'),
      table(
        ['Part', 'Weak', 'Better'],
        ['Subject', '“Regarding”', '“Approve drawing 14 by Thursday, please”'],
        ['Greeting', '“Respected Sir/Madam”', '“Dear Ms Rao,”, spelled correctly'],
        ['First line', '“I hope this mail finds you in good health”', '“Could you approve the attached drawing by Thursday?”'],
        ['Background', 'Four paragraphs', 'Three short lines: what, why, what happens next'],
        ['End', '“Kindly do the needful”', '“If I have your yes by Thursday, we deliver on the 20th”'],
        ['Signature', 'A logo, a quotation and a tree', 'Name, role, company, phone']
      ),
      p('Respectful greetings are fine, and in some offices expected. Keep them short. It is the request that must not be hidden.'),
      h2('What does the whole thing look like?'),
      note(
        'An imagined example',
        'Subject: Approve drawing 14 by Thursday, please. Dear Ms Rao, could you approve the attached drawing by Thursday, 14 January? The only change since version 13 is the handle, which is now on the left. With your yes by Thursday we can deliver on the 20th. After that, the next free date is the 29th. Thank you, Imran Sheikh, Production, 98xxxxxx10'
      ),
      p('She can answer with one word, from a car park. That is the best thing you can do for a busy person.'),
      h2('Who should be in CC?'),
      ul(
        'To: the person who has to do something. One name, if possible.',
        'CC: people who have to know, but do not have to act.',
        'BCC: for a mailing to many people, so that they do not see each other’s addresses. Do not use it to let a manager listen secretly.',
        'Reply all: only if all of them need your answer. “Thank you” is not something all of them need.'
      ),
      p('Copying somebody’s boss is a message in itself. If you mean it as a complaint, talk to the person first.'),
      h2('How quickly should you reply?'),
      p('Within a working day, even if you have no answer yet: “I have it, and I will come back to you on Wednesday.” Then do so. That one sentence saves two reminders. If you do not work on Sundays, do not send mails on Sunday either. Use the function that sends them on Monday morning.'),
      sheet(
        'email-checklist',
        'Email checklist with subject, one request, date, recipients, attachment, tone and whether a call would be better',
        'A blank checklist made for this article. Hang it beside the screen for a week, and you will not need it any more.'
      ),
      h2('How do you write a difficult email?'),
      ol(
        'Ask yourself whether it should be a call. It usually should.',
        'Write down facts and dates, without adjectives.',
        'Leave the “To” field empty while you write. Then it cannot leave by accident.',
        'Wait until the next morning.',
        'Read it as if a stranger were reading it aloud in front of both of you.',
        'Finish with what you suggest, and not with what they did.'
      ),
      p('Compare “As already mentioned several times” with “I could not find the file. Could you send it once more?” Both get you the file. Only one gets you help next month.'),
      h2('How do you remind someone politely?'),
      p('Reply to your own email, so that everything is in one place. Two lines: “Did you have a chance to look at this? I need a yes or no by Friday to keep the delivery date.” Assume that it was buried, because it probably was. After the second reminder, call.'),
      h2('Can AI write your emails?'),
      p('It can shorten a long one, correct the language and soften the tone. It also likes to add politeness that says nothing. Read each line, take out what you would not say, and check names, dates and promises. Do not paste private messages from others into a tool your company has not approved. And if both sides let a machine write, you are paying for two subscriptions to exchange three facts.'),
      h2('What should never be in an email?'),
      p('Passwords and card numbers. Anything about a colleague that you would not say to them. Jokes that need your face to be funny. And remember that emails are forwarded, searched and sometimes read out in court.'),
      h2('When is email the wrong choice?'),
      p('For something urgent, phone. For quick questions within a team, use your chat tool. For a decision among five people, hold a short [meeting with an agenda](/blog/meeting-agenda-format-2027). For bad news about someone’s job, speak to them in person. Email is good for what has to be read calmly and found again later.'),
    ],
    faqs: [
      {
        q: 'What are the basic rules of email etiquette?',
        a: 'Use a clear subject, put your request first, ask for one thing, give a date, copy only those who need it, and reply within a working day. Check the name and the attachment. If you are angry, do not send it today.',
      },
      {
        q: 'How do you start a professional email?',
        a: 'With the person’s name, spelled correctly, and then what you need. “Dear Ms Rao, could you approve the attached drawing by Thursday?” If you do not know the name, spend two minutes finding it. If you cannot, “Hello” and the department are fine.',
      },
      {
        q: 'Is “Kindly do the needful” correct?',
        a: 'It is well known in Indian offices, but it leaves the reader to guess what is needed, and people abroad may not know it. Say what you want instead: “Please send the signed copy by Monday.” It is just as polite and much easier to act on.',
      },
    ],
    takeaways: [
      'Subject: what you need, and by when.',
      'The request goes in the first two lines.',
      'One email, one request.',
      'Think twice before you copy a boss.',
      'Angry emails wait until morning.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'ai-for-hr-2027',
    tag: 'AI',
    title: { before: 'AI for HR in 2027: ', em: 'Useful for Paperwork, Risky for People' },
    plainTitle: 'AI for HR in 2027: Useful for Paperwork, Risky for People',
    standfirst:
      'Let it draft the holiday policy. Do not let it decide who gets an interview. A bad policy can be corrected. The person it rejected will never know.',
    description:
      'AI for HR in a small company: tasks where it saves time, decisions to keep with people, what the EU says about hiring tools, and a safe way to begin a trial.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/ai-hr-traffic-light.png',
    related: ['how-to-write-a-job-description-2027', 'ai-policy-for-small-teams-2027'],
    tldr:
      'AI for HR is useful for drafting: job advertisements, policies, interview questions, training plans and answers to common questions. It is risky for judging people: ranking applicants, scoring performance or predicting who will leave. The EU treats tools that filter or evaluate job applicants as high-risk. In a small company, use AI to prepare, let a named person decide, tell applicants when a tool is involved, and never paste personal files into a public chat tool.',
    body: [
      h2('Where can AI help in HR?'),
      table(
        ['Colour', 'Task', 'Rule'],
        ['Green', 'Draft a job advertisement, policy, checklist or training plan', 'A person edits it'],
        ['Green', 'Suggest interview questions for a role', 'The same questions for everyone'],
        ['Green', 'Turn a long policy into ten simple questions and answers', 'Compare with the original'],
        ['Yellow', 'Summarise notes from an interview', 'Only with consent, in an approved tool'],
        ['Yellow', 'Answer employees’ questions about leave', 'Show the source, and offer a person'],
        ['Red', 'Rank or reject applicants', 'A person reads and decides'],
        ['Red', 'Score performance, moods or faces', 'Do not do it'],
        ['Red', 'Advise on a dismissal', 'Ask a labour lawyer']
      ),
      p('Green means that a mistake shows on paper before it reaches anyone. Red means that a mistake happens to a person, and nobody notices.'),
      h2('Why is ranking applicants a problem?'),
      p('Because the tool learns what usually goes together, and not what is fair or relevant. If your last ten good salespeople came from one college, it may prefer that college. It may dislike a gap of two years, in which somebody looked after a parent. And it will not tell you, because you only see the list and not who is missing from it.'),
      h2('What do the rules say?'),
      p('They differ by country and are changing. In the European Union, the AI Act lists tools for recruitment and selection among the high-risk uses. The [European Commission’s service desk](https://ai-act-service-desk.ec.europa.eu/en/employment-0) gives examples from employment. In India, data protection law covers the personal data in applications, and some places elsewhere have rules of their own on automated hiring. If you hire in other countries, or buy a tool that scores people, ask a lawyer first.'),
      p('Whatever the law says where you are, one question is a good guide: could you explain to the applicant why they were rejected, in one honest sentence?'),
      h2('How do you use it for a job advertisement?'),
      ol(
        'Write down yourself what the person will do in the first three months.',
        'Ask the tool for a clear draft of 200 words from your notes.',
        'Ask: “Which of these requirements are not really necessary? Which words could put good people off?”',
        'Take out everything that you did not say and that is not true.',
        'Let someone who does the job read it.'
      ),
      p('Step one cannot be skipped. If you ask for “an advertisement for a sales manager”, you will get the same one as everybody else. There is a guide to [writing a job description](/blog/how-to-write-a-job-description-2027) in the Journal.'),
      sheet(
        'ai-hr-traffic-light',
        'Traffic light sheet for HR tasks with columns for the task, what data it needs, who is affected by a mistake, colour and owner',
        'A blank sheet made for this article. If a mistake would affect a person, begin with red and argue your way down.'
      ),
      h2('What about employees’ data?'),
      p('Applications, salaries, sick notes and warnings are among the most private things a company holds. Do not paste them into a public tool, even with the name removed: in a team of twelve, “the woman in accounts who is on leave” is a name. Use only tools that the company has approved. Decide how long applications are kept, and delete them when the time is over.'),
      h2('Should you tell people?'),
      p('Yes. One line in the advertisement is enough: “We use software to sort documents. A person reads every application.” And only write it if it is true. Tell employees which tools are in use and for what. People find out anyway, and then the question is why you did not say so.'),
      h2('What about applicants who use AI?'),
      p('Many do, and a tidy letter now proves very little. So rely less on letters. Ask for a small task that is like the real work, pay for it if it takes more than an hour, and talk about it. “Why did you do it this way?” separates people who understand from people who copied. Do not trust tools that claim to detect AI text. They are often wrong.'),
      h2('How should a small company begin?'),
      p('With the ten questions that employees ask most often. Collect them, let the tool draft answers from your own policy, check them, and put them on one page. It takes an afternoon. It helps everyone, and nobody is judged.'),
      h2('When should you leave AI out of it?'),
      p('In every conversation that matters: a warning, a pay rise that is refused, a death in the family, a dismissal. Do not send a message that a machine wrote. A clumsy sentence of your own is worth more.'),
      note(
        'My interest in this',
        'I run AI training for teams. This page is general information and not legal advice.'
      ),
    ],
    faqs: [
      {
        q: 'Can I use AI to screen CVs?',
        a: 'Be very careful. In the EU, tools that filter or evaluate applicants count as high-risk and come with duties. Everywhere, there is a danger of unfair patterns that you cannot see. In a small company with fifty applications, two people reading for an afternoon is safer and teaches you more.',
      },
      {
        q: 'What is the safest use of AI in HR?',
        a: 'Drafting documents that contain no personal data: advertisements, checklists, policies, interview questions, training plans. You can read the result before anyone else sees it. If it is poor, you have lost ten minutes and have harmed nobody.',
      },
      {
        q: 'Will AI replace HR people?',
        a: 'It can take over some of the paperwork. Listening, settling a quarrel, noticing that someone has become quiet, and standing up for fairness are not paperwork. If HR in your company is only forms, the tool is a chance to change that.',
      },
    ],
    takeaways: [
      'AI drafts, and people decide about people.',
      'Do not let a tool reject applicants.',
      'Keep personal files out of public tools.',
      'Say openly when software is involved.',
      'Begin with the ten questions employees ask most.',
    ],
    cta: CTA_AI,
    sources: [
      {
        title: 'AI Act Service Desk: Employment',
        publisher: 'European Commission',
        date: 'read December 2026',
        href: 'https://ai-act-service-desk.ec.europa.eu/en/employment-0',
      },
    ],
  },

  {
    slug: 'employee-retention-strategies-2027',
    tag: 'Growth',
    title: { before: 'Employee Retention Strategies for 2027: ', em: 'What a Small Company Can Really Do' },
    plainTitle: 'Employee Retention Strategies for 2027: What a Small Company Can Really Do',
    standfirst:
      'You cannot match the salary of a multinational. You can know that somebody’s mother is ill, and move a shift without a form. Do not underestimate that.',
    description:
      'Employee retention strategies for small companies: how to measure turnover, five usual reasons people leave, what costs little, and a talk to have this month.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/stay-interview-sheet.png',
    related: ['exit-interview-questions-2027', 'employee-onboarding-checklist-2027', 'employee-engagement-activities-2027'],
    tldr:
      'The employee retention strategies that work for a small company are fair pay, a decent manager, predictable hours, work that leads somewhere, and problems that get solved. Start by counting who left in the last two years, and when. Then have a 20-minute talk with each person you would hate to lose: what keeps you here, and what could make you leave? Change one thing they mention within a month. Parties and slogans do not make up for a bad manager.',
    body: [
      h2('How do you measure it?'),
      note(
        'Staff turnover',
        'People who left in the year ÷ average number of people × 100.'
      ),
      p('An imagined garment unit had 28 people in January and 32 in December, so 30 on average. Six left. That is 20 percent. But look closer: four of the six left within their first three months, and all four worked for the same supervisor. The average says “20 percent”. The list says where to look.'),
      h2('Why do people leave small companies?'),
      table(
        ['Reason', 'What you might hear', 'What helps'],
        ['Pay below what others offer', '“Better opportunity”', 'Compare once a year, and correct the worst gaps first'],
        ['The manager', '“Personal reasons”', 'Train, support or move the manager'],
        ['Unpredictable hours', '“Family problem”', 'Fix the plan a week ahead'],
        ['No next step', '“I want to learn something new”', 'A new skill, a new task, a date to talk about it'],
        ['Nothing ever gets better', 'Silence', 'Solve one old complaint this month']
      ),
      p('The words in the middle column are polite. You need [a better conversation](/blog/exit-interview-questions-2027) to hear the ones in the first.'),
      h2('What can you do if you cannot pay more?'),
      ul(
        'Pay on time, every time. A salary that is three days late says more than any speech.',
        'Give the weekly plan on Thursday and keep to it.',
        'Let people swap shifts without asking for permission twice.',
        'Teach a skill they can take with them. Yes, some will leave with it. Those you never teach will stay, and that is not better.',
        'Say thank you for something in particular, on the same day.',
        'Take away the most annoying form, machine or habit in the building.',
        'Put a real lunch break in the plan.'
      ),
      p('But be honest with yourself. If someone earns a quarter less with you than across the road, fruit in the kitchen will not keep them.'),
      h2('What is a stay interview?'),
      p('A short talk with somebody who is not leaving. Hold it with your most important people first, and in the end with everyone, twice a year.'),
      ol(
        '“What do you look forward to when you come in?”',
        '“What makes you think, on a bad day, that you should go somewhere else?”',
        '“What would you like to be able to do in a year?”',
        '“What should I stop doing?”',
        '“If you could change one thing next week, what would it be?”'
      ),
      p('Do not promise what you cannot give. Write down one thing, do it within a month, and tell them that you did. If you ask and nothing follows, it would have been better not to ask.'),
      sheet(
        'stay-interview-sheet',
        'Stay interview sheet with what keeps them, what could make them leave, the skill they want, the one change and the date it was done',
        'A blank sheet made for this article. Keep it private, and look at the date in the last box.'
      ),
      h2('How do you help managers?'),
      p('Most were promoted because they were good at the work, and nobody ever explained the rest. Give them three habits: ten minutes a week with each person, praise in public and criticism in private, and no shift changes on the evening before. Then look at turnover for each team. If one manager keeps losing people, this is your most important conversation of the year.'),
      h2('How do you keep people in the first three months?'),
      p('Tell the truth in the interview, including the heat in the workshop and the late evenings in October. Give them a helper from the first day. Talk after a week and after a month. The [onboarding checklist](/blog/employee-onboarding-checklist-2027) covers this. An early departure is often a promise that did not match the job.'),
      h2('Should you make a counter-offer?'),
      p('Sometimes, if you had already planned to correct the pay and were slow. Usually it is late. The person had reasons before they had an offer, and the money does not remove them. The others learn that a resignation is the way to get a rise. It is better to correct salaries before somebody has to threaten you.'),
      h2('Who should be allowed to go?'),
      p('Somebody who treats others badly, even if they sell the most. Somebody who has outgrown the job, when you have no larger one to offer: help them, and stay friends. A few departures each year are healthy. New people bring questions. And a former employee who speaks well of you is worth more than an unhappy one who stays.'),
      h2('When is retention not the problem?'),
      p('If your work is seasonal, plan for people who come back each year rather than for people who stay all year. If the company may close, tell people early, and help them. And if everyone stays, but nobody dares to say anything, you have a different problem, and the figures will look excellent.'),
    ],
    faqs: [
      {
        q: 'What is the best way to retain employees?',
        a: 'Fair pay on time, a manager who treats people well, and problems that get solved. There is no trick that replaces these. After that, ask each person what matters to them, because for one it is learning and for another it is leaving at five.',
      },
      {
        q: 'What is a good employee turnover rate?',
        a: 'It varies by trade, and a shop or call centre will differ from an engineering office. Compare with your own last two years. More useful than the percentage is the pattern: who leaves, from which team, and after how many months?',
      },
      {
        q: 'Do bonuses for staying work?',
        a: 'They can help for a limited time, for example until a project is finished. People then often leave on the day after the payment. For the long run, spend the same money on correcting unfair salaries or on teaching managers how to lead.',
      },
    ],
    takeaways: [
      'Look at who left, from where and when.',
      'Pay on time and plan the week ahead.',
      'Hold stay interviews and not only exit interviews.',
      'Do one thing within a month.',
      'Help the managers who lose people.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'how-to-write-a-job-description-2027',
    tag: 'Growth',
    title: { before: 'How to Write a Job Description in 2027: ', em: 'Describe the Work, Not a Superhero' },
    plainTitle: 'How to Write a Job Description in 2027: Describe the Work, Not a Superhero',
    standfirst:
      '“Dynamic self-starter, ten years’ experience, immediate joiner, multitasking, salary as per industry standards.” Nobody knows what this person does all day. You do not either.',
    description:
      'How to write a job description for a small company: a simple format, a filled example, how to cut the list of requirements, and what to say about the salary.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/job-description-sheet.png',
    related: ['sales-interview-questions-2027', 'ai-for-hr-2027'],
    tldr:
      'To write a job description, begin with what will be different after six months because this person is there. Then list five to seven tasks they will really do, how the time is divided, whom they work with, and no more than four requirements without which it cannot work. Give the pay range, the hours and the place. Use it as the basis for the advertisement, the interview and the first 90 days. If you cannot name the result, do not hire yet.',
    body: [
      h2('What is the format?'),
      table(
        ['Part', 'What to write'],
        ['Title', 'What people would search for. Not “Sales Ninja”'],
        ['Why the job exists', 'One sentence about the result'],
        ['Tasks', 'Five to seven, each with a verb'],
        ['A normal week', 'How the time is divided, in percent'],
        ['Works with', 'Whom they report to, whom they help'],
        ['Must have', 'No more than four things'],
        ['Can be learned here', 'What you will teach'],
        ['Conditions', 'Pay range, hours, place, travel, trial period'],
        ['Hard parts', 'What a former colleague would warn a friend about']
      ),
      p('Hardly anybody writes the last line. It costs you a few applicants, and they are the ones who would have left in the second month.'),
      h2('What does a filled one look like?'),
      note(
        'An imagined example, for a pump dealer',
        'Service coordinator. You make sure that no customer waits more than one day to hear when the technician is coming. You answer about 40 calls a day, plan routes for five technicians, order parts, and call each customer after the repair. About half the time is phone, a third planning, the rest parts and reports. You report to the service manager. You need clear Hindi and Gujarati on the phone, calm when three people shout, and basic Excel. We teach you the pumps. Pay ₹22,000 to ₹28,000. Monday to Saturday, 9 to 6. The hard part: May and June, when every pump fails on the same day.'
      ),
      p('You can picture the day. So can the applicant, and that is the point.'),
      h2('How do you find out what the job really is?'),
      ol(
        'Ask the person who does it now to write down one week, in half hours.',
        'Ask two people who depend on this job what they need from it.',
        'Cross out what nobody would miss.',
        'Ask: “What should be different in six months?”',
        'Only then write.'
      ),
      p('If the job is new, do it yourself for two weeks, or share it out. You will often find that it is half a job, or two.'),
      sheet(
        'job-description-sheet',
        'Job description sheet with result after six months, tasks, a normal week, must have, can be learned, conditions and hard parts',
        'A blank sheet made for this article. If the box “must have” is overflowing, move half of it next door.'
      ),
      h2('How do you shorten the list of requirements?'),
      p('For every line, ask: “Would I reject a person who does everything else well, but lacks this?” If not, delete it or move it to “can be learned here”.'),
      table(
        ['Instead of', 'Ask for'],
        ['“MBA preferred”', '“Can explain a quotation to a customer”'],
        ['“Minimum 8 years’ experience”', '“Has led a team of three or more”'],
        ['“Excellent communication skills”', '“Clear on the phone in Hindi and English”'],
        ['“Own vehicle”', '“Can visit three customers a day. We pay for travel”']
      ),
      p('Leave out age, gender, marital status, religion and looks. They say nothing about the work, and in many cases they are against the law. The same goes for “young team” and “recent graduates only”.'),
      h2('Should you state the salary?'),
      p('Yes, as a range you would really pay. You save yourself interviews that end at the last question. If you are afraid that present employees will see it, the problem is not the advertisement. “As per industry standards” tells people that there will be a struggle.'),
      h2('What is the difference between a job description and an advertisement?'),
      p('The description is for inside: complete, plain, used for the interview, the training and the yearly talk. The advertisement is shorter and written for the reader. Take the result, three tasks, the conditions and the hard part. Then add how to apply, what happens next, and by when they will hear from you.'),
      h2('How do you use it after hiring?'),
      p('Take it along on the first day. Look at it together at [day 30 and day 90](/blog/employee-onboarding-checklist-2027). Once a year, ask the person to correct it. Jobs change quietly. If somebody has taken over half of another job, that belongs in the description, and probably in the salary.'),
      h2('When is it too much?'),
      p('For two days of help with packing, a phone call and a clear written agreement are enough. And in a team of three where everyone does everything, a list of who is responsible for what is more useful than three descriptions. Do not use one to say “That is not my job” either. Add a line that people help each other, and mean it.'),
    ],
    faqs: [
      {
        q: 'What should a job description include?',
        a: 'The title, the reason for the job, five to seven real tasks, how the week is divided, whom the person works with, what they must have, what they can learn, and the conditions, with pay, hours and place. One page is enough for most jobs.',
      },
      {
        q: 'How long should a job description be?',
        a: 'About one page. If it is longer, it is usually a list of everything anyone has ever done in that chair. Applicants read the first ten lines and the pay. Put what matters there.',
      },
      {
        q: 'Can I use AI to write a job description?',
        a: 'To tidy up your notes, yes. To invent the job, no. A tool gives you the average of thousands of advertisements, with requirements you do not need. Write down the real week first, then let it shorten and simplify, and check every line.',
      },
    ],
    takeaways: [
      'Start with the result after six months.',
      'Describe a normal week.',
      'No more than four things they must have.',
      'State the pay range and the hard part.',
      'Correct it once a year with the person.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'ai-for-customer-service-2027',
    tag: 'AI',
    title: { before: 'AI for Customer Service in 2027: ', em: 'Start Behind the Counter, Not in Front' },
    plainTitle: 'AI for Customer Service in 2027: Start Behind the Counter, Not in Front',
    standfirst:
      'A customer whose fridge has failed does not want to chat with Maya, your virtual assistant. They want to know when somebody is coming.',
    description:
      'AI for customer service in a small business: help your staff first, which questions a chatbot may answer, how to hand over to a person and who is liable.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/chatbot-limits-sheet.png',
    related: ['whatsapp-business-automation-2027', 'ai-hallucination-examples-2027', 'customer-service-skills-2027'],
    tldr:
      'Use AI for customer service behind the scenes first: finding answers, summarising long complaints and drafting replies that a person sends. Let a chatbot talk to customers only about simple facts such as opening hours, order status and how to book, taken from your own approved text. Always offer a person within one step. You are responsible for what it says. In 2024, a Canadian tribunal made an airline pay after its website chatbot gave a passenger wrong information.',
    body: [
      h2('Where does AI help first?'),
      p('With your own people. The customer still talks to a human being, who now finds things faster.'),
      table(
        ['Stage', 'What AI does', 'Who sends the answer'],
        ['1. Search', 'Finds the right page in your manuals', 'Your employee'],
        ['2. Summary', 'Turns eleven messages into four lines', 'Your employee'],
        ['3. Draft', 'Suggests a reply', 'Your employee, after reading it'],
        ['4. Simple questions', 'Answers from approved text', 'The tool, with a person one step away'],
        ['5. Actions', 'Changes an appointment, for example', 'The tool, within narrow limits']
      ),
      p('Stay on each step until it is boring. Many small companies never need more than three, and that is fine.'),
      h2('Who is responsible if the chatbot is wrong?'),
      p('Assume that you are. In a Canadian case, a passenger asked an airline’s website chatbot about fares after a death in the family, and got an answer that did not match the airline’s own rules. The airline argued that it should not be liable for what the chatbot said. The [tribunal decided](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do) in February 2024 that the airline was responsible for everything on its website, and it had to pay the passenger.'),
      p('It was a small sum in one province, and the law differs elsewhere. But the reasoning is easy to follow. A customer cannot know which half of your website to believe.'),
      h2('Which questions may a chatbot answer?'),
      table(
        ['Yes', 'No'],
        ['When are you open?', 'Will you refund me?'],
        ['Where is my order?', 'Why was I charged twice?'],
        ['How do I book a visit?', 'Is this safe for my child?'],
        ['Which size filter fits model X?', 'I want to complain'],
        ['Which documents do I need?', 'Can I have a discount?']
      ),
      p('On the left there is one correct answer, and it is written down. On the right somebody has to judge, promise or apologise.'),
      sheet(
        'chatbot-limits-sheet',
        'Chatbot limits sheet with the 20 most common questions, the approved answer, who owns it and when to hand over to a person',
        'A blank sheet made for this article. Count real messages for a week before you fill in the first column.'
      ),
      h2('How do you set it up?'),
      ol(
        'Collect a week of real questions. Usually about twenty kinds make up most of them.',
        'Write the correct answer to each, and name someone who keeps it up to date.',
        'Let the tool answer only from this text. For anything else it says: “I do not know. I will get someone.”',
        'Say clearly that it is an automatic assistant. Do not give it a human name and a photograph.',
        'Offer a person at every point, with a time: “Asha will call you before 5.”',
        'Test it with your rudest colleague and with a customer who makes spelling mistakes.',
        'Read 20 conversations each week.'
      ),
      h2('How do you hand over to a person?'),
      p('With everything that has been said already. Nothing annoys people more than telling the story a second time. Hand over at once if they ask for it, if they are angry, if it is about money, health or safety, or if the tool has failed twice. And when nobody is there at night, say so honestly, and say when somebody will be.'),
      h2('What should you measure?'),
      ul(
        'How many problems were really solved, and not how many chats were “contained”.',
        'How many people came back with the same question within three days.',
        'How long someone waited for a person.',
        'What customers wrote just before they gave up.'
      ),
      p('Be suspicious of a figure such as “70 percent handled without a human”. It may mean that 30 percent got help, and that a good part of the rest went to someone else.'),
      h2('Often the best answer is no chatbot'),
      p('Look at your twenty questions again. If a hundred people ask when you open, put it on the first line of the website. If they ask where the order is, send a message before they ask. Every question that disappears is better than one that is answered quickly. For such messages, see [WhatsApp business automation](/blog/whatsapp-business-automation-2027).'),
      h2('When should you not use it with customers?'),
      p('When you have thirty messages a day and a friendly person who answers them. That is an advantage, and you should advertise it. When your customers are elderly, frightened or in danger. And when your own staff do not agree on the answers. Then write them down first. That will help more than the software.'),
      note(
        'My interest in this',
        'I run AI training for teams, and Distk.in, which I founded, does automation work. The case above is described from the published decision and is not legal advice.'
      ),
    ],
    faqs: [
      {
        q: 'Can a small business use AI for customer service?',
        a: 'Yes, and it is best to begin by helping staff: searching manuals, summarising messages and drafting replies. This needs no change for the customer. Add a chatbot later, if the same simple questions keep coming and you have approved answers to them.',
      },
      {
        q: 'Should I tell customers they are talking to AI?',
        a: 'Yes. In some places it is required by law, and everywhere it is fair. Say it in the first line, together with how to reach a person. People forgive a machine for being a machine. They do not forgive being fooled.',
      },
      {
        q: 'What if the chatbot gives a wrong answer?',
        a: 'Correct it with the customer at once, and be ready to honour what it promised if they relied on it. Then find out which text it used, repair that, and check older conversations for the same mistake. If it was about money or safety, switch that subject off.',
      },
    ],
    takeaways: [
      'Help your staff before you automate the customer.',
      'Only simple facts from approved text.',
      'A person, one step away, at all times.',
      'You answer for what the chatbot says.',
      'Remove the question, if you can.',
    ],
    cta: CTA_AI,
    sources: [
      {
        title: 'Moffatt v. Air Canada, 2024 BCCRT 149',
        publisher: 'Civil Resolution Tribunal, British Columbia',
        date: '14 February 2024',
        href: 'https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do',
      },
    ],
  },

  {
    slug: 'customer-persona-2027',
    tag: 'Brand',
    title: { before: 'Customer Persona in 2027: ', em: 'Built From Ten Calls, Not From Imagination' },
    plainTitle: 'Customer Persona in 2027: Built From Ten Calls, Not From Imagination',
    standfirst:
      '“Priya, 34, loves yoga and authentic brands.” Priya was invented on a Tuesday by three men in a meeting room. She has never bought anything.',
    description:
      'How to make a customer persona from real conversations: ten calls, seven questions, what to put on the page, an example, and how to use it in daily work.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/persona-sheet.png',
    related: ['market-research-for-small-business-2027', 'brand-positioning-2027', 'customer-segmentation-2027'],
    tldr:
      'A customer persona is a one-page description of a typical buyer, made from real conversations. It is useful when it says what happened before they bought, what worried them, whom they asked, and which words they used. Age and hobbies matter only if they change what you do. Call ten recent customers, ask the same seven questions, and look for patterns. Start with one persona. If it does not change a headline, a price or a product, throw it away.',
    body: [
      h2('What should be on the page?'),
      table(
        ['Useful', 'Usually useless'],
        ['What happened just before they started to look', 'Favourite colour'],
        ['What they had tried already', 'A photo from an image library'],
        ['What worried them about buying', 'Personality type'],
        ['Whom they had to convince', 'Number of children, unless you sell school shoes'],
        ['Words they used for the problem', '“Values quality and service”'],
        ['Why they nearly did not buy', 'Income, guessed']
      ),
      p('The test is easy: would we do something differently because of this line? If not, leave it out.'),
      h2('How do you get the facts?'),
      p('Call ten people who bought in the last three months. Their memory is fresh. Ask for fifteen minutes, and say that you are not selling anything. Take in one or two who decided against you, if they are willing.'),
      ol(
        '“When did you first think that you needed something like this? What had happened?”',
        '“What did you do first?”',
        '“What else did you look at?”',
        '“What worried you?”',
        '“Who else had a say?”',
        '“What nearly stopped you?”',
        '“How would you explain to a friend what you bought?”'
      ),
      p('Write down their exact words. The sentence “I just did not want my father to climb those stairs again” is worth more than a survey of 500 people.'),
      sheet(
        'persona-sheet',
        'Customer persona sheet with the trigger, what they tried, worries, who decides, their words, what nearly stopped them and what we change',
        'A blank persona made for this article. Write the number of customers behind each line beside it.'
      ),
      h2('What does a finished persona look like?'),
      note(
        'An imagined example, for a maker of stair lifts',
        'The worried daughter. What happened: a parent fell, or nearly did. First step: she asked a cousin and searched on her phone at night. Worries: will Papa refuse it, will it spoil the wall, who comes if it stops? Who decides: she pays, he has to agree, a brother has opinions. Nearly stopped her: nobody would tell her the price. Her words: “so that he can still sleep in his own room”. Based on 7 of 10 calls.'
      ),
      p('Now you know what to do. Show a price range. Have a photograph of a wall afterwards. Offer a visit at which the father may ask the questions. And the headline is not “Premium Stair Lift Solutions”. It is “So that he can still sleep in his own room”.'),
      h2('How many personas do you need?'),
      p('One to start with. Add a second when a group buys for a clearly different reason, such as an architect who needs drawings by Friday. More than three, and nobody remembers them. You are not describing everyone who has ever bought. You are choosing whom to serve first.'),
      h2('How do you use it?'),
      ul(
        'Before you write anything: would she understand the first line?',
        'On the phone: which worry has she not mentioned yet?',
        'With a new employee: let them listen to two of the calls.',
        'When you plan a product: which step is still hard for her?',
        'When you choose where to advertise: where did she really look?'
      ),
      p('Put it on the wall, with the quotations in large letters. A persona in a folder is a school exercise.'),
      h2('Can AI make one for you?'),
      p('It can sort your ten sets of notes and show you patterns, if you have removed the names. If you ask it to invent a persona, you will get Priya with the yoga again, because it gives you the average of what has been written before. Do not let it play the customer and then believe the answers.'),
      h2('What are the dangers?'),
      p('That you stop seeing people. If you notice that you are writing down prejudices about a region, a religion or an age, go back to the calls. Describe situations and not kinds of people. “Somebody whose parent has just fallen” is more precise than “women between 35 and 50”, and it includes the son who does the same.'),
      p('Look at it again every year with five new calls. If they surprise you, change the page.'),
      h2('When do you not need one?'),
      p('If you have twelve customers, you know their names. Talk to them. If you do not have any yet, a persona is a guess, so write “guess” on it and go and [ask people](/blog/market-research-for-small-business-2027). And if everybody buys from you because you are the only shop in the street, look after the shop.'),
      note(
        'My interest in this',
        'I run brand sessions, and the calls above are the part that no one can do for you.'
      ),
    ],
    faqs: [
      {
        q: 'What is the difference between a customer persona and a target audience?',
        a: 'A target audience is a group, such as owners of small clinics in Gujarat. A persona describes one typical buyer within it: what happened to them, what worries them and how they decide. You need the first to choose where to look, and the second to know what to say.',
      },
      {
        q: 'How many customers should I interview?',
        a: 'Ten is a good start. After six or seven, you will often hear the same things again. If you do not, you may be talking to two different groups. A few long conversations are more useful here than a hundred short forms.',
      },
      {
        q: 'Do personas work for companies that sell to companies?',
        a: 'Yes, but several people are involved. Describe the one who has the problem first. Then add what the person who pays and the person who can say no will ask. A purchase manager and a machine operator need very different answers.',
      },
    ],
    takeaways: [
      'Call ten recent customers.',
      'Ask what happened before they started to look.',
      'Use their exact words.',
      'One persona, on the wall.',
      'Keep only lines that change what you do.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'daily-standup-meeting-2027',
    tag: 'Growth',
    title: { before: 'Daily Standup Meeting in 2027: ', em: 'Ten Minutes That Save an Afternoon' },
    plainTitle: 'Daily Standup Meeting in 2027: Ten Minutes That Save an Afternoon',
    standfirst:
      'Nobody needs to hear that you “worked on the report and will continue working on the report”. They need to hear that you are waiting for them.',
    description:
      'How to run a daily standup meeting in a shop, workshop, office or remote team: what to ask, a sample ten minutes, common mistakes, and when to stop having it.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/standup-board.png',
    related: ['meeting-agenda-format-2027', 'kaizen-examples-2027', 'team-leader-responsibilities-2027'],
    tldr:
      'A daily standup meeting is ten minutes, at the same time each day, for people who depend on one another. Go through the work and not the people: what is due today, what is stuck, and who helps? Solve nothing in the circle that needs more than a minute. Two people stay behind for that. It is not a report to the boss. If nobody has asked for help in two weeks, the meeting is either unnecessary or not safe enough for honesty.',
    body: [
      h2('What is a daily standup for?'),
      p('For finding out in the morning what would otherwise go wrong in the afternoon. The driver learns that order 7 is not packed. The packer learns that tape has run out. The salesperson learns that the customer in Nadiad must be called before eleven. That is the whole purpose.'),
      p('People stand so that it stays short. Anyone who needs a chair takes one.'),
      h2('What do you ask?'),
      table(
        ['The classic questions', 'What often works better'],
        ['What did you do yesterday?', 'What has to leave the building today?'],
        ['What will you do today?', 'What is stuck, and since when?'],
        ['Is anything in your way?', 'Who needs something from someone here?']
      ),
      p('The classic questions go round the circle person by person. After a month, everyone is preparing their own sentence and nobody is listening. If you go through the work instead, from the most urgent job down, only those speak who have something to do with it.'),
      h2('What do ten minutes look like?'),
      p('An imagined catering kitchen, at 8:05.'),
      ol(
        'Two minutes: the board. Three deliveries today. First one at 11:30, 60 lunches, two without nuts.',
        'Four minutes: what is stuck? The second van is at the garage. Farhan will ask his cousin. If there is no answer by 9:00, Leena rents one.',
        'Two minutes: who needs help? Cutting vegetables needs one more pair of hands until ten. Joe goes.',
        'One minute: something everyone has to know. The gas is changed at two.',
        'Finished at 8:14.'
      ),
      p('Notice the van. There is a name, a time and a second plan. Without these, “the van is at the garage” is only news.'),
      sheet(
        'standup-board',
        'Standup board with columns for due today, stuck since, who helps, by when, and done',
        'A blank board made for this article. Draw it on a wall. The column “stuck since” should make you a little uncomfortable.'
      ),
      h2('Who should be there?'),
      p('People whose work touches today. Between three and about ten. If you have twenty, hold two, and let one person from each talk to the other. The boss may come, and stands in the circle like everyone else. If everybody looks at the boss while speaking, the boss should go and look at the board, or stay away on some days.'),
      h2('What do you do with long discussions?'),
      p('Agree on a sentence that anyone may say: “Let us take that afterwards.” The two who need it stay, and the others go to work. Whoever leads the meeting has only this job: to keep it moving and to repeat who does what. Let a different person lead each week.'),
      h2('How do you do it with a remote team?'),
      p('If you all work in similar hours, a ten-minute video call is fine. If not, write. Each person posts three lines by ten o’clock in their own time: due today, stuck, need from whom. Then someone has to read them and react within an hour. If no one reacts, people stop writing, and they are right.'),
      h2('What usually goes wrong?'),
      ul(
        'It begins at 9:00, and people arrive at 9:08. Begin with those who are there.',
        'It becomes a report. People justify themselves.',
        'It lasts for 35 minutes. Then it is a meeting without chairs.',
        'The same thing is stuck every day, and nobody says so. Take it out, and give it an owner and an hour.',
        'Somebody is told off in front of the others. The next day, everything is “fine”.'
      ),
      h2('How do you introduce it?'),
      p('Try it for two weeks, with an end date. Explain why: “On Tuesday three people drove to the same customer.” At the end, ask what it has saved, and whether to go on. A meeting with an end date meets much less resistance than one that has been announced for all time.'),
      h2('When should you not have one?'),
      p('When people work on separate things and do not need one another during the day. When the board tells everyone what they need to know. When a quick call already does it, in a team of two. And cancel it at once if you notice that you only hold it to see who is on time. For that, there are more honest ways.'),
    ],
    faqs: [
      {
        q: 'How long should a daily standup be?',
        a: 'Ten minutes, and fifteen at most. If it regularly takes longer, there are too many people, or you are solving problems in the circle. Name the two who have to solve it, let them stay behind, and send the others off.',
      },
      {
        q: 'What are the three questions in a standup meeting?',
        a: 'The well-known ones are what I did yesterday, what I will do today, and what is in my way. Many teams do better with questions about the work: what is due today, what is stuck, and who needs help from whom?',
      },
      {
        q: 'Do standups work outside software teams?',
        a: 'Yes, and they existed there long before. Kitchens, hospital wards, building sites and shops have always had short talks at the start of a shift. They are most useful when the plan changes daily and people depend on one another.',
      },
    ],
    takeaways: [
      'Go through the work, not the people.',
      'Ask what is stuck and since when.',
      'Name, time and a second plan.',
      'Longer talks happen afterwards, between two people.',
      'Try it for two weeks with an end date.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'cash-flow-forecast-2027',
    tag: 'Growth',
    title: { before: 'Cash Flow Forecast for 2027: ', em: 'See the Bad Week While You Can Still Move It' },
    plainTitle: 'Cash Flow Forecast for 2027: See the Bad Week While You Can Still Move It',
    standfirst:
      'A cash problem that you see four weeks ahead is a phone call. The same problem on the morning of the salaries is an emergency.',
    description:
      'How to make a cash flow forecast for a small business in one sheet: 13 weeks, a worked example, how to guess when customers pay, and what to do in a bad week.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/cash-forecast-sheet.png',
    related: ['working-capital-cycle-2027', 'how-to-ask-a-client-for-payment-2027', 'petty-cash-book-format-2027'],
    tldr:
      'A cash flow forecast shows, week by week, how much money will be in the bank. Start with today’s balance, add what will really arrive that week, subtract what has to be paid, and carry the result over to the next week. Do it for 13 weeks. Enter customers’ payments when they usually pay and not when they should. Look for the lowest week. Then move something: collect earlier, pay later by agreement, or delay a purchase. Update it every Monday.',
    body: [
      h2('What is a cash flow forecast?'),
      p('A calendar of money. It does not show profit. It shows whether the account will be full enough on the day when somebody wants to be paid. A profitable company can have an empty account in the third week of the month, and it is the third week that hurts.'),
      h2('What does it look like?'),
      p('An imagined small printing company. All figures in rupees.'),
      table(
        ['', 'Week 1', 'Week 2', 'Week 3', 'Week 4'],
        ['Balance at the start', '1,20,000', '90,000', '20,000', '−30,000'],
        ['Money in', '80,000', '60,000', '50,000', '2,10,000'],
        ['Money out', '1,10,000', '1,30,000', '1,00,000', '60,000'],
        ['Balance at the end', '90,000', '20,000', '−30,000', '1,20,000']
      ),
      p('At the end of the month, there is as much money as at the beginning. A monthly report would say that everything is fine. The weekly one says that in week three somebody will not be paid. This is why you do it by week.'),
      sheet(
        'cash-forecast-sheet',
        'Cash forecast sheet for four weeks with opening balance, money in, fixed payments, suppliers, tax, closing balance and what really happened',
        'A blank sheet made for this article. Copy it three times for a quarter, or put the same rows in a spreadsheet.'
      ),
      h2('How do you make one?'),
      ol(
        'Write down today’s real bank balance.',
        'Enter all fixed payments with their dates: salaries, rent, loan, insurance, software.',
        'Enter the tax dates. Ask your accountant for a list for the year.',
        'Enter supplier bills in the week in which you will pay them.',
        'Enter each open customer invoice in the week in which you expect the money.',
        'Add small everyday costs as one amount for each week.',
        'Calculate each week, and carry the balance forward.',
        'Mark the lowest week.'
      ),
      p('Use the total that moves through the bank, so include GST in these figures. Remember that the GST you collect will leave again.'),
      h2('How do you guess when customers will pay?'),
      p('From their behaviour. If a customer has 30 days and has paid the last four invoices after 47, enter 47. If you have no history, take the due date plus two weeks. Leave out money from orders you have not received yet. If you like, show hoped-for orders on a separate line below, and do not add them.'),
      h2('What do you do about a bad week?'),
      table(
        ['Action', 'Best done', 'In the example'],
        ['Ask a large customer to pay part of it earlier', 'Three weeks before', '₹40,000 from week 4 to week 3'],
        ['Take an advance on new orders', 'Always', 'Half of the paper cost'],
        ['Agree with a supplier on a later date', 'Before the bill is due', '₹35,000 moves to week 4'],
        ['Delay a purchase', 'Before you order', 'The new cutter waits a month'],
        ['Use an overdraft that you arranged in good times', 'Months before', 'As a last step']
      ),
      p('Any one of the first three solves this example, or nearly does. Moving ₹40,000 turns −₹30,000 into ₹10,000. But they only work if you call before the day. People help those who tell them early. Do not delay salaries or taxes in order to balance a sheet.'),
      h2('How often should you update it?'),
      p('Each Monday, for twenty minutes. Put in the real balance, note what was different last week, and add a new week at the end. The difference is the interesting part. If money arrives a week later than you thought each time, move all your guesses by a week.'),
      h2('Why 13 weeks?'),
      p('It is a quarter. It is far enough ahead to include a tax payment, a festival and a bad month, and near enough that you know most of the bills. For a loan or a large investment, you need a year or more, by month. Do that with your accountant.'),
      h2('What do people forget?'),
      ul(
        'Yearly payments, such as insurance, licences and bonuses.',
        'Months with five salary weeks, if you pay by the week.',
        'The owner’s own withdrawals. They are often the largest irregular item.',
        'Money held back by a customer until the work is accepted.',
        'Growth. A large new order takes money out for weeks before it brings any in. The [working capital cycle](/blog/working-capital-cycle-2027) shows how much.'
      ),
      h2('When is it not enough?'),
      p('If the balance is negative in nearly every week, the timing is not the problem. The business spends more than it earns. Look at prices, costs and [the break even point](/blog/break-even-point-formula-2027). And if you already cannot pay what is due, talk to your accountant and the bank today. The sheet can wait until tomorrow.'),
    ],
    faqs: [
      {
        q: 'What is the formula for a cash flow forecast?',
        a: 'Opening balance plus money in minus money out gives the closing balance. The closing balance of one week is the opening balance of the next. The arithmetic is simple. The work lies in putting every amount in the right week.',
      },
      {
        q: 'What is the difference between a cash flow forecast and a budget?',
        a: 'A budget says what you plan to earn and spend, usually for a year. A forecast says when money will actually arrive and leave, usually by week. You can stay within your budget all year and still be unable to pay salaries in March.',
      },
      {
        q: 'Can I make a cash flow forecast in Excel?',
        a: 'Yes, and for most small companies it is enough. Put weeks across the top, and each kind of payment in a row. Keep one column for what really happened. Some accounting software can draw it from your invoices, but check the payment dates it assumes.',
      },
    ],
    takeaways: [
      'By week and not by month.',
      'Enter when customers really pay.',
      'Find the lowest week and move something.',
      'Call before the day, not on it.',
      'Update it every Monday.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'abc-analysis-of-inventory-2027',
    tag: 'Growth',
    title: { before: 'ABC Analysis of Inventory in 2027: ', em: 'Count the Motors, Not the Screws' },
    plainTitle: 'ABC Analysis of Inventory in 2027: Count the Motors, Not the Screws',
    standfirst:
      'The store keeper spent the morning counting 4,000 screws. Meanwhile the last motor went out, and nobody wrote it down.',
    description:
      'ABC analysis of inventory explained with a ten-item example: how to work out the groups, what to do differently with A, B and C items, and where it misleads.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/abc-sheet.png',
    related: ['reorder-level-formula-2027', 'dead-stock-2027', 'economic-order-quantity-formula-2027'],
    tldr:
      'ABC analysis of inventory sorts your items by how much money passes through them in a year. Multiply yearly use by unit cost for each item, sort from high to low, and add up the shares. Items that make up roughly the first 80 percent are A, the next 15 percent are B, and the last 5 percent are C. Give A items close attention, and make C items easy. Mark separately any cheap part that would stop your work.',
    body: [
      h2('What is ABC analysis?'),
      p('A way to decide where to be careful. In most stores, a few items hold most of the money, and a large number hold very little. If you treat them all alike, you are too careless with the first and too careful with the last.'),
      h2('How do you calculate it?'),
      ol(
        'List each item with how many you use in a year and what one costs.',
        'Multiply the two. This is the yearly value.',
        'Sort by yearly value, highest first.',
        'Work out the share of the total for each.',
        'Add the shares from the top down.',
        'Draw a line near 80 percent, and another near 95 percent.'
      ),
      h2('What does it look like with ten items?'),
      p('An imagined maker of table fans. The total is ₹10,00,000 a year.'),
      table(
        ['Item', 'Yearly value', 'Added up', 'Group'],
        ['Motors', '₹4,20,000', '42%', 'A'],
        ['Copper wire', '₹2,60,000', '68%', 'A'],
        ['Housings', '₹1,10,000', '79%', 'A'],
        ['Bearings', '₹70,000', '86%', 'B'],
        ['Switches', '₹50,000', '91%', 'B'],
        ['Cable', '₹40,000', '95%', 'B'],
        ['Boxes', '₹25,000', '97.5%', 'C'],
        ['Screws', '₹12,000', '98.7%', 'C'],
        ['Labels', '₹8,000', '99.5%', 'C'],
        ['Tape', '₹5,000', '100%', 'C']
      ),
      p('Three of ten items carry 79 percent of the money. The limits of 80 and 95 are a habit and not a law. Draw the lines where there is a clear step in your own list.'),
      sheet(
        'abc-sheet',
        'ABC analysis sheet with item, yearly use, unit cost, yearly value, share, added up, group and a mark for parts that stop the work',
        'A blank sheet made for this article. The last column rescues the cheap part that everything depends on.'
      ),
      h2('What do you do differently for each group?'),
      table(
        ['', 'A', 'B', 'C'],
        ['Count', 'Every week or month', 'Every three months', 'Once a year, or by eye'],
        ['Order', 'Small amounts, often', 'By reorder level', 'A lot at once'],
        ['Safety stock', 'Low, with a reliable supplier', 'Medium', 'Generous'],
        ['Storage', 'Locked, signed out', 'Normal shelf', 'Open box, take what you need'],
        ['Buying', 'Compare, negotiate, two suppliers', 'Compare once a year', 'One supplier, no fuss']
      ),
      p('The gain is in both directions. You save money on A, and you save time on C. If you ask for a signature for a roll of tape, the signature costs more than the tape.'),
      h2('Where does ABC mislead you?'),
      ul(
        'A cheap item may stop everything. Without labels, the fans cannot be shipped. Mark such items as critical, and keep plenty, whatever the group.',
        'Things with a short life need attention because of their date and not because of their value.',
        'New items have no history. Put them in B until you know.',
        'An item that has not moved for a year has a yearly value of zero. It falls to the bottom and hides there. That is [dead stock](/blog/dead-stock-2027).',
        'Seasonal goods can be A in April and C in December.'
      ),
      h2('How do you do it in Excel?'),
      p('Put yearly use in B, unit cost in C, and in D the value: =B2*C2. Sort by D, largest first. In E, the added share is =SUM(D$2:D2)/SUM(D$2:D$11), copied down. In F, the group is =IF(E2<=0.8,"A",IF(E2<=0.95,"B","C")). With the ten items above, you get the groups in the table. Change D$11 to your own last row.'),
      p('One warning: with this formula, an item that crosses the 80 percent line falls into B, however large it is. If your first item alone is 85 percent, it would be called B. Look at the list with your own eyes before you print labels.'),
      h2('Can you use the idea for other things?'),
      p('Yes. Sort customers by yearly profit, and look at how much time you give to each group. Sort complaints by cause. Sort your own tasks. The surprise is usually the same: much of the effort goes into the part that matters least, because it is loud or easy to do.'),
      p('With customers, be careful. A small one may be growing, and nobody should feel like a C.'),
      h2('How often should you repeat it?'),
      p('Once a year, and after a big change in the range. More often makes people move labels without any result. Between the reviews, watch for items that jump: a sudden large order can turn a B into an A within a month.'),
      h2('When is it not worth it?'),
      p('If you have twenty items, you know which ones matter. If you make each job to order, plan the material job by job. And if stock figures are wrong, count first. After that, set a [reorder level](/blog/reorder-level-formula-2027) for the A and B items, and you will have most of the benefit.'),
    ],
    faqs: [
      {
        q: 'What do A, B and C mean in ABC analysis?',
        a: 'They are groups by yearly value, which is use multiplied by cost. A items are few and hold most of the money. C items are many and hold little. B is in between. The letters say how much attention an item deserves and nothing about its quality.',
      },
      {
        q: 'Why are the limits 80, 15 and 5 percent?',
        a: 'They come from the observation that a small part of the items often makes up most of the value. They are a common starting point. Many companies use 70, 20 and 10. Choose limits that give you a short list of A items you can really look after.',
      },
      {
        q: 'What is the difference between ABC and VED analysis?',
        a: 'ABC looks at money. VED looks at how badly you need an item: vital, essential or desirable. Used together, they show you the cheap but vital part that ABC alone would put in the last group. Hospitals and maintenance stores often use both.',
      },
    ],
    takeaways: [
      'Yearly use × unit cost, sorted from the top.',
      'Look after A, and simplify C.',
      'Mark cheap parts that stop the work.',
      'Look out for items that never moved.',
      'Once a year is enough.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'packaging-design-ideas-2027',
    tag: 'Brand',
    title: { before: 'Packaging Design Ideas for 2027: ', em: 'Twelve That Do a Job on the Shelf' },
    plainTitle: 'Packaging Design Ideas for 2027: Twelve That Do a Job on the Shelf',
    standfirst:
      'Your packet has about three seconds, bad light, and a neighbour on each side. It does not need more gold. It needs one clear thing to say.',
    description:
      'Twelve packaging design ideas for small brands, what to put on the front and back, how to test a pack on a real shelf, and what to check before you print.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/pack-brief.png',
    related: ['unique-selling-proposition-2027', 'product-catalogue-design-2027', 'visual-merchandising-2027'],
    tldr:
      'Good packaging design ideas solve a problem for the buyer: find it, understand it, trust it, open it, store it, use it again. Put three things on the front: what it is, why this one, and how much is inside. Test a paper version on a real shelf from two metres away before you print. Check the legal labelling rules for your product first, because they take up space. Spend on easy opening before you spend on foil.',
    body: [
      h2('What does a pack have to do?'),
      table(
        ['Moment', 'The buyer’s question'],
        ['On the shelf, or as a tiny picture on a phone', 'What is it? Is it for me?'],
        ['In the hand', 'Can I trust it? How much is in it?'],
        ['At home', 'How do I open it?'],
        ['In the kitchen or bathroom', 'Does it close again? Does it stand up?'],
        ['When it is empty', 'What was it called? Where do I get another one?'],
        ['In the bin', 'Which bin?']
      ),
      p('Most designs are judged only for the first moment, on a large screen, by people who already know the product.'),
      h2('Which ideas are worth trying?'),
      p('These are ideas and not reports about particular brands.'),
      ol(
        'A window, or an honest photograph at real size, so that people can see what they get.',
        'The use as the headline: “For dal that has to be ready in 20 minutes.”',
        'One strong colour for each variety, so that regular buyers can find theirs without reading.',
        'Large type for the word people look for. Is it “Filter Coffee”, or your brand name?',
        'A scale on the side that shows how much is left.',
        'A small line at the opening: “Tear here”, and it really tears there.',
        'The date made or ground, large, if freshness is your strength.',
        'Three pictures on the back that show how to use it, without words.',
        'A carton that turns into a display on the shop counter.',
        'A shape that stacks and does not fall over. Shopkeepers decide where you stand.',
        'A sentence under the lid that is only seen by those who bought it.',
        'A refill in plain paper, for people who already have the jar.'
      ),
      p('Choose one or two. A pack with twelve ideas has none.'),
      h2('What belongs on the front?'),
      p('What it is, why this one, how much. Everything else goes to the side or back. If you are proud of seven benefits, ask ten customers which one made them buy, and put that one on the front. The article on the [unique selling proposition](/blog/unique-selling-proposition-2027) shows how to find it.'),
      p('Do not claim what you cannot prove. Words such as “natural”, “chemical free” or “clinically tested” are looked at closely by regulators and competitors. Green leaves on a plastic bag also say something.'),
      sheet(
        'pack-brief',
        'Packaging brief with where it is sold, the three things on the front, legal text, opening, storage, cost per pack and test results',
        'A blank brief made for this article. Fill in the legal text before the designer begins and not afterwards.'
      ),
      h2('How do you test a design?'),
      ol(
        'Print it at real size on ordinary paper, and wrap it round the product.',
        'Put it on a real shelf in a friendly shop, between its neighbours.',
        'Stand two metres away. What do you see first?',
        'Ask five people to find “coffee for a filter”. Count the seconds.',
        'Make a photo as small as a thumbnail. Can you still read what it is?',
        'Give a full pack to an older person, and watch them open it. Say nothing.',
        'Send one by courier and look at it when it arrives.'
      ),
      p('Do not ask, “Which one do you like?” People then become art critics. Ask what is inside and what it costs. If they guess a price far below yours, the pack is telling them something.'),
      h2('What should you check before you print?'),
      ul(
        'The legal text. In India, packed goods need details such as net quantity, maximum retail price, maker and date, and food has its own labelling rules. Ask a specialist, or the authority for your product.',
        'The barcode. Scan it from a printed sample.',
        'Spelling in every language, by somebody who reads that language daily.',
        'Colours on the real material, not on the screen.',
        'Whether the ink survives a fridge, sweat and sunlight.',
        'The smallest order. 20,000 sleeves with an old address are [dead stock](/blog/dead-stock-2027).'
      ),
      h2('How much should you spend?'),
      p('Work it out for each unit. If a box costs ₹9 more and you sell at a profit of ₹30, it takes almost a third of your profit. Does it bring more sales, a higher price or fewer returns? If not, a good label on a standard jar is the better idea. Many excellent small brands began in exactly that way.'),
      h2('When should you change the packaging?'),
      p('When people cannot find it, open it or understand it. When it breaks on the way. When the product has changed. Not because you are tired of it, since you see it every day and your customers do not. If you do change it, keep the one thing that people recognise, such as the colour or the shape, and tell the shops beforehand.'),
      h2('When is packaging not the problem?'),
      p('If people buy once and never again, look at what is inside. If the shop puts you on the lowest shelf, talk to the shop. And if you sell to factories in 25 kilogram sacks, a clear label that can be read by torchlight is better than any design.'),
      note(
        'My interest in this',
        'Distk.in, which I founded, does brand identity work. A paper mock-up and an hour in a shop cost you nothing and should come before any designer.'
      ),
    ],
    faqs: [
      {
        q: 'What makes good packaging design?',
        a: 'A buyer sees within seconds what it is, whom it is for and how much is inside. It protects the product, opens easily, and carries the legal details correctly. Beauty helps when these are in order. It cannot replace them.',
      },
      {
        q: 'How can I design packaging on a small budget?',
        a: 'Buy a standard jar, box or pouch, and put all your care into one good label. Use one colour for each variety and large type. Print small quantities digitally until the design and the text have settled. You can afford a special shape later.',
      },
      {
        q: 'What must be written on a product pack in India?',
        a: 'It depends on the product. Packed goods generally need details such as the maker, net quantity, retail price and date, and food, cosmetics and medicines have further rules. These change, so check the present requirements with the authority or a labelling specialist before you print.',
      },
    ],
    takeaways: [
      'Three things on the front, and no more.',
      'Test a paper version on a real shelf.',
      'Make it easy to open before you make it shiny.',
      'Legal text first, design second.',
      'When you change it, keep what people recognise.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'business-proposal-format-2027',
    tag: 'Sales',
    title: { before: 'Business Proposal Format for 2027: ', em: 'Two Pages That Can Be Approved' },
    plainTitle: 'Business Proposal Format for 2027: Two Pages That Can Be Approved',
    standfirst:
      'You spent four days on 32 pages. The client scrolled to the price, then up a little, then closed it. Write for that journey.',
    description:
      'A business proposal format in eight short parts, with an example opening, how to offer three options, what to leave out, and how to follow up without begging.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/proposal-plan.png',
    related: ['how-to-write-a-quotation-2027', 'sales-presentation-2027'],
    tldr:
      'A business proposal format that works has eight short parts: the client’s situation in their own words, the result they want, what you will do, what you will not do, time, price with options, proof, and how to say yes. Keep it to two or three pages and put details in an appendix. Agree on the main points in a conversation before you write it. A proposal should confirm a decision. It rarely creates one.',
    body: [
      h2('How is a proposal different from a quotation?'),
      p('A [quotation](/blog/how-to-write-a-quotation-2027) answers “How much for this?” The client knows what they want. A proposal answers “What should we do, and why with you?” Use it when the problem is clear but the way is not. If the client only asked for a price, send the price.'),
      h2('What is the format?'),
      table(
        ['Part', 'Content', 'Length'],
        ['1. Your situation', 'What they told you, in their words', '4 to 6 lines'],
        ['2. What you want instead', 'The result, and how you will both know', '3 lines'],
        ['3. What we will do', 'Steps, in the order they will see them', 'Half a page'],
        ['4. What is not included', 'And what we need from you', '5 lines'],
        ['5. Time', 'Start, main dates, end', 'Small table'],
        ['6. Price', 'Two or three options, payment dates', 'Small table'],
        ['7. Why us', 'One similar job, one person to call', '5 lines'],
        ['8. How to say yes', 'One action, and valid until when', '2 lines']
      ),
      p('Nothing about your founding year. If they want your history, attach the [company profile](/blog/company-profile-format-2027).'),
      h2('What does a good opening look like?'),
      note(
        'An imagined example, from a trainer to a chain of opticians',
        'You have six shops. In three of them, about half the visitors who have an eye test also buy glasses. In the other three it is one in four, with the same prices and the same products. You think that it lies in the talk after the test, and after two mornings in your Baroda shop, we think so too. By June, you want all six shops to be close to the better three.'
      ),
      p('The client reads this and thinks: they understood. Everything after it is easier to believe. If you cannot write this paragraph, you need another conversation and not a better template.'),
      sheet(
        'proposal-plan',
        'Proposal plan with boxes for their situation, result wanted, steps, not included, time, options, proof and how to say yes',
        'A blank plan made for this article. Fill it in with the client on the phone, and you will hardly have to write the proposal.'
      ),
      h2('How do you offer options?'),
      p('Two or three, which differ in scope and not in quality.'),
      table(
        ['', 'Start', 'Main', 'Full'],
        ['What', 'One shop, one month', 'Three shops, three months', 'All six, with managers trained to go on'],
        ['Good if', 'You want to test it first', 'You want the gap closed by June', 'You want to do it yourselves next year'],
        ['You have at the end', 'A figure for one shop', 'Three shops measured', 'A method, and people who can use it']
      ),
      p('Say which one you would choose, and why. Do not build a silly option in order to make another look good. Clients notice.'),
      h2('What should you do before you write?'),
      ol(
        'Find out who decides, and who else will read it.',
        'Ask about the budget: “Are we talking about fifty thousand or five lakh?”',
        'Ask what happens if they do nothing. If the answer is “nothing much”, stop here.',
        'Tell them the main points aloud, with the price. Watch the reaction.',
        'Arrange a date to go through it together, before you send it.'
      ),
      p('After the fourth step, there should be no surprises in the document. The price that shocks people is the one they read alone at night on page 27.'),
      h2('What should you leave out?'),
      ul(
        'Praise for the client: “your esteemed organisation”.',
        'Pages about your method, with circles and arrows.',
        'Your ideas in full detail, if the work is the idea. Describe the result and the steps.',
        'Promises about results that depend on them.',
        'Copied parts in which another client’s name still appears. Search for it. Everybody has done it once.'
      ),
      h2('How do you follow up?'),
      p('On the date you agreed on, by phone. “Which part would you change?” is a better question than “Did you have time to read it?” If they are waiting for someone, ask what that person will want to know, and offer half a page on it. After two unanswered attempts, write: “I assume this is not the right moment. I will close it on Friday. Tell me if I am wrong.” It is polite, and it often brings an answer.'),
      h2('Should you use AI to write it?'),
      p('For shortening, correcting and checking whether something is unclear, yes. Do not let it write part one. It was not in the shop. And do not paste a client’s confidential figures into a tool that your company has not approved.'),
      h2('When should you not write a proposal?'),
      p('When they say “Just send something” and will not give you half an hour. When you are the third quote for a decision that has been made. When the job is small: a clear email with a price and a date is enough. And when the honest advice is that they do not need you. Write that. It takes four lines, and they will remember it.'),
      note(
        'My interest in this',
        'I sell training and advisory work, so I am on the sending side of proposals. Use the same rules to judge one from me.'
      ),
    ],
    faqs: [
      {
        q: 'How long should a business proposal be?',
        a: 'Two or three pages for most small and mid-sized jobs, with details in an appendix. Public tenders have their own rules, and there you follow the format exactly. In all other cases, remember that someone has to explain it to a colleague in five minutes.',
      },
      {
        q: 'What are the main parts of a business proposal?',
        a: 'The client’s situation, the result they want, what you will do, what is not included, the time, the price, proof, and how to accept. The first part matters most, because it shows whether you listened.',
      },
      {
        q: 'Should the price be at the end of the proposal?',
        a: 'Put it where it is easy to find, after they know what they get. Most people jump to it anyway. If you have said the figure aloud beforehand, its place matters little, because it confirms something they already know.',
      },
    ],
    takeaways: [
      'Agree in conversation first, and write afterwards.',
      'Begin with their situation in their words.',
      'Say what is not included.',
      'Offer options that differ in scope.',
      'Set the date for the talk before you send it.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'market-research-for-small-business-2027',
    tag: 'Growth',
    title: { before: 'Market Research for a Small Business in 2027: ', em: 'Seven Days, No Agency' },
    plainTitle: 'Market Research for a Small Business in 2027: Seven Days, No Agency',
    standfirst:
      '“Would you buy this?” “Of course!” said all forty friends. The shop opened in March. In June, three of them had been in.',
    description:
      'Market research for a small business in seven days: what to count, whom to ask, questions that get honest answers, how to test with real money and when to stop.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/research-week-plan.png',
    related: ['customer-persona-2027', 'how-to-find-product-market-fit-2026'],
    tldr:
      'Market research for a small business means answering three questions before you spend much: do enough people have this problem, what do they do about it now, and will they pay? You can do it in a week. Watch and count for two days, talk to ten people about what they did last time, look at how others sell, and then test with a real offer. Never ask “Would you buy this?” Ask what they bought last month, and what it cost.',
    body: [
      h2('What do you need to find out?'),
      p('Begin with the decision and not with the research. “Do we open a second branch in Anand?” “Do we sell the pickles in small jars?” Then write down what would make you say yes, and what would make you say no. If no result could make you say no, save yourself the week.'),
      h2('What does the week look like?'),
      table(
        ['Day', 'What you do', 'What you have in the evening'],
        ['1', 'Write the decision, and the three things you are least sure of', 'One page'],
        ['2', 'Stand there and count: people, cars, bags, queues', 'Numbers by hour'],
        ['3', 'Look at public figures and search demand', 'A rough size'],
        ['4', 'Visit or call six businesses that sell something similar', 'Prices, gaps, complaints'],
        ['5', 'Talk to five possible buyers', 'Their words'],
        ['6', 'Talk to five more', 'Patterns'],
        ['7', 'Offer it to real people for real money', 'Yes or no']
      ),
      sheet(
        'research-week-plan',
        'Seven day market research plan with the decision, the three uncertain things, counts, competitors, ten conversations and the money test',
        'A blank plan made for this article. Write “We stop if” on the first day, before you have fallen in love with the idea.'
      ),
      h2('How do you ask so that people do not lie politely?'),
      p('They want to be kind to you. So ask about the past, not about the future, and not about your idea.'),
      table(
        ['Do not ask', 'Ask'],
        ['“Would you buy healthy snacks?”', '“What did you eat at four yesterday? Where did you get it?”'],
        ['“Is this a good idea?”', '“How do you do it now? What annoys you about it?”'],
        ['“How much would you pay?”', '“What did you pay last time?”'],
        ['“Would you use an app?”', '“Which app did you last delete, and why?”']
      ),
      p('If somebody says, “That is a real problem”, ask, “What have you tried?” If the answer is nothing, it is not a very big problem.'),
      h2('Where do you find free information?'),
      ul(
        'Government statistics on population, households and industry for your district or country.',
        'Trade associations and chambers of commerce.',
        'Online reviews of similar businesses. Read the three-star ones, because they are the most precise.',
        'Search tools that show how often people look for something, and when in the year.',
        'Suppliers. They know who buys how much, and what is coming back.',
        'Your own old enquiries, including those to which you said no.'
      ),
      p('Write the source and the year beside each number. A figure from 2011 with no source looks exactly like a good one once it is on a slide.'),
      h2('How do you look at competitors fairly?'),
      p('Buy something, as an ordinary customer. How long did it take, what was good, what would you complain about? Look at who is waiting there. Talk to them openly if you talk to them. Do not pretend to be a large customer in order to get secret prices. You would not like it either, and the trade is small.'),
      h2('How do you test with real money?'),
      ol(
        'Take orders before you produce, and say honestly when you will deliver.',
        'Rent a stall for two Saturdays.',
        'Put one product on the counter of a shop that belongs to a friend.',
        'Make a simple page with a price and a button, and tell people clearly that it is not ready yet when they press it.',
        'Offer ten people the service by hand.'
      ),
      p('Imagine that you spoke to ten people. Eight said “lovely”, and one paid. The one who paid is your result. Find out everything about them.'),
      h2('Can AI do the research?'),
      p('It can suggest questions, summarise reviews and list what you forgot. It cannot stand in Anand at five in the afternoon. It may also invent figures, so follow each number back to its source. And if you ask it to play a customer, it will be as polite as your friends.'),
      h2('How do you decide at the end?'),
      p('Go back to the page from day one. What did you write under “We stop if”? Read it aloud. If the answer is unclear, choose the smallest next step that would make it clearer, and give it a date. Do not do a second week of the same.'),
      h2('When do you not need research?'),
      p('When trying it costs less than asking. A new flavour in one pot can be tested by Friday. When customers are already asking you for it, with money in their hand. And when you need figures for a large loan or a factory, a week is too little. Then pay for a professional study, and use the week to write them a good brief.'),
    ],
    faqs: [
      {
        q: 'How do I do market research with no money?',
        a: 'Count people at the place, read reviews of similar businesses, use public statistics, and talk to ten possible buyers about what they did last time. Then make a small real offer. It costs you a week and shoes, and it will tell you more than an online form filled in by friends.',
      },
      {
        q: 'How many people should I ask?',
        a: 'About ten long conversations show you what matters to people. They do not show you how many people there are. For that you need counts, public figures or a sales test. Go on until you hear the same things again.',
      },
      {
        q: 'Are online surveys useful?',
        a: 'They are good for counting something you already understand, among people who really are possible buyers. They are bad for finding out what you do not know, and for predicting what people will buy. Talk first. Use a survey later, if at all.',
      },
    ],
    takeaways: [
      'Write “We stop if” on day one.',
      'Ask about last time, not about next time.',
      'Go there and count.',
      'Test with money, however little.',
      'The one who paid is your result.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'okr-examples-2027',
    tag: 'Growth',
    title: { before: 'OKR Examples for 2027: ', em: 'Goals for a Team of Fifteen' },
    plainTitle: 'OKR Examples for 2027: Goals for a Team of Fifteen',
    standfirst:
      '“Increase sales” has been on the wall since 2019. It is still true, and nobody knows what to do about it on Wednesday.',
    description:
      'OKR examples for small companies in sales, service, production, hiring and brand, how to write one in an hour, how to score it, and the mistakes to avoid.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/okr-sheet.png',
    related: ['sales-kpis-for-small-teams-2027', 'daily-standup-meeting-2027', 'gantt-chart-example-2027'],
    tldr:
      'An OKR is one objective, written in plain words, with two to four key results that show with numbers whether you got there. For example: “Customers in the west zone trust our dates.” Key results: deliveries on the promised day from 70 to 90 percent, and calls asking “Where is it?” from 40 a week to 10. Choose one or two for the whole company for a quarter, look at them each week, and keep them away from salaries.',
    body: [
      h2('What is an OKR?'),
      p('OKR stands for objective and key results. The objective says where you want to be, in words that a new employee understands. The key results say how you would notice that you are there. The things you do to get there are tasks. They belong on another list.'),
      table(
        ['', 'Question', 'Example (imagined)'],
        ['Objective', 'What will be different?', '“Customers in the west zone trust our dates”'],
        ['Key result', 'How will we see it?', '“On time: from 70 to 90 percent by 31 March”'],
        ['Task', 'What do we do?', '“Move Friday loading to 4 pm”']
      ),
      p('The commonest mistake is to write tasks as key results. “Launch the new website” can be done by Friday and change nothing.'),
      h2('What are good OKR examples?'),
      p('All imagined, for a company of about fifteen people and one quarter.'),
      table(
        ['Area', 'Objective', 'Key results'],
        ['Sales', 'We stop losing people after the quotation', 'Quotes followed up within 3 days: 40 to 95 percent. Orders from quotes: 20 to 28 percent'],
        ['Service', 'A repair is done at the first visit', 'Second visits: 30 to 12 percent. Parts missing on site: 9 a week to 2'],
        ['Production', 'Less goes into the scrap bin', 'Scrap: 6 to 3 percent. Returns for finish: 14 a month to 5'],
        ['Hiring', 'New people stay', 'Left within 90 days: 4 to 1. All new people have a helper on day one'],
        ['Money', 'We are paid for what we did', 'Average days to payment: 62 to 45. Invoice on the day of delivery: 50 to 100 percent'],
        ['Brand', 'The right people call us', 'Enquiries we can serve: 45 to 65 percent. Referrals: 2 a month to 5'],
        ['Training', 'Everybody can explain the main product', 'Pass a two-minute explanation: 5 to 14 people']
      ),
      p('Each key result has a starting number. If you do not know where you are today, your first job is to measure it for two weeks. Do not guess, or you will celebrate a victory over a number you made up.'),
      h2('How do you write one in an hour?'),
      ol(
        'Ask five people: “What, if it were better by March, would make most other things easier?”',
        'Choose one. Maybe two. The others go on a list called “not now”.',
        'Write it as a sentence without the words optimise, leverage or excellence.',
        'Ask: “How would we notice?” Collect ten signs, and choose two or three that you can count.',
        'Add today’s value and the value you want.',
        'Ask: “How could we reach this number and make things worse?” Add a key result that prevents it.',
        'Write one name beside it.'
      ),
      p('The sixth step matters. A service team that must close calls quickly will close them quickly. So count the customers who call again as well.'),
      sheet(
        'okr-sheet',
        'OKR sheet with one objective, three key results with start, now and target, the owner, and a list of what we do not do now',
        'A blank sheet made for this article. The box “not now” is harder to fill in than the rest, and more useful.'
      ),
      h2('How do you use it each week?'),
      p('Ten minutes. One question for each key result: how sure are we that we will reach it, from 0 to 10? If it was a 7 last week and is a 4 today, talk about that and about nothing else. What are we going to do differently before next Monday? Without this habit, OKRs are a poster with numbers.'),
      h2('How do you score it at the end?'),
      p('Work out how far you came. From 70 to 90 is a distance of 20 points. If you reached 84, that is 14 of 20, or 0.7. For a goal that was meant to be hard, that is good. If everything is at 1.0, the goals were easy. If everything is at 0.2, there were too many, or nobody looked at them. Then ask three things: what did we learn, what do we keep, and what is the next most important thing?'),
      h2('How are OKRs different from KPIs?'),
      p('[KPIs](/blog/sales-kpis-for-small-teams-2027) are like the instruments in a car: speed, fuel, temperature. You always watch them. An OKR is where you are driving this quarter. When a KPI becomes worrying, it can become an OKR. When it is healthy again, it goes back to being an instrument.'),
      h2('Should you tie them to pay?'),
      p('No. As soon as money depends on it, people choose easy goals and defend their numbers. Pay for the job and for results that people control. Use OKRs to talk honestly about what is difficult.'),
      h2('When are OKRs too much?'),
      p('With four people, one sentence on the wall and a talk every Monday do the same job. In a crisis, there is only one goal, and everyone knows it. And if you already have targets, appraisals and a yearly plan that nobody looks at, a fourth system will not help. Take one away first.'),
      note(
        'My interest in this',
        'I train teams on sales and automation, and clear goals make that easier. You need neither software nor a trainer to try one objective for one quarter.'
      ),
    ],
    faqs: [
      {
        q: 'What is an example of an OKR for sales?',
        a: 'Objective: we stop losing people after the quotation. Key results: quotes followed up within three days, from 40 to 95 percent, and orders from quotes, from 20 to 28 percent. The tasks, such as a follow-up list, are written separately.',
      },
      {
        q: 'How many OKRs should a small company have?',
        a: 'One or two objectives for a quarter, with two to four key results each. If each department adds its own, you soon have thirty, and people work on what is loudest. Leaving things out is most of the benefit.',
      },
      {
        q: 'What is the difference between a key result and a task?',
        a: 'You can finish a task and see no change. A key result is the change. “Call all old customers” is a task. “Twelve old customers order again” is a key result. If it begins with a verb such as launch, write or organise, it is probably a task.',
      },
    ],
    takeaways: [
      'One objective in plain words.',
      'Two to four numbers with a start and a target.',
      'Tasks belong on another list.',
      'Ask weekly how sure you are.',
      'Keep them away from pay.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'brand-guidelines-example-2027',
    tag: 'Brand',
    title: { before: 'Brand Guidelines Example for 2027: ', em: 'Two Pages the Sign Painter Can Use' },
    plainTitle: 'Brand Guidelines Example for 2027: Two Pages the Sign Painter Can Use',
    standfirst:
      'The brand book has 84 pages and lives on a drive. The van was painted by a man who had a photo of your visiting card.',
    description:
      'A brand guidelines example for small companies: what fits on two pages, how to write rules for logo, colour, type, photos and tone, and how to get them used.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/brand-rules-sheet.png',
    related: ['how-to-write-a-brand-story-2027', 'packaging-design-ideas-2027', 'brand-architecture-2027'],
    tldr:
      'Brand guidelines for a small company fit on two pages. Page one is for the eyes: logo, smallest size, two or three colours with exact values, one or two typefaces, and good photographs. Page two is for the words: who you talk to, how you sound, words you use and avoid, and three examples. Write them for the people who really use them: the printer, the sign painter and the new employee. Put the files in the same place.',
    body: [
      h2('What are brand guidelines for?'),
      p('So that the van, the invoice and the answer on the phone seem to come from the same company, even though seven people made them. Customers do not notice good guidelines. They notice when something is off, and wonder whether the mail is real.'),
      h2('What goes on the two pages?'),
      table(
        ['Page', 'Part', 'What to write'],
        ['1', 'Logo', 'Which file to use when, smallest size, free space around it'],
        ['1', 'Colours', 'Two or three, with values for screen, print and paint'],
        ['1', 'Type', 'One for headings, one for text, and a free substitute'],
        ['1', 'Photographs', 'Three that are right, and one that is wrong, with the reason'],
        ['2', 'Who we talk to', 'One sentence'],
        ['2', 'How we sound', 'Three words, each with a “but not”'],
        ['2', 'Words', 'Five that we use, five that we avoid'],
        ['2', 'Examples', 'An email, a reply to a complaint, a price']
      ),
      h2('What does an example look like?'),
      note(
        'Imagined, for a repair company for washing machines. Page 2',
        'We talk to people whose machine stopped this morning. We sound calm, but not slow. Clear, but not cold. Friendly, but not chatty. We say: “We will be there on Tuesday between 2 and 4.” We do not say: “Our executive will visit at the earliest.” We say what it costs before we begin. We write “you” and “we”. We do not use capital letters to shout, or more than one exclamation mark a year.'
      ),
      p('A new employee can write a message in the right tone after reading this. No one can do that after reading “We are innovative, passionate and customer-centric”.'),
      h2('How do you write the rules for logo and colour?'),
      ul(
        'Give the smallest size as something you can measure: “Not narrower than 25 mm in print”.',
        'Show the logo on white, on dark and in one colour. The rubber stamp needs it.',
        'Give each colour in HEX for screens, CMYK for print, and the paint maker’s number for the van.',
        'Say how much of each: “Mostly white, some blue, a little orange”.',
        'Check that text can be read on each background, also by older eyes in the sun.',
        'Show the two mistakes that people really make. Usually it is stretching the logo, and putting it on a busy photograph.'
      ),
      sheet(
        'brand-rules-sheet',
        'Brand rules sheet with logo files, colours, type, photographs, who we talk to, how we sound, words we use and where the files are',
        'A blank sheet made for this article. Give it to a printer and ask what is missing. They always know.'
      ),
      h2('What should you leave out?'),
      p('The meaning of the curve in the logo. The history of the typeface. Pictures of mugs you will never print. And every rule for which you cannot give a reason in one line. If you forbid thirty things, people will not read far enough to find the three that matter.'),
      h2('How do you get people to use them?'),
      ol(
        'Put everything in one folder with one short link: the two pages, the logos, templates for a letter, an offer and a slide.',
        'Name the files so that anyone understands them: “logo-for-print.pdf”, “logo-for-phone.png”.',
        'Give one person the job of answering questions within a day.',
        'Make the right way the easiest. People use the wrong logo because they found that one first.',
        'Delete old versions wherever you can.',
        'Go round once a year with a phone, and take pictures of the sign, the van, the invoice and the uniform. Put them side by side.'
      ),
      h2('Can AI follow your guidelines?'),
      p('Page two helps a great deal, because you can give it to the tool along with the request: “Write in this tone. Here are three examples.” The examples do more than the adjectives. A person still reads the result. For pictures, be careful with your logo and with people who do not exist: customers may take them for your team.'),
      h2('When do you need more than two pages?'),
      p('When many outside firms work for you, when you have several brands or languages, or when franchisees build shops under your name. Then a designer should write a longer version. Keep the two pages in front of it, since that is what people will read.'),
      h2('When is it too early?'),
      p('Before you know what you want to stand for. Guidelines keep things the same, and it would be a pity to keep the wrong thing. First work on your [position](/blog/brand-positioning-2027). And if you have just opened a shop on your own, use one logo file, two colours and one typeface everywhere. You have your guidelines already. You only have not written them down.'),
      note(
        'My interest in this',
        'Distk.in, which I founded, does brand identity work, and that can include guidelines. For a small company, the two pages above are something you can write yourself.'
      ),
    ],
    faqs: [
      {
        q: 'What should brand guidelines include?',
        a: 'Logo files with a smallest size, two or three colours with exact values, one or two typefaces, examples of photographs, whom you talk to, how you sound, and a few sample texts. Add where the files are and whom to ask.',
      },
      {
        q: 'What is the difference between brand guidelines and a style guide?',
        a: 'People use the words loosely. A style guide often covers language: spelling, tone, how to write dates and prices. Brand guidelines usually cover the look as well. For a small company, put both in one short document and call it whatever people will remember.',
      },
      {
        q: 'How often should brand guidelines be updated?',
        a: 'When something in them no longer matches what you do, or when the same question comes up three times. Look at them once a year. Keep the date on the page, so that a printer can see whether they have the current version.',
      },
    ],
    takeaways: [
      'Two pages: one for the eyes, one for the words.',
      'Write for the printer and the new employee.',
      'Three tone words, each with a “but not”.',
      'One folder with clearly named files.',
      'Take photographs once a year and compare.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'quality-control-checklist-2027',
    tag: 'Automation',
    title: { before: 'Quality Control Checklist for 2027: ', em: 'Check Less, and Earlier' },
    plainTitle: 'Quality Control Checklist for 2027: Check Less, and Earlier',
    standfirst:
      'There are 42 boxes, and each one is ticked, in the same pen, at the same angle, at ten past six. The customer still got the wrong colour.',
    description:
      'How to write a quality control checklist that people really use: seven to ten points, limits instead of opinions, where to check, an example and a review habit.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/quality-checklist.png',
    related: ['root-cause-analysis-example-2027', 'how-to-write-an-sop-2027', 'poka-yoke-examples-2027'],
    tldr:
      'A useful quality control checklist has seven to ten points, taken from the mistakes that really reached your customers. Each point says what to look at, how to measure it, what is acceptable and what to do if it is not. Check at the place where the mistake is made and not only at the end. Ask people to write a value instead of a tick. Remove points that have found nothing for six months, and add one when a customer finds something new.',
    body: [
      h2('Where do the points come from?'),
      p('From your complaints. Take the last thirty returns, complaints and repairs, and sort them. Usually five or six causes make up most of them. These are your first points. Do not copy a list from the internet. It will check what went wrong somewhere else.'),
      h2('What does a good point look like?'),
      table(
        ['Weak', 'Good'],
        ['Check finish', 'Run your palm over all four edges. Nothing catches'],
        ['Colour OK?', 'Hold sample card B next to it, by the window. No difference at arm’s length'],
        ['Correct size', 'Width 600 mm, plus or minus 2. Write the number'],
        ['Packing proper', 'Shake the box. Nothing moves'],
        ['Documents checked', 'Name on the invoice equals the name on the label']
      ),
      p('Two different people have to reach the same result. If they do not, the point is an opinion. For things that are difficult to measure, hang up two real pieces: this is still good, and this is not.'),
      h2('What does a whole checklist look like?'),
      p('An imagined maker of wooden shelves.'),
      table(
        ['When', 'What', 'Limit', 'If not'],
        ['Before cutting', 'Moisture of the wood', 'Below 12 percent', 'Back to the drying room'],
        ['First piece', 'Width and hole distance', '±1 mm', 'Stop, adjust the machine'],
        ['Every 25th piece', 'Hole distance', '±1 mm', 'Check the last 25'],
        ['After sanding', 'Edges, with the palm', 'Nothing catches', 'Sand again'],
        ['After polish', 'Colour next to the card', 'No difference', 'Ask Meena'],
        ['Packing', 'Count of screws, by weight', '64 to 66 g', 'Open and count'],
        ['Label', 'Order number on box and slip', 'Identical', 'Do not close the box']
      ),
      p('Look at the first three lines. They find the mistake when it costs one piece of wood. A check at the very end finds it when it costs a polished shelf.'),
      sheet(
        'quality-checklist',
        'Quality checklist with when to check, what, how, the limit, the value found, what to do if it fails and initials',
        'A blank checklist made for this article. There is a column for a value and none for a tick.'
      ),
      h2('How do you stop people from just ticking?'),
      ol(
        'Ask for a number, a photograph or a sample, and not for a tick.',
        'Keep it short. Ten points are done. Forty are filled in.',
        'Put the list where the work is.',
        'Let the people who use it write it.',
        'Never punish anyone for a “no”. A “no” is the reason why you have the list.',
        'Look at the results each week, with the team. If nobody ever looks, people notice within days.'
      ),
      h2('Do you have to check every piece?'),
      p('It depends on what a mistake would do. If it can hurt someone, check each one, and follow the rules and standards for your product. For the rest, check the first piece after every change, and then a sample. If you find a bad one, go back to the last good one and look at everything in between. For large orders, agree with the customer beforehand on how many are checked and how many may fail.'),
      p('A hundred percent checking by tired eyes is not a hundred percent. People miss things after an hour. Change over regularly, and use light.'),
      h2('What do you do when something fails?'),
      p('Take the piece out, and mark it so that it cannot find its way back. A red box is enough. Repair it or throw it away. Then ask why. If the same point fails for the third time, you do not need a stricter check. You need to [find the cause](/blog/root-cause-analysis-example-2027).'),
      h2('How do you use it in a service business?'),
      p('In the same way. An imagined cleaning company checks: are the bins empty, does the mirror show streaks when you look from the side, are the windows closed, is the key back in the box, has the customer been told about the broken tap? The last one brings the most thanks. Quality in service is often a message.'),
      h2('How often should you change the list?'),
      p('Every three months. Which points found something? Keep them. Which have found nothing for half a year? Take them out or check less often, unless they are about safety. What did customers find that we did not? Add one point for that. The list should stay at ten. If one comes in, one goes out.'),
      h2('When does a checklist not help?'),
      p('When the material is bad, the machine is worn out or the time is too short. Then it only counts the damage. When a job needs judgement from beginning to end, such as a design or a diagnosis, ask a colleague to look at it. And no checklist helps if the person who says “Stop” is told by the boss to send it anyway. This happens once, and after that, nobody says it.'),
    ],
    faqs: [
      {
        q: 'What should a quality control checklist include?',
        a: 'When to check, what, how, the acceptable limit, the value that was found, and what to do if it fails. Add a date and initials. Seven to ten points are enough for most products. Take them from real complaints.',
      },
      {
        q: 'What is the difference between quality control and quality assurance?',
        a: 'Control finds mistakes in what was made. Assurance arranges the work so that fewer are made: training, instructions, suppliers, maintenance. You need both. If control finds the same thing every week, assurance has work to do.',
      },
      {
        q: 'Who should carry out quality checks?',
        a: 'The person who does the work checks it first, because they can correct it at once. For important points, a second person checks before it goes to the customer. Choose someone who may say no without asking the sales department.',
      },
    ],
    takeaways: [
      'Take the points from real complaints.',
      'Write limits and not opinions.',
      'Check early, when a mistake is still cheap.',
      'Ask for a value and not for a tick.',
      'One point in, one point out.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'ai-hallucination-examples-2027',
    tag: 'AI',
    title: { before: 'AI Hallucination Examples for 2027: ', em: 'Two Real Cases and How to Catch Your Own' },
    plainTitle: 'AI Hallucination Examples for 2027: Two Real Cases and How to Catch Your Own',
    standfirst:
      'The machine does not stammer when it is guessing. That is the whole problem.',
    description:
      'AI hallucination examples that ended in court, six kinds you will meet at work, why it happens, and a five-minute check your team can use before sending.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/ai-check-card.png',
    related: ['ai-policy-for-small-teams-2027', 'ai-for-customer-service-2027', 'how-to-write-a-prompt-2027'],
    tldr:
      'An AI hallucination is a statement that sounds right and is false. In 2023, two New York lawyers and their firm were fined 5,000 dollars after filing a brief with court cases that ChatGPT had made up. In 2024, a Canadian airline had to pay a passenger who was misled by its chatbot. At work, look out for invented sources, numbers, names, quotes and rules. Check every fact you would be embarrassed by, at its source, before you send it.',
    body: [
      h2('What is an AI hallucination?'),
      p('A chat tool writes what is likely to come next. Usually, what is likely is also true. Sometimes it is not, and the sentence looks exactly the same. The tool is not lying, because it does not know the difference. It does not blush, and it adds no “I think”.'),
      h2('What happened in the two real cases?'),
      table(
        ['', 'The lawyers', 'The airline'],
        ['When and where', 'New York, June 2023', 'British Columbia, February 2024'],
        ['What the AI did', 'Named court decisions that did not exist', 'Gave a passenger wrong information about bereavement fares'],
        ['What people did', 'Filed them, and stood by them when they were questioned', 'Bought a ticket, trusting the answer'],
        ['What it cost', 'A fine of 5,000 dollars', 'About 650 Canadian dollars in damages, plus interest and fees'],
        ['The lesson', 'Check before you sign', 'Your chatbot speaks for you']
      ),
      p('In the first case, according to the [ABA Journal’s report](https://abajournal.com/web/article/lawyers-who-doubled-down-and-defended-chatgpts-fake-cases-must-pay-5k-judge-says), the judge was troubled above all by the fact that the lawyers went on defending the invented cases. Using the tool was not the main offence. In the second, the [tribunal](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do) did not accept the argument that the airline was not responsible for its chatbot’s words.'),
      h2('Which kinds will you meet at work?'),
      p('These examples are imagined, but the types are common.'),
      table(
        ['Type', 'What it looks like', 'How to catch it'],
        ['Invented source', '“According to a 2022 study by the Institute of …”', 'Open the source. No link, no use'],
        ['Invented number', '“73 percent of buyers …”', 'Ask where it is from, then look there'],
        ['Mixed-up people', 'The right name with someone else’s career', 'Check with the person'],
        ['Invented quotation', 'A fine sentence from someone famous', 'Find the original, or drop it'],
        ['Old or foreign rule', 'A tax rate from another year or country', 'Official site, or your accountant'],
        ['Something added to your text', 'A summary with a promise that you never made', 'Compare it line by line with the original']
      ),
      p('The last type is the one that people overlook. They check answers to questions, but they trust summaries of their own documents.'),
      h2('How do you check in five minutes?'),
      ol(
        'Mark every name, number, date, quotation and rule in the text.',
        'Ask about each: would it be embarrassing or expensive if this were wrong?',
        'Look up those facts at the source, and not in the same chat.',
        'Delete what you cannot find. The text is usually better without it.',
        'Read the whole thing once as the person who will receive it.',
        'Put your own name under it, and mean it.'
      ),
      sheet(
        'ai-check-card',
        'AI check card with each fact in the text, what a mistake would cost, the source where it was checked, and keep, correct or delete',
        'A blank card made for this article. If the third column says “the AI told me”, the fact has not been checked.'
      ),
      p('Do not ask the tool, “Are you sure?” It may apologise and change a correct answer into a wrong one, or insist on a wrong one with fresh details.'),
      h2('How do you get fewer of them?'),
      ul(
        'Give it the text it should use, and say: “Answer only from this. If it is not in there, say so.”',
        'Allow it not to know: “Write ‘not sure’ beside anything you are not certain of.” It helps, although not always.',
        'Ask for small things. A summary of one page is safer than a report on an industry.',
        'Ask it to quote the exact sentence on which its answer is based. Then look for that sentence.',
        'Do not ask it to count or calculate. Use a spreadsheet.'
      ),
      p('Tools that search the web or your documents make fewer mistakes of some kinds. They can still misread a good source, so open the link.'),
      h2('What rule should a team have?'),
      p('One that fits in a sentence: “If you send it, you have checked it.” Not the tool, not the trainee, not the agency. Add a second one: no one gets into trouble for reporting a mistake early. You will find the rest in the [one-page AI rules](/blog/ai-policy-for-small-teams-2027).'),
      h2('What do you do if a mistake has already gone out?'),
      p('Correct it at once, clearly, and to everyone who received it. “The figure in yesterday’s mail was wrong. The correct one is this. We are sorry.” Do not blame the software. The lawyers in New York might have had a much quieter summer if they had said this on the first day.'),
      h2('Is it then too risky to use at all?'),
      p('No. It is risky where you cannot check it, or do not. For ideas, first drafts, other words for a sentence and questions you had not thought of, a wrong suggestion costs you nothing. For medicine, law, tax, safety and statements about real people, let someone who knows do the work, and use the tool at most to prepare your questions.'),
      note(
        'My interest in this',
        'I run AI training for teams, and checking is a large part of it. Both cases are described from published reports. This is not legal advice.'
      ),
    ],
    faqs: [
      {
        q: 'What is a famous example of an AI hallucination?',
        a: 'The New York case Mata v. Avianca. Lawyers filed a brief with court decisions that ChatGPT had invented. In June 2023 the judge fined the lawyers and their firm 5,000 dollars, largely because they had stood by the cases after being questioned.',
      },
      {
        q: 'Why does AI make things up?',
        a: 'It produces text that is likely to fit, based on patterns, and does not look up facts by itself. If information is missing, it fills the gap with something that sounds suitable. Newer tools do it less often and in some tasks can check sources, but it has not disappeared.',
      },
      {
        q: 'Can you prevent AI hallucinations completely?',
        a: 'Not at present. You can reduce them by supplying the source text, asking for small tasks and allowing “I do not know”. For everything that matters, a person has to check the facts at the source before the text goes out.',
      },
    ],
    takeaways: [
      'A wrong answer sounds just like a right one.',
      'Check names, numbers, dates, quotations and rules.',
      'Check at the source and not in the same chat.',
      'Compare summaries with the original.',
      'If you send it, you have checked it.',
    ],
    cta: CTA_AI,
    sources: [
      {
        title: 'Lawyers who “doubled down” and defended ChatGPT’s fake cases must pay $5K, judge says',
        publisher: 'ABA Journal, on Mata v. Avianca',
        date: 'June 2023',
        href: 'https://abajournal.com/web/article/lawyers-who-doubled-down-and-defended-chatgpts-fake-cases-must-pay-5k-judge-says',
      },
      {
        title: 'Moffatt v. Air Canada, 2024 BCCRT 149',
        publisher: 'Civil Resolution Tribunal, British Columbia',
        date: '14 February 2024',
        href: 'https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do',
      },
    ],
  },

  {
    slug: 'podcast-name-ideas-2027',
    tag: 'Podcast',
    title: { before: 'Podcast Name Ideas for 2027: ', em: 'Eight Patterns and a Way to Test Them' },
    plainTitle: 'Podcast Name Ideas for 2027: Eight Patterns and a Way to Test Them',
    standfirst:
      'If you have to spell it twice, explain it once and apologise for the pun, it is not a name. It is a hobby.',
    description:
      'Podcast name ideas in eight patterns with examples, how to choose between a clear and a clever name, checks before you decide, and how to test with ten people.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/podcast-name-tester.png',
    related: ['how-to-start-a-business-podcast-2027', 'podcast-script-2027'],
    tldr:
      'Good podcast name ideas tell people who the show is for or what they will get, can be said aloud without spelling, and still fit after fifty episodes. Collect thirty, using patterns such as audience, question, promise, place or your own name. Cut them to three. Then do the phone test: say each one to ten people, and ask them the next day to type it. Before you decide, check podcast apps, domains, social names and trademarks. If in doubt, choose clear over clever.',
    body: [
      h2('What does a name have to do?'),
      p('It has to survive three moments. Somebody hears it in a noisy car and wants to find it later. Somebody sees it as tiny letters in a list. And you say it aloud for the hundredth time without feeling silly.'),
      h2('Which patterns can you use?'),
      p('The names below were made up for this article as patterns. Some may already be in use, so check before you take one.'),
      table(
        ['Pattern', 'Examples', 'Good when'],
        ['Audience', 'The Second-Generation Owner, Night Shift Nurses', 'You serve one clear group'],
        ['Question', 'Who Signed This?, Why Is It Late?', 'Each episode answers it'],
        ['Promise', 'One Order a Day, Better by Friday', 'You give practical advice'],
        ['Subject', 'The Warehouse Show, Pickle Business', 'People search for the subject'],
        ['Place', 'Made in Morbi, Surat After Six', 'The place is part of the story'],
        ['Object', 'The Red File, Two Chairs', 'You want a picture that stays'],
        ['Moment', 'Before the Shutters Open, Last Invoice', 'You tell stories'],
        ['Your name', '… with Kavita Rao', 'People already know you, or subjects will change']
      ),
      p('You can combine two: a short name with an explanation behind it. “The Red File: how small firms get paid”. The first half is remembered, and the second half is found.'),
      h2('Clear or clever?'),
      p('Clear, if you have to choose. A clever name needs an audience that already knows you. A clear one works for a stranger on the first day. The best are both, but do not wait for that one until next year.'),
      h2('How do you find thirty names?'),
      ol(
        'Write down who listens, and what annoys them on Monday.',
        'Write down twenty words from their working day: things, places, sentences.',
        'Go through the eight patterns, and make four names for each. Do not judge yet.',
        'Look at what guests or customers have said. Sometimes the name is in a sentence.',
        'Ask an AI tool for forty more. Most will be dull. One word may be useful.',
        'Leave it overnight. Cross out everything that you have to explain.'
      ),
      sheet(
        'podcast-name-tester',
        'Podcast name tester with three candidates, said aloud, typed the next day, free in apps, domain, trademark and fits after 50 episodes',
        'A blank tester made for this article. The column “typed the next day” usually decides it.'
      ),
      h2('How do you test the last three?'),
      p('Phone ten people who might listen. Say, “I am starting a show called this. What do you think it is about?” Write down the answer. The next day, ask them by message to type the name. If four of ten write something else, listeners will do so too, and they will not find you.'),
      p('Do not ask, “Which one do you like?” You will get ten opinions and lose a week.'),
      h2('What should you check before you decide?'),
      ul(
        'The large podcast apps and YouTube. Is there a show with the same or nearly the same name?',
        'A web search with the word “podcast” added.',
        'The domain and the names on the networks that you will really use.',
        'The trademark register of your country. For a serious business show, ask a specialist.',
        'What it means in the other languages your listeners speak. Ask a person.',
        'How it looks at the size of a postage stamp.'
      ),
      h2('Which names cause trouble?'),
      ul(
        'Names with a number in place of a word, such as “4” or “2”. Nobody knows how to type them.',
        'Names that include a year.',
        'Names that are too narrow. “The GST Update” will find it hard to talk about hiring.',
        'Names with someone else’s brand in them.',
        'Names that end with “Podcast” twice, because the app adds it again.',
        'Long lists of search terms after the name. Apps may reject them, and people laugh.'
      ),
      h2('Should you use your own name?'),
      p('Yes, if you are the constant and the subjects may move, or if you want to be booked as a speaker or adviser. No, if you may one day hand the show over, or if a team stands behind it. You can also put your name after the title, which gives you a little of both.'),
      h2('Can you change it later?'),
      p('Yes, and it is less terrible than people think while the show is small. Tell listeners in two episodes, keep the feed, change the picture and the text on the same day, and mention the old name for a few months. So give the name one week. Then record. Nobody has ever recommended a show because of its name.'),
      note(
        'My interest in this',
        'I host Curious with Mayank, a name that follows the last pattern in the table.'
      ),
    ],
    faqs: [
      {
        q: 'How do I choose a good podcast name?',
        a: 'Write thirty, keep the ones that need no explanation, and test three. Say each to ten people, and ask them to type it the next day. Then check apps, domains and trademarks. Take the one that is easiest to find, even if it is not the wittiest.',
      },
      {
        q: 'Should a podcast name include keywords?',
        a: 'If it sounds natural, a word that says what the show is about helps people and search. Otherwise, put it in a short subtitle and in the description. Do not add a chain of search terms to the title. It looks desperate, and apps may not accept it.',
      },
      {
        q: 'How long should a podcast name be?',
        a: 'Two to four words are easy to say and fit on a phone screen. You can add a subtitle that explains it. Read it aloud together with “Welcome to”. If you run out of breath, shorten it.',
      },
    ],
    takeaways: [
      'Clear before clever.',
      'Thirty names, then three, then a test.',
      'Ask people to type it the next day.',
      'Check apps, domains and trademarks.',
      'Give it a week, and then record.',
    ],
    cta: CTA_PODCAST,
  },

  {
    slug: 'welcome-speech-for-event-2027',
    tag: 'Speaking',
    title: { before: 'Welcome Speech for an Event in 2027: ', em: 'Two Minutes, With Three Samples' },
    plainTitle: 'Welcome Speech for an Event in 2027: Two Minutes, With Three Samples',
    standfirst:
      'The welcome speech is the only one that nobody came for. That makes it easy. Be warm, be useful, and sit down.',
    description:
      'How to write a welcome speech for an event: a five-part format, three sample speeches for a business event, an opening and an office day, and what to skip.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/welcome-speech-card.png',
    related: ['how-to-start-a-speech-2027', 'how-to-overcome-stage-fear-2027', 'how-to-give-a-presentation-2027'],
    tldr:
      'A welcome speech for an event should last about two minutes and do five things: greet people, say why today matters to them, thank one or two people by name, tell them what they need to know about the day, and hand over to the next speaker. Name guests of honour once, correctly and in the right order. Do not tell the history of the organisation. Write it on one card, practise the names aloud, and finish with the next speaker’s name.',
    body: [
      h2('What is a welcome speech for?'),
      p('It turns people who are looking for a chair into an audience. They want to know whether they are in the right place, what will happen, and when there is tea. If you tell them that with a smile, you have done a great deal.'),
      h2('What is the format?'),
      table(
        ['Part', 'Seconds', 'Example'],
        ['1. Greeting', '15', '“Good morning, Mrs Iyer, Mr Khan, and all of you who found the car park”'],
        ['2. Why today', '35', 'One thought about the people in the room'],
        ['3. Thank you', '20', 'One or two people, for something particular'],
        ['4. The day', '30', 'When we finish, where the tea is, phones'],
        ['5. Handing over', '20', 'Why you are looking forward to the next person, and their name']
      ),
      p('Two minutes are about 250 to 300 words. It feels very short when you write it, and just right when you listen.'),
      h2('What does it sound like at a business event?'),
      note(
        'Sample 1. Imagined, for a meeting of small manufacturers',
        'Good morning, Mrs Iyer, Mr Khan, and good morning to all of you. I counted 74 people at the door, and at least half of you were on the phone to your factory. So I know what it costs you to be here. That is why we have only one subject today: how to get paid on time. Not in theory. Three people from this room will tell us what they did, and what went wrong first. My thanks to Rekha Shah, who has called every one of you, some of you twice. We finish at one o’clock, sharp. Tea is at eleven, on the left. If you have to take a call, please take it, outside. Our first speaker once waited 211 days for a payment. He got it. Please welcome Mr Dinesh Patel.'
      ),
      h2('What does it sound like at an opening?'),
      note(
        'Sample 2. Imagined, for a new clinic',
        'Good evening, Dr Menon, dear neighbours, dear families. A year ago this was a tyre shop, and some of you still came last week to ask for air. You are welcome here too, although we now check a different kind of pressure. We opened in this street because the nearest clinic was forty minutes away by bus. From tomorrow, it is four minutes on foot. Thank you to Mr Joseph and his team, who laid the last tile at two o’clock this afternoon. Please walk around, open the doors, and ask us anything. There are snacks at the back. And now I would like to ask Dr Menon to cut the ribbon.'
      ),
      h2('And for a day in the office?'),
      note(
        'Sample 3. Imagined, for a company’s annual day',
        'Hello, everyone, and a special hello to the families. You have shared these people with us for a whole year, including two Sundays in October, and we know it. So this evening is for you as well. I will not show any charts. I just want to thank the night team, who kept the line running in the week of the flood, when the rest of us could not get here. Dinner is at eight. The children’s corner is by the window. And before that, there is something that accounts has been practising in secret. I am a little afraid. Please welcome them.'
      ),
      p('Each has one detail that belongs only to that day: the car park, the tyre shop, the flood. Find yours, and the speech is nearly written.'),
      sheet(
        'welcome-speech-card',
        'Welcome speech card with names and titles in order, why today, whom to thank for what, times and places, and the next speaker',
        'A blank card made for this article. Write the names the way they sound, and not only the way they are spelled.'
      ),
      h2('How do you greet guests of honour correctly?'),
      ol(
        'Ask the organiser for the names, the titles and the order, in writing.',
        'Phone somebody who knows them, and ask how each name is pronounced.',
        'Greet the most senior guest first, then the others, then everybody.',
        'Name five at most. After that, “and all our guests” is more polite than forgetting the sixth.',
        'Check on the day who has really come.'
      ),
      p('If you make a mistake with a name, correct it at once, say sorry in three words, and go on.'),
      h2('What should you leave out?'),
      ul(
        'The history of the organisation since it was founded.',
        'The whole programme, line by line. They have it in their hand.',
        'What the next speaker is going to say.',
        '“Without further ado”, after four minutes of ado.',
        'Your own opinion on the subject. You are the host.',
        'Jokes about anybody who cannot laugh about them.'
      ),
      h2('How do you practise?'),
      p('Aloud, three times, with a clock. Read the names ten times. Know the first and the last sentence by heart, and glance at the card for the rest. If you are nervous, the article on [stage fear](/blog/how-to-overcome-stage-fear-2027) has a plan. The most common mistake is to walk off before the next speaker has arrived. Wait, shake hands, and then go.'),
      h2('When do you not need a welcome speech?'),
      p('With twelve people around a table, say hello and begin. If the chief guest is late, do not fill the time with a longer welcome. Tell people what is happening, and bring the tea forward. And if three people want to say a welcome, let one do it, and ask the others to thank people at the end.'),
      note(
        'My interest in this',
        'Speaking at business events is part of my work. All three samples are imagined, and you may use them and change them as you like.'
      ),
    ],
    faqs: [
      {
        q: 'How long should a welcome speech be?',
        a: 'About two minutes, and three at a formal event with several guests of honour. People came for what follows. If the programme says ten minutes for the welcome, use three and give the rest to the speaker or to the tea.',
      },
      {
        q: 'How do you start a welcome speech?',
        a: 'With a greeting to the most important guests by name, then to everyone, and then one sentence about the people in the room or the day. Avoid “It is my proud privilege”. A detail that everybody has just seen works better.',
      },
      {
        q: 'What is the difference between a welcome speech and a vote of thanks?',
        a: 'The welcome opens the event, and tells people why they are here and what will happen. The vote of thanks closes it, and names those who made it possible. Keep most of your thanks for the end, so that you do not say them twice.',
      },
    ],
    takeaways: [
      'Two minutes, five parts, one card.',
      'Find one detail that belongs to this day.',
      'Practise the names aloud.',
      'Tell them when it ends and where the tea is.',
      'Finish with the next speaker’s name.',
    ],
    cta: CTA_SPEAKING,
  },
];
