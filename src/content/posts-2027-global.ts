import type { Post } from './posts';
import {
  CTA_AI,
  CTA_SALES,
  h2,
  note,
  ol,
  p,
  sheet,
  table,
  ul,
} from './posts-2027';

/**
 * Posts for readers outside India as well as inside it, chosen from the
 * December 2026 international keyword research. One page per question, never
 * one per country. Same rules as posts-2027.ts: nothing invented.
 */

const PUBLISHED = { date: '26 December 2026', isoDate: '2026-12-26' };

const CTA_TRAINING = {
  heading: 'Want to work on this together?',
  text: 'Live remote sessions for small teams, in your time zone. The page shows the price, the subjects and how booking works.',
  label: 'See remote training',
  href: '/training/international',
};

const CTA_SPEAKING = {
  heading: 'Planning a talk for your team or event?',
  text: 'The speaking page lists the subjects, the formats and what I need from an organiser.',
  label: 'See the speaking page',
  href: '/speaking',
};

export const posts2027Global: Post[] = [
  {
    slug: 'virtual-sales-training-2027',
    tag: 'Sales',
    title: {
      before: 'Virtual Sales Training in 2027: ',
      em: 'How to Keep People Practising, Not Watching',
    },
    plainTitle:
      'Virtual Sales Training in 2027: How to Keep People Practising, Not Watching',
    standfirst:
      'A bad day in a training room is tiring. A bad day on a video call is worse, because nobody can see that everyone has stopped listening. The cure is less talking by the trainer.',
    description:
      'How to run virtual sales training that people practise: session length, group size, a 90-minute plan, breakout exercises and what to check two weeks later.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/virtual-session-plan.png',
    related: ['how-to-train-a-sales-team-2026', 'how-to-coach-a-salesperson-2027'],
    tldr:
      'Virtual sales training works when people speak for more than half of the time. Use sessions of 60 to 90 minutes, no more than twelve people, and one skill in each. Put them in groups of three to practise on real deals: a seller, a buyer and an observer. Leave a week or two between sessions so they can use what they tried. A full day of slides on video is the format to avoid.',
    body: [
      h2('Does virtual sales training work?'),
      p('It can, for skills that happen on a call anyway. If your team sells by phone or video, practising on video is closer to the real job than a hotel meeting room. It suits teams spread across cities or countries as well, since nobody has to travel.'),
      p('It is weaker for selling in person, such as at a counter, in a showroom or on a factory floor. For those, meet at least once and use video for the follow-up.'),
      table(
        ['Use a call for', 'Meet in person for'],
        ['Discovery questions and listening', 'Demonstrating a physical product'],
        ['Follow-up calls and difficult replies', 'A team that has never met'],
        ['Reviewing recorded calls together', 'Settling a disagreement between teams'],
        ['Short refreshers every few weeks', 'A first session after a big change']
      ),
      h2('How long should a session be?'),
      p('Sixty to ninety minutes. After that, people begin to answer email, and you cannot blame them. Four sessions of ninety minutes over six weeks will do more than one six-hour day, because there is time in between to try something and come back with a question.'),
      h2('How many people should join?'),
      p('Six to twelve. With twelve you can make four groups of three. With thirty you are giving a webinar, which is fine for news and poor for skills. If you have thirty people, run three sessions.'),
      h2('What does a good 90 minutes look like?'),
      table(
        ['Minutes', 'What happens', 'Who is talking'],
        ['0 to 10', 'Each person says what happened when they tried last week’s skill', 'The team'],
        ['10 to 20', 'One idea, shown with a short example', 'The trainer'],
        ['20 to 50', 'Groups of three practise on a real deal, then change roles', 'The team'],
        ['50 to 55', 'Break, away from the screen', 'Nobody'],
        ['55 to 80', 'Second round, with a harder buyer', 'The team'],
        ['80 to 90', 'Each person writes one thing to do before next time', 'The team']
      ),
      p('Add up the trainer’s minutes. It should be uncomfortable for the trainer how few there are.'),
      sheet(
        'virtual-session-plan',
        'Virtual sales training session plan with the time, the activity, who is talking and what is needed for each part',
        'A blank session plan made for this article. If the trainer’s name fills the third column, change the plan.'
      ),
      h2('How do groups of three work?'),
      p('One person sells, one plays the buyer, one watches. The buyer gets a card with one worry that they do not reveal unless asked properly. The observer writes down only questions, word for word. After six minutes, the observer reads the questions back. There is no need for a lecture after that. People hear it themselves.'),
      p('Use the team’s real deals with names removed. Made-up buyers are too polite.'),
      h2('How do you keep attention without tricks?'),
      ul(
        'Ask people by name, and tell them at the start that you will.',
        'Let them write in the chat before anyone speaks, so quiet people have a place.',
        'Send reading in advance, one page, and do not repeat it on the call.',
        'Do not demand cameras for the whole time. Ask for them during practice.',
        'Record only if everyone agrees, and say who will see it.'
      ),
      h2('What if the team is in several countries?'),
      p('Pick a time that is fair and not only convenient for head office. If one group always joins at eight in the evening, change it round. Speak a little slower, avoid local jokes and sports phrases, and let people practise in the language they sell in. A person who sells in Arabic or Spanish gains little from a perfect role play in English.'),
      h2('How do you know it worked?'),
      p('Do not use the smile sheet at the end. Two weeks later, listen to two calls by each person, with permission, and look for the one skill. Is it there? If yes, move on to the next. If not, ask what got in the way. The answer is usually about time or tools, and more training will not fix that. The piece on [coaching a salesperson](/blog/how-to-coach-a-salesperson-2027) explains how the manager can carry this on.'),
      h2('When is it the wrong choice?'),
      p('When you want a recording for people to watch alone and tick off. That is a course, and there are good ones, but it does not replace practice. Also when the manager does not plan to join. If the manager learns nothing about what was practised, nobody will be asked about it on Monday.'),
      note(
        'My interest in this',
        'I run remote sales training sessions, so I gain if you choose this format. The plan above will work with any trainer, or with none.'
      ),
    ],
    faqs: [
      {
        q: 'What is the difference between virtual and online sales training?',
        a: 'People mix the words. Virtual training usually means a live session on video with a trainer and other learners. Online training often means recorded lessons you take alone. Ask which one a provider means, because the price and the result are very different.',
      },
      {
        q: 'What equipment does the team need?',
        a: 'A headset, a stable connection and a quiet place. If several people share one room, give each their own headset or let them join separately, or the breakout groups will hear one another. Test the breakout rooms the day before.',
      },
      {
        q: 'How often should we run virtual sales training?',
        a: 'Every one or two weeks while people are learning something new, then once a month to keep it alive. The gap is part of the training. It is where they use the skill with a real buyer.',
      },
    ],
    takeaways: [
      'Let the team speak for more than half the time.',
      'Keep it to 90 minutes and twelve people.',
      'Practise in threes: seller, buyer, observer.',
      'Leave a week or two between sessions.',
      'Check calls two weeks later, not feedback forms.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'sales-training-program-2027',
    tag: 'Sales',
    title: {
      before: 'Sales Training Program in 2027: ',
      em: 'A 90-Day Plan for a Team Without a Trainer',
    },
    plainTitle:
      'Sales Training Program in 2027: A 90-Day Plan for a Team Without a Trainer',
    standfirst:
      'A small company does not need a training department. It needs one skill a month, two hours a week, and somebody who listens to calls.',
    description:
      'A 90-day sales training program for a small business without a trainer: one skill a month, a weekly rhythm, what to measure, and when to bring in help.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/90-day-sales-plan.png',
    related: ['b2b-sales-training-topics-2027', 'how-to-compare-sales-training-companies-2027', 'training-needs-analysis-2027'],
    tldr:
      'A sales training program for a small team can be simple: spend the first two weeks listening to real calls, then teach one skill a month for three months. Each week, hold one hour of group practice and fifteen minutes of coaching for each person. Measure whether the skill is being used before you look at sales figures. A manager can run it without outside help, if the time is protected in the calendar.',
    body: [
      h2('What makes it a program and not an event?'),
      p('Repetition. A one-day course gives people information. A program gives them the same skill to use this week, next week and the week after, with somebody checking. People remember more when they [have to recall what they learned](https://pubmed.ncbi.nlm.nih.gov/16507066/) than when they are only shown it again. That study was done with students and not with salespeople, but the lesson for a manager is reasonable: ask, do not re-explain.'),
      h2('What do you do before it starts?'),
      p('Listen. In weeks one and two, hear at least three calls or meetings from each person, with permission from everyone on them. Note where the conversation goes wrong. You will want to write down ten problems. Choose the first one that happens in the call, because it usually causes the others.'),
      p('Write down where things stand today as well: how many conversations lead to a next step with a date. You will compare against that later.'),
      h2('What does the 90-day plan look like?'),
      table(
        ['Weeks', 'Skill', 'The team practises', 'You check'],
        ['1 to 2', 'None yet', 'Listening to calls together', 'Where conversations go wrong'],
        ['3 to 6', 'Asking before explaining', 'Three questions before any product talk', 'Number of questions in the first five minutes'],
        ['7 to 10', 'Agreeing a next step', 'Ending every call with a date and a task', 'Share of deals with a dated next step'],
        ['11 to 13', 'Talking about price', 'Saying the price once, then staying quiet', 'Discounts given, and at whose request']
      ),
      p('This order is an example. If your listening showed something else, change it. A team that explains the product in three different ways should begin with [the product itself](/blog/how-to-train-sales-team-on-products-2027).'),
      sheet(
        '90-day-sales-plan',
        '90-day sales training plan with rows for weeks, the skill, the practice, what to check and what was noticed',
        'A blank 90-day plan made for this article. One skill in each row. If you write two, choose.'
      ),
      h2('What happens every week?'),
      ol(
        'Monday, ten minutes: remind everyone of the one skill, with an example from last week.',
        'Midweek, one hour: practise in groups of three on real deals.',
        'Any day, fifteen minutes with each person: listen to one call and talk about one thing.',
        'Friday, five minutes: each person tells one story of using it, including when it did not work.'
      ),
      p('For a team of five, that is about two and a half hours a week of the manager’s time. If that sounds like too much, cut the number of skills. Do not cut the coaching.'),
      h2('How much does it cost?'),
      p('Mostly time. An imagined team of five spends about an hour and a half each per week, so roughly 100 hours together over 13 weeks. Work out what those hours cost you, and compare it with the value of one or two extra orders. That is a better way to decide than comparing course fees.'),
      h2('How do you measure it?'),
      p('In this order: is the skill being used, are the conversations going further, are sales changing? The first can move within two weeks. The last may take longer than the program itself if your sale takes months. If you check only sales at day 30, you will stop something that was starting to work.'),
      h2('When should you bring in someone from outside?'),
      ul(
        'You have listened to the calls and cannot tell what is wrong.',
        'The team has heard you say it too many times.',
        'You are the best salesperson and find it hard to explain what you do.',
        'You need the first push, and can carry it on yourself.'
      ),
      p('If you do, ask for help with the first month and with training your manager, not for a day with a certificate. The [seven checks](/blog/how-to-compare-sales-training-companies-2027) will help you compare offers. I provide this kind of training, so use them on me too.'),
      h2('Who should not start this now?'),
      p('A team in its busiest month, or a company about to change its product or prices. Also a manager who will miss half of the weekly sessions. Starting and stopping teaches people that training is something you wait out.'),
    ],
    faqs: [
      {
        q: 'What should a sales training program include?',
        a: 'One skill at a time, practice on real deals, short individual coaching, and a way to check whether the skill is used. Product knowledge comes first if people explain it differently. Slides and theory can be short. Practice is the part you cannot skip.',
      },
      {
        q: 'How long does sales training take to work?',
        a: 'You can hear a change in calls within a few weeks if one skill is practised and coached. The effect on orders depends on how long your sales take. For a sale that lasts four months, judge the first results after five or six.',
      },
      {
        q: 'Can a very small business do this with two salespeople?',
        a: 'Yes. Skip the group sessions and coach each other. Listen to one call a week together, choose one thing to change, and check it the following week. Two people who are honest with each other can improve quickly.',
      },
    ],
    takeaways: [
      'Listen for two weeks before you teach anything.',
      'One skill a month is enough.',
      'Protect the weekly practice and the coaching.',
      'Check whether the skill is used before you check sales.',
      'Bring in help to start it, not to replace you.',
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
    slug: 'sales-workshop-agenda-2027',
    tag: 'Sales',
    title: {
      before: 'Sales Workshop Agenda for 2027: ',
      em: 'A Half Day That Ends With Real Calls',
    },
    plainTitle:
      'Sales Workshop Agenda for 2027: A Half Day That Ends With Real Calls',
    standfirst:
      'Most sales workshops end with applause. Try ending yours with everyone picking up the phone. You will learn within the hour whether the morning was useful.',
    description:
      'A half-day sales workshop agenda with timings, three exercises on real deals, what to prepare, and a final hour of live calls to test what people learned.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/sales-workshop-agenda.png',
    related: ['sales-training-program-2027', 'how-to-handle-sales-objections-2027'],
    tldr:
      'A useful half-day sales workshop has one goal, real deals on the table and very little lecturing. Spend 45 minutes finding out why deals are stuck, an hour practising the conversation that would move them, and the last hour making those calls. Each person brings three stuck deals. Finish with a list of next steps and dates, and look at it again two weeks later.',
    body: [
      h2('What is a sales workshop for?'),
      p('To solve a problem the team has now. Training builds a skill over weeks. A workshop takes one difficulty, such as quotations nobody answers, and works on it together until something changes. If you try to cover the whole of selling in a morning, you get a tour and not a workshop.'),
      p('Write the goal as something you can see on the day: “By one o’clock, every person has called two customers who went quiet.”'),
      h2('What should people bring?'),
      ul(
        'Three deals that have not moved for a month, with the last message sent.',
        'The phone numbers, and a reason to call.',
        'One recording or honest notes from a call that went badly.',
        'Their diary for the next two weeks.'
      ),
      p('Send this list a week before. Anyone who arrives without deals can listen to the others, but they will get much less out of it.'),
      h2('What is the agenda?'),
      table(
        ['Time', 'What happens', 'What you have at the end'],
        ['0:00 to 0:15', 'Goal for the day. Everyone reads out one stuck deal', 'The real problem on the wall'],
        ['0:15 to 1:00', 'Sort all the stuck deals by the reason they stopped', 'Two or three common reasons'],
        ['1:00 to 1:15', 'Break', ''],
        ['1:15 to 2:15', 'In threes, practise the call for the most common reason', 'An opening each person is happy to say'],
        ['2:15 to 2:30', 'Prepare: name, reason to call, one question', 'A call card for each deal'],
        ['2:30 to 3:30', 'Make the calls, in pairs', 'Real answers from real customers'],
        ['3:30 to 4:00', 'What did we hear? Who does what by when?', 'A list with dates']
      ),
      sheet(
        'sales-workshop-agenda',
        'Half-day sales workshop agenda sheet with time, activity, person leading and the result expected from each part',
        'A blank agenda made for this article. The last column asks for a result, not for a topic.'
      ),
      h2('How do you run the sorting exercise?'),
      p('Put each stuck deal on a card. Ask the owner of the deal one question: “What did the customer last do?” Not what they said. Then put it under one of four headings.'),
      table(
        ['The deal stopped because', 'What the call should do'],
        ['We never learned the real need', 'Ask a new question, without mentioning the quotation'],
        ['The person we know cannot decide', 'Ask who else should see this, and offer to help explain it'],
        ['There is no reason to act now', 'Ask what would make it matter, and agree when to speak'],
        ['It is over, and nobody has said so', 'Ask plainly, and close it']
      ),
      p('The last group is always larger than people expect. Closing those deals makes the list shorter and the team lighter.'),
      h2('Why make live calls?'),
      p('Because practice with a colleague is too kind. In pairs, one person calls and the other writes down what the customer says. Then they change over. Choose customers who know you. This is a normal, polite follow-up and not cold calling. Follow your local rules on calling and recording, and tell the customer if anyone else is listening.'),
      p('Some calls will not be answered. That is fine. Have the next card ready.'),
      h2('What can go wrong?'),
      ul(
        'The senior person fixes every deal aloud. Ask them to speak last.',
        'It turns into complaints about marketing. Write those down for another day and go back to the cards.',
        'Someone is embarrassed by their deals. Start with one of your own that died.',
        'The time for calls gets eaten. Protect it. Cut the sorting if you must.'
      ),
      h2('What happens afterwards?'),
      p('Send the list the same evening. Two weeks later, meet for thirty minutes and go through every line: done, moved or closed. If most lines have not moved, the problem was not skill. Look at the offer, the price or the time people have.'),
      p('If a skill was clearly missing, turn it into [a month of practice](/blog/sales-training-program-2027). One morning can show the gap. It cannot fill it.'),
      h2('When should you not hold one?'),
      p('When there are no stuck deals because there are no deals. Then the problem is finding buyers, and a workshop on calls will not help. Do not hold one as a reward or a punishment either. People can tell which it is.'),
    ],
    faqs: [
      {
        q: 'How long should a sales workshop be?',
        a: 'Half a day is enough for one problem. A full day can work if the afternoon is spent on real calls and quotations. After about four hours of discussion, people agree to things just to leave.',
      },
      {
        q: 'How many people should attend a sales workshop?',
        a: 'Six to twelve. You need enough deals to see a pattern, and few enough people for everybody to speak. Invite someone who delivers the work too. They often know why customers went quiet.',
      },
      {
        q: 'Can this workshop be run online?',
        a: 'Yes. Split it into two sessions of two hours on different days, use breakout rooms for the practice, and let people make the calls in pairs while the main room stays open. Meet again for the last thirty minutes.',
      },
    ],
    takeaways: [
      'Choose one problem and one result you can see.',
      'Ask everyone to bring three stuck deals.',
      'Sort deals by what the customer last did.',
      'Keep the last hour for real calls.',
      'Check the list again after two weeks.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'b2b-sales-training-topics-2027',
    tag: 'Sales',
    title: {
      before: 'B2B Sales Training in 2027: ',
      em: 'Which Skill to Teach First',
    },
    plainTitle: 'B2B Sales Training in 2027: Which Skill to Teach First',
    standfirst:
      'Everybody asks for closing. The deals that do not close were usually lost in the second conversation, when nobody asked who else would have to agree.',
    description:
      'B2B sales training topics in order of need: how to find the skill your team is missing, eight topics matched to symptoms, and how to teach each of them.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/b2b-skill-finder.png',
    related: ['sales-training-program-2027', 'lead-qualification-2027'],
    tldr:
      'Choose B2B sales training by the place where your deals stop, not by the topic that sounds exciting. If first meetings lead nowhere, teach questions. If quotations go unanswered, teach next steps and how to reach other decision makers. If you win but at a low price, teach how to explain value. Look at your last twenty lost or stalled deals, find the most common stage, and teach that one skill first.',
    body: [
      h2('What is different about B2B selling?'),
      p('More people, more time and more fear. The person you meet has to convince others when you are not in the room. A bad choice can cost them their reputation, so doing nothing often feels safest. Training that teaches only how to persuade the person in front of you misses most of that.'),
      h2('How do you find the skill that is missing?'),
      p('Take the last twenty deals that were lost or went quiet. For each, write down the last thing the buyer did. Count how many stopped at each point. Twenty is a small number, so treat the result as a clue and not as proof, but it is a better clue than anybody’s opinion.'),
      table(
        ['Where deals stop', 'What it often means', 'Teach this first'],
        ['No reply to the first contact', 'The message is about you', 'Writing and speaking about the buyer’s problem'],
        ['After the first meeting', 'You explained and did not ask', 'Discovery questions'],
        ['“We need to discuss internally”', 'You know one person', 'Finding and meeting the others'],
        ['After the quotation', 'No agreed next step', 'Ending every conversation with a date'],
        ['At the price', 'The value was never made clear', 'Working out the cost of the problem'],
        ['At the contract', 'Legal or finance came in late', 'Asking early about how they buy'],
        ['After the first order', 'Nobody stayed in touch', 'Looking after the account']
      ),
      sheet(
        'b2b-skill-finder',
        'Skill finder sheet with seven points where B2B deals stop, a space to count deals and a space to choose one skill',
        'A blank skill finder made for this article. Count twenty deals before you choose a topic.'
      ),
      h2('How do you teach discovery?'),
      p('With recordings and a pencil. Listen to a first meeting and mark every question. Then mark each one as open or closed, and as being about them or about you. Most people are surprised. Next, practise asking “What happens when that goes wrong?” and waiting. The waiting is the difficult part.'),
      h2('How do you teach people to reach other decision makers?'),
      p('Give them a sentence that is easy to say: “When you have bought something like this before, who else wanted to look at it?” It is a question about the past, so it does not sound like you are going around the person. Then practise making a one-page note that the contact can forward. If the contact cannot explain your offer in three lines, it will be explained badly.'),
      h2('How do you teach value without exaggerating?'),
      p('Let the buyer do the sum. An imagined example: a firm sells labels that do not fall off in cold storage. The salesperson asks how many cartons are relabelled in a week. The buyer says forty. How long does each take? Six minutes. That is four hours every week, before counting wrong deliveries. The salesperson has claimed nothing. The buyer now has a number of their own to take to the finance team.'),
      h2('Which topics can wait?'),
      ul(
        'Closing techniques. If the earlier steps were done well, the closing question is ordinary: “Shall we go ahead?”',
        'Presentation skills, unless you truly sell from a stage.',
        'Personality types. Interesting, and rarely the reason a deal stopped.',
        'A new CRM. It records what people do. It does not teach them to do it.'
      ),
      h2('Should everyone learn the same thing?'),
      p('One shared skill for the team, and one personal one for each person. The shared skill gives you a common language in meetings. The personal one comes from [listening to their calls](/blog/how-to-coach-a-salesperson-2027). A person with fifteen years of experience and one who joined last month do not need the same lesson.'),
      h2('How do you teach it across countries?'),
      p('Keep the skill and change the words. How directly you may ask about money, how quickly you use first names, and whether silence means yes or no will differ between buyers, and between two buyers in the same city. Ask people who sell in that market to write the sentences. Do not translate a script and hope.'),
      h2('When is training not the answer?'),
      p('When all your people lose deals at the same point, for the same reason, and that reason is true. If every buyer says delivery takes too long, teach the operations team and not the sales team. Training people to talk around a real problem wastes their time and damages your name.'),
      note(
        'My interest in this',
        'I offer sales training. If your count of twenty deals points to delivery, price or product, you do not need me yet.'
      ),
    ],
    faqs: [
      {
        q: 'What topics should B2B sales training cover?',
        a: 'Discovery questions, reaching everyone involved in the decision, agreeing next steps, explaining value with the buyer’s own numbers, handling price, and looking after the account. Do not teach them all at once. Start with the point where most of your deals stop.',
      },
      {
        q: 'How is B2B sales training different from general sales training?',
        a: 'B2B sales usually involve several people and a longer time, so the training spends more effort on questions, internal approval and follow-up. General training often focuses on one conversation with one buyer, and that fits a shop better.',
      },
      {
        q: 'Do experienced salespeople need training?',
        a: 'They often need coaching more than lessons. Listen to a few of their calls and pick one habit. Ask them to teach something they do well to the others. It shows respect, and explaining a skill makes people notice how they do it.',
      },
    ],
    takeaways: [
      'Count where your last twenty deals stopped.',
      'Teach the skill for that point, and only that.',
      'Ask who else was involved last time.',
      'Let the buyer calculate the cost of the problem.',
      'If the objection is true, fix the business first.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'how-to-coach-a-salesperson-2027',
    tag: 'Sales',
    title: {
      before: 'How to Coach a Salesperson in 2027: ',
      em: 'One Call, One Question, One Change',
    },
    plainTitle:
      'How to Coach a Salesperson in 2027: One Call, One Question, One Change',
    standfirst:
      'Most sales managers were promoted because they could sell. So when they coach, they take over the call. It wins that deal, and teaches the other person to wait for them.',
    description:
      'How to coach a salesperson in 15 minutes a week: listen to one call, ask what they noticed, agree one change, and check it. With questions you can use.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/coaching-note.png',
    related: ['how-to-train-a-sales-team-2026', 'sales-kpis-for-small-teams-2027'],
    tldr:
      'To coach a salesperson, listen to one real call together each week, ask what they noticed before you say anything, and agree on one change for the next call. Then check whether it happened. Fifteen minutes is enough. Coach the conversation and not the sales figure, because nobody can change last month’s number. Begin with your steady middle performers. They often have the most to gain and get the least attention.',
    body: [
      h2('What does a sales coach do?'),
      p('Helps a person see their own work clearly, and change one thing at a time. A manager asks, “Where is the deal?” A coach asks, “What did the customer say just before they went quiet?” In a small company the same person does both. Use separate meetings, or the deal question will swallow the other one.'),
      h2('How do you run a 15-minute session?'),
      table(
        ['Minutes', 'What you do', 'What you say'],
        ['0 to 2', 'Choose five minutes of one call', '“Which part would you like to look at?”'],
        ['2 to 7', 'Listen together, without stopping', 'Nothing'],
        ['7 to 10', 'Let them go first', '“What did you notice?”'],
        ['10 to 13', 'Add one thing', '“When the buyer said ‘maybe’, what could you have asked?”'],
        ['13 to 15', 'Agree one change, and say it aloud once', '“Try it on Thursday’s call. I will ask you on Friday”']
      ),
      p('Say the new sentence aloud before the meeting ends. It feels silly and it matters. A sentence said once in a quiet room is much easier to say in a noisy one.'),
      h2('Which questions help?'),
      ul(
        '“What did the customer want when they picked up the phone?”',
        '“Where did you feel it change?”',
        '“What do you know now that you did not know before the call?”',
        '“What did you want to ask, and did not?”',
        '“If you could have one minute of that call again, which one?”'
      ),
      p('The fourth question often opens everything. People usually know the question they avoided.'),
      sheet(
        'coaching-note',
        'Sales coaching note with the call, what the salesperson noticed, one change, the exact sentence to try and the result',
        'A blank coaching note made for this article. There is space for one change. That is on purpose.'
      ),
      h2('What should you avoid?'),
      table(
        ['Habit', 'What it teaches', 'Do this'],
        ['Taking over the call', 'To wait for you', 'Send a note, and talk afterwards'],
        ['Giving seven corrections', 'That nothing was right', 'Choose the first one that matters'],
        ['“When I was selling...”', 'That the meeting is about you', 'Ask what they tried'],
        ['Praise with no detail', 'Nothing', '“You waited after the price. That worked”'],
        ['Coaching only after a loss', 'That coaching is punishment', 'Keep the same time every week']
      ),
      h2('Who should you coach first?'),
      p('Many managers spend their time on the weakest person, out of worry, or on the strongest, because it is pleasant. The people in the middle are steady and quiet. A small improvement by each of them often adds up to more. Give everyone the weekly fifteen minutes, and put your extra time there.'),
      p('Ask your strongest person what they want to learn. They may want to train others, and that will help you more than another good month from them alone.'),
      h2('What if you cannot record calls?'),
      p('Join one and say nothing. Tell the customer who you are at the start. Write down only what the customer says. Or ask the salesperson to write the conversation from memory immediately afterwards. What they leave out is useful too. Where you do record, follow the law where both people are. Some places need everybody’s consent, so asking everyone is the safest habit.'),
      h2('Can AI coach a salesperson?'),
      p('It can count: how long each person talked, how many questions were asked, whether a next step was agreed. That saves you time. It is weaker at knowing that this buyer goes quiet when thinking. Use the numbers to choose which call to hear, then talk to the person. And tell your team exactly what the tool records and who sees it. Nobody learns while they feel watched.'),
      h2('How do you know the coaching works?'),
      p('The change you agreed appears in the next few calls without a reminder. Then you choose another. Keep the notes. After three months, read one person’s notes from the start. If the same change appears five times, the problem is not effort. Perhaps the advice is wrong, or something in the job is stopping them.'),
      h2('When is coaching not enough?'),
      p('When the person does not want the job, or when the job was never clear. Coaching improves what somebody is trying to do. It cannot supply the wish to do it. Have that conversation separately and kindly, and do not hide it inside a coaching session.'),
      h2('Should you hire an outside sales coach?'),
      p('Consider it if you have nobody to coach the manager. An outside coach is most useful when they sit with your manager for a few sessions and then leave. Be careful with an arrangement in which only the outsider ever listens to calls. I do this kind of work, so I have an interest. Ask anyone you consider what the manager will be able to do alone after three months.'),
    ],
    faqs: [
      {
        q: 'What is the difference between sales coaching and sales training?',
        a: 'Training teaches a skill to a group. Coaching helps one person use it in their own calls. Training without coaching fades quickly, and coaching without any shared training gets slow, because you explain the same thing to everybody.',
      },
      {
        q: 'How often should you coach a salesperson?',
        a: 'Fifteen minutes each week is better than an hour each month. The change is small, the call is fresh, and you can check it soon. For someone new, do it twice a week for the first month.',
      },
      {
        q: 'What if the salesperson does not agree with my feedback?',
        a: 'Play that part of the call again and ask what they hear. If you still disagree, let them test it: your way on two calls, theirs on two. Talk about what the customers did. You may turn out to be the one who learns.',
      },
    ],
    takeaways: [
      'Listen to one real call every week.',
      'Ask what they noticed before you speak.',
      'Agree one change and say it aloud.',
      'Do not take over the call.',
      'Spend your extra time on the steady middle.',
    ],
    cta: CTA_SALES,
  },

  {
    slug: 'how-to-hire-an-ai-consultant-2027',
    tag: 'AI',
    title: {
      before: 'How to Hire an AI Consultant in 2027: ',
      em: 'A Guide for Small Businesses',
    },
    plainTitle:
      'How to Hire an AI Consultant in 2027: A Guide for Small Businesses',
    standfirst:
      'Four different jobs share the title “AI consultant”. Before you compare prices, find out which one you need. You may need none of them.',
    description:
      'How to hire an AI consultant for a small business: the four types, eight questions to ask, what a first project should look like, and signs to walk away.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/ai-consultant-questions.png',
    related: ['ai-tools-for-small-business-2027', 'how-to-integrate-ai-into-a-small-business-2026'],
    tldr:
      'Before you hire an AI consultant, decide which help you need: advice on where AI fits, someone to build it, someone to train your team, or someone to check risk. Then ask for one small paid project on one task, with a clear way to judge it and an agreement that you own the accounts and the work. Be careful with anyone who names a tool before asking about your process.',
    body: [
      h2('What does an AI consultant do?'),
      p('It depends on who you ask. There is no single licence or agreed meaning. In practice, you will meet four kinds of people.'),
      table(
        ['Type', 'What you get', 'Choose this when'],
        ['Adviser', 'A short list of where AI helps, and where it does not', 'You do not know where to begin'],
        ['Builder', 'A working tool or connection between systems', 'You know the task and need it made'],
        ['Trainer', 'A team that can use the tools safely', 'You have tools that nobody uses well'],
        ['Reviewer', 'A check on data, law and risk', 'You handle health, money, children or legal matters']
      ),
      p('Some people do two of these well. Be careful when one person claims all four.'),
      h2('Do you need one at all?'),
      p('Try this first. Choose one repeated task, such as sorting enquiries or drafting replies. Spend two weeks doing it with an ordinary AI tool, and write down the minutes saved and the errors. The [trial sheet](/blog/ai-tools-for-small-business-2027) shows how. If it works, you may need only a rule or two. If it nearly works, you now have a clear question to take to a consultant, and that makes the project cheaper.'),
      h2('Which questions should you ask?'),
      ol(
        'What would you want to know about our work before you suggest anything? A good answer is a list of questions.',
        'Tell me about a project where you advised against using AI. If there has never been one, wonder why.',
        'Who will do the work, you or somebody else?',
        'What data will leave our company, and where will it go? They should be able to draw it.',
        'How will we check whether the answers are right?',
        'What will it cost each month after you have left? Include licences, usage and upkeep.',
        'In whose name will the accounts be? It should be yours.',
        'Do you earn anything from the tools you recommend? A yes is acceptable. Hiding it is not.'
      ),
      sheet(
        'ai-consultant-questions',
        'Sheet with eight questions to ask an AI consultant and columns to compare the answers of three candidates',
        'A blank comparison sheet made for this article. Write their words down, and compare them the next day.'
      ),
      h2('What should the first project look like?'),
      p('Small, paid and finished within about four weeks. An imagined example: a firm of surveyors receives fifty emails a day asking for quotes. The project is to pull out the address, type of property and deadline into a table, for a person to check. Before it starts, both sides agree what success is: at least 95 of 100 test emails read correctly, and a clear mark on any that are uncertain.'),
      p('Keep those 100 test emails. If someone changes the tool later, you can run them again. It is the most useful thing you will own at the end.'),
      h2('What should be in the agreement?'),
      ul(
        'The one task, and what is not part of it.',
        'How it will be tested, by whom, and with which examples.',
        'What data may be used, where it is stored, and when it is deleted.',
        'That your data will not be used to train models without your written agreement.',
        'Who owns the prompts, the code and the documentation.',
        'Accounts in your name, with your own login.',
        'What help you get in the three months after it goes live.'
      ),
      p('Ask a lawyer to look at it if customer data is involved. Rules differ by country, and they follow the people whose data it is as well as the place where you sit.'),
      h2('What are the signs to walk away?'),
      ul(
        'They name the tool in the first ten minutes.',
        'They promise a number of staff you can remove.',
        'They cannot explain it without words you have to look up.',
        'They ask for a year’s contract before a small test.',
        'They say the tool does not make mistakes.'
      ),
      h2('Is it a problem if the consultant is in another country?'),
      p('Not for advice or training. For building, ask about hours, who replies when something breaks, and which country’s law covers the contract. The guide to [working with a consultant abroad](/blog/working-with-a-consultant-in-another-country-2027) covers this in more detail.'),
      h2('Who should not hire an AI consultant now?'),
      p('A company whose basic records are in ten places. You would pay someone clever to discover that your customer list is out of date. Clean one list, agree one process, and then call. The same goes if you are hiring because a competitor did. “What problem are they solving?” is a better question than “What are they using?”'),
      note(
        'My interest in this',
        'I offer AI training and advisory sessions, so I belong in the first and third rows of the table. I am not the right choice for the fourth.'
      ),
    ],
    faqs: [
      {
        q: 'How much does an AI consultant cost?',
        a: 'Fees vary so much by country, type of work and experience that an average would not help you. Ask for a fixed price for one small project and for the monthly cost after it ends. Compare that total with the hours the task takes today.',
      },
      {
        q: 'What qualifications should an AI consultant have?',
        a: 'There is no required licence. Look for finished work on a task like yours, a clear explanation of what went wrong in it, and a person you can call. For regulated work, also ask for knowledge of your industry’s rules.',
      },
      {
        q: 'What is the difference between an AI consultant and an AI agency?',
        a: 'A consultant usually advises and may work alone. An agency has a team that builds and maintains. For one unclear question, start with a consultant. For something that has to run every day, make sure somebody will be there to look after it.',
      },
    ],
    takeaways: [
      'Decide whether you need advice, building, training or review.',
      'Try one task yourself for two weeks first.',
      'Pay for one small project with an agreed test.',
      'Keep the accounts and the test examples in your name.',
      'Leave if the tool comes before the questions.',
    ],
    cta: CTA_AI,
  },

  {
    slug: 'ai-training-for-employees-2027',
    tag: 'AI',
    title: {
      before: 'AI Training for Employees in 2027: ',
      em: 'A Four-Week Plan, and What the EU Asks For',
    },
    plainTitle:
      'AI Training for Employees in 2027: A Four-Week Plan, and What the EU Asks For',
    standfirst:
      'Your people are already using AI at work. Some of them have not told you. Training starts with making it safe to say so.',
    description:
      'AI training for employees: a four-week plan by role, what to teach first, how to check it, and what the EU AI Act says about AI literacy for your staff.',
    ...PUBLISHED,
    readTime: '7 min read',
    image: '/journal/ai-training-plan.png',
    related: ['ai-policy-for-small-teams-2027', 'ai-workshop-for-business-2027'],
    tldr:
      'Good AI training for employees is short, uses their own tasks and teaches checking before speed. Over four weeks: find out what people already do, agree what may not be shared, practise one task for each role, and then review the errors together. If your company uses AI systems in the EU, the AI Act also requires you to take measures that support your staff’s AI literacy. It does not ask for a certificate.',
    body: [
      h2('What should employees learn first?'),
      p('Three things, in this order. What must never be pasted into a tool. How to notice when an answer is wrong. Then how to ask for something useful. Most courses begin with the third, because it looks impressive. The first two are what protect you.'),
      h2('What does a four-week plan look like?'),
      table(
        ['Week', 'What happens', 'Time for each person', 'Result'],
        ['1. Ask', 'An open conversation: what do you already use, and for what?', '30 minutes', 'An honest list, with no blame'],
        ['2. Agree', 'Rules on data, checking and telling customers', '60 minutes', 'One page that everybody understands'],
        ['3. Practise', 'Each role works on one real task', 'Two sessions of 60 minutes', 'A saved example that works'],
        ['4. Review', 'Everybody brings one mistake the tool made', '60 minutes', 'A list of what to check for']
      ),
      p('About four hours each. Week two becomes easy if you begin with [a one-page policy](/blog/ai-policy-for-small-teams-2027) and let the team change it.'),
      h2('Why does week one matter so much?'),
      p('If people think they will be punished, they will say they use nothing, and you will train for a situation that does not exist. Go first. Say what you have used it for, and what went wrong. Then ask. You are likely to find that somebody quiet has already worked out something good.'),
      h2('What should each role practise?'),
      table(
        ['Role', 'A first task', 'What to check'],
        ['Sales', 'Prepare for a meeting from public information', 'Is every fact about the customer true?'],
        ['Customer service', 'Draft a reply from your own help pages', 'Does it promise something you do not offer?'],
        ['Accounts', 'Explain a formula or tidy a list', 'Do the totals match the original?'],
        ['Marketing', 'Turn one article into three short posts', 'Did it add a claim or a number?'],
        ['Managers', 'Summarise long notes into decisions', 'Is something important missing?']
      ),
      p('Leave out tasks that decide something about a person, such as choosing between job applicants or giving a performance score. Those carry legal duties in many places and need proper advice.'),
      sheet(
        'ai-training-plan',
        'Four-week AI training plan by role with the task, the data allowed, what to check and who reviews it',
        'A blank training plan made for this article. Fill in “what to check” before “what to ask the tool”.'
      ),
      h2('How do you teach people to check?'),
      p('Give them something wrong. Take a page about your own company, and put five errors in it: a wrong price, an invented customer, an old address. Tell them there are five. They will find three. Then give them a real AI answer and do not say how many. That exercise takes twenty minutes and changes how people read.'),
      h2('What does the EU AI Act ask for?'),
      p('Article 4 is about AI literacy. The [European Commission’s questions and answers](https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers) explain it in plain words. As of December 2026:'),
      ul(
        'Companies that provide or use AI systems must take measures to support the AI literacy of their staff, and of others who operate those systems for them.',
        'It has applied since 2 February 2025. Supervision and enforcement began on 2 August 2026.',
        'The article was amended in the summer of 2026. The duty stayed, but it does not require you to guarantee a particular level of knowledge for any one person.',
        'No certificate is needed. You can keep an internal record of training and other guidance.',
        'It can apply to companies outside the EU as well, for example when their system is used in the EU.'
      ),
      p('So a short plan like the one above, with a note of who attended and what was covered, is a sensible start. Whether it is enough depends on what your systems do. This is general information and not legal advice. If you work with high-risk uses, ask a lawyer.'),
      h2('How do you know the training worked?'),
      p('Ask three questions after a month. Can people name what must not be shared? Has someone reported a mistake the tool made? Is at least one task done differently? If nobody has reported a mistake, they are not all perfect. Either nobody is checking, or nobody feels able to say.'),
      h2('Can you use free courses?'),
      p('Yes, for the basics of how the tools work. They cannot teach what your company’s sensitive data is or what a wrong answer looks like in your trade. Use a free course before week one, if you like, and spend your own time on your own tasks.'),
      h2('Who should not do this yet?'),
      p('A company that has not decided which tools are allowed. People will learn on one and be told to use another. Choose first, even if the choice is only for three months.'),
      note(
        'My interest in this',
        'AI training for teams is one of the programmes I offer. This plan is close to how I would begin, and you can run it yourself.'
      ),
    ],
    faqs: [
      {
        q: 'Is AI training for employees mandatory?',
        a: 'In the EU, companies that provide or use AI systems must take measures to support their staff’s AI literacy. The form is up to you. Elsewhere it depends on your country and industry. Even where nothing is required, you are still responsible for what your staff share and send.',
      },
      {
        q: 'How long should AI training take?',
        a: 'About four hours spread over a month is a good start for most office roles. Then thirty minutes a month to look at new mistakes and new uses. People who build or manage AI systems need far more than this.',
      },
      {
        q: 'What if an employee does not want to use AI?',
        a: 'Ask why. The reason may be good, such as privacy, or a task where the tool is poor. Make the safety rules compulsory for all, and let people choose their own first task. Seeing a colleague save an hour persuades better than an instruction.',
      },
    ],
    takeaways: [
      'Begin by asking what people already use.',
      'Teach what not to share, then checking, then prompts.',
      'Give each role one real task.',
      'Keep a simple record of who learned what.',
      'Treat reported mistakes as a good sign.',
    ],
    cta: CTA_AI,
    sources: [
      {
        title: 'AI Literacy: Questions and Answers',
        publisher: 'European Commission',
        date: 'read December 2026',
        href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
      {
        title: 'Article 4: AI literacy',
        publisher: 'EU Artificial Intelligence Act, Future of Life Institute',
        date: 'read December 2026',
        href: 'https://artificialintelligenceact.eu/article/4/',
      },
    ],
  },

  {
    slug: 'ai-workshop-for-business-2027',
    tag: 'AI',
    title: {
      before: 'AI Workshop for Business in 2027: ',
      em: 'Leave With One Decision, Not Fifty Ideas',
    },
    plainTitle:
      'AI Workshop for Business in 2027: Leave With One Decision, Not Fifty Ideas',
    standfirst:
      'Put ten managers in a room and ask how AI could help. By lunch you have fifty sticky notes, and by Friday nobody remembers them. Ask a smaller question.',
    description:
      'How to run an AI workshop for business leaders: a three-hour agenda, how to score ideas, whom to invite, and how to leave with one decision and an owner.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/ai-idea-scorecard.png',
    related: ['ai-training-for-employees-2027', 'automation-vs-ai-agent-which-do-you-need-2026'],
    tldr:
      'An AI workshop for managers should end with one task to try, one owner and one date. Ask each person to bring a task that wastes time every week, with a real example. In three hours, describe the tasks, score them on time, risk and quality of data, test the best two live, and choose one. Invite the people who do the work, not only those who manage it. Staff training is a separate session.',
    body: [
      h2('What is an AI workshop for?'),
      p('To decide. It is easy to confuse three things: a talk, which raises interest; training, which teaches people to use tools; and a workshop, which chooses what the company will do next. This page is about the third. For the second, use the [four-week training plan](/blog/ai-training-for-employees-2027).'),
      h2('Who should be there?'),
      p('Six to ten people. The person who can approve a small budget. Two or three people who do the repetitive work themselves. Whoever looks after your data or computers. And one person who doubts the whole idea. Invite that last person on purpose. They will ask the question that saves you a month.'),
      h2('What should everyone bring?'),
      p('One task they or their team repeat every week. They should bring a real example of the input and the output, with private details removed, and a guess at how long it takes. “Improve customer experience” is not a task. “Copy delivery addresses from emails into the booking system, about 90 minutes a day” is.'),
      h2('What is the agenda?'),
      table(
        ['Time', 'What happens', 'Result'],
        ['0:00 to 0:20', 'What these tools do well and badly, with two live examples, one of them a failure', 'The same expectations in the room'],
        ['0:20 to 1:00', 'Each person describes their task in two minutes', 'Six to ten real tasks'],
        ['1:00 to 1:20', 'Score them alone, then compare', 'A short list of two'],
        ['1:20 to 1:35', 'Break', ''],
        ['1:35 to 2:25', 'Try both tasks live, with the examples people brought', 'Evidence, good or bad'],
        ['2:25 to 2:50', 'Choose one. Name the owner, the test and the date', 'A decision'],
        ['2:50 to 3:00', 'Say aloud what you will not do now', 'Less noise next week']
      ),
      h2('How do you score the ideas?'),
      p('Give each task 0, 1 or 2 on five questions. High scores go first.'),
      table(
        ['Question', '0', '1', '2'],
        ['How much time does it take?', 'Under an hour a week', 'A few hours', 'Several hours, every week'],
        ['How easy is it to spot a mistake?', 'We might never know', 'After some checking', 'At a glance'],
        ['What if it is wrong?', 'Harm or a legal problem', 'An apology', 'We correct it and go on'],
        ['Is the information ready?', 'In people’s heads', 'In several places', 'In one place'],
        ['Does somebody want this solved?', 'Nobody in the room', 'Yes, but they are busy', 'Yes, and they will own it']
      ),
      p('Any task with a zero on the third question leaves the list, whatever its total. A tool that saves ten hours and gives one dangerous answer is not a good first project.'),
      sheet(
        'ai-idea-scorecard',
        'AI idea scorecard with space for six tasks, five scores, a total and the name of the owner',
        'A blank scorecard made for this article. Everyone fills in their own first, in silence.'
      ),
      h2('Why test live?'),
      p('Because a demonstration by a seller always works. Your own messy email will show the truth in five minutes. Use an account your company allows and examples without personal details. If the tool fails, do not hide it. A failure in the workshop is much cheaper than one in March.'),
      h2('What does the decision look like?'),
      note(
        'An imagined example',
        'We will try reading delivery addresses from emails. Priya owns it. For three weeks a person checks every address. We continue if 95 of 100 are right and it saves at least five hours a week. We decide on 12 February.'
      ),
      p('One task, one name, one number, one date. If you cannot write this sentence, the workshop is not over.'),
      h2('What happens with the other ideas?'),
      p('Keep the list and the scores. When the first task is working or has been stopped, take the next one. Do not start three together. The same two people will end up doing all of them, and all three will be half finished.'),
      h2('Should somebody from outside run it?'),
      p('It helps when managers will not disagree with the founder, or when nobody knows what the tools can do. Ask an outsider for two things: no product to sell in the room, and a promise to say when a task does not need AI. Quite often the best answer is a form or [an ordinary automation](/blog/automation-vs-ai-agent-which-do-you-need-2026). I run sessions like this, so judge me by the same two.'),
      h2('When should you not hold one?'),
      p('When the decision has already been made and the tool has been bought. Then you need training, and people will resent being asked for ideas. Also do not hold one if there is no time or money to act on the result. Asking and then doing nothing is worse than not asking.'),
    ],
    faqs: [
      {
        q: 'How long should an AI workshop for managers be?',
        a: 'Three hours is enough to choose and test one or two tasks. A full day usually adds more ideas and not better ones. If you need to cover several departments, hold a separate session for each, because the tasks and the data differ.',
      },
      {
        q: 'Do we need technical people in the workshop?',
        a: 'One person who knows where your data is and who may access it. You do not need developers to choose the task. Bring them in before you decide on the test, so that nobody promises something your systems cannot do.',
      },
      {
        q: 'Can an AI workshop be run remotely?',
        a: 'Yes. Collect the tasks and examples in a shared document before the call, let people score in silence, and share the screen for the live test. Keep it to two sessions of ninety minutes. The testing part should not be rushed.',
      },
    ],
    takeaways: [
      'Ask for tasks, not for ideas.',
      'Invite the people who do the work, and one doubter.',
      'Remove anything where a mistake causes harm.',
      'Test live with your own examples.',
      'Finish with one task, one owner and one date.',
    ],
    cta: CTA_AI,
  },

  {
    slug: 'how-to-hire-an-automation-consultant-2027',
    tag: 'Automation',
    title: {
      before: 'How to Hire an Automation Consultant in 2027: ',
      em: 'And Still Own the Work When They Leave',
    },
    plainTitle:
      'How to Hire an Automation Consultant in 2027: And Still Own the Work When They Leave',
    standfirst:
      'The automation works beautifully until the person who built it takes a holiday. Hire for the day after they leave, not for the day of the demonstration.',
    description:
      'How to hire a business automation consultant: what to prepare, what to ask, a handover list, how to agree the price, and how to avoid depending on them.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/automation-handover.png',
    related: ['business-automation-tools-2027', 'why-business-automation-fails-2026'],
    tldr:
      'Hire an automation consultant for one process that you have already written down. Ask them to watch the work before they suggest a tool. Agree a fixed first job, accounts in your company’s name, an alert when something fails, and a handover that your own person can follow. The real test is simple: before the last payment, your employee changes one step and repairs one deliberate fault without the consultant’s help.',
    body: [
      h2('What does an automation consultant do?'),
      p('Finds repeated work that a system can do, builds it or oversees it, and teaches you to look after it. A good one will also tell you which steps should not be automated, and which should simply stop.'),
      h2('What should you prepare before you call?'),
      ul(
        'One process, written as it really happens. [This before and after example](/blog/why-business-automation-fails-2026) shows why that matters.',
        'How often it happens and how long it takes.',
        'A list of the systems involved, and who has the logins.',
        'Three examples where it went wrong.',
        'The name of the person who will own it afterwards.'
      ),
      p('If you cannot name the last one, wait. An automation without an owner lasts until the first change in a price list.'),
      h2('Which questions should you ask?'),
      table(
        ['Ask', 'A good answer', 'Be careful if'],
        ['How would you start?', '“I would watch someone do it”', '“I would set up the tool”'],
        ['What happens when it fails at night?', 'Who is told, how, and what waits', '“It does not fail”'],
        ['Whose accounts will it run on?', '“Yours, from the first day”', '“Ours, it is easier”'],
        ['What will it cost each month?', 'Licences, usage and upkeep, separately', 'Only the building fee'],
        ['Can we see one that has run for a year?', 'A call with that owner', 'Only a demonstration'],
        ['What would you not automate here?', 'Something specific', '“Everything can be automated”']
      ),
      h2('Why must the accounts be yours?'),
      p('Because the person with the login controls the work. If the consultant’s own email address owns the connection to your bank feed or customer list, you cannot remove them without breaking it. Create a company address for this, such as automation@ your domain. Give the consultant access as a guest, with only the rights they need, and remove it at the end.'),
      h2('How should you agree the price?'),
      p('A fixed price for the first small process, once they have watched it. Paying by the hour is fair for repairs and exploration, and risky for a first project with somebody you do not know. Pay in parts: some at the start, some when it runs on real work, and the last part after the handover.'),
      p('Be careful with a monthly fee that has no description. Upkeep is real work and deserves payment, but it should say what is included: watching for failures, updating when a connected tool changes, and a time within which they reply.'),
      h2('What belongs in the handover?'),
      ol(
        'A drawing of the whole flow on one page.',
        'A list of every account, who owns it and when it renews.',
        'What to do when each alert arrives.',
        'How to stop it, and how to do the job by hand that day.',
        'A recording of someone changing a step.',
        'Where the data goes, and how long it is kept.'
      ),
      sheet(
        'automation-handover',
        'Automation handover checklist with accounts, alerts, stop instructions, manual fallback, data and the name of the owner',
        'A blank handover checklist made for this article. Agree on it before the work starts, not at the end.'
      ),
      h2('How do you test the handover?'),
      p('Break it. Ask the consultant to introduce one small fault, such as a renamed column. Then your own person finds it and fixes it, using only the documents. Next, let them change one step, perhaps the text of a message. If they can do both, make the last payment gladly. If not, the documents need another day.'),
      h2('What does it look like in practice?'),
      p('An imagined case. A property manager in Manchester has repair requests arriving by email, phone and text. The consultant watches for a day and finds that a third of the requests lack a flat number. So the first step is not automation at all. It is a form that asks for the flat number. Then a simple flow sends each request to the right contractor and tells the tenant when. A person still decides what is urgent. The whole thing has four steps, and the office manager can draw it from memory.'),
      h2('Freelancer, agency or employee?'),
      table(
        ['Choose', 'When', 'Watch out for'],
        ['A freelancer', 'One or two clear processes', 'What happens when they are ill or busy'],
        ['An agency', 'Several systems, and you need cover', 'Who will do the work after the sales call'],
        ['Your own person', 'You keep finding new things to automate', 'Everything living in one head']
      ),
      h2('When should you not hire one?'),
      p('When the process changes every week, or when it happens five times a month. Do it by hand and write it down. Also when you hope automation will settle an argument about who does what. It will not. It will do the wrong thing faster, and both sides will blame the software.'),
      note(
        'My interest in this',
        'Business automation is one of my training programmes, and Distk.in, which I founded, does this kind of work. Ask us the same questions.'
      ),
    ],
    faqs: [
      {
        q: 'What is the difference between an automation consultant and a developer?',
        a: 'A consultant starts with the work and may use ready-made tools. A developer writes software. For connecting common tools, you may never need code. If your systems are unusual or old, you will need both, or a person who honestly does both.',
      },
      {
        q: 'How long does a first automation project take?',
        a: 'For one simple process, expect a few weeks from watching the work to running it with real cases. Add time for a period in which a person checks every result. Be careful with anyone who promises it in a day without having seen the process.',
      },
      {
        q: 'Can an automation consultant work remotely?',
        a: 'Yes, for most office work. Share your screen or record the process so they can see it done. If the job involves a shop floor, a store or paper files, somebody should come and look, or you should walk them through it on video.',
      },
    ],
    takeaways: [
      'Bring one process that is already written down.',
      'Prefer the person who asks to watch first.',
      'Keep every account in your company’s name.',
      'Agree the handover before the work begins.',
      'Pay the last part after your own person has fixed a fault.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'digital-transformation-training-2027',
    tag: 'Automation',
    title: {
      before: 'Digital Transformation Training in 2027: ',
      em: 'How to Get People to Use the New System',
    },
    plainTitle:
      'Digital Transformation Training in 2027: How to Get People to Use the New System',
    standfirst:
      'Picture a company that installed new software in June. In December, the real numbers are still in Ravi’s spreadsheet. The system did not fail. Nobody asked Ravi why the spreadsheet is better.',
    description:
      'Digital transformation training that gets staff using a new system: why people return to old ways, a six-week plan, role-based practice and what to measure.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/system-adoption-plan.png',
    related: ['what-digital-transformation-means-for-an-sme-2026', 'how-to-write-an-sop-2027'],
    tldr:
      'People return to the old way when it is faster for them. So begin digital transformation training by watching how each role works today, and make sure the new system makes at least one daily task easier. Train by task and not by menu, in short sessions close to the day people will need it. Put a helper beside them for two weeks. Then close the old route on a date everybody knows.',
    body: [
      h2('Why do people go back to the spreadsheet?'),
      p('Usually for a sensible reason. Ask, and you will hear one of these.'),
      table(
        ['What they say', 'What it means', 'What to do'],
        ['“It takes longer”', 'Six clicks where there was one', 'Remove fields nobody uses'],
        ['“I do not trust the numbers”', 'Old data was moved with errors', 'Clean it, and show that you did'],
        ['“My boss still asks for the old report”', 'The change stops one level up', 'Managers must use the system in meetings'],
        ['“I was shown it in May”', 'Training came too early', 'Train in the week they need it'],
        ['“What happens to my job?”', 'Fear, and nobody has answered', 'Answer honestly, before the training']
      ),
      p('Only one of these is a lack of skill. That is why more training on its own often changes nothing.'),
      h2('What should you do before any training?'),
      p('Sit with each role for an hour and watch a normal day. Look for the private notebook, the sticky note on the screen, the message sent “just to be sure”. Each is there because the official way did not work. Your new system has to solve that, or the notebook will return.'),
      p('Then choose one thing for each role that will become easier in the first week. If the system only makes life easier for management, say so openly, and find something to give back.'),
      h2('What does a six-week plan look like?'),
      table(
        ['Week', 'What happens'],
        ['1', 'Watch each role. List the tasks they do every day'],
        ['2', 'Two people from the team test the system on real work and complain freely'],
        ['3', 'Fix the worst complaints. Write a one-page guide for each task'],
        ['4', 'Train each role on its three most common tasks, 45 minutes at a time'],
        ['5', 'Everyone uses it. A helper sits close by all week'],
        ['6', 'Close the old route on the date you announced. Keep the helper']
      ),
      p('For a large system, repeat this for each department. Do not try to do everyone at once.'),
      sheet(
        'system-adoption-plan',
        'System adoption plan with columns for the role, their daily task, what becomes easier, the helper and the date the old way closes',
        'A blank adoption plan made for this article. If the third column is empty for a role, expect trouble there.'
      ),
      h2('How do you train by task?'),
      p('A menu tour goes, “Here is the Orders tab, and here are the settings.” Task training goes, “A customer calls to change an address. Show me.” The person holds the mouse. The trainer keeps their hands in their lap. After each task, they do it once more with a different example.'),
      p('Three tasks in 45 minutes is plenty. Leave the rest for the one-page guides. The [SOP format](/blog/how-to-write-an-sop-2027) works well for those.'),
      h2('Who should be the helper?'),
      p('Not the most technical person. Choose somebody whom others already ask for help, and give them time for it. Take work away from them for those two weeks. If you just add it to their job, they will start avoiding people by Wednesday.'),
      h2('When do you switch off the old way?'),
      p('On a date that everyone has known for at least a month. Two systems running side by side for “a while” means double work, and the old one always wins, because it is familiar. Keep the old data so that people can read it. Just stop anyone from adding to it. And have a plan for the first morning: who decides if something serious breaks?'),
      h2('What should you measure?'),
      ul(
        'How many people used it for real work this week, by role.',
        'How many orders or records still arrive the old way.',
        'How long the most common task takes now, compared with before.',
        'Which question the helper hears most. That is your next improvement.'
      ),
      p('Do not measure hours of training or the number of people who attended. You can reach 100% on both with an empty system.'),
      h2('How do you talk about jobs?'),
      p('Truthfully. If no jobs will go, say it, and say who decided. If roles will change, tell those people first and privately. If you do not know yet, say when you will. People can work with bad news. They cannot work with a cheerful silence. In some countries you must consult employees before certain changes, so check early.'),
      h2('What if the team is spread over several countries?'),
      p('Train in the language in which people do the work, and use examples with their forms of address, dates and currency. Something as small as 03/04 can mean March or April. Have a helper in each time zone. A question that waits nine hours for an answer becomes a workaround.'),
      h2('When should you stop, not train?'),
      p('When the two testers in week two say it is worse, and they are right. Training people to live with a poor choice costs more than changing it. It is painful to say after the contract is signed. It is more painful a year later.'),
    ],
    faqs: [
      {
        q: 'What is digital transformation training?',
        a: 'It is teaching people to do their work in a new, digital way, and not just showing them the software. Good training covers the changed process, the common tasks for each role, and where to get help. The technical part is usually the shorter one.',
      },
      {
        q: 'How do you deal with staff who resist new technology?',
        a: 'Start by assuming they have a reason. Watch them work, ask what the old way does better, and fix what you can. Someone who complained and was heard often becomes your best helper. If a person still refuses after that, it is a management matter and not a training one.',
      },
      {
        q: 'How long does it take for staff to get used to a new system?',
        a: 'For everyday tasks, a few weeks of daily use with help nearby is typical for a small team. Rare tasks, such as year-end, take a full cycle. Plan support for the first time each of those comes around.',
      },
    ],
    takeaways: [
      'Find out why the old way is faster for them.',
      'Make one daily task easier for every role.',
      'Train by task, in the week people need it.',
      'Give the helper time, not only a title.',
      'Announce the closing date and keep it.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'what-does-a-brand-consultant-do-2027',
    tag: 'Brand',
    title: {
      before: 'What Does a Brand Consultant Do in 2027? ',
      em: 'And When You Need One',
    },
    plainTitle: 'What Does a Brand Consultant Do in 2027? And When You Need One',
    standfirst:
      'If the first meeting is about your logo, you have met a designer. A brand consultant should begin by asking to speak to your customers.',
    description:
      'What a brand consultant does, how it differs from a designer or agency, what you should receive, questions to ask before you hire, and when to do it yourself.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/brand-consultant-brief.png',
    related: ['brand-positioning-2027', 'how-to-run-a-branding-workshop-2027'],
    tldr:
      'A brand consultant helps you decide what you want to be known for, by whom, and what has to change so that it is true. They talk to your customers, compare you with the alternatives, and write it down in words your team can use. They do not have to design anything. Hire one when customers misunderstand you, when the partners disagree, or before a costly redesign. If you only need a logo, hire a designer.',
    body: [
      h2('What does a brand consultant do?'),
      p('Three jobs. They find out how people see you today. They help you choose how you want to be seen, and that means giving some things up. Then they turn the choice into words and decisions that your team can follow on an ordinary Tuesday.'),
      h2('How is that different from a designer or an agency?'),
      table(
        ['You need', 'Hire', 'You receive'],
        ['To decide who you are for and why they choose you', 'A brand consultant', 'A clear position, with proof and wording'],
        ['A logo, colours, packaging', 'A designer', 'Files, and rules for using them'],
        ['Advertisements, content and media', 'A marketing agency', 'Campaigns and results'],
        ['A name you can protect', 'A trademark lawyer', 'A search and a registration']
      ),
      p('Many firms do more than one. Ask which part they do themselves and which they pass on. The order matters more than the supplier: decide first, design second, advertise third.'),
      h2('When do you need one?'),
      ul(
        'Customers describe you in a way that surprises you.',
        'Two partners give two different answers to “What do we do?”',
        'You are compared on price with companies that are nothing like you.',
        'You are about to spend a lot on a website, packaging or a shop.',
        'You are entering a country where nobody knows you.'
      ),
      h2('What should you receive at the end?'),
      p('Ask to see the shape of the final document before you sign. It should be short, and most of it should be usable by someone who was not in the meetings.'),
      ol(
        'What customers said, in their own words, including the unkind parts.',
        'Who you are for, and who you will turn away.',
        'One sentence that says what you do and why it matters to them.',
        'The proof for that sentence. If there is no proof yet, a plan to earn it.',
        'Ten everyday examples: how to answer the phone, open an email, describe the price.',
        'A list of what must change, with names and dates.'
      ),
      p('If you receive sixty slides about archetypes and no list, you have bought a presentation.'),
      sheet(
        'brand-consultant-brief',
        'One-page brief for a brand consultant with the reason for calling, customers to interview, decisions needed, limits and proof',
        'A blank brief made for this article. Fill it in before the first call, and send the same one to everybody.'
      ),
      h2('What should you ask before you hire?'),
      table(
        ['Ask', 'Why'],
        ['“Which customers will you speak to, and how many?”', 'If the answer is none, you will be paying for opinions'],
        ['“Tell me about advice a client did not like”', 'You need someone who will disagree with you'],
        ['“What will my team do differently in month two?”', 'It moves the talk from words to work'],
        ['“Who writes the final document?”', 'You may be talking to the salesperson'],
        ['“What would make you say we do not need this?”', 'An honest person has an answer']
      ),
      h2('Can they work from another country?'),
      p('Yes for interviews, wording and workshops, which work well on video. Be careful with tone and local meaning. A phrase that sounds confident in one place can sound arrogant in another. Ask that your final wording is read aloud to five customers in the market where it will be used, before anything is printed.'),
      h2('How do you know it worked?'),
      p('Not by whether you like it. Three months later, ask ten recent customers what you do. Are the answers closer to one another? Are the wrong kind of enquiries fewer? Does a new employee explain the company without help? Awareness and sales take longer, and many other things affect them. Be careful with anyone who promises a figure.'),
      h2('Can you do it yourself?'),
      p('Often, yes. Talk to five customers, write the sentence and test it. The pages on [brand positioning](/blog/brand-positioning-2027) and on [running a workshop](/blog/how-to-run-a-branding-workshop-2027) take you through it. Bring in someone from outside if you have tried and the family or the partners cannot agree. An outsider has no old argument to win.'),
      h2('Who should not hire one?'),
      p('A company that has not sold anything yet. You do not have customers to learn from, so any position is a guess. Sell to ten people first. And anyone hoping that a new brand will hide a service problem. It will bring more people to see it.'),
      note(
        'My interest in this',
        'I run brand sessions, and Distk.in, which I founded, does brand identity work. We sit in the first two rows of the table, so ask us which one you are buying.'
      ),
    ],
    faqs: [
      {
        q: 'What is the difference between a brand consultant and a brand strategist?',
        a: 'Often only the title. Strategist may suggest somebody inside an agency or company, and consultant somebody independent. Look past the word and ask what you will receive, who will do it, and how many of your customers they will speak to.',
      },
      {
        q: 'How long does brand consulting take?',
        a: 'For a small company, four to eight weeks is a reasonable time to interview customers, decide and write it down. It can be quicker if you have recent interviews. Changing what customers experience takes much longer, and that part is yours.',
      },
      {
        q: 'Should I hire a brand consultant before a website designer?',
        a: 'Decide who the site is for and what it must say before anybody designs it. That may need a consultant, or just a good afternoon with your team. A designer with clear answers works faster and changes less.',
      },
    ],
    takeaways: [
      'Decide first, design second, advertise third.',
      'Expect them to speak to your customers.',
      'Ask what your team will do differently in month two.',
      'Read the final words to five customers.',
      'Sell to ten people before you hire anybody.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'marketing-consultant-for-small-business-2027',
    tag: 'Brand',
    title: {
      before: 'Marketing Consultant for a Small Business in 2027: ',
      em: 'Consultant, Agency, Freelancer or Employee?',
    },
    plainTitle:
      'Marketing Consultant for a Small Business in 2027: Consultant, Agency, Freelancer or Employee?',
    standfirst:
      'You do not need “marketing”. You need more of a certain kind of customer, by a certain time, for a sum you can afford to lose. Say it that way, and it gets easier to choose whom to hire.',
    description:
      'When a small business should hire a marketing consultant, agency, freelancer or employee, how to test each one, and the questions that show who can help.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/marketing-help-chooser.png',
    related: ['what-does-a-brand-consultant-do-2027', 'sales-kpis-for-small-teams-2027'],
    tldr:
      'Hire a marketing consultant when you do not know what to do. Hire a freelancer when you know one task that needs doing, an agency when several tasks must run together each month, and an employee when the work is daily and close to customers. Before any of them, find out where your last twenty customers came from. Many small businesses learn that two sources matter, and that nobody is looking after them.',
    body: [
      h2('What should you find out first?'),
      p('Ask your last twenty customers how they found you, and what nearly stopped them. Phone them. It takes an afternoon. An imagined result for a dental clinic: nine came through a friend, six from Google Maps, three walked past, two from Instagram. The clinic had been spending all of its money on Instagram.'),
      p('That does not prove Instagram is useless. It does tell you what to ask: what would bring more recommendations, and are our Google Maps details correct?'),
      h2('Which kind of help do you need?'),
      table(
        ['Hire', 'When', 'You must provide', 'Common disappointment'],
        ['A consultant', 'You do not know what to do first', 'Time, honesty and access to numbers', 'A good plan that nobody carries out'],
        ['A freelancer', 'You know the task: photos, ads, a newsletter', 'A clear brief, and quick answers', 'Good work on the wrong task'],
        ['An agency', 'Several tasks must work together every month', 'A budget for at least a few months', 'Senior people in the pitch, beginners on the work'],
        ['An employee', 'The work is daily and close to customers', 'Management, and training', 'One person asked to do five jobs']
      ),
      p('A useful order for many small companies is a short piece of advice, then a freelancer or two, then an employee. An agency makes sense when you have proof that something works and want more of it.'),
      sheet(
        'marketing-help-chooser',
        'Sheet for choosing marketing help with the goal, where customers came from, the task, the budget at risk and the first test',
        'A blank chooser made for this article. The first line asks for a customer and a date, not for “more visibility”.'
      ),
      h2('What should a marketing consultant do in the first month?'),
      ol(
        'Speak to some of your customers, not only to you.',
        'Look at your real figures: enquiries, orders, and what each source cost.',
        'Tell you what to stop. There is nearly always something.',
        'Choose one or two things to try, with a limit on time and money.',
        'Say how you will both know if it worked.'
      ),
      p('If you receive a list of twenty activities, ask which one they would do if they could only do one. The quality of that answer is what you are paying for.'),
      h2('Which questions show who can help?'),
      ul(
        '“What would you want to know before you suggest anything?”',
        '“What did you try for a business like ours that did not work?”',
        '“Who will do the work each week, and may I meet them?”',
        '“Will the accounts, the audience lists and the website be in our name?”',
        '“Do you receive a commission on the money we spend on ads or tools?”',
        '“What happens to everything if we stop?”'
      ),
      h2('How much should you risk?'),
      p('Decide on an amount you could lose without harm, and treat the first test as buying information. Then set the test so that it can fail clearly. “We will spend this much over eight weeks, on this one source. If we do not get fifteen enquiries of the right kind, we stop.” Without that last sentence, tests never end. They only become habits.'),
      p('Remember to look past enquiries to orders. An advertisement that brings a hundred people who cannot afford you costs more than the money: your team spends its week answering them. [Six simple numbers](/blog/sales-kpis-for-small-teams-2027) are enough to see this.'),
      h2('What are the warning signs?'),
      table(
        ['You hear', 'Consider'],
        ['“We guarantee the first position on Google”', 'Nobody controls that'],
        ['“Results depend on the algorithm”', 'True, but then what do they control?'],
        ['Reports with likes and reach, and no enquiries', 'Ask for the numbers that you need'],
        ['“You need to sign for twelve months”', 'Offer three, with a review'],
        ['Hundreds of articles a month', 'Google treats pages made only to rank as spam'],
        ['The account belongs to them', 'You would start from zero if you left']
      ),
      h2('Does the consultant have to be local?'),
      p('For planning and numbers, no. For photographs, events and a shop window, yes. If your customers are in one town, somebody has to know that town. A good arrangement is remote advice together with a local person who takes the pictures and knows which school has its sports day in June.'),
      h2('Who should not hire marketing help yet?'),
      p('A business that does not answer the enquiries it already has. Test it: send yourself one through your own form on a Saturday, and see what happens. If the reply comes on Tuesday, fix that first. It is free, and it may be the best marketing you do this year.'),
      note(
        'My interest in this',
        'I founded Distk.in, a marketing agency, so I would gain if you chose the third row. For many small companies the second is the better place to begin.'
      ),
    ],
    faqs: [
      {
        q: 'What does a marketing consultant do for a small business?',
        a: 'They help you decide what to do, what to stop and how to judge it. Some also manage the people who carry it out. They should look at your customers and figures first. If they start with a package, they are selling a service and not advice.',
      },
      {
        q: 'Is a marketing consultant better than an agency?',
        a: 'They solve different problems. A consultant helps when you are unsure what to do. An agency helps when you know, and need several people to do it regularly. Hiring an agency without a clear plan often means paying for activity.',
      },
      {
        q: 'How long before marketing shows results?',
        a: 'It depends on the source. An advertisement can bring enquiries within days if the offer is right. Search and recommendations take months. Ask for an early sign to watch in each case, so that you do not have to wait half a year to learn that something was wrong.',
      },
    ],
    takeaways: [
      'Ask twenty customers how they found you.',
      'Match the kind of help to the kind of problem.',
      'Ask what they would do if they could do only one thing.',
      'Set a limit and a result before you spend.',
      'Answer the enquiries you have before you buy more.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'business-consultant-for-small-business-2027',
    tag: 'Advisory',
    title: {
      before: 'Business Consultant for a Small Business in 2027: ',
      em: 'How to Get Your Money’s Worth',
    },
    plainTitle:
      'Business Consultant for a Small Business in 2027: How to Get Your Money’s Worth',
    standfirst:
      'The report was excellent. It is in the second drawer. The problem was not the consultant. Nobody had agreed what would happen on the day after the report.',
    description:
      'How a small business can get value from a business consultant: how to write the brief, what a good agreement says, weekly habits, and when not to hire.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/consultant-brief.png',
    related: ['trainer-coach-or-consultant-2027', 'how-to-find-a-business-mentor-2027'],
    tldr:
      'You get value from a business consultant when you hire them for one decision or one problem, give them real numbers and people to talk to, and carry out the advice while they are still there. Write a one-page brief. Agree what you will have at the end, who does what each week, and the point at which either side may stop. If you cannot name the decision you need to make, you are not ready to hire.',
    body: [
      h2('What can a business consultant do for a small company?'),
      p('See what you have stopped seeing, and bring experience you do not have in the building. That could be help with prices, a second location, a process that keeps breaking, a plan for the bank, or a hard choice between two directions. If you are not sure whether you need a trainer, a coach or a consultant, [start with this comparison](/blog/trainer-coach-or-consultant-2027).'),
      h2('How do you write the brief?'),
      p('One page. Compare these two imagined requests.'),
      table(
        ['Vague', 'Clear'],
        ['“Help us grow”', '“Should we open a second workshop in Leeds, or add an evening shift here? We must decide by the end of March”'],
        ['“Improve our operations”', '“One order in eight goes out late. We want to know why, and fix the largest cause”'],
        ['“Look at our finances”', '“Which of our four services loses money after all costs?”']
      ),
      p('The clear version has a question, a limit and a date. It also makes offers comparable, because everyone answers the same question.'),
      sheet(
        'consultant-brief',
        'One-page brief for a business consultant with the decision, what has been tried, people to meet, numbers available, limits and date',
        'A blank brief made for this article. The box “what we already suspect” saves a week if you are honest.'
      ),
      h2('What should the agreement say?'),
      ul(
        'The question, in one or two sentences.',
        'What you will have at the end: a decision, a working process, a trained person.',
        'Who does the work, by name.',
        'What you must provide, and by when. Delays are often on the client’s side.',
        'The fee, the expenses, and what would cost extra.',
        'A review after the first two or three weeks, when either side may stop.',
        'Confidentiality, and what happens to your data afterwards.',
        'Any interest they have in what they recommend.'
      ),
      h2('How do you work with one week by week?'),
      ol(
        'Tell the team why this person is here, before they arrive. Silence becomes a rumour about redundancies.',
        'Let them speak to people without you in the room.',
        'Meet every week for thirty minutes. Ask what surprised them.',
        'Try the first small change in week two or three. Do not wait for the final report.',
        'Give one of your people the job of learning how they work.'
      ),
      p('The fourth is where the value is. A change made while the consultant is there will show a problem that they can still help you to solve.'),
      h2('How do you judge the advice?'),
      p('Ask four things about every recommendation. What did you see that led you here? What would have to be true for this to be wrong? What is the smallest way to test it? What would you do first, if you had my money and my team? A person with experience enjoys these questions. A person with a template does not.'),
      h2('How should you pay?'),
      table(
        ['Way of paying', 'Suits', 'Watch out for'],
        ['Fixed price', 'One clear question', 'Extra work that you both forgot to mention'],
        ['Day rate', 'Exploring, or hands-on help', 'Days without a visible result. Set a limit'],
        ['Monthly fee', 'Regular advice over a longer time', 'A habit that nobody reviews'],
        ['Share of results', 'A result both can measure', 'Arguments about what caused it']
      ),
      p('A share of the results sounds the fairest. It often is not, because so many other things move sales. If you use it, agree in writing how the number is counted, and what is taken out.'),
      h2('What are the warning signs?'),
      ul(
        'They agree with everything you say in the first meeting.',
        'They have a solution before they have seen a number.',
        'They promise a percentage.',
        'They speak badly of other clients. You will be next.',
        'You understand less after each meeting.'
      ),
      h2('Is free advice available?'),
      p('In many countries, yes. Governments, chambers of commerce, banks and universities often run support for small firms at low or no cost. Your accountant also knows more about your business than you may think. Use these first for general questions. Pay for a consultant when the question is particular to you and the decision is expensive.'),
      h2('Who should not hire a consultant?'),
      p('Somebody who has already decided and wants a signature under it. It is an expensive way to avoid a conversation with a partner. Also a business that cannot pay its bills this month. You need an insolvency adviser or accountant, quickly, and not a growth plan.'),
      note(
        'My interest in this',
        'I offer advisory sessions on sales, brand and automation. I do not advise on tax, law or insolvency. Use the brief above on me as well.'
      ),
    ],
    faqs: [
      {
        q: 'Is a business consultant worth it for a small business?',
        a: 'It can be, if one decision is expensive to get wrong and nobody in the company has made it before. Compare the fee with the cost of the wrong choice. For a cheap and reversible decision, try it yourself and learn from what happens.',
      },
      {
        q: 'How long should a consulting project last?',
        a: 'For one clear question, a few weeks to three months is usual. Agree a review early on. If the work keeps going without a new question, ask what would be missing if it ended this Friday.',
      },
      {
        q: 'What should I prepare for the first meeting with a consultant?',
        a: 'The decision you face, last year’s basic figures, what you have already tried, and the names of three people they should talk to. Also prepare one uncomfortable fact. The sooner it is on the table, the less you pay to have it discovered.',
      },
    ],
    takeaways: [
      'Hire for one decision and one date.',
      'Send every candidate the same one-page brief.',
      'Try a small change while they are still with you.',
      'Ask what would make the advice wrong.',
      'Agree an early point at which either side may stop.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'how-to-find-a-business-mentor-2027',
    tag: 'Advisory',
    title: {
      before: 'How to Find a Business Mentor in 2027: ',
      em: 'Ask One Good Question, Not “Will You Mentor Me?”',
    },
    plainTitle:
      'How to Find a Business Mentor in 2027: Ask One Good Question, Not “Will You Mentor Me?”',
    standfirst:
      '“Will you be my mentor?” asks a stranger to accept an unpaid job without a description. “How did you choose your first warehouse?” gets an answer.',
    description:
      'How to find a business mentor: where to look, a message that gets a reply, how to run the first conversation, what to give back and when to pay for advice.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/mentor-conversation.png',
    related: ['business-consultant-for-small-business-2027', 'startup-consultant-2027'],
    tldr:
      'To find a business mentor, look for somebody who solved your present problem a few years ago, and not for the most famous person you can think of. Send a short message with one particular question. Use their advice, then write to say what happened. That second message is what turns a conversation into mentoring. If you need work done, regular time or somebody to be responsible for a result, pay a consultant.',
    body: [
      h2('What is a business mentor?'),
      p('A person who has been where you are going, and is willing to talk about it now and then. They are usually not paid. They do not do your work, and they do not decide for you. You bring a question, and they bring the memory of getting it wrong.'),
      h2('Who makes a good mentor?'),
      p('Someone three to seven years ahead of you. The founder of a very large company may be inspiring, but has probably forgotten what it is like to have eleven employees and one toilet. Someone who hired a first manager in 2022 remembers it well.'),
      table(
        ['Look for', 'Be careful with'],
        ['Has solved the problem you have now', 'Is famous for something else'],
        ['Tells you what went wrong', 'Only has success stories'],
        ['Asks questions', 'Gives answers before you finish'],
        ['Has no share in your choice', 'Would sell you something as a result'],
        ['Can disagree with you kindly', 'Always agrees']
      ),
      h2('Where do you find one?'),
      ul(
        'Suppliers and customers who are ahead of you. They already know your work.',
        'A former boss or a colleague who started something.',
        'Your trade association, chamber of commerce or alumni group.',
        'Mentoring schemes run by governments, banks and charities. Many countries have them.',
        'Guests on small podcasts in your field. They like talking about their work, and few people write to them.',
        'Businesses like yours in another city or country, since they do not compete with you.'
      ),
      h2('What do you write?'),
      p('Five lines. Who you are, why them, one question, how long it will take, and an easy way to say no.'),
      note(
        'A message you can adapt',
        'Hello Maria, I run a bakery with nine people in Porto. In your talk you said your second shop nearly closed the first. We are about to sign for ours. What would you check before signing, if you could do it again? A two-line reply would help, or fifteen minutes on the phone if that is easier. If you are too busy, I completely understand.'
      ),
      p('It is about her experience, it can be answered from a train, and it does not ask for a commitment. If there is no reply, write once more after two weeks and then leave it.'),
      h2('How do you run the first conversation?'),
      ol(
        'Explain the situation in two minutes. Practise it, because most people take ten.',
        'Ask the question.',
        'Listen, and ask “What happened then?”',
        'Do not defend yourself when they find a hole. Write it down.',
        'Finish on time. Say what you are going to do.'
      ),
      sheet(
        'mentor-conversation',
        'Mentor conversation sheet with the situation in three lines, one question, what they said, what you did and the message you sent back',
        'A blank conversation sheet made for this article. The last box, what you told them afterwards, matters most.'
      ),
      h2('How does it turn into mentoring?'),
      p('Through the follow-up. Three weeks later, write: “You told me to check the loading times. I did, and the street closes at ten. We are taking a different unit. Thank you.” Hardly anybody does this. It shows that their time had a result, so they will gladly give you more of it. After two or three such rounds you have a mentor, and nobody had to use the word.'),
      h2('What can you give back?'),
      p('More than you think. A customer, a good candidate, a fact from your market, an honest opinion on their new product. Ask what they are working on. And one day, answer a message from someone who is three years behind you.'),
      h2('How often should you meet?'),
      p('As often as you have a real question. Once every month or two is plenty. Regular meetings with nothing to ask become a polite duty for both. Have two or three people for different subjects, and do not make one person your answer to everything.'),
      h2('When should you pay for it?'),
      table(
        ['Your need', 'Look for'],
        ['An opinion now and then', 'A mentor, unpaid'],
        ['Regular sessions to improve how you work', 'A coach, paid'],
        ['A problem studied and solved', 'A consultant, paid'],
        ['A legal or tax answer', 'A professional who is responsible for it']
      ),
      p('Paid mentoring schemes exist, and some are good. Ask what you get, how often, from whom, and how you may leave. Read [what to check before you choose an online coach](/blog/how-to-choose-an-online-business-coach-2027) first.'),
      h2('What should you never do?'),
      p('Ask for money or investment while calling it advice. Share their private remarks with others. Follow the advice without thinking, and then blame them for it. They know their story. You know your business.'),
    ],
    faqs: [
      {
        q: 'Should a business mentor be paid?',
        a: 'Usually not, when it is an occasional conversation between two people in business. If you want fixed times, preparation and responsibility, pay for it and call it coaching or consulting. Clear terms are kinder than a favour that slowly becomes a job.',
      },
      {
        q: 'How do I ask someone to be my mentor?',
        a: 'Do not ask for the role. Ask one particular question that they can answer in a few minutes, use the answer and tell them what happened. If you both enjoy it, ask whether you may write again when you have another question.',
      },
      {
        q: 'Can a mentor be in another country?',
        a: 'Yes, and it has an advantage: you do not compete. Remember that laws, wages and customers differ, so take the way they think and not the exact numbers. Offer a time that suits them, since they are doing you the favour.',
      },
    ],
    takeaways: [
      'Look three to seven years ahead, not thirty.',
      'Ask one question they can answer on a train.',
      'Tell them what happened next.',
      'Have two or three people for different subjects.',
      'Pay when you need regular time or a result.',
    ],
    cta: {
      heading: 'Learn from people who built something',
      text: 'The podcast asks founders and specialists the questions you would ask a mentor.',
      label: 'Listen to the conversations',
      href: '/podcast',
    },
  },

  {
    slug: 'how-to-choose-an-online-business-coach-2027',
    tag: 'Advisory',
    title: {
      before: 'How to Choose an Online Business Coach in 2027: ',
      em: 'Check the Claims Before You Pay',
    },
    plainTitle:
      'How to Choose an Online Business Coach in 2027: Check the Claims Before You Pay',
    standfirst:
      'Anyone can call themselves a business coach by lunchtime today. Some are excellent. An hour of checking will tell you more than a free masterclass will.',
    description:
      'How to choose an online business coach: what to check first, questions for the first call, warning signs named by the US regulator, and terms to agree on.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/coach-check-sheet.png',
    related: ['trainer-coach-or-consultant-2027', 'how-to-find-a-business-mentor-2027'],
    tldr:
      'Choose an online business coach by what you can check. Business coaching needs no licence, so look for real work you can verify, past clients you can speak to without the coach present, and clear written terms for stopping. Be careful with guaranteed income, a “proven system” and pressure to decide today. The US Federal Trade Commission names all of these as warning signs. Try one paid session before you buy a programme.',
    body: [
      h2('What can a business coach do for you?'),
      p('Help you think, decide and keep promises to yourself. A good coach asks what you are avoiding, and asks again next week. They do not need to know your industry, although it helps. They cannot give you customers, and they should not say that they can.'),
      h2('Why should you check so carefully?'),
      p('Because the title is not protected. In the United States, the Federal Trade Commission has published several warnings on this subject, including [one in April 2026](https://consumer.ftc.gov/consumer-alerts/2026/04/how-spot-and-avoid-business-coaching-scams). It lists promises of guaranteed income, large returns and a “proven system” as signs of a likely scam, and says that honest offers do not need pressure. Those signs are useful in any country.'),
      h2('What should you check before the first call?'),
      ol(
        'What have they done themselves? Look for a company, a job or a client that exists outside their own website.',
        'Search their name with the words “complaint”, “refund” and “review”. Read past the first page.',
        'Look at the testimonials. Are there full names and companies that you can find?',
        'Find the company behind the offer, its address and the law that covers the contract.',
        'Read the refund terms before the sales page.'
      ),
      table(
        ['You see', 'What it proves', 'What to ask'],
        ['A photo with a famous person', 'That they were in the same room', 'Nothing. Move on'],
        ['“Seen in” with newspaper logos', 'Perhaps a paid article', '“May I read it?”'],
        ['A screenshot of income', 'Nothing', '“Is that sales or profit, and whose?”'],
        ['A certificate', 'That they took a course', '“What did it ask you to do?”'],
        ['A client you can phone', 'A lot', '“What do you still do differently?”']
      ),
      sheet(
        'coach-check-sheet',
        'Check sheet for choosing a business coach with claims, evidence, client calls, terms and a score for two candidates',
        'A blank check sheet made for this article. Do not score a claim until you have seen the evidence.'
      ),
      h2('What should you ask on the first call?'),
      ul(
        '“What kind of person should not work with you?”',
        '“Tell me about somebody for whom it did not work.”',
        '“Who will I speak to each week: you, or a member of your team?”',
        '“What will we have done after four weeks?”',
        '“If I stop after two months, what do I pay?”'
      ),
      p('Notice who is talking. If you came to be coached and listened to a presentation for forty minutes, you have seen the method.'),
      h2('What are the warning signs?'),
      ul(
        'A price that is only valid until midnight.',
        '“If you were serious, you would find the money.” This is pressure, not coaching.',
        'Advice to borrow or to use several credit cards.',
        'A cheap course that leads to a dearer one, and then to a dearer one.',
        'A contract that forbids you to write an honest review.',
        'Results shown without saying how many people did not reach them.'
      ),
      h2('One to one, group or recorded course?'),
      table(
        ['Format', 'Good for', 'Weak at'],
        ['One to one', 'A particular problem and honest feedback', 'It costs more, and you may feel alone'],
        ['Small group', 'Learning from others with the same worry', 'Less time for your case'],
        ['Large community', 'Company, and ideas', 'Nobody notices if you disappear'],
        ['Recorded course', 'Facts and methods', 'It cannot ask you a question']
      ),
      p('Do not pay a one-to-one price for a large community with a weekly video call.'),
      h2('How do you start safely?'),
      p('Buy one session. Bring a real decision. Afterwards ask yourself: did I say something I had not said before? Did I do something about it within the week? If both are yes, agree on a month. Then review. A long programme paid in advance removes the best tool that you have, which is the freedom to leave.'),
      h2('Is it a problem if the coach is abroad?'),
      p('Not for the conversation. It matters if something goes wrong, since it is hard to recover money from another country. Pay for shorter periods, use a payment method with some protection, and keep the terms in writing. There is more in the guide to [working with someone in another country](/blog/working-with-a-consultant-in-another-country-2027).'),
      h2('Who does not need a coach?'),
      p('Somebody who already knows what to do and lacks the hours. Hire help for the work. Someone in serious debt needs a debt adviser. And if you feel low or exhausted most of the time, please speak to a doctor or a qualified professional. A business coach is not trained for that, and a good one will tell you so.'),
      note(
        'My interest in this',
        'I offer training and advisory sessions, not a coaching programme. You could call me a competitor of the people this page is about, so check my claims as well.'
      ),
    ],
    faqs: [
      {
        q: 'Are online business coaches worth it?',
        a: 'Some are, for some people. The value comes from what you do between sessions, so it depends on you as well as on the coach. Try one paid session on a real decision. If nothing changes within two weeks, a longer programme is unlikely to help.',
      },
      {
        q: 'Do business coaches need a qualification?',
        a: 'Generally no. Coaching is not a licensed profession in most places. Some coaches belong to associations with training and a code of ethics. That is a good sign, but it does not tell you whether they understand business. Check their experience separately.',
      },
      {
        q: 'What should I do if I think I was cheated by a coach?',
        a: 'Collect the contract, the messages and the payment records. Ask for a refund in writing, then talk to your bank or card company quickly, because time limits apply. Report it to the consumer protection body in your country. In the US that is ReportFraud.ftc.gov.',
      },
    ],
    takeaways: [
      'Check what exists outside their own website.',
      'Speak to a past client without the coach present.',
      'Leave when there is a guarantee or a deadline.',
      'Buy one session before a programme.',
      'Know how to stop before you start.',
    ],
    cta: CTA_TRAINING,
    sources: [
      {
        title: 'How to spot and avoid business coaching scams',
        publisher: 'US Federal Trade Commission, Consumer Advice',
        date: 'April 2026',
        href: 'https://consumer.ftc.gov/consumer-alerts/2026/04/how-spot-and-avoid-business-coaching-scams',
      },
    ],
  },

  {
    slug: 'startup-consultant-2027',
    tag: 'Growth',
    title: {
      before: 'Do You Need a Startup Consultant in 2027? ',
      em: 'What to Do Yourself, and What to Pay For',
    },
    plainTitle:
      'Do You Need a Startup Consultant in 2027? What to Do Yourself, and What to Pay For',
    standfirst:
      'There is one job a founder cannot hand to anyone: talking to the first customers. Almost everything else can be bought, borrowed or left until later.',
    description:
      'Do you need a startup consultant? What founders should do themselves, what is worth paying for at each stage, how to start small, and offers to refuse.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/founder-or-hire.png',
    related: ['how-to-find-product-market-fit-2026', 'how-to-find-a-business-mentor-2027'],
    tldr:
      'Most startups do not need a general startup consultant at the beginning. Talk to customers, sell the first ten yourself, and set the price yourself, because that is where you learn. Pay a specialist when a mistake would be costly and hard to undo: contracts, tax, regulated products, or a technical choice you cannot judge. If you do hire a consultant, buy a few hours on one question. Do not give away shares for advice.',
    body: [
      h2('What does a startup consultant do?'),
      p('It can mean almost anything: help with a plan, a pitch, a first product, sales, hiring or raising money. That is the first difficulty. A person who does all of it has probably not done any of it very often. Look for someone who has done the one thing you need next.'),
      h2('What should a founder never hand over?'),
      ul(
        'Talking to the first twenty or thirty possible customers.',
        'Making the first ten sales.',
        'Setting the first price, and hearing the reaction.',
        'Hearing the first complaints.',
        'Choosing the first two people.'
      ),
      p('If somebody else does these, you receive a summary. The summary says “positive feedback”. It leaves out the pause before the customer answered. You needed to hear the pause.'),
      h2('What is worth paying for, and when?'),
      table(
        ['Stage', 'Do it yourself', 'Worth paying for'],
        ['An idea', 'Conversations, a simple page, a test by hand', 'An hour with a lawyer if your field is regulated'],
        ['First customers', 'Selling, delivering, listening', 'An accountant, and an agreement between founders'],
        ['Repeat sales', 'Writing down how a sale happens', 'Help with a first sales process or hire'],
        ['Growing', 'Choosing direction, and people', 'Specialists in finance, hiring, security'],
        ['Raising money', 'The story and the numbers', 'A lawyer who has seen many such agreements']
      ),
      p('Agree on paper with your co-founder in the second stage and not in the fourth. It is a dull afternoon at the start and a terrible year later on.'),
      sheet(
        'founder-or-hire',
        'Sheet to sort tasks into founder only, ask a mentor, pay a specialist and leave for later, with the reason for each',
        'A blank sorting sheet made for this article. If everything lands in “leave for later”, look at the first box again.'
      ),
      h2('How do you decide on a particular task?'),
      p('Ask two questions. Can I undo it if I get it wrong? Will I learn something about customers by doing it? If you can undo it and will learn, do it yourself. If you cannot undo it and will learn nothing about customers, pay someone. Registering a company in the wrong form is hard to undo. A plain home page is not.'),
      h2('How should you work with a consultant if you hire one?'),
      ol(
        'Write the question in one line. “Is this price model usable for schools?”',
        'Buy two to five hours, not a monthly contract.',
        'Send your notes in advance, so that you do not pay to tell the story.',
        'Ask them to argue against you.',
        'Do one thing they suggested within a week. Then decide whether to buy more.'
      ),
      h2('Should you give shares to an adviser?'),
      p('Be slow. Shares are the most expensive money you will ever spend, if the company does well. If somebody asks for a share in return for advice and introductions, offer a fee for a first piece of work. If you both later agree on shares, have a lawyer write it so that they are earned over time and stop when the help stops.'),
      h2('Which offers should you refuse?'),
      table(
        ['The offer', 'The trouble with it'],
        ['“I will write your business plan”', 'You will not be able to defend it'],
        ['“I will introduce you to investors for a fee in advance”', 'You pay whether or not anything happens, and in some countries it needs a licence'],
        ['“I will find your product market fit”', 'Only customers can show you that'],
        ['“We build your product and you pay later”', 'Read who owns the code until then'],
        ['“Our programme takes only 20 percent”', 'Compare it with what you would give an early investor']
      ),
      h2('What if you have no money for help?'),
      p('Good. It makes the first year clearer. Use public start-up programmes, university clinics and free legal evenings, which exist in many cities. Trade your skill for somebody else’s. And [ask one good question](/blog/how-to-find-a-business-mentor-2027) of someone who did this five years ago.'),
      h2('How do you know you are ready to pay for sales help?'),
      p('When you can describe how the last five customers bought, and the steps look alike. Before that, there is nothing to improve, only something to discover. The article on [product market fit](/blog/how-to-find-product-market-fit-2026) has a simple test for it.'),
      h2('Who does benefit from a startup consultant early?'),
      p('A founder in a regulated field, such as health, food, finance or children’s products. A founder who is entering a country they do not know. And a technical founder with a finished product and real fear of selling, provided the consultant sits next to them on the calls and does not make the calls for them.'),
      note(
        'My interest in this',
        'I work with founders on sales, brand and automation. If you have fewer than ten customers, a mentor and thirty phone calls will probably help you more than I can.'
      ),
    ],
    faqs: [
      {
        q: 'What is the difference between a startup consultant and a startup mentor?',
        a: 'A mentor shares experience in occasional, usually unpaid conversations. A consultant is paid to work on a question and deliver something. Early on, mentors are often enough. Pay when you need work done, or somebody who is responsible for the answer.',
      },
      {
        q: 'How much should a startup spend on consultants?',
        a: 'As little as you can before you have repeat customers. Put money first into things that are hard to undo, such as legal and tax basics. After that, spend on whatever is slowing down customers who already want to buy.',
      },
      {
        q: 'Can a consultant help me raise money?',
        a: 'They can help you prepare numbers, practise questions and avoid mistakes in the documents. They cannot replace you in the meeting, since investors are choosing you. Be careful with large payments in advance for introductions, and check whether the person needs a licence.',
      },
    ],
    takeaways: [
      'Make the first ten sales yourself.',
      'Pay for what is hard to undo.',
      'Buy hours on one question, not a contract.',
      'Do not give shares for general advice.',
      'Help with sales comes after five similar sales.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'virtual-keynote-speaker-2027',
    tag: 'Speaking',
    title: {
      before: 'Virtual Keynote Speaker in 2027: ',
      em: 'How to Plan a Talk People Stay For',
    },
    plainTitle:
      'Virtual Keynote Speaker in 2027: How to Plan a Talk People Stay For',
    standfirst:
      'In a hall, leaving early means walking past forty people. On a screen, it takes one click. A virtual keynote has to earn every ten minutes.',
    description:
      'How to book and plan a virtual keynote speaker: length, format, what to ask before you book, a technical check, and how to keep an online audience involved.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/virtual-talk-run-sheet.png',
    related: ['how-to-brief-a-keynote-speaker-2027', 'virtual-sales-training-2027'],
    tldr:
      'For a virtual keynote, plan 20 to 30 minutes of talk and at least 15 minutes of questions. Choose a speaker who will change the talk for your audience, and ask to see an unedited recording of an online session. Hold a technical check two days before, with the same room, computer and connection. Give one person the job of handling the chat, and have a plan for the moment the speaker’s internet fails.',
    body: [
      h2('When is a virtual keynote a good choice?'),
      p('When your people are in many places, when the budget should go to the content and not to flights, or when the right speaker lives far away. It is a weaker choice when the real purpose is for people to meet. Then spend the money on dinner.'),
      h2('How long should it be?'),
      p('Shorter than on a stage. Plan 20 to 30 minutes, then questions. If you have an hour in the programme, do not ask the speaker to fill it. Use a talk, a short exercise and a conversation.'),
      table(
        ['Minutes', 'What happens'],
        ['0 to 3', 'The host says why this talk, today, for these people'],
        ['3 to 13', 'First part: one idea and one story'],
        ['13 to 17', 'The audience answers one question in the chat'],
        ['17 to 30', 'Second part: what to do with it'],
        ['30 to 45', 'Questions, read out by the host'],
        ['45 to 50', 'Everyone writes down one thing they will do this week']
      ),
      h2('How do you choose the speaker?'),
      p('Ask for a recording of a full online talk, not a showreel. A showreel shows you applause from a room. You want to see how they look at a camera, how they deal with silence, and whether you are still listening after eight minutes.'),
      ul(
        '“What would you want to know about our people?”',
        '“Which part of your usual talk would you leave out for us?”',
        '“How do you involve people who have their cameras off?”',
        '“What do you do if your connection drops?”',
        '“May we record it, who may watch it, and for how long?”'
      ),
      p('Settle the last question in writing. Many speakers charge separately for recordings, and that is reasonable. After you have chosen, send a proper brief. [This guide](/blog/how-to-brief-a-keynote-speaker-2027) shows what to put in it.'),
      h2('What should you check technically?'),
      ol(
        'Two days before, not ten minutes before.',
        'With the same computer, room, microphone and connection as on the day.',
        'Share the slides, play any video, and listen for the sound on the other side.',
        'Look at the light. A window behind the speaker makes a silhouette.',
        'Exchange phone numbers. Email is useless when the internet is down.',
        'Send the slides to the host as a backup.'
      ),
      sheet(
        'virtual-talk-run-sheet',
        'Virtual talk run sheet with time, what happens, who is responsible, what is on screen and the plan if it fails',
        'A blank run sheet made for this article. The last column is the one that will save the day.'
      ),
      h2('Who does what on the day?'),
      table(
        ['Role', 'Job'],
        ['Host', 'Opens, introduces, reads the questions, keeps the time'],
        ['Chat person', 'Greets people, answers small problems, collects questions'],
        ['Technical person', 'Lets people in, mutes, records, shares the backup slides'],
        ['Speaker', 'Speaks. Nothing else']
      ),
      p('In a small company two people can cover the first three. One cannot.'),
      h2('How do you get questions from a quiet audience?'),
      p('Prepare two real ones. Ask colleagues in advance what they would like to know, and let the host begin with those. Let people send questions without a name. Do not say “Any questions?” and wait, since silence online feels three times as long. Say, “Anil asked this last week, and I would like to hear the answer.”'),
      h2('How do you deal with time zones?'),
      p('Be honest about who is suffering. If a third of your people would have to join at midnight, hold it twice, or record it and arrange a live question session for them at a fair hour. Put the time in the invitation for each main location, and check the date of the clock changes. They fall on different weekends in Europe and in North America.'),
      h2('What do you do after the talk?'),
      p('Within a day, send one page: the main idea, the exercise, the link if you have permission, and what the company will do about it. Two weeks later, ask five people what they remember and what they did. That tells you more than a score out of ten.'),
      h2('When should you not book a speaker?'),
      p('When the message is yours to give. If there is bad news, a change in direction or an apology to make, a guest cannot make it for you. And when you want a skill to improve, book a [training session](/blog/virtual-sales-training-2027). A talk can make people want to change. It cannot let them practise.'),
      note(
        'My interest in this',
        'Speaking is part of my work, so I gain when companies book speakers. Ask me the same questions you would ask anyone else.'
      ),
    ],
    faqs: [
      {
        q: 'Is a virtual keynote cheaper than an in-person one?',
        a: 'You save travel, hotels and usually some of the speaker’s time. The fee itself may be lower or the same, because the preparation does not change. Ask what is included: a call before, changes for your audience, questions, and the right to use a recording.',
      },
      {
        q: 'Should a virtual keynote be live or recorded?',
        a: 'Live, if you want questions and a sense of occasion. A good compromise is a recorded talk with the speaker present in the chat, followed by live questions. A recording alone is a video, and people will plan to watch it later.',
      },
      {
        q: 'What if the speaker’s internet fails?',
        a: 'Agree in advance. The host talks to the audience for two minutes while the speaker joins again by phone. If that fails, the host shows the backup slides or begins a discussion in small groups. Tell people what is going on. They are patient when they know.',
      },
    ],
    takeaways: [
      'Plan 20 to 30 minutes, plus real time for questions.',
      'Watch an unedited online talk before you book.',
      'Hold the technical check two days before.',
      'Give the chat to one person.',
      'Decide in advance what happens if the line drops.',
    ],
    cta: CTA_SPEAKING,
  },

  {
    slug: 'working-with-a-consultant-in-another-country-2027',
    tag: 'Advisory',
    title: {
      before: 'Working With a Consultant in Another Country in 2027: ',
      em: 'What to Agree First',
    },
    plainTitle:
      'Working With a Consultant in Another Country in 2027: What to Agree First',
    standfirst:
      'Hiring someone in another country is easy to do and easy to do carelessly. Most of the trouble comes from five small things that nobody wrote down.',
    description:
      'Hiring a trainer or consultant in another country: how to handle time zones, contracts, payment, data and culture, with a checklist to agree before you start.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/cross-border-checklist.png',
    related: ['business-consultant-for-small-business-2027', 'how-to-get-overseas-clients-2027'],
    tldr:
      'Before you work with a consultant in another country, agree on five things in writing: the hours when you can both talk, the currency and who pays the bank charges, which country’s law applies, where your data will be kept, and what happens if either side wants to stop. Begin with one small paid piece of work. Check tax on foreign services with your accountant, and check visa rules before anyone travels to work with you.',
    body: [
      h2('Why hire someone from another country?'),
      p('To find a skill you cannot find nearby, a view from outside your market, or a price that lets a small company afford experienced help. It suits work that happens on a screen or in a conversation, such as advice, training, writing, design and most automation. It suits work on a shop floor or in a warehouse much less.'),
      h2('How much of the day do you share?'),
      p('Work it out before you like each other. This table shows how much of a nine-to-six day in January overlaps for someone in India who works from ten in the morning to nine at night.'),
      table(
        ['Your city', 'Hours in common', 'When it is, for you'],
        ['Dubai', '9', 'The whole working day'],
        ['London', '6.5', 'From 9:00 until about 15:30'],
        ['Singapore', '5.5', 'From about 12:30 until 18:00'],
        ['Sydney', '2.5', 'From about 15:30 until 18:00'],
        ['New York', '1.5', 'From 9:00 until about 10:30']
      ),
      p('Six hours is comfortable. With one or two, you need a different way of working: a fixed call twice a week, and everything else in writing. That can work very well, if both know it from the beginning. Check again when the clocks change.'),
      h2('What should the contract say?'),
      ul(
        'What will be delivered, by whom and by when.',
        'The currency, the amount, and who pays bank and exchange charges.',
        'When invoices are paid, and what happens if they are not.',
        'Which country’s law applies, and how you will settle a disagreement.',
        'Who owns the work once it is paid for.',
        'Confidentiality, and the return or deletion of your files.',
        'How either side can stop, with how much notice.'
      ),
      p('Be realistic about the law. For a small contract, taking somebody to court in another country is rarely worth it. Your real protection is to pay in small steps as the work arrives. For a large one, ask a lawyer.'),
      sheet(
        'cross-border-checklist',
        'Checklist for working with someone in another country covering hours, money, law, data, tax, travel and how to stop',
        'A blank checklist made for this article. Go through it together on the first call. It takes twenty minutes.'
      ),
      h2('What about tax?'),
      p('Ask your accountant two questions before the first invoice. Do we have to account for VAT, GST or sales tax on a service bought from abroad? Do we have to hold back any tax from the payment? The answers depend on both countries and on the kind of work. If tax is held back, agree beforehand whether the price is before or after it, because this is a common cause of bad feeling.'),
      p('Also be sure that it is a contract for services and not a hidden job. If the person works only for you, at your hours, under your manager, some countries may treat them as your employee.'),
      h2('How do you protect your data?'),
      ol(
        'Send as little as possible. Training can use real cases with the names removed.',
        'Give access to your system. Do not send files that will live in two places.',
        'Use separate logins, and close them on the last day.',
        'Ask which tools they use, including AI tools, and where these keep data.',
        'If personal data leaves the UK or the EU, special rules on transfers apply. Get advice before you send it.'
      ),
      h2('What should you know about working styles?'),
      p('Less than the books say, and a little more than nothing. People differ inside every country. But some habits are common, and it helps to talk about them.'),
      table(
        ['The moment', 'What can go wrong', 'What to say early on'],
        ['“Yes, it is possible”', 'It meant “I heard you”', '“Tell me what would make this difficult”'],
        ['“Not bad”', 'It was praise, and it sounded like criticism', '“On a scale of ten, where are we?”'],
        ['“By the end of the day”', 'Whose day?', '“By 17:00 your time, on Thursday”'],
        ['Silence on a call', 'Agreement, doubt or a bad line', '“What do you think of it, honestly?”']
      ),
      p('Holidays matter as well. Exchange the lists in the first week. Nobody in your office will remember Diwali, Eid or the August bank holiday of the other side.'),
      h2('Can they come and work at your office?'),
      p('Perhaps, but check first. Coming for a meeting and coming to deliver paid training may fall under different visa rules. Look at the official immigration site of the country that will be visited, for that person’s nationality, before you book a flight. The person who travels carries the risk at the border.'),
      h2('How should you start?'),
      p('With one paid piece of work that takes two weeks or less. An imagined example: a shop-fitting company in Leeds asks a trainer in India for one ninety-minute session with eight salespeople, on their own calls, with a short review two weeks later. At the end they will know about punctuality, preparation, accent, the invoice and the follow-up. No reference call would have told them all of it.'),
      h2('When should you hire locally?'),
      p('When the work depends on local law, local relationships or being physically there. When the matter is urgent, and a nine-hour wait would hurt. And when your team is already unsure about change. Somebody they can have lunch with may simply do better.'),
      note(
        'My interest in this',
        'I live in India and offer remote sessions, so I am describing my own situation from the other side. The table above uses working hours like mine.'
      ),
    ],
    faqs: [
      {
        q: 'Is it legal to hire a consultant from another country?',
        a: 'In general, yes, for services delivered remotely. You still have to follow your own tax rules, data protection rules and any sanctions. Some professions, such as law, audit or medicine, need a local licence. Check with your accountant or lawyer for your own case.',
      },
      {
        q: 'How do you pay a consultant in another country?',
        a: 'By bank transfer or through a payment service, against an invoice that names the work, the currency and the date. Compare the exchange rate as well as the fee. Ask what documents the consultant needs from you, since many countries want proof of where the money came from.',
      },
      {
        q: 'How do you manage a big time difference?',
        a: 'Fix one or two calls a week in the hours you share, and share the inconvenience. Write everything else down: what was decided, who does what, and by when in whose time. A short recorded video often explains more than a long email.',
      },
    ],
    takeaways: [
      'Count the hours you share before you sign.',
      'Write down currency, charges, law and data.',
      'Pay in small steps as work arrives.',
      'Ask your accountant about tax before the first invoice.',
      'Start with two weeks, not a year.',
    ],
    cta: CTA_TRAINING,
  },

  {
    slug: 'b2b-cold-email-rules-by-country-2027',
    tag: 'Compliance',
    title: {
      before: 'B2B Cold Email Rules in 2027: ',
      em: 'US, UK, Canada and Australia Compared',
    },
    plainTitle:
      'B2B Cold Email Rules in 2027: US, UK, Canada and Australia Compared',
    standfirst:
      'The same email can be allowed in Chicago, allowed with care in London, and against the law in Sydney. The rules usually follow the person who receives it, not the person who sends it.',
    description:
      'B2B cold email rules compared for the US, UK, Canada and Australia: who needs consent, what each email must contain, opt-out times, and safer ways to begin.',
    ...PUBLISHED,
    readTime: '7 min read',
    image: '/journal/cold-email-check.png',
    related: ['lead-qualification-2027', 'how-to-get-overseas-clients-2027'],
    tldr:
      'In the US, you may send a first business email without consent, if it is honest, has a postal address and lets people opt out. In the UK, you may email companies without consent, but sole traders and some partnerships are treated like private individuals. Canada and Australia generally want consent first, with narrow exceptions. Rules for the recipient’s country can apply even if you send from abroad. When unsure, do not send a bulk email. Contact one person, for one reason.',
    body: [
      note(
        'General information, not legal advice',
        'This page summarises guidance published by four regulators, read in December 2026. It leaves out details and exceptions. Ask a lawyer before you run a campaign.'
      ),
      h2('How do the four countries compare?'),
      table(
        ['', 'United States', 'United Kingdom', 'Canada', 'Australia'],
        ['Consent before the first business email?', 'Not required', 'Not for companies. Yes for sole traders and some partnerships', 'Yes, express or implied', 'Yes, express or inferred'],
        ['Must say who you are', 'Yes', 'Yes', 'Yes', 'Yes'],
        ['Postal address', 'Required', 'A valid contact address for opting out', 'Contact details required', 'Contact details required'],
        ['Way to opt out', 'Required', 'Required', 'Required', 'Required'],
        ['Time to act on it', '10 business days', 'Stop as soon as you can', '10 business days', '5 business days']
      ),
      h2('What does the United States ask for?'),
      p('The law is called CAN-SPAM. The [Federal Trade Commission’s guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) says clearly that it makes no exception for business email. You do not need permission first. You do need:'),
      ul(
        'True sender details, and a subject line that matches the message.',
        'A clear sign that it is an advertisement.',
        'Your valid physical postal address.',
        'A clear way to opt out that works for at least 30 days and costs nothing.',
        'To act on an opt-out within 10 business days.'
      ),
      p('If an agency sends for you, you are still responsible. Individual states have rules of their own as well.'),
      h2('What does the United Kingdom ask for?'),
      p('Here it depends on who receives it. According to the [Information Commissioner’s Office](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/), the consent rule for marketing email does not cover companies. It does cover sole traders and some partnerships, who are treated as individuals.'),
      p('You often cannot tell from an address which one it is. The regulator’s advice is to treat a doubtful case as an individual. And if you use a named person’s address, UK data protection law applies too. So you need a proper reason to hold it, you must say who you are, and you must stop when asked.'),
      h2('What does Canada ask for?'),
      p('Consent first. The [Canadian regulator’s answers](https://crtc.gc.ca/eng/com500/faq500.htm) say that messages sent to Canada from another country must also follow the law. The sender needs consent, must give identification and must include an unsubscribe option.'),
      p('Consent can be implied in some cases. One is a business address that somebody has published openly, with no note refusing such messages, when your message is about that person’s role. A list that somebody sold you does not give you that by itself. It is up to you to prove consent, so keep a record of where and when you saw the address.'),
      h2('What does Australia ask for?'),
      p('Consent first as well. The [Australian regulator](https://www.acma.gov.au/spam-compliance-alerts) allows it to be inferred in some cases, for example from an existing relationship when the product is related to it. It has also warned that you cannot infer consent only because a contact detail is published online. An opt-out must be easy, free and carried out within 5 business days. Asking for consent by email can itself be a marketing email, so use another way to begin.'),
      sheet(
        'cold-email-check',
        'Check sheet to complete before sending a business email abroad, with country, type of recipient, consent, source and opt-out',
        'A blank check sheet made for this article. If you cannot say where the address came from, do not send.'
      ),
      h2('What about other countries?'),
      p('Do not assume. Countries in the EU share data protection law, but their rules on business email differ from one another. South Africa, Singapore, New Zealand and the Gulf states have their own. If you cannot find the regulator’s own page in twenty minutes, use another way to make contact until somebody can advise you.'),
      h2('What does a careful first email look like?'),
      note(
        'An imagined example, to a limited company in the UK',
        'Subject: Your loading bay times. Hello Ms Khan, your site says you deliver before 7 in the morning. We make a dock light that stays on in the cold. Is dark loading a problem for you in winter? If not, just reply “no” and I will not write again. [Name, company, postal address, phone]'
      ),
      p('It is about one thing she published, it asks one question, and it is easy to refuse. That is good manners, and most of the law asks for little more. It is also the only kind of cold email that people answer.'),
      h2('What are better ways to begin?'),
      ul(
        'An introduction from someone you both know.',
        'A useful comment on something they wrote, and then a conversation there.',
        'A podcast or a trade event in their country.',
        'A phone call, after you have checked that country’s calling rules and do-not-call lists.',
        'Something on your site that answers their question, so that they write to you.'
      ),
      p('For [finding clients in another country](/blog/how-to-get-overseas-clients-2027), these usually begin better than a list of addresses does.'),
      h2('Who should not send cold emails?'),
      p('Anyone with a bought list, in any of these countries. Anyone who cannot stop writing to a person across all their tools on the same day. And anyone whose message would be the same with a different company name at the top. The law may allow it in some places. Your reputation, and your ability to reach any inbox at all, will still suffer.'),
    ],
    faqs: [
      {
        q: 'Is cold emailing legal?',
        a: 'It depends on the country of the person who receives it. In the US it is allowed under conditions. In the UK it is allowed to companies, but not to sole traders without consent. Canada and Australia generally require consent. Everywhere you must say who you are and let people opt out.',
      },
      {
        q: 'Do these rules apply if I send from India?',
        a: 'They can. The Canadian regulator says so clearly for messages sent into Canada, and other countries also look at where the recipient is. Even if enforcement across borders is difficult, email providers will block senders that people report.',
      },
      {
        q: 'Do the same rules cover LinkedIn messages?',
        a: 'Not always. Some laws cover any electronic message to an account, and LinkedIn has its own rules on automation and volume. Treat it the same way: one person, one reason, and stop when they do not answer.',
      },
    ],
    takeaways: [
      'Look at where the reader is, not where you are.',
      'US: honest details, an address and an opt-out.',
      'UK: companies yes, sole traders only with consent.',
      'Canada and Australia: consent first.',
      'Keep a note of where every address came from.',
    ],
    cta: CTA_SALES,
    sources: [
      {
        title: 'CAN-SPAM Act: A Compliance Guide for Business',
        publisher: 'US Federal Trade Commission',
        date: 'read December 2026',
        href: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business',
      },
      {
        title: 'Business-to-business marketing',
        publisher: 'Information Commissioner’s Office, UK',
        date: 'read December 2026',
        href: 'https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/',
      },
      {
        title: 'Frequently Asked Questions about Canada’s Anti-Spam Legislation',
        publisher: 'Canadian Radio-television and Telecommunications Commission',
        date: 'read December 2026',
        href: 'https://crtc.gc.ca/eng/com500/faq500.htm',
      },
      {
        title: 'Spam compliance alerts',
        publisher: 'Australian Communications and Media Authority',
        date: 'read December 2026',
        href: 'https://www.acma.gov.au/spam-compliance-alerts',
      },
    ],
  },

  {
    slug: 'how-to-get-overseas-clients-2027',
    tag: 'Growth',
    title: {
      before: 'How to Get Overseas Clients in 2027: ',
      em: 'A Plan for Small Service Companies',
    },
    plainTitle:
      'How to Get Overseas Clients in 2027: A Plan for Small Service Companies',
    standfirst:
      'You do not need to “go global”. You need one client, in one country, for one service, who pays on time. Then find out why they chose you.',
    description:
      'How a small service company can get its first overseas client: choose one country, change the offer, build trust, set a price, and handle invoices from India.',
    ...PUBLISHED,
    readTime: '7 min read',
    image: '/journal/first-country-chooser.png',
    related: ['b2b-cold-email-rules-by-country-2027', 'working-with-a-consultant-in-another-country-2027'],
    tldr:
      'To get your first overseas client, choose one country where you share working hours and already know a few people. Offer one clearly described service with a small first step, priced in the client’s currency. Begin with ten people you know and ask for introductions before you pay for ads. Put time zone, payment and references on one page. If you invoice from India, ask your CA about a Letter of Undertaking before the first bill.',
    body: [
      h2('How do you choose the first country?'),
      p('Not by size. The largest market has the most competitors and often the least patience for someone new. Score each country on five simple questions.'),
      table(
        ['Question', 'Why it matters'],
        ['How many working hours do we share?', 'With under two hours, every question takes a day'],
        ['Whom do we already know there?', 'One warm contact is worth more than a thousand clicks'],
        ['Can we do the work in their language?', 'Good enough for email may not be good enough for a workshop'],
        ['Do they buy this from outsiders?', 'Some services need a local licence, or a local face'],
        ['Will they pay a price that suits us?', 'Work it out after bank charges, tax and longer calls']
      ),
      sheet(
        'first-country-chooser',
        'Sheet to compare four countries on shared hours, contacts, language, rules and price, with a total and one choice',
        'A blank chooser made for this article. Fill in the contacts row with names, not with a number.'
      ),
      p('Then choose one, and stay with it for six months. Three countries at once means three sets of holidays, rules and hours, and no reputation in any of them.'),
      h2('How should you change your offer?'),
      p('Make it smaller and clearer. A stranger abroad cannot visit your office, so reduce what they have to believe. Here is an imagined example of an accounting support firm in Pune.'),
      table(
        ['At home', 'For a first client in the UK'],
        ['“Complete accounting solutions”', '“We clear your unmatched bank entries every Friday”'],
        ['Price on request', 'A fixed monthly price in pounds, for up to a stated number of entries'],
        ['A one-year agreement', 'One paid month, then decide'],
        ['“24/7 support”', '“We answer between 9:00 and 15:30 UK time”']
      ),
      p('The second column promises less. It is much easier to say yes to.'),
      h2('How do you find the first client?'),
      ol(
        'List ten people who live there, have worked there or sell there. Include old colleagues and suppliers.',
        'Ask each for advice and not for business: “Who has this problem? How do they solve it today?”',
        'Ask your present clients whether they have a branch, a parent company or a friend there.',
        'Be a guest on two small podcasts in that market. The Journal has [a guide to pitching](/blog/how-to-get-on-podcasts-as-a-guest-2026).',
        'Answer questions in a trade group for their industry, in their hours.',
        'Only then test an advertisement, with an amount you can afford to lose.'
      ),
      p('If you want to write to strangers, first read [the email rules for that country](/blog/b2b-cold-email-rules-by-country-2027). They differ more than you would think.'),
      h2('How do you build trust from far away?'),
      p('Remove doubts one at a time. Put these on one page for international clients.'),
      ul(
        'Who will do the work, with a face and a full name.',
        'Your working hours, written in their time.',
        'A short video in which you explain one thing well. It answers the question about language without a word about it.',
        'A client they can call. A client at home is fine if the work was the same.',
        'How you handle their data.',
        'How payment works, and what happens if they are not happy with the first month.'
      ),
      p('Do not pretend to be local. A rented address and a borrowed phone code will be discovered, and then everything else you said is in doubt. “We are in Pune, and we start before you do” is a better sentence.'),
      h2('How should you set the price?'),
      p('By what the work is worth to them, and not by what it costs you at home with something added. A price that is far too low worries careful buyers. Quote in their currency, say what is included, and decide who pays the bank charges. Then [work out your real margin](/blog/how-to-calculate-profit-margin-2027) with the exchange rate moving five percent against you. If that hurts, the price is too thin.'),
      h2('What about invoices and tax from India?'),
      p('A service to a client abroad may count as an export under GST. If it meets all the conditions, a registered business can bill without charging the tax by filing a Letter of Undertaking. The [GST portal’s guide](https://tutorial.gst.gov.in/userguide/refund/Furnishing_of_Letter_of_Undertaking.htm) shows how to file it, in Form GST RFD-11. The conditions include where the client is, where the service is considered to be supplied, and how the money is received.'),
      p('Ask your chartered accountant before the first invoice. Bring three questions: does our service qualify, which bank papers should we keep, and does the client have to hold back tax in their country? Services that involve agents or work done on site can be treated differently. This is general information and not tax advice.'),
      h2('How do you get paid safely?'),
      ul(
        'Take the first payment before the work begins, or at least half.',
        'Bill in short periods. A month is better than a quarter.',
        'Write the due date as a date.',
        'Agree beforehand which bank charges each side pays.',
        'Stop politely when a payment is late. It is very hard to collect across a border.'
      ),
      h2('What should you learn from the first client?'),
      p('After three months, ask: why did you choose us and not somebody nearby? What worried you? Whom else did you consider? Write down the words. That answer is your message for the second client. It is seldom the price, and quite often something you had thought was ordinary.'),
      h2('Who should not try this yet?'),
      p('A company whose clients at home are unhappy. Distance makes every weakness larger. Also a business that needs money next month. A first client abroad can take half a year. And if you would do it mainly to say that you are international, a framed map is cheaper.'),
    ],
    faqs: [
      {
        q: 'How can a small company in India get clients in the UK or US?',
        a: 'Start with people you already know there, and offer one small, clearly described service. The UK shares about six working hours a day with India, and the east coast of the US about one or two in winter, so many small teams find the UK easier to begin with.',
      },
      {
        q: 'Do I need a company in the client’s country?',
        a: 'Usually not for remote services. A client may prefer it for large contracts, and some regulated work needs local registration. If you open an office or place people there, tax and employment rules change. Ask an adviser in that country first.',
      },
      {
        q: 'Should I charge overseas clients more?',
        a: 'Charge for the value and for the extra effort: calls outside your normal hours, bank charges, longer sales. Do not invent a higher price just because of the address. Clients talk to each other, and you should be able to explain the difference.',
      },
    ],
    takeaways: [
      'Choose one country and stay for six months.',
      'Offer something small that is easy to accept.',
      'Start with ten people you know.',
      'Say honestly where you are, and which hours you work.',
      'Ask your CA about the LUT before the first invoice.',
    ],
    cta: CTA_SALES,
    sources: [
      {
        title: 'Filing of Letter of Undertaking for Export of Goods or Services (Form GST RFD-11)',
        publisher: 'GST Portal, Government of India',
        date: 'read December 2026',
        href: 'https://tutorial.gst.gov.in/userguide/refund/Furnishing_of_Letter_of_Undertaking.htm',
      },
    ],
  },
];
