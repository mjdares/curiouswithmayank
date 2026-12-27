import type { Post } from './posts';
import { CTA_AI, CTA_SALES, h2, note, ol, p, sheet, table, ul } from './posts-2027';
import { CTA_SPEAKING, CTA_TRAINING } from './posts-2027-working';

/**
 * Speaking, leading, selling, brand and AI: the subjects Mayank works in. Same
 * rules as posts-2027.ts: one page per question, nothing invented, every
 * example labelled as imagined.
 */

const PUBLISHED = { date: '27 December 2026', isoDate: '2026-12-27' };

export const posts2027Core: Post[] = [
  {
    slug: 'public-speaking-tips-2027',
    tag: 'Speaking',
    title: { before: 'Public Speaking Tips for 2027: ', em: 'Fifteen, in the Order You Need Them' },
    plainTitle: 'Public Speaking Tips for 2027: Fifteen, in the Order You Need Them',
    standfirst:
      '“Imagine the audience in their underwear.” Please do not. Imagine that they have been sitting since nine and would like something useful.',
    description:
      'Fifteen public speaking tips sorted by when you need them: a week before, the evening before, on stage and afterwards, with a practice plan for four weeks.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/speaking-practice-sheet.png',
    related: ['how-to-overcome-stage-fear-2027', 'how-to-start-a-speech-2027'],
    sources: [
      {
        title: 'Silent Messages, with a note on when the figures do not apply',
        publisher: 'Albert Mehrabian',
        date: 'read December 2026',
        href: 'http://www.kaaj.com/psych/smorder.html',
      },
    ],
    tldr:
      'The most useful public speaking tips are about preparation and not about gestures. Decide on one message, know who is listening, practise aloud three times with a clock, and learn the first two sentences by heart. On stage, stand still, look at one person at a time, speak more slowly than feels natural and pause after important sentences. Finish early. Afterwards ask one person what they remember. Then speak again soon, because regular small talks help more than one big one.',
    body: [
      h2('What should you do a week before?'),
      ol(
        'Write down one sentence that people should remember. Everything that does not serve it goes.',
        'Ask the organiser three things: who is coming, what they know, and what comes before you.',
        'Look for one story of your own for each point. If you do not have one, use an example and say that it is made up.',
        'Practise aloud. Reading silently is not practice, because your mouth does not know the words yet.',
        'Measure the time, and then cut a fifth. On stage, everything takes longer.'
      ),
      h2('And on the evening before and the day itself?'),
      ol(
        'Learn the first two sentences and the last one by heart. Nothing else.',
        'Go into the room early. Stand where you are going to stand. Say a sentence to the last row.',
        'Test the microphone, the clicker and the light. Have the talk on paper as well.',
        'Talk to three people from the audience before you begin. After that, you are no longer speaking to strangers.'
      ),
      h2('What do you do on stage?'),
      ol(
        'Go to your place, stand, breathe out, look at someone. Then begin.',
        'Look at one person for a whole sentence. Then at another, on the other side.',
        'Pause after a number, a question or a joke. Two seconds feel like ten to you, and like two to them.',
        'Speak more slowly, and more quietly when it becomes important. People lean forward.',
        'If you forget something, go on. Nobody has your notes.',
        'Finish two minutes early, with the sentence from the beginning.'
      ),
      p('That makes fifteen. If you only take three with you, take these: one message, aloud three times, finish early.'),
      h2('Which advice can you ignore?'),
      table(
        ['Advice', 'Why not'],
        ['“Only 7 percent of the effect is in the words”', 'This comes from studies about feelings and single words. It does not apply to talks. Your content matters'],
        ['“Always begin with a joke”', 'Only if you are funny at breakfast as well'],
        ['“Look over their heads”', 'They notice'],
        ['“Use your hands like this”', 'Your hands already know what to do when you believe what you say'],
        ['“Never say er”', 'Now and then is human. A pause is better']
      ),
      h2('How do you practise over four weeks?'),
      table(
        ['Week', 'Exercise', 'Ten minutes a day'],
        ['1', 'Speak', 'Tell your phone about your day, for one minute. Listen once'],
        ['2', 'Shorten', 'Explain something from work in 60 seconds, then in 30'],
        ['3', 'Look', 'Say something in each meeting, and look at one person for a whole sentence'],
        ['4', 'Stand', 'Give a three-minute talk to five colleagues or friends']
      ),
      sheet(
        'speaking-practice-sheet',
        'Speaking practice sheet with date, where, one message, time planned and used, what one listener remembered, and one thing to change',
        'A blank sheet made for this article. The column “What one listener remembered” is the only mark that counts.'
      ),
      h2('How do you get honest feedback?'),
      p('Not with “How was I?” The answer is “Good”. Ask a person: “What do you still remember?” If they name your message, it worked. If they remember the story about the goat, but not what it was for, the story was too good or the message was too weak. Then ask, “When did you look at your phone?” Watch a recording of yourself once, first without sound and then without a picture. It is unpleasant for everybody. The second time it is easier.'),
      h2('What about being nervous?'),
      p('It does not go away, and it does not have to. Most of it cannot be seen from the third row. It becomes smaller when you know your beginning and have spoken often. If you have not slept for days because of it, look at the [plan for stage fear](/blog/how-to-overcome-stage-fear-2027). And if the fear limits your whole life, talk to a professional. That is something different from being nervous.'),
      h2('Does it work for talks online?'),
      p('Yes, with three changes. Look into the camera when it matters. Change something every few minutes: a question, a picture, a different voice. And cut the time by half once again. Nobody can walk out noiselessly from a hall, but online everyone can.'),
      h2('When should you not speak?'),
      p('When you do not know the subject. Say no, and suggest somebody who does. When a page of text would do. And when you only want to be seen. The audience can tell in the second minute.'),
      note('My interest in this', 'Speaking at business events is part of my work. The four weeks above cost nothing, and I would begin with them before booking any course.'),
    ],
    faqs: [
      { q: 'How can I improve my public speaking quickly?', a: 'Take your next occasion, however small. Write down one message, practise aloud three times and finish early. Ask one person what they remember. After five such occasions, you will notice a difference that no video can give you.' },
      { q: 'What are the most common public speaking mistakes?', a: 'Too much content, reading from the slides, speaking too fast, no pause, and running over time. All of them come from the same place: the talk was written, but never spoken aloud with a clock before the day.' },
      { q: 'How do I speak confidently in front of people?', a: 'Know your first two sentences by heart, stand still, breathe out before you begin, and speak to one person at a time. Confidence usually comes after you have done it, and not before. So begin with small groups, and do it often.' },
    ],
    takeaways: ['One message.', 'Aloud, three times, with a clock.', 'Look at one person for a whole sentence.', 'Pause after what matters.', 'Finish early, and ask what they remember.'],
    cta: CTA_SPEAKING,
  },

  {
    slug: 'impromptu-speech-2027',
    tag: 'Speaking',
    title: { before: 'Impromptu Speech in 2027: ', em: '“Would You Say a Few Words?”' },
    plainTitle: 'Impromptu Speech in 2027: “Would You Say a Few Words?”',
    standfirst:
      'You have a samosa in one hand and a glass in the other. Somebody says your name into a microphone. You have eleven steps to think.',
    description:
      'How to give an impromptu speech: what to do in the first ten seconds, four simple structures with examples, thirty topics to practise and how to finish well.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/impromptu-card.png',
    related: ['public-speaking-tips-2027', 'welcome-speech-for-event-2027'],
    tldr:
      'For an impromptu speech, choose one structure and one point while you walk to the front. The simplest structures are past, present, future; point, reason, example, point; and problem, solution, next step. Begin with something true about this moment, make your one point, give one example, and stop after a minute or two. Nobody expects a great speech when you were asked without warning. Do not apologise. Practise with a random topic for a minute a day, and it soon loses its terror.',
    body: [
      h2('What do you do in the first ten seconds?'),
      ol(
        'Put down the plate.',
        'Walk slowly. It looks calm, and gives you time.',
        'Decide on one point. The first good one, and not the best.',
        'Choose a structure from the table below.',
        'Stand, breathe out, thank the person who called you, by name.',
        'Begin with something that everybody can see or has just heard.'
      ),
      p('Do not say, “I am not prepared.” They know that. That is why they are on your side.'),
      h2('Which structures work?'),
      table(
        ['Structure', 'Good for', 'Imagined example'],
        ['Past, present, future', 'Anniversaries, thanks, teams', '“Five years ago there were three of us in a garage. Today we need a second table. Next year I would like a kitchen”'],
        ['Point, reason, example, point', 'Opinions, meetings', '“We should answer faster. Customers do not wait. On Monday one ordered elsewhere after two hours. So: faster”'],
        ['Problem, solution, next step', 'At work', '“The store is full. Half of it is old. Let us look at it on Friday at ten”'],
        ['One story, one sentence', 'Celebrations', '“… and that is why, when something breaks, I still call Farida first”']
      ),
      p('Learn one of them so well that you could do it half asleep. The second is the most useful at work.'),
      h2('What does a complete one sound like?'),
      note(
        'Imagined, at the opening of a colleague’s shop',
        'Thank you, Imran. I can smell the paint, so I know that you finished last night. Two years ago you showed me a drawing on a napkin. There was a door on it, a counter and a tree. I said, “Why a tree?” You said, “So that people have a reason to stop.” I have just seen four people stop, and one of them came in. So the tree was right, and I was wrong. I wish you a great many people who come in because of the tree and return because of you. To Imran!'
      ),
      p('That is under a minute. A detail from today, a memory, a wish. It is enough.'),
      sheet(
        'impromptu-card',
        'Impromptu speech card with four structures, one point, one example, first sentence, last sentence, topic drawn and seconds used',
        'A blank card made for this article. Cut it out, and keep it in your wallet for the next wedding.'
      ),
      h2('How do you practise?'),
      p('Draw a topic, think for ten seconds, and speak for one minute. Alone in the car, at dinner, or as the start of a team meeting. Here are thirty topics:'),
      ul(
        'Easy: my first job, a useful object, the best meal, a place I like, my way to work, a teacher, rain, a song, breakfast, a neighbour.',
        'Medium: why meetings are too long, something I no longer do, a good mistake, what I would teach at school, the price of a haircut, advice that I ignored, queues, silence, a rule that I would abolish, old tools.',
        'Hard: a spoon, the colour grey, Thursdays, why doors have handles, the opposite of a gift, a letter never sent, the future of pockets, zero, waiting, what stones think.'
      ),
      p('With the hard ones, you learn that you can make something out of anything. After a spoon, a birthday is easy.'),
      h2('How do you finish?'),
      p('The end is harder than the beginning, because people keep adding things. Decide on your last sentence as soon as you have made your point. A wish, a thank you or your point again. Then stop, smile and leave. “Yes, well, that is about it, I think” takes away half of what was good.'),
      h2('What if you are asked something you do not know?'),
      p('In a meeting: “I do not have the figure here. What I can say is …, and I will send you the rest by four.” You do not have to fill the silence with guesses. If somebody wants an opinion on a delicate matter, you may say, “I would like to think about that before I say something in front of everyone.” That is a complete answer.'),
      h2('Can you prepare for something unprepared?'),
      p('Yes, and most people who seem quick have done so. Before every event, ask yourself, “If they called me up, what would I say?” One point and one detail about the host. In nine cases of ten nobody asks. In the tenth, people will say that you are a natural.'),
      h2('When should you say no?'),
      p('When you have been drinking. When it is about something confidential. When you are very upset. “Thank you, today I would rather listen. Meera knows the story better than I do” is friendly, and helps Meera too, if she nods.'),
      note('My interest in this', 'Speaking at business events is part of my work. This skill, though, can only be learned by doing, and it needs no trainer.'),
    ],
    faqs: [
      { q: 'What is an impromptu speech?', a: 'A short speech without preparation, such as a toast, a word of thanks or an answer in a meeting. One point, one example and a clear end are enough. One or two minutes is a good length.' },
      { q: 'What is the difference between impromptu and extempore speaking?', a: 'Many people use both words in the same way. In some competitions, extempore means that you get a topic and a little time to prepare, and then speak freely. Impromptu means without any time at all. Check the rules if you are taking part.' },
      { q: 'How do I stop my mind from going blank?', a: 'Have a structure ready. Then you do not have to look for a speech, only for the next part. If it happens all the same, repeat your last sentence slowly, look at someone and give an example. Nobody notices it as much as you do.' },
    ],
    takeaways: ['Put the plate down and walk slowly.', 'One point, one structure, one example.', 'Do not apologise.', 'Know your last sentence early.', 'Practise a minute a day with a silly topic.'],
    cta: CTA_SPEAKING,
  },

  {
    slug: 'how-to-improve-communication-skills-2027',
    tag: 'Speaking',
    title: { before: 'How to Improve Communication Skills in 2027: ', em: 'Seven Habits, One a Week' },
    plainTitle: 'How to Improve Communication Skills in 2027: Seven Habits, One a Week',
    standfirst:
      '“But I told them!” You did. The question is what arrived.',
    description:
      'How to improve communication skills at work with seven habits, an exercise for each week, an example of a message before and after, and a way to check progress.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/communication-week-sheet.png',
    related: ['email-etiquette-2027', 'public-speaking-tips-2027'],
    tldr:
      'To improve communication skills, do not try to work on everything. Choose one habit a week: say the main thing first, listen to the end, ask before you answer, check what arrived, be specific, speak about what you saw and not about character, and choose the right way, such as a call instead of a tenth message. Practise in ordinary conversations. Measure it by how often you have to explain something twice. Good English helps, but clear thinking helps more.',
    body: [
      h2('What are communication skills?'),
      p('Not eloquence. Somebody who speaks beautifully and is misunderstood communicates badly. Somebody with simple words after whom everyone knows what to do communicates well. So the measure lies with the other person, and that is the unpleasant part.'),
      h2('Which seven habits help?'),
      table(
        ['Week', 'Habit', 'Exercise'],
        ['1', 'Say the main thing first', 'Start every message with what you want'],
        ['2', 'Listen to the end', 'Wait one breath before you answer'],
        ['3', 'Ask before you answer', 'One question before each piece of advice'],
        ['4', 'Check what arrived', '“How would you go about it?”'],
        ['5', 'Be specific', 'Replace “soon”, “some” and “better” with a number or a date'],
        ['6', 'Say what you saw', '“The report came on Thursday”, and not “You are unreliable”'],
        ['7', 'Choose the right way', 'After the third message, pick up the phone']
      ),
      p('One a week. If you try all seven on Monday, you will talk like a manual by Tuesday.'),
      h2('What does the difference look like?'),
      note(
        'Before (imagined)',
        '“Hi all, as discussed in the last meeting regarding the ongoing situation with the deliveries, it would be good if everyone could look into it soon so that we can improve things going forward. Thanks!”'
      ),
      note(
        'After (imagined)',
        '“Ravi, please call the three customers whose deliveries were late on Friday, and tell them the new date. By today at five. The list is attached. If somebody is angry, put them through to me. Meera, nothing for you to do. It is just so that you know.”'
      ),
      p('The first is politer, and nothing will happen. In the second, everybody knows whether they are meant.'),
      h2('How do you listen better?'),
      ul(
        'Put the phone away, and not only face down.',
        'Do not prepare your answer while the other person is speaking. You can see it in people’s eyes.',
        'Repeat the main point in your words: “So you need it before the 10th, and the colour does not matter?”',
        'Ask, “What else?” The second reason is often the real one.',
        'Bear three seconds of silence.'
      ),
      h2('How do you check what arrived?'),
      p('Not with “Is that clear?” Everyone says yes. Better: “I have said a lot at once. What will you do first?” Or let the other person write the summary. If it is wrong, do not say, “You did not listen.” Say, “I did not explain that well.” Quite often it is true.'),
      sheet(
        'communication-week-sheet',
        'Communication practice sheet with the habit of the week, five days, situation, what I said, what arrived and how often I explained it twice',
        'A blank sheet made for this article. The last line, “explained twice”, should become shorter over seven weeks.'
      ),
      h2('What if English is not your first language?'),
      p('Then you have an advantage that you do not see: you are forced to be simple. Short sentences, common words, one thought at a time. People across the world understand that better than elegant English. Learn thirty sentences that you need each week by heart. Read aloud for five minutes a day. And if someone does not understand you, say it differently, and not louder. If your team is more at ease in another language, use it. Being understood matters more than sounding impressive.'),
      h2('How do you say unpleasant things?'),
      ol(
        'Soon, in private, and not by message.',
        'What you saw: “The last three lists were missing totals.”',
        'What followed: “I had to add them up in front of the customer.”',
        'What you would like: “Please check the last line before you send them.”',
        'Then ask: “What makes it difficult?” And listen.'
      ),
      h2('How do you know that you are improving?'),
      p('Count for a week how many times someone asks what you meant, and how many times you have to explain something twice. Count again after seven weeks. Ask one person whom you trust: “When do you find it hard to follow me?” The answer is worth more than a certificate.'),
      h2('When is communication not the problem?'),
      p('Quite often. “We have a communication problem” is sometimes a polite way of saying that nobody has decided anything, that two people want different things, or that there are too few people. Then better sentences do not help. Decide, and say so in one sentence. That is good communication too.'),
      note('My interest in this', 'I run training for teams and speak at events. For this subject, seven weeks with the table above will take most people further than a single day with anyone.'),
    ],
    faqs: [
      { q: 'What are the most important communication skills?', a: 'Saying the main thing first, listening to the end, asking, being specific and checking what the other person has understood. Speaking beautifully is not one of them. All five can be practised in ordinary conversations.' },
      { q: 'How long does it take to improve communication skills?', a: 'Single habits, such as putting the main thing first, show results within a week. It takes some months until they come by themselves. It helps to choose only one habit at a time, and to ask somebody to tell you when you forget it.' },
      { q: 'How can I improve my communication skills at work?', a: 'Take your next five emails. Put into the first line what you want, from whom and by when. Then, in your next three conversations, ask one question before you give an answer. These two things alone save most teams a lot of repetition.' },
    ],
    takeaways: ['What counts is what arrives.', 'One habit a week.', 'Main thing first, with a name and a date.', 'Ask what they will do first.', 'Count how often you explain it twice.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'leadership-qualities-2027',
    tag: 'Growth',
    title: { before: 'Leadership Qualities in 2027: ', em: 'Eight You Can See on a Tuesday' },
    plainTitle: 'Leadership Qualities in 2027: Eight You Can See on a Tuesday',
    standfirst:
      'Visionary. Charismatic. Inspiring. Those are words for obituaries. What does a good boss do on a Tuesday at half past ten?',
    description:
      'Eight leadership qualities described by what people can see, how to practise each one, a check you can do with your team, and what leaders should stop doing.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/leadership-week-sheet.png',
    related: ['delegation-of-work-2027', 'team-leader-responsibilities-2027'],
    tldr:
      'The leadership qualities that matter in a small company can be seen in ordinary weeks: being clear, deciding in time, keeping promises, admitting mistakes, listening to bad news, being fair, letting others do things, and staying calm. None of them needs charisma. You can practise each one, and your team can tell you which is missing. Ask them one question: “What should I stop doing?” Then change one thing that they will notice within a month.',
    body: [
      h2('Which qualities matter?'),
      table(
        ['Quality', 'What people see', 'What they see if it is missing'],
        ['1. Clarity', 'Everybody can say what matters this month', 'Five priorities, all of them first'],
        ['2. Deciding', 'An answer by Thursday, even if it is no', '“Let us wait and see”'],
        ['3. Reliability', 'What was promised happens, or is taken back in time', 'People stop asking'],
        ['4. Honesty about mistakes', '“I was wrong yesterday”', 'Someone else was to blame'],
        ['5. Listening to bad news', '“Thank you for telling me”', 'Nobody tells you anything any more'],
        ['6. Fairness', 'The same rule for the favourite', 'Everybody knows who the favourite is'],
        ['7. Letting go', 'Others decide things without asking', 'A queue at your door'],
        ['8. Calm', 'The voice becomes slower when it gets hot', 'Everyone looks at your face in the morning']
      ),
      p('Vision is not on the list. It is useful. But people who are paid late and get no answers do not need a vision.'),
      h2('Can you learn them?'),
      p('Yes, because they are things that you do and not things that you are. Take one for a month. Small examples:'),
      ul(
        'Clarity: every Monday, one sentence. “This week, the delivery for the hospital comes first.”',
        'Deciding: give each open question a date. If you have no new information by then, decide.',
        'Reliability: write down your promises. You will be surprised how many there are.',
        'Bad news: when somebody brings some, say thank you first. Always. Even if you want to scream.',
        'Fairness: before you decide, ask, “Would I do this if it were somebody else?”',
        'Letting go: hand over one decision a month for good. The article on [delegation](/blog/delegation-of-work-2027) shows how.'
      ),
      h2('How do you find out what you are missing?'),
      p('Not by a test on the internet. Ask your people, one at a time, on a walk: “What should I stop doing?” The first answer is, “Nothing, all is well.” Wait. Then: “If there were one thing?” Thank them, do not explain anything, and write it down. If three people say the same, you have your subject for the next month.'),
      sheet(
        'leadership-week-sheet',
        'Leadership sheet with eight qualities, what I did this week, what I promised, what I decided, what someone told me and one thing to change',
        'A blank sheet made for this article. Ten minutes on Friday. If the column “Bad news I heard” is empty for weeks, that is bad news.'
      ),
      h2('What should leaders stop doing?'),
      ol(
        'Speaking first in the meeting. After that, there is only one opinion.',
        'Sending messages at eleven at night. Write them, and send them in the morning.',
        'Answering questions that others could answer.',
        'Praising in private and criticising in public. Do it the other way round.',
        'Asking for ideas and then explaining why none of them will work.',
        'Making exceptions for yourself.'
      ),
      h2('How do quiet people lead?'),
      p('Often very well. They listen, let others shine, and think before they speak. What they have to learn is to say clearly what they want, and to say it early. Write it down, say it at the beginning of the meeting, in two sentences. Loud people have to learn the opposite: to say nothing for ten minutes. Both can be learned. Neither has to become somebody else.'),
      h2('What changes when a company grows?'),
      p('With five people, you lead by being there. With fifteen, no longer everybody hears what you say. Then you need fixed talks, written agreements and people who lead for you. With forty, you mostly lead leaders. Many owners remain the best craftsman in a company of forty, and wonder why everything stops when they are ill.'),
      h2('Does leadership change with AI?'),
      p('A machine can write the plan and summarise the meeting. It cannot be responsible, and nobody trusts it with a worry. So the eight qualities matter more and not less. One new duty is added: say clearly what may be done with the tools and what may not, and check your own use first.'),
      h2('When is it not about leadership?'),
      p('If people leave because you pay a fifth less than others, an inspiring boss helps for about three months. If there is too much work, hire someone or refuse orders. And if you do not like leading at all, you are allowed to say so. Some companies do well with an owner who builds things and a manager who leads. It takes courage, and it is a very good decision.'),
      note('My interest in this', 'I train teams and speak to founders. The question “What should I stop doing?” needs neither, and is the best first step that I know of.'),
    ],
    faqs: [
      { q: 'What are the top qualities of a good leader?', a: 'Clarity, deciding in time, reliability, honesty about mistakes, openness to bad news, fairness, letting go and calm. They are all visible in everyday work. Charisma is pleasant, but a team can manage well without it.' },
      { q: 'Are leaders born or made?', a: 'Some people find parts of it easier. But the things that a team notices, such as keeping promises or listening, are behaviour, and behaviour can be practised. Most good leaders became so through years of small corrections and honest feedback.' },
      { q: 'What is the difference between a leader and a manager?', a: 'Managing means arranging work: plans, figures, procedures. Leading means that people know where they are going and want to come along. In a small company, the same person needs both. A leader without order is as tiring as a manager without direction.' },
    ],
    takeaways: ['Qualities are things that people can see.', 'Practise one a month.', 'Ask, “What should I stop doing?”', 'Thank people for bad news.', 'Speak last in the meeting.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'team-leader-responsibilities-2027',
    tag: 'Growth',
    title: { before: 'Team Leader Responsibilities in 2027: ', em: 'Yesterday a Colleague, Today in Charge' },
    plainTitle: 'Team Leader Responsibilities in 2027: Yesterday a Colleague, Today in Charge',
    standfirst:
      'You were the best at the machine. So they took you away from it, gave you a key and eleven people, and wished you luck.',
    description:
      'Team leader responsibilities in plain words: what to do daily, weekly and monthly, what you may decide, a plan for the first 30 days and common traps.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/team-leader-sheet.png',
    related: ['daily-standup-meeting-2027', 'leadership-qualities-2027'],
    tldr:
      'A team leader makes sure that the team knows what matters, has what it needs, works safely, and gets help when something is stuck. The main responsibilities are sharing out work, removing obstacles, checking quality, talking to each person regularly, training new people and passing news up and down. In the first month, clarify what you may decide, listen to everybody, and change almost nothing. Doing the work yourself is no longer the main job, even if you do it best.',
    body: [
      h2('What are the responsibilities?'),
      table(
        ['When', 'What'],
        ['Each day', 'Who does what? What is stuck? Is anyone missing? Is it safe?'],
        ['Each day', 'Walk round once and ask, “What do you need?”'],
        ['Each week', 'Plan the next week, look at the results together, settle one annoying thing'],
        ['Each week', 'Ten minutes with two or three people, one at a time'],
        ['Each month', 'Talk to your own boss: figures, people, what you need'],
        ['Each month', 'Who can do what, and who is learning what? See the [skill matrix](/blog/skill-matrix-2027)'],
        ['When necessary', 'Show new people round, settle conflicts, say no, protect the team']
      ),
      p('The largest change is in your own day. Before, you were finished when the piece was finished. Now you are finished when the others can work.'),
      h2('What may you decide?'),
      p('Settle this before you begin, in writing. Otherwise you have the responsibility, and someone else has the say.'),
      table(
        ['Question', 'I decide', 'I suggest', 'Not mine'],
        ['Who does what today', '✓', '', ''],
        ['Leave for up to two days', '✓', '', ''],
        ['Buying up to ₹5,000', '✓', '', ''],
        ['Overtime', '', '✓', ''],
        ['Hiring, warning, pay', '', '✓', ''],
        ['Prices', '', '', '✓']
      ),
      p('The ticks are an imagined example. The empty table is a good conversation with your boss.'),
      h2('What do you do in the first 30 days?'),
      ol(
        'Talk to each person for twenty minutes: “What works well? What annoys you? What do you expect from me?”',
        'Say openly that something has changed: “I was your colleague, and I am learning this.”',
        'Watch and write down. Do not change anything large yet.',
        'Repair one small thing that annoys everybody. In the first week.',
        'Agree on a short talk at the same time every day. The [standup](/blog/daily-standup-meeting-2027) is enough.',
        'After a month, tell everyone what you have learned and what you are going to change. One thing.'
      ),
      sheet(
        'team-leader-sheet',
        'Team leader week sheet with today’s tasks, stuck since, who I talked to, what I promised, safety, praise given and what I need from my boss',
        'A blank sheet made for this article. The column “Whom did I talk to?” shows you who has been forgotten for two weeks.'
      ),
      h2('How do you lead people who were your friends?'),
      p('Stay friendly, and be the same to everybody. You can go on having lunch together. But you no longer talk about others who are not present. If a friend comes late, say it, and say it as you would to anyone. Do it in the first week, about something small. If you wait, everyone will notice, and it will become a large thing. And if somebody else also wanted the job, talk to them on the first day. “I know that you wanted this as well. I need you. What would you like to be responsible for?”'),
      h2('Which traps are typical?'),
      ul(
        'You do the difficult work yourself, because it is quicker. Then nobody else will learn it.',
        'You want to be liked and promise everything.',
        'You pass on pressure from above unfiltered.',
        'You only talk to people when something is wrong.',
        'You tell your boss that all is well until it is no longer possible.',
        'You sit in front of a list all day, and the team is in the hall.'
      ),
      h2('What should you be able to ask of your boss?'),
      p('Time to lead. If you have to produce as much as before, you are not a team leader. You are a colleague with extra trouble. As a rough guide, with eight to ten people, plan at least a third of your day for it. Ask also for a clear limit for decisions, someone whom you can ask things in confidence, and pay that matches the responsibility.'),
      h2('How do you know whether you are doing well?'),
      p('Take two days off without your phone. If the work goes on, you are doing well. If people tell you about mistakes before you find them, you are doing very well. And if, after half a year, somebody else could do your job for a week, you have understood it.'),
      h2('What if it is not for you?'),
      p('Then say so. Being the best at the machine is a career too, and good companies pay for it. Agree on a trial of six months from the start, with an honourable way back. It is much easier to say yes if there is a way to say no later.'),
    ],
    faqs: [
      { q: 'What are the main responsibilities of a team leader?', a: 'Sharing out work, removing obstacles, checking quality and safety, talking to people regularly, training new ones and passing on information in both directions. How much they decide themselves differs, so have it written down.' },
      { q: 'What is the difference between a team leader and a manager?', a: 'A team leader usually works closely with a small group and often still does some of the work. A manager is generally responsible for budget, hiring and several teams. In small companies the two overlap, so what matters is who may decide what.' },
      { q: 'How many people can a team leader lead?', a: 'Often between five and ten, if they also do some of the work. With more, there is no time left for talks. If you cannot say what each person is struggling with at the moment, the group is too large or your day is too full.' },
    ],
    takeaways: ['Your work is that others can work.', 'Settle in writing what you may decide.', 'Listen for a month, and change one thing.', 'The same rule for friends.', 'Ask for time to lead.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'sales-manager-responsibilities-2027',
    tag: 'Sales',
    title: { before: 'Sales Manager Responsibilities in 2027: ', em: 'Not the Best Seller With a Bigger Car' },
    plainTitle: 'Sales Manager Responsibilities in 2027: Not the Best Seller With a Bigger Car',
    standfirst:
      'The best salesperson was promoted. Now the company has one good seller less, and one sales manager who sells.',
    description:
      'Sales manager responsibilities for a small team: seven duties, a sample week, which figures to watch, when to step into a deal, and how to choose the person.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/sales-manager-week.png',
    related: ['how-to-coach-a-salesperson-2027', 'sales-kpis-for-small-teams-2027'],
    tldr:
      'A sales manager is responsible for other people’s results. The main responsibilities are coaching each salesperson, keeping the pipeline honest, forecasting, setting fair targets, hiring and training, removing obstacles inside the company, and guarding prices. Coaching comes first and is dropped first. Plan at least a third of the week for it: listening to calls, going along, and talking about it afterwards. Do not take over deals in order to save the month. And do not promote someone only because they sell well.',
    body: [
      h2('What are the responsibilities?'),
      table(
        ['Duty', 'What it looks like'],
        ['1. Coaching', 'Goes along to customers, listens, and talks about one thing afterwards'],
        ['2. An honest pipeline', 'Asks for evidence and not for feelings. See the [stages](/blog/sales-pipeline-stages-2027)'],
        ['3. Forecasting', 'Tells the owner early what will not come'],
        ['4. Targets', 'Explains where the number comes from'],
        ['5. Hiring and training', 'Always knows two people whom they would like to hire'],
        ['6. Removing obstacles', 'Gets the price approval that has been stuck for four days'],
        ['7. Guarding the price', 'Allows discounts only in exchange for something']
      ),
      p('Selling is not in the table. In a small team, the manager will still have customers of their own. But then you should agree on how many.'),
      h2('What does a good week look like?'),
      p('Imagined, with five salespeople.'),
      table(
        ['Day', 'What', 'Hours'],
        ['Monday', 'Team meeting, 30 minutes. Look at the pipeline with two people', '3'],
        ['Tuesday', 'With Anil at customers', '6'],
        ['Wednesday', 'Pipeline with three people. Interview', '4'],
        ['Thursday', 'With Farah at customers. Listen to calls', '6'],
        ['Friday', 'Forecast for the owner. Settle obstacles', '3'],
        ['In between', 'Own customers, emails, the unexpected', '18']
      ),
      p('Two days belong to coaching. In most real calendars, there is a sales manager who planned that, and then the largest customer called.'),
      sheet(
        'sales-manager-week',
        'Sales manager week sheet with each salesperson, last visit together, one thing they are working on, risky deals, obstacle and promise',
        'A blank sheet made for this article. If the date of the last joint visit is more than four weeks ago, you know what to do on Tuesday.'
      ),
      h2('How do you go along to a customer?'),
      ol(
        'Agree beforehand who speaks. The salesperson does.',
        'Say why you are there: “I am here to learn how you work.”',
        'Keep quiet. Even when it hurts.',
        'Afterwards in the car, ask first: “What went well? What would you do differently?”',
        'Say one thing that you noticed. One.',
        'Next time, look for this one thing.'
      ),
      p('If you step in and save the deal, the customer will call you from then on. You have won an order and lost a salesperson.'),
      h2('Which figures should you look at?'),
      p('Few, and early ones: new conversations, quotations with a date for the talk, days since the last contact, orders, margin. The article on [sales KPIs](/blog/sales-kpis-for-small-teams-2027) has the details. Turnover tells you what was good or bad three months ago. And do not read figures aloud in front of everyone in order to shame the last one. They already know.'),
      h2('How do you deal with someone who sells well and behaves badly?'),
      p('With someone who brings 30 percent of the orders, promises things that nobody can keep, and shouts at the office. Speak to them early, with examples, about behaviour. Tell them that both count. If you look away, you will have told everybody else what really counts. And work on the dependence: nobody should be the only one who knows an important customer.'),
      h2('How do you choose a sales manager?'),
      p('Do not ask, “Who sells the most?” Ask, “Whom do the others go to when they are stuck?” Give that person a trainee for three months, and watch. Do they explain, or do they take over? Are they pleased about other people’s orders? And ask whether they want it at all, with the figures on the table: many earn less in the first year, because commission is missing. Leave the way back open.'),
      h2('How should a sales manager be paid?'),
      p('For the team’s results, with a small part for things that take longer: how many new people reach their goal, how many customers stay, how steady the margin is. If the commission on their own sales is the largest part, they will sell. You have then paid for exactly that. More on this in the article on the [incentive plan](/blog/sales-incentive-plan-2027).'),
      h2('When do you not need one?'),
      p('With one or two salespeople, the owner can do it, if they really take the time. From about four or five people on, it becomes hard to do on the side. And if there are too few enquiries, a sales manager will not bring any more. First find out whether you need somebody who leads, or somebody who sells.'),
      note('My interest in this', 'I run sales training. Training without a manager who coaches afterwards fades within weeks, so I would rather you had the second than the first.'),
    ],
    faqs: [
      { q: 'What does a sales manager do every day?', a: 'Coaches people, checks deals that are at risk, clears obstacles inside the company, and talks to customers together with the team. In a small company they often have customers of their own. The danger is that these take up the whole day.' },
      { q: 'What skills does a sales manager need?', a: 'Listening, explaining without taking over, asking for evidence, planning and telling the truth early. They should understand selling and have done it. They do not have to have been the best at it.' },
      { q: 'How many salespeople should a sales manager have?', a: 'Around five to eight, if they are to coach each of them regularly. With new people or complicated products, fewer. If there are fewer than four, the manager usually sells as well. Then agree on how the week is divided.' },
    ],
    takeaways: ['Responsible for other people’s results.', 'Coaching first, at least a third of the week.', 'Ask for evidence and not for feelings.', 'Do not save deals for others.', 'Promote the one who is asked for help.'],
    cta: CTA_SALES,
  },

  {
    slug: 'spin-selling-2027',
    tag: 'Sales',
    title: { before: 'SPIN Selling in 2027: ', em: 'The Four Questions, and How Not to Sound Like a Form' },
    plainTitle: 'SPIN Selling in 2027: The Four Questions, and How Not to Sound Like a Form',
    standfirst:
      '“And what implications does that have for your organisation?” The customer looks at the clock. He sells tyres.',
    description:
      'SPIN selling explained in plain words: situation, problem, implication and need-payoff questions, with examples for a small business, a sample call and limits.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/spin-sheet.png',
    related: ['consultative-selling-2027', 'lead-qualification-2027'],
    sources: [
      {
        title: 'SPIN Selling by Neil Rackham, first published 1988',
        publisher: 'Open Library',
        date: 'read December 2026',
        href: 'https://openlibrary.org/works/OL1990870W',
      },
    ],
    tldr:
      'SPIN selling is a method by Neil Rackham for larger sales. It sorts questions into four kinds: situation, problem, implication and need-payoff. You find out how things are, what is difficult, what follows from it, and what a solution would be worth, so that the customer names the benefit instead of you. Prepare a few questions of each kind, keep the first kind short, and ask in ordinary words. For small and simple purchases it is too much. Helping people quickly is better there.',
    body: [
      h2('Where does SPIN come from?'),
      p('From Neil Rackham’s book “SPIN Selling”, published in 1988. He and his team observed a large number of sales calls, and found that what works in small sales can do harm in large ones. In large sales, successful sellers asked more about problems and their consequences, and pushed less for a decision.'),
      p('This article explains the idea in my own words, with imagined examples. If you want to use the method seriously, read the book.'),
      h2('What are the four kinds of question?'),
      table(
        ['Kind', 'What it is for', 'Example: seller of tyres for lorries'],
        ['Situation', 'Facts', '“How many lorries do you have on the road?”'],
        ['Problem', 'What is difficult', '“How often does one stand still because of tyres?”'],
        ['Implication', 'What follows from it', '“What happens to the load then?”'],
        ['Need-payoff', 'What a solution would be worth', '“If you knew a week before that a tyre was about to fail, what would that change?”']
      ),
      p('With the last question, the customer explains the benefit to you. People believe what they have said themselves.'),
      h2('What does it sound like?'),
      note(
        'Imagined call',
        '“You have fourteen lorries, I read. All on long routes?” “Mostly.” “When did the last one stand still?” “Last week. Near Vapi, at night.” “What did you do?” “Called round. Three hours.” “And the load?” “Yoghurt.” “Oh.” “Yes. We had to pay for it.” “Does that happen often?” “Two or three times a year.” “What does such a night cost, with the yoghurt?” “Eighty thousand, easily. And the customer is still annoyed.” “If someone looked at the tyres every month and told you which ones will not last, would that help? Or is it something else that worries you?” “That would help. But it must not take a day.” “How long may it take?”'
      ),
      p('No question sounds like a method. There are only two about the situation, because the seller did some reading beforehand. And look at the end: “Or is it something else?” leaves a way out.'),
      sheet(
        'spin-sheet',
        'SPIN sheet with what I already know, two situation questions, three problem questions, implications, need-payoff, their words and next step',
        'A blank sheet made for this article. If the first box is empty, look the customer up before you call.'
      ),
      h2('How do you prepare?'),
      ol(
        'Find out what you can without the customer. Cross out every question that you could answer yourself.',
        'Write down three problems that companies like this often have.',
        'For each, write what follows from it: money, time, trouble, customers.',
        'Turn them into questions as you would ask them over tea.',
        'Take the sheet with you, and do not look at it.'
      ),
      h2('Which mistakes are common?'),
      ul(
        'Too many situation questions. The customer is teaching you, and gets nothing for it.',
        'Going on to the solution as soon as the first problem is mentioned.',
        'Rubbing salt into the wound. Implication questions are meant to make things clear, and not to frighten people.',
        'Asking questions to which only one answer is allowed: “Would you like to save money?”',
        'Going through all four letters in order, like a form at the bank.'
      ),
      p('The third point is a matter of decency. If somebody has just lost a large customer, you do not ask, “And what does that mean for your family?”'),
      h2('How does it fit with consultative selling?'),
      p('SPIN is a tool for asking questions. [Consultative selling](/blog/consultative-selling-2027) is an attitude: you are ready to advise against it. You can use the four questions to manipulate somebody very elegantly. So before the call, ask yourself: what would the customer have to say for me to tell them that they do not need it?'),
      h2('How do you practise in a team?'),
      p('In pairs, for ten minutes. One plays a real customer whom they know. The other may only ask, and not mention any product. The third counts the questions of each kind. After that, everyone says which question made them think. Write that one down. After a few weeks, you will have a list of twenty questions that work in your trade, and that is worth more than any theory.'),
      h2('When does SPIN not fit?'),
      p('For small purchases, for repeat orders and at the counter. When somebody has already understood their problem and only wants to compare: then answer and quote. When you have five minutes. And in tenders, where the questions are fixed. Asking about implications while a person holds a broken tap in their hand is rude. Sell them the tap.'),
      note('My interest in this', 'I run sales training, and questions are a large part of it. The method belongs to its author, and this is only my summary.'),
    ],
    faqs: [
      { q: 'What does SPIN stand for in sales?', a: 'Situation, problem, implication and need-payoff. These are four kinds of questions: how things are, what is difficult, what follows from it and what a solution would be worth. The method was described by Neil Rackham in 1988.' },
      { q: 'Is SPIN selling still relevant?', a: 'The basic idea is: ask about problems and consequences before you offer something. What has changed is that customers know more beforehand, and so do you. So the situation questions should be much shorter today than they used to be.' },
      { q: 'What is an example of a need-payoff question?', a: '“If you knew a week before that a tyre was about to fail, what would that change for you?” The customer describes the benefit in their own words. Do not use it before the problem is clear, or it sounds like an advertisement with a question mark.' },
    ],
    takeaways: ['Situation, problem, implication, need-payoff.', 'Few situation questions, because you have read up.', 'Let the customer name the benefit.', 'Make things clear, and do not frighten people.', 'For small purchases, just help.'],
    cta: CTA_SALES,
  },

  {
    slug: 'personal-selling-2027',
    tag: 'Sales',
    title: { before: 'Personal Selling in 2027: ', em: 'When a Person Is Worth the Money' },
    plainTitle: 'Personal Selling in 2027: When a Person Is Worth the Money',
    standfirst:
      'An advertisement speaks to ten thousand people and hears nobody. A salesperson speaks to six a day and hears everything.',
    description:
      'Personal selling explained: what it is, how it differs from advertising, seven steps with examples, what a visit costs and when you should not send anyone.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/visit-cost-sheet.png',
    related: ['how-to-sell-a-product-2027', 'channel-sales-2027'],
    tldr:
      'Personal selling means that one person talks to one customer, in a shop, on the phone, by video or on a visit, and responds to what they say. Its strength is the answer: it can deal with questions, doubts and special wishes. Its weakness is the cost for each conversation. So use it where the purchase is large, new, needs explaining or carries a risk, and leave simple repeat orders to a page, a message or a dealer. Work out what one visit costs before you plan the week.',
    body: [
      h2('What is personal selling?'),
      p('Selling from person to person. It is one of the ways in which a company can reach customers, along with advertising, offers, public relations and direct messages. The difference is that the customer can interrupt you.'),
      table(
        ['', 'Personal selling', 'Advertising'],
        ['Reaches', 'Few', 'Many'],
        ['Answers questions', 'At once', 'No'],
        ['Cost for each contact', 'High', 'Low'],
        ['Adapts', 'In every sentence', 'With the next campaign'],
        ['You learn', 'A great deal', 'Figures']
      ),
      p('The last line is often forgotten. Good salespeople bring back something every day that no survey would have found.'),
      h2('Which kinds are there?'),
      ul(
        'At the counter: the customer comes to you.',
        'On the phone or by video: many conversations, without travelling.',
        'Visits: to companies, dealers, homes.',
        'At fairs and markets.',
        'Technical selling: somebody who can explain and work things out.',
        'Looking after existing customers.'
      ),
      h2('What are the seven steps?'),
      p('Textbooks usually name seven. Here they are with an imagined seller of coffee machines for offices.'),
      table(
        ['Step', 'What happens'],
        ['1. Finding', 'Offices with 20 to 60 people nearby'],
        ['2. Preparing', 'How many people, which machine is there now?'],
        ['3. Approaching', '“I am in the building on Thursday. May I ask you two questions about your coffee?”'],
        ['4. Presenting', 'Not the machine: a cup of coffee, and then the price for each cup'],
        ['5. Dealing with doubts', '“Who cleans it?” is a good question. Answer it honestly'],
        ['6. Asking', '“Shall we try it for two weeks?”'],
        ['7. Following up', 'After a week: “Is it being used?”']
      ),
      p('Beginners concentrate on step 4. Experienced people spend most of their time on 2 and 7.'),
      h2('What does a visit cost?'),
      p('Imagined: a salesperson costs ₹60,000 a month with salary, travel and phone. They make 80 visits. That is ₹750 for each visit. If every eighth visit leads to an order, one order costs ₹6,000 in visits. If you earn ₹4,000 on an order, each new customer costs you ₹2,000, unless they order again.'),
      p('There are four ways to change this: prepare better so that every fifth visit works, replace first visits with calls, look for larger customers, or make sure that they come back. More visits a day is the fifth, and usually the worst.'),
      sheet(
        'visit-cost-sheet',
        'Visit cost sheet with cost of a salesperson, visits, cost of one visit, visits for an order, earnings on an order, repeat orders and decision',
        'A blank sheet made for this article. Fill it in together with the salesperson, and not about them.'
      ),
      h2('When is a person worth it?'),
      table(
        ['Send a person', 'Do without'],
        ['The purchase is large for the customer', 'It costs little'],
        ['It has to be explained or adapted', 'It is well known'],
        ['Several people decide', 'One person decides in a minute'],
        ['A mistake would be expensive', 'It can be sent back'],
        ['First order', 'Tenth order of the same thing']
      ),
      h2('What makes a good salesperson?'),
      p('They ask before they talk. They know the product, and also its weaknesses. They write things down. They say no when it does not fit. They call when they said they would. And they can bear it when six people in a row say no, without taking it out on the seventh. Talking a lot is not on the list.'),
      h2('How has it changed?'),
      p('Many customers have read everything before they talk to you. They do not need anyone to read the brochure aloud. They need somebody who says what is not in the brochure: “In your building, I would take the smaller one.” Automatic messages and AI can prepare, remind and take notes. If they pretend to be a person, trust is gone when it comes out.'),
      h2('What do you have to pay attention to?'),
      p('A no is a no, on the phone and at the door. Unwanted calls and messages are restricted by law in many countries, and there are registers of people who do not want to be called. Never use fear, pity or time pressure. In many places, customers have a right to cancel contracts that were signed at the door. Be especially careful with older people and with those who do not understand the language well. If you would not want your mother to be sold something in this way, do not do it.'),
      note('My interest in this', 'I run sales training, so I gain when companies rely on salespeople. The sum above may show that you need fewer of them, and a better website.'),
    ],
    faqs: [
      { q: 'What is an example of personal selling?', a: 'A seller visits an office, asks how many people drink coffee, makes a cup, answers questions about cleaning and agrees on a two-week trial. The advice in a shoe shop and a video call with an engineer are personal selling as well.' },
      { q: 'What are the advantages and disadvantages of personal selling?', a: 'You can respond to questions, build trust and learn a great deal. In return, every contact is expensive, few people are reached, and the result depends on the person. That is why it suits large or complicated purchases best.' },
      { q: 'What is the difference between personal selling and direct marketing?', a: 'Personal selling is a conversation between two people. Direct marketing sends messages to particular people, for example by email or post, and hopes for a reply. Often they work together: a message opens the door, and then a person talks.' },
    ],
    takeaways: ['Its strength is that the customer can answer.', 'Work out what one visit costs.', 'People for large, new and risky purchases.', 'Prepare and follow up more, present less.', 'A no is a no.'],
    cta: CTA_SALES,
  },

  {
    slug: 'how-to-sell-a-product-2027',
    tag: 'Sales',
    title: { before: 'How to Sell a Product in 2027: ', em: 'The First Ten Customers, One by One' },
    plainTitle: 'How to Sell a Product in 2027: The First Ten Customers, One by One',
    standfirst:
      'You have a product, a logo, a page and four hundred followers. You do not have a customer. Let us begin there.',
    description:
      'How to sell a product when nobody knows you: find who needs it, write one sentence, make a fair offer, talk to thirty people and learn from the first ten sales.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/first-ten-sheet.png',
    related: ['market-research-for-small-business-2027', 'elevator-pitch-examples-2027'],
    tldr:
      'To sell a product that nobody knows, begin by hand. Describe one kind of person who has the problem now, write one sentence that they understand, and make an offer that is easy to accept, with a clear price. Then talk to about thirty such people yourself. Ask for the sale plainly, deliver well, and ask each buyer why they bought. Use their words for your page and for advertising. Spend money on reach only after ten strangers have paid.',
    body: [
      h2('Who needs it now?'),
      p('Not “everyone who eats”. An imagined example: you make lunch boxes with a compartment for hot dal. Who gets annoyed at this very moment? Parents of children between six and ten whose school has no canteen. Where are they on Monday at half past seven? At the school gate. Now you know more than after a week in front of a screen.'),
      h2('What do you say?'),
      p('One sentence with the problem and the result: “Hot dal at one o’clock, and a dry school bag.” Not: “An innovative lunch solution with modern insulation.” Say it to three people who do not know it, and ask what they think you sell.'),
      h2('What do you offer?'),
      table(
        ['Question of the buyer', 'Your answer (imagined)'],
        ['What do I get?', 'One box, two compartments, a spoon'],
        ['What does it cost?', '₹650, delivery included'],
        ['What if it leaks?', 'You get your money back for 30 days. No questions'],
        ['Why you?', 'My daughter has been using one since June. Here it is'],
        ['How do I buy?', 'Now, here, or by message. It takes two minutes']
      ),
      p('Say something like the fourth line only if it is true. And if you promise money back, pay it back without a discussion. The first ten customers talk.'),
      h2('How do you get to the first ten?'),
      ol(
        'Make a list of thirty people who have the problem. Acquaintances may be on it, but not more than ten.',
        'Talk to them, one at a time. In person, by phone, or by message if they know you.',
        'Ask first: “How do you do it today?”',
        'Show it. Let them hold it.',
        'Ask: “Would you like one?” Then be quiet.',
        'If yes: take the money, deliver, thank them.',
        'If no: “What would have to be different?” Write it down.'
      ),
      p('An imagined result: 30 conversations, 9 purchases, and 21 times no. Eleven of them said, “Too big for the bag.” That is the most valuable sentence of the week.'),
      sheet(
        'first-ten-sheet',
        'First ten customers sheet with who, how they do it today, bought or not, their words, what would have to be different and where we met',
        'A blank sheet made for this article. Write down their exact words. You will need them for your page.'
      ),
      h2('What do you learn from it?'),
      p('Call each of the ten after a week. “Why did you buy it? What nearly stopped you? What did you tell others about it?” If five of them say, “Because the bag stays dry,” the bag is your headline, and not the insulation. If they talk about something that you had never thought of, listen carefully. It is usually right.'),
      h2('And after that?'),
      table(
        ['When', 'What'],
        ['After 10 strangers', 'A simple page with their words, a photograph and a price'],
        ['After 30', 'One more place: a shop, a school shop, a market'],
        ['After 100', 'Advertising, with a small budget and one question: what does a new customer cost?'],
        ['Always', 'Look at who buys a second one, or sends somebody']
      ),
      p('Before advertising, do the sum in [unit economics](/blog/unit-economics-2027). If you lose money on every box, reach will not help you.'),
      h2('How do you sell without being pushy?'),
      p('By being ready to hear no. Pushy people do not listen. If you ask, listen, and say, “Then it is not right for you,” you will be recommended by people who did not buy anything. And do not sell to friends in such a way that they start to avoid you. Ask once.'),
      h2('What if nobody buys?'),
      p('After thirty honest conversations with the right people, that is an answer. Which one? If they say that they do not have the problem, you were talking to the wrong people, or there is no problem. If they have it and still do not buy, it is the offer, the price or trust. Change one thing, and talk to ten more. If it still does not work after that, stop, or build something else. That is not a defeat. It took you three weeks, and not three years.'),
      h2('When is this the wrong way?'),
      p('For medicines, food, electrical goods and things for children, you first need the tests and permits. For very cheap goods, you need shops and volume, and not conversations. And if you have only an idea and no product yet, begin with the [smallest honest version](/blog/minimum-viable-product-examples-2027).'),
      note('My interest in this', 'I work with founders on sales and brand. For the first ten customers, please do it yourself. Nobody else will hear what you hear.'),
    ],
    faqs: [
      { q: 'What is the best way to sell a new product?', a: 'By hand, to people who have the problem right now. Talk to about thirty of them, ask how they manage today, show the product and ask plainly. With what you learn there, you can write your page and your advertising much better.' },
      { q: 'How do I sell a product online with no followers?', a: 'Go where the people already are: a group, a marketplace, the message of an acquaintance, if advertising is allowed there. Followers are not needed for ten customers. Make sure that the page shows the price, a real photograph and what happens if something is wrong.' },
      { q: 'How do I convince a customer to buy my product?', a: 'Ask what bothers them, show that part of the product, take away the risk with a fair return, and ask clearly. If it does not fit, say so. Persuading someone who does not need it brings you one sale, one return and no recommendation.' },
    ],
    takeaways: ['One kind of person who has the problem now.', 'One sentence that a stranger understands.', 'Thirty conversations by hand.', 'Ask why they bought it.', 'Advertise only after ten strangers have paid.'],
    cta: CTA_SALES,
  },

  {
    slug: 'sales-funnel-2027',
    tag: 'Sales',
    title: { before: 'Sales Funnel in 2027: ', em: 'Find the Hole Before You Pour In More' },
    plainTitle: 'Sales Funnel in 2027: Find the Hole Before You Pour In More',
    standfirst:
      '“We need more leads!” Last month you had sixty. Do you know what happened to the other fifty-four?',
    description:
      'Sales funnel explained with real arithmetic: five stages, where people drop out, how to find the weakest one, three ways to more orders and what each one costs.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/funnel-sheet.png',
    related: ['sales-pipeline-stages-2027', 'lead-qualification-2027'],
    tldr:
      'A sales funnel shows how many people go from first contact to order, and where they drop out. Count five numbers for a month: visitors, enquiries, suitable enquiries, quotations and orders. Work out the share that passes each step, and look at the weakest one that you can influence. Often it is cheaper to answer faster or to follow up quotations than to buy more visitors. Change one step, wait for a full sales cycle, and count again. A funnel is a count, not a drawing.',
    body: [
      h2('What does a sales funnel look like?'),
      p('An imagined company that builds kitchens, one month.'),
      table(
        ['Stage', 'Number', 'Passed'],
        ['Visitors to the website', '1,000', ''],
        ['Enquiries', '60', '6%'],
        ['Suitable enquiries', '30', '50%'],
        ['Quotations', '18', '60%'],
        ['Orders', '6', '33%']
      ),
      p('Six of a thousand. That sounds sad, and is quite normal. The percentages are only an example. Compare yourself with your own last month, and not with a figure from an article. Including this one.'),
      h2('How does it differ from a pipeline?'),
      p('The funnel counts people and asks, “Where do we lose them?” The [pipeline](/blog/sales-pipeline-stages-2027) lists individual deals and asks, “What do we have to do next for this one?” You need the pipeline every day, and the funnel once a month.'),
      h2('How do you find the hole?'),
      p('Not simply by taking the smallest percentage. From visitor to enquiry it is always small. Ask at each step: why do people leave here, and can we do anything about it?'),
      table(
        ['Step', 'Common reasons', 'What helps'],
        ['Visitor to enquiry', 'Price unclear, form too long, wrong visitors', 'Price range, three fields, a phone number'],
        ['Enquiry to suitable', 'Reply after two days, wrong people addressed', 'Reply within the hour, say whom it is for'],
        ['Suitable to quotation', 'Visit too late, nobody feels responsible', 'Offer a date in the first conversation'],
        ['Quotation to order', 'No follow-up, price without explanation', 'Fix a date to talk about it'],
        ['Order to second order', 'Nobody calls', 'One call after six weeks']
      ),
      p('The last line is missing in most funnels. But it is often the cheapest order of all.'),
      h2('What brings more: more visitors, or a better step?'),
      p('Let us work it out for the kitchens.'),
      table(
        ['Change', 'Orders', 'What it takes'],
        ['Nothing', '6', ''],
        ['Twice as many visitors', '12', 'Twice the advertising, and 60 more enquiries to answer'],
        ['Follow up quotations: 33 to 44%', '8', '18 calls'],
        ['Answer faster: 50 to 70% suitable', 'about 8', 'One person with time in the morning'],
        ['Both of the last two', 'about 11', 'Calls and mornings']
      ),
      p('Nearly the same result as with twice the visitors, without a rupee more for advertising. And if you double the visitors later, the repaired funnel doubles too. That is why the order matters: first repair, then pour.'),
      sheet(
        'funnel-sheet',
        'Funnel sheet with five stages, number this month, share passed, last month, main reason people left and the one step we change',
        'A blank sheet made for this article. Fill in the column with the reasons after three calls, and not after thinking about it.'
      ),
      h2('How do you count without special software?'),
      ol(
        'Visitors: from the statistics of your website, or a tally sheet at the door.',
        'Enquiries: one list for all channels, with the date.',
        'Suitable: write down beforehand what that means.',
        'Quotations and orders: from your folder.',
        'Count by the month of the enquiry, and not by the month of the order. Otherwise you compare the orders of March with the enquiries of June.'
      ),
      p('The last point changes the picture for everyone whose customers take longer than four weeks to decide.'),
      h2('Which mistakes are common?'),
      ul(
        'Drawing a beautiful funnel with stages called awareness and delight, and no numbers.',
        'Changing four things at once.',
        'Getting excited about small numbers. Six orders instead of five are not an improvement of 20 percent. They are one kitchen.',
        'Counting anyone who fills in the form as suitable.',
        'Pushing people to the next stage who would be better off elsewhere.'
      ),
      h2('Do people really go down in a straight line?'),
      p('No. They look at your page, forget you, see a kitchen at a friend’s, ask the friend, and call. The funnel is a simplification for counting. For understanding, ask new customers: “What happened before you called us?” The article on the [customer journey](/blog/customer-journey-map-example-2027) shows how to collect that.'),
      h2('When does a funnel not help you?'),
      p('If you have eight large customers and two new ones a year, look at each one. If you are fully booked, you do not need a fuller funnel but better prices. And if the product disappoints people, repair that first. A good funnel only brings the disappointment faster.'),
      note('My interest in this', 'I run sales training and founded Distk.in, which does brand and automation work. The five numbers can be collected with a sheet of paper before you speak to either.'),
    ],
    faqs: [
      { q: 'What are the stages of a sales funnel?', a: 'For a small company, five are practical: visitor, enquiry, suitable enquiry, quotation, order. Textbooks often say awareness, interest, desire, action. Use stages that you can count. If you cannot say how many people are in a stage, leave it out.' },
      { q: 'What is a good sales funnel conversion rate?', a: 'It depends so much on the product, price and source that general figures hardly help. Compare yourself with last month and with different sources. A recommendation often brings many more orders for each enquiry than an advertisement does.' },
      { q: 'What is the difference between a marketing funnel and a sales funnel?', a: 'The marketing funnel usually covers the way to the enquiry, and the sales funnel covers the way from there to the order. In a small company, one person does both, so one table is enough. The gap between the two is where most enquiries get lost.' },
    ],
    takeaways: ['Five numbers a month.', 'Look for the step you can influence.', 'Repair first, and then pour in more.', 'Count by the month of the enquiry.', 'Change one thing at a time.'],
    cta: CTA_SALES,
  },

  {
    slug: 'channel-sales-2027',
    tag: 'Sales',
    title: { before: 'Channel Sales in 2027: ', em: 'When Others Sell for You' },
    plainTitle: 'Channel Sales in 2027: When Others Sell for You',
    standfirst:
      'You signed up fourteen dealers. Three of them sell. Two of the others have hung up your calendar.',
    description:
      'Channel sales explained: the types of partner, direct or through dealers worked out in rupees, what partners need from you, typical conflicts and when to wait.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/channel-sheet.png',
    related: ['how-to-manage-distributors-2027', 'personal-selling-2027'],
    tldr:
      'Channel sales means that other companies sell your product: dealers, distributors, agents, installers or online marketplaces. You reach more customers without a large team of your own, and give up part of the margin and some closeness to the customer. It works when the product already sells, is easy to explain and leaves the partner enough profit. Sell it yourself first, begin with two or three partners, agree on areas and prices in writing, and help them to make their first five sales.',
    body: [
      h2('What is channel sales?'),
      p('Selling through others. In direct sales, your own people talk to the customer. In channel sales, a partner does, who already knows the customer and has a shop, a van or a good name.'),
      table(
        ['Partner', 'What they do', 'How they earn'],
        ['Distributor', 'Buys in bulk, supplies dealers', 'Buys cheaper, sells dearer'],
        ['Dealer or shop', 'Sells to the end customer', 'The same'],
        ['Agent', 'Brings you the order', 'Commission'],
        ['Installer, architect', 'Recommends or fits your product', 'Their own work, sometimes a commission'],
        ['Marketplace', 'Shows your product', 'Fees']
      ),
      p('If somebody recommends you and gets money for it, the customer should know. Ask partners to say so openly.'),
      h2('Direct or through a dealer?'),
      p('An imagined water filter costs ₹600 to make and sells for ₹1,000.'),
      table(
        ['For each filter', 'Direct', 'Through a dealer'],
        ['Customer pays', '₹1,000', '₹1,000'],
        ['Dealer keeps 25%', '', '₹250'],
        ['You receive', '₹1,000', '₹750'],
        ['Making it', '₹600', '₹600'],
        ['Your own selling cost', '₹250', '₹30'],
        ['Left for you', '₹150', '₹120']
      ),
      p('Many people only compare ₹1,000 with ₹750, and find dealers expensive. With the selling cost included, the difference is ₹30. The real question is then how many the dealer sells that you would never have sold.'),
      h2('What does a partner need from you?'),
      ol(
        'A product that sells. Partners do not build a market for you.',
        'Enough margin, compared with what else is on the shelf.',
        'One page with which they can explain it in a minute.',
        'Training, for the person at the counter and not only for the owner.',
        'Quick answers. A customer is standing there.',
        'Protection: you will not sell cheaper round the corner.',
        'Help when something is broken.'
      ),
      sheet(
        'channel-sheet',
        'Channel partner sheet with partner, customers they already have, what they earn on us, area, first five sales, who helps them and next talk',
        'A blank sheet made for this article. If “First five sales” is still empty after two months, talk to them before you look for new partners.'
      ),
      h2('How do you begin?'),
      p('With two or three, and not with fourteen. Choose partners who already serve your customers with something that goes with yours. Go along for the first five sales. You will see what they say, where they get stuck, and what is missing from your page. After that, you know whether it works, and can explain it to the fourth partner.'),
      p('Put in writing: area, prices and payment terms, who looks after complaints, what happens to customers who come to you directly, and how either side can end it. Have a lawyer read it, since competition law limits what you may lay down about resale prices and areas.'),
      h2('Where does it get difficult?'),
      table(
        ['Conflict', 'What helps'],
        ['You sell cheaper on your own website', 'The same price, or different packs'],
        ['Two dealers in one street', 'Agree on areas, or on kinds of customer'],
        ['A customer comes to you directly', 'A rule known beforehand'],
        ['The dealer does not tell you who buys', 'A guarantee card that the customer sends in if they wish'],
        ['The shelf is full, and nothing is selling', 'Count what is sold to customers, and not what you delivered']
      ),
      p('The last line deceives many companies. Goods in the dealer’s store are not sold. They have only moved. How you look after partners in daily life is described in the article on [managing distributors](/blog/how-to-manage-distributors-2027).'),
      h2('When should you wait?'),
      p('When you have not yet sold it yourself. If you cannot tell a dealer who buys it and why, they will find that out at your expense, or not at all. When the margin is too small for two. When the product needs a long explanation, or changes every month. And if you depend on one large partner for more than half of your sales, look for a second way before you grow with the first.'),
      note('My interest in this', 'I run sales training, and that can include dealers. Going along for the first five sales will teach you and them more than any training day.'),
    ],
    faqs: [
      { q: 'What is the difference between channel sales and direct sales?', a: 'In direct sales your own people sell to the customer. In channel sales a partner does, such as a dealer or an agent. Direct sales bring you more margin and closeness, and channel sales bring reach with less staff. Many companies use both with clear rules.' },
      { q: 'What does a channel sales manager do?', a: 'They choose partners, train them, help with the first sales, clear up conflicts and look at what is really sold to end customers. They do not sell so much themselves. Their success is that others sell.' },
      { q: 'How much margin should a dealer get?', a: 'It depends on the trade, on how much advice is needed and on how quickly it sells. Ask three dealers what they earn on similar goods. Then work out whether there is enough left for you after making it and supporting them. If not, the price or the product does not suit this way.' },
    ],
    takeaways: ['Sell it yourself first.', 'Compare including your own selling cost.', 'Begin with two or three partners.', 'Go along for the first five sales.', 'Count what customers buy, and not what you delivered.'],
    cta: CTA_SALES,
  },

  {
    slug: 'customer-segmentation-2027',
    tag: 'Brand',
    title: { before: 'Customer Segmentation in 2027: ', em: 'Three Groups Are Enough' },
    plainTitle: 'Customer Segmentation in 2027: Three Groups Are Enough',
    standfirst:
      '“Our target group is everyone between 18 and 65.” That includes your competitor, your dentist and me.',
    description:
      'Customer segmentation for a small business: four ways to group customers, an example with 200 customers in rupees, how to choose a group and what to do for it.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/segment-sheet.png',
    related: ['customer-persona-2027', 'key-account-management-2027'],
    tldr:
      'Customer segmentation means dividing customers into groups that need something different from you. Take your own list, and sort it by what people buy, why, how often and what they leave you with. For a small company, three groups are usually enough. For each one, write down what they want, what they are worth and what you will do differently. If you would do the same for two groups, they are one group. Do not sort people by things that are none of your business.',
    body: [
      h2('What is customer segmentation?'),
      p('Putting customers into groups so that you can treat each group in a way that suits it. The test is the last part. A group for which you do nothing different is only a column in a table.'),
      h2('How can you group customers?'),
      table(
        ['By', 'Example', 'How useful?'],
        ['Need', 'Wants it quickly, wants it cheap, wants advice', 'Very. It tells you what to offer'],
        ['Behaviour', 'Orders monthly, once a year, only on offer', 'Very. You have the figures already'],
        ['Kind of customer', 'School, office, shop', 'Good, and easy to see'],
        ['Place', 'City, village, abroad', 'Good for delivery'],
        ['Age, sex, income', 'Women from 25 to 34', 'Often weak. Two people of 30 want different things']
      ),
      p('Begin with kind and behaviour, because you already have both. Then ask five people in each group about their need.'),
      h2('What does an example look like?'),
      p('An imagined wholesaler of stationery with 200 customers and ₹1 crore in sales a year.'),
      table(
        ['Group', 'Customers', 'Sales a year', 'For each', 'What they want'],
        ['Schools', '40', '₹48 lakh', '₹1,20,000', 'Everything by 1 June, one bill'],
        ['Offices', '100', '₹30 lakh', '₹30,000', 'Never to run out, no effort'],
        ['Shops', '60', '₹22 lakh', 'about ₹37,000', 'Margin, and new things to show']
      ),
      p('Until now, everybody got the same catalogue in January. For the schools, that was too late. The offices never opened it. The shops looked for what was new, on page 60.'),
      h2('What do you do differently for each group?'),
      table(
        ['Group', 'From now on'],
        ['Schools', 'Visit in November, list from last year, delivery date agreed'],
        ['Offices', 'Fixed monthly box, one message: “The same again?”'],
        ['Shops', 'A box of samples four times a year, no catalogue']
      ),
      sheet(
        'segment-sheet',
        'Customer segment sheet with group, number of customers, sales, profit after effort, what they want, what we do differently and what we stop',
        'A blank sheet made for this article. The column “What we stop” pays for the rest.'
      ),
      h2('How do you do it in one afternoon?'),
      ol(
        'Print the list of customers with last year’s sales.',
        'Write a word beside each of the first fifty: what are they?',
        'Look for words that keep coming back. Three to five.',
        'Add up number, sales and, roughly, the effort.',
        'Call three from each group: “What matters most to you when you order from us?”',
        'Put groups together that want the same thing.',
        'For each group, write down one thing that you will start and one that you will stop.'
      ),
      h2('Which group should you concentrate on?'),
      p('Not simply on the largest. Ask three questions. Do they earn us money after the effort? Can we do something for them that others cannot do so well? Can we reach more of them? In the example, schools bring the most sales. But they all order at the same time and pay late. Perhaps the offices are the quiet treasure. You will only see that when effort and payment are in the table.'),
      h2('Where is the limit?'),
      p('Do not sort people by religion, caste, illness, politics or similar things, and do not guess at them from names or addresses. It is unfair, in many cases illegal, and useless for selling pencils. Keep only the data that you need, tell people what you use it for, and delete the rest. If you use different prices for groups, be able to explain them. “Schools get a discount because they take 5,000 pieces at once” is fine. “You looked as if you could afford it” is not.'),
      h2('How does it differ from a persona?'),
      p('A segment is a group with a number: 100 offices. A [persona](/blog/customer-persona-2027) describes one typical person in it: Mrs Rao, who orders on the side and does not want to be asked. First the group, and then the person.'),
      h2('When do you not need it?'),
      p('With twenty customers, you know every one of them. Write down what each one wants, and that is better than any group. If you are just beginning, choose one group and serve it well. And if you have eleven segments, with names such as “Urban Achievers”, take a break. Nobody in the store can remember them.'),
    ],
    faqs: [
      { q: 'What are the four types of customer segmentation?', a: 'Usually these are named: demographic (age, income), geographic (place), psychographic (attitudes) and behavioural (what people buy and how often). For small companies, behaviour and need are the most useful, because something can be done with them straight away.' },
      { q: 'How many customer segments should a small business have?', a: 'Three are usually enough. More than five can hardly be served differently by a small team. Test each one with the question: “What do we do differently for them?” If you have no answer, put it together with another.' },
      { q: 'What is an example of customer segmentation?', a: 'A stationery wholesaler divides customers into schools, offices and shops. Schools get a visit in November, offices a fixed monthly box, and shops a box of samples. The product is the same. The timing, message and delivery are different.' },
    ],
    takeaways: ['A group counts only if you do something different for it.', 'Begin with your own list.', 'Three are enough.', 'Look at effort and payment, and not only at sales.', 'Do not sort by things that are none of your business.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'marketing-plan-example-2027',
    tag: 'Brand',
    title: { before: 'Marketing Plan Example for 2027: ', em: 'One Page, Three Months, ₹45,000' },
    plainTitle: 'Marketing Plan Example for 2027: One Page, Three Months, ₹45,000',
    standfirst:
      'The plan had forty pages and a lovely cover. In March someone put a coffee cup on it. It was the first time it had been used.',
    description:
      'A one-page marketing plan example for a small business: goal, customer, message, three actions, budget in rupees, weekly tasks and when to stop or carry on.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/marketing-plan-blank.png',
    related: ['sales-funnel-2027', 'customer-segmentation-2027'],
    tldr:
      'A good marketing plan for a small business fits on one page: a goal with a number, one kind of customer, one message, three actions, a budget, names and dates. Plan for three months and not for a year. Work out beforehand what a new customer may cost and at which figure you will stop. Look at it for fifteen minutes each week. Fewer actions done regularly bring more than ten that are begun and forgotten by the second month.',
    body: [
      h2('What does a one-page plan look like?'),
      p('Imagined: a bakery wants to supply breakfast to offices.'),
      table(
        ['Part', 'What it says'],
        ['Goal', '12 offices that order every week, by 31 March'],
        ['Customer', 'Offices with 20 to 80 people, within 4 km'],
        ['Their problem', 'Meetings at nine, and nobody has had breakfast'],
        ['Message', '“Fresh at your door by half past eight. Order by six the evening before”'],
        ['Action 1', 'A free tray for a meeting, 8 offices a week'],
        ['Action 2', 'One page with prices, area and a phone number'],
        ['Action 3', 'Advertisements within 4 km, from the second month'],
        ['Budget', '₹45,000'],
        ['Who', 'Sana (trays), Dev (page, advertisements)'],
        ['We stop if', 'fewer than 3 offices are ordering after 40 trays']
      ),
      p('The last line is missing from almost every plan. It is the one that saves money.'),
      h2('How is the budget worked out?'),
      table(
        ['Item', '₹'],
        ['Trays, about 95 × ₹210', '20,000'],
        ['Page with photographs', '10,000'],
        ['Advertisements, two months', '15,000'],
        ['Together', '45,000']
      ),
      p('With twelve offices, each new customer costs ₹3,750. If an office leaves ₹1,500 a month after ingredients and delivery, the money is back after two and a half months. If only six come, it takes five months. Can you bear that? Then begin. If not, make the plan smaller.'),
      h2('What happens each week?'),
      table(
        ['Weeks', 'What'],
        ['1', 'List of 100 offices, page finished, first tray to friends as a test'],
        ['2 to 5', '8 trays a week. Call the next day: “How was it? Shall we come every Tuesday?”'],
        ['6', 'Count, decide, change one thing'],
        ['7 to 11', 'Trays and advertisements. Ask customers whom else they know'],
        ['12', 'Settle up: what did each action bring?']
      ),
      p('Two to five, that is 32 trays. With week six it is 40, and that is when the line “We stop if” is due.'),
      sheet(
        'marketing-plan-blank',
        'Blank one-page marketing plan with goal and date, customer, problem, message, three actions, budget, who, and we stop if',
        'A blank plan made for this article. Fill in “We stop if” before you spend the first rupee.'
      ),
      h2('How do you choose the three actions?'),
      p('Ask your last ten customers how they came to you. Do more of that. Then add one thing that you can do tomorrow without money, and one that you want to try out. Everything else goes on a list called “Later”. Do not choose a channel because everyone is on it, but because your customers look there before they buy.'),
      h2('What is different from a marketing strategy?'),
      p('The strategy says whom you want to win and why they should come to you. That lasts for years. The plan says who does what by Friday. If you argue about the plan for a long time, the strategy is usually missing. The article on [positioning](/blog/brand-positioning-2027) helps with that.'),
      h2('How do you keep it alive?'),
      ul(
        'Hang it on the wall, at eye level.',
        'Fifteen minutes every Monday: what was done, what came of it, what is next?',
        'Write every enquiry down with “How did you hear about us?”',
        'Change one thing at a time.',
        'After three months, a new page. Do not extend the old one.'
      ),
      h2('Can AI write the plan?'),
      p('It can give you a first draft in a minute, and it will be polite, complete and suit any company. Give it your ten customers and your budget, and ask it for three objections. “What speaks against this plan?” is more useful than “Write me a marketing plan.” You have to decide the goal and the stopping point yourself.'),
      h2('When do you not need a plan?'),
      p('When you cannot serve more customers. When the product still disappoints people. When you have one customer a month and could simply call five old ones today. Call them. A plan that you write in order not to have to call is the most expensive kind.'),
      note('My interest in this', 'Distk.in, which I founded, does marketing work, so we gain when companies plan more of it. Do the first three months yourself with this page. After that, you will know what you need help with, if anything.'),
    ],
    faqs: [
      { q: 'What should a marketing plan include?', a: 'A goal with a number and a date, the customer, their problem, the message, a few actions, budget, names and a figure at which you will stop. That fits on one page. Banks and investors sometimes want more. Your team does not.' },
      { q: 'How much should a small business spend on marketing?', a: 'Do not begin with a percentage. Begin with what a new customer brings you and how long you can wait for the money. From that comes what a customer may cost, and multiplied by the number you want, that is your budget.' },
      { q: 'How long should a marketing plan be?', a: 'One page for three months. What does not fit there will not be done anyway. If you need details, such as a list of offices or the text of an advertisement, put them on a second sheet behind it.' },
    ],
    takeaways: ['One page, three months.', 'Three actions, with names.', 'Work out what a customer may cost.', 'Write down when you will stop.', 'Look at it every Monday.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'brand-equity-2027',
    tag: 'Brand',
    title: { before: 'Brand Equity in 2027: ', em: 'What Your Name Is Worth When You Are Not There' },
    plainTitle: 'Brand Equity in 2027: What Your Name Is Worth When You Are Not There',
    standfirst:
      'Two bags of rice, the same rice. One costs eight rupees more, and people take that one. Those eight rupees have a name.',
    description:
      'Brand equity explained for small companies: what it consists of, five signs you can measure without a survey firm, how it grows, and what destroys it quickly.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/brand-equity-sheet.png',
    related: ['brand-audit-2027', 'customer-retention-strategies-2027'],
    tldr:
      'Brand equity is the extra value that a product has because of its name: people know it, expect something from it, choose it, forgive a mistake and pay a little more. Small companies can see it in five figures: customers who ask for you by name, the price compared with similar goods, repeat orders, recommendations, and orders without a discount. It grows through kept promises over years, and is spent through constant discounts, falling quality and silence after mistakes.',
    body: [
      h2('What is brand equity?'),
      p('Imagine that your name disappears tonight. The same people, the same goods, the same shop, with a different sign. How many customers would still come tomorrow, and what would they pay? The difference is brand equity. It can also be negative: some companies would sell more under a new name.'),
      h2('What does it consist of?'),
      table(
        ['Part', 'Question', 'Imagined example: a repair shop for bicycles'],
        ['Known', 'Do people think of you?', '“The one by the bridge”'],
        ['Meaning', 'What do they think of?', '“It is ready when she says so”'],
        ['Quality', 'What do they expect?', '“It holds”'],
        ['Loyalty', 'Do they come back?', 'Three generations of a family'],
        ['Protected things', 'What belongs to you?', 'Name, sign, phone number, web address']
      ),
      p('Being known is only the first line. A company can be known to everybody, and for being late.'),
      h2('How can you measure it without a survey firm?'),
      table(
        ['Sign', 'How to count', 'Imagined: last year, this year'],
        ['Asked for by name', 'Share of new customers who already knew you', '40%, 48%'],
        ['Price', 'Yours compared with three similar ones', '+5%, +8%'],
        ['Repeat', 'Share of customers with a second order within a year', '35%, 41%'],
        ['Recommendation', 'Share who came through someone', '22%, 25%'],
        ['Without discount', 'Share of orders at full price', '70%, 58%']
      ),
      p('Four lines are getting better, and one worse. The last is a warning: part of the growth was bought with discounts. If you only looked at the first four, you would not notice.'),
      p('The figures do not say how much your brand is worth in rupees. Different methods give very different results. If you need a value for a sale or a dispute, ask a qualified valuer. For running your company, the direction is enough.'),
      sheet(
        'brand-equity-sheet',
        'Brand equity sheet with five signs, how we count, last year, this year, why it changed and what we do about it',
        'A blank sheet made for this article. Once a year is enough. Always count in the same way.'
      ),
      h2('How does it grow?'),
      ol(
        'Promise something specific, and keep to it. Again and again.',
        'Look the same everywhere, so that people recognise you.',
        'Be there where people decide, regularly, and not only when business is slow.',
        'Settle mistakes generously and quickly. People talk about that for years.',
        'Keep the quality when costs rise, or say openly what is changing.',
        'Give it time. It is counted in years.'
      ),
      h2('What destroys it?'),
      ul(
        'Discounts every month. People learn your real price.',
        'Making the pack smaller and hoping that nobody notices.',
        'Selling the name for things that you do not understand.',
        'A new look every two years.',
        'Silence when something goes wrong.',
        'Treating staff badly. They talk to your customers every day.'
      ),
      p('Building takes ten years, and one bad summer can be enough to lose it. That is not a threat. It is a reason to check the simple things.'),
      h2('What is it good for in daily life?'),
      p('For three decisions. First, prices: if people ask for you by name, you do not have to be the cheapest. Second, new products: a good name opens the door for something related. Third, people: good staff apply on their own. If you notice none of these, you are known, but not yet preferred.'),
      h2('What should you protect?'),
      p('Name and sign can be registered as trademarks. The web address and the profiles should belong to the company, and not to a former employee or an agency. Check today in whose name they are registered. Ask a trademark lawyer before you print the name on 10,000 bags, and not afterwards.'),
      h2('When should you not worry about it?'),
      p('In the first year, when hardly anybody knows you. Then what counts is whether the product works and whether people come back. If you deliver parts to three factories, reliability is your brand, and a campaign is a waste. And if someone wants to sell you “brand equity in 90 days”, ask which of the five signs will change, and how they are going to count it.'),
      note('My interest in this', 'Distk.in, which I founded, does brand work. The five figures can be counted without us, and I would like to see them before we talk.'),
    ],
    faqs: [
      { q: 'What is brand equity in simple words?', a: 'The extra value that a product has because of its name. If people choose your goods although similar ones are cheaper, trust you more quickly and forgive a mistake, your name has value. If they hesitate because of the name, that value is negative.' },
      { q: 'What is the difference between brand equity and brand value?', a: 'Brand equity usually describes what is in people’s heads: awareness, trust, preference. Brand value usually means an amount of money. Some people use both words in the same way. Ask what is meant when somebody shows you a figure.' },
      { q: 'How can a small business build brand equity?', a: 'Promise one thing and keep it, look the same everywhere, settle mistakes quickly and avoid constant discounts. Then count five signs once a year. A small company often finds it easier, since customers know the people behind it.' },
    ],
    takeaways: ['Would they still come under another name?', 'Known is not the same as preferred.', 'Count five signs once a year.', 'Discounts can hide a decline.', 'Check who owns your name and web address.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'brand-architecture-2027',
    tag: 'Brand',
    title: { before: 'Brand Architecture in 2027: ', em: 'Does the New Product Need Its Own Name?' },
    plainTitle: 'Brand Architecture in 2027: Does the New Product Need Its Own Name?',
    standfirst:
      'One company, seven employees, five brands, five logos, five pages. And one person who has forgotten the password for three of them.',
    description:
      'Brand architecture explained simply: one name, a family of names or separate brands, five questions to decide, what a second brand costs, and how to tidy up.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/brand-tree-sheet.png',
    related: ['brand-equity-2027', 'brand-guidelines-example-2027'],
    tldr:
      'Brand architecture settles how a company’s names belong together. There are three basic forms: one name for everything, a main name with descriptions or sub-names, and separate brands. For most small companies, one name with plain descriptions is best, because every rupee and every good experience goes into the same name. A separate brand is worth it only if the customers, the promise or the risk are so different that one name would harm the other. Each extra brand has to be paid for, every year.',
    body: [
      h2('What is brand architecture?'),
      p('A family tree for names. It answers the questions that otherwise come up again each time: what do we call the new product? Which logo goes on the van? Does the shop belong to us, or does it seem to be somebody else’s?'),
      h2('Which forms are there?'),
      p('All names are imagined.'),
      table(
        ['Form', 'Example', 'Good', 'Difficult'],
        ['One name', 'Kaveri Oil, Kaveri Flour, Kaveri Spices', 'Everything pays into one name', 'A mistake affects all'],
        ['Main name with sub-names', 'Kaveri Home, Kaveri Kitchen Pro', 'Differences are visible', 'Quickly becomes confusing'],
        ['Supported brand', 'Little Leaf, by Kaveri', 'Own character, borrowed trust', 'Two names on a small pack'],
        ['Separate brands', 'Kaveri, and quite separately Zuri', 'Freedom, less risk', 'Everything twice']
      ),
      h2('How do you decide?'),
      p('Five questions. For each yes, a point for a brand of its own.'),
      ol(
        'Are they completely different customers, who would be confused by each other?',
        'Does the new thing contradict the old promise? A cheap line under a name that stands for expensive, for example.',
        'Could a problem with one seriously damage the other?',
        'Do you want to sell this part some day?',
        'Do you have the money and the people to build a second name for years?'
      ),
      p('Zero to two points: use your name with a plain description. Three or more, including the last question: consider a separate brand. If question five is a no, the matter is settled, whatever the others say.'),
      h2('What does a second brand cost?'),
      table(
        ['What', 'Once', 'Every year'],
        ['Name, check, registration', '✓', ''],
        ['Sign, look, packaging', '✓', ''],
        ['Page, profiles, email', '✓', '✓'],
        ['Photographs and texts', '', '✓'],
        ['Advertising so that anyone knows it', '', '✓'],
        ['Time of the same three people', '', '✓']
      ),
      p('The last line is the most expensive. An imagined company with ₹3 lakh for marketing has ₹3 lakh for one name, or ₹1 lakh each for three. With ₹1 lakh, nobody gets to know any of them.'),
      sheet(
        'brand-tree-sheet',
        'Brand tree sheet with each name in use, what it is, who buys it, sales, yearly effort, five yes or no questions, and keep, merge or end',
        'A blank sheet made for this article. Write down every name that is on a pack, a page or a bill. There are usually more than you think.'
      ),
      h2('How do you tidy up when there are too many names?'),
      ol(
        'Make a list of all names, with sales and effort.',
        'Ask ten customers: “Which of these do you know? Do they belong together?”',
        'Decide for each: keep, merge or end.',
        'Do not remove a name that customers ask for overnight. “Zuri, now Kaveri Zuri” for a year helps.',
        'Forward old web addresses, and keep them.',
        'Tell customers before they notice it on the shelf.'
      ),
      h2('How do you name things in a family?'),
      p('Plainly. “Kaveri Cold-Pressed Groundnut Oil” needs no explanation. “Kaveri Aurum” does. For sizes and versions, use words that show an order: small, medium, large. If a seller has to explain the difference between Plus, Pro and Prime, the names have failed. Ask somebody from outside to put them in order.'),
      h2('What about founders with several companies?'),
      p('Many founders have one name for themselves and one for the company. That is all right if it is clear what each one stands for and who is behind it. If you recommend your own company, say that it belongs to you. Hidden family relationships are found sooner or later, and then the trust in both is gone.'),
      h2('When do you not have to think about it?'),
      p('With one product, never. With three, a quarter of an hour. Write down a rule: “Everything is called Kaveri plus what it is.” Come back to it when somebody proposes an exception. And if the discussion about names takes longer than the one about the product, begin with the product.'),
      note('My interest in this', 'Distk.in, which I founded, does brand work and would earn more from five brands than from one. My advice for small companies is still one.'),
    ],
    faqs: [
      { q: 'What are the main types of brand architecture?', a: 'One name for everything, a main name with sub-names, brands supported by the main name, and completely separate brands. In textbooks they are often called branded house, sub-brands, endorsed brands and house of brands.' },
      { q: 'What is the best brand architecture for a small business?', a: 'Usually one name with plain descriptions. Every advertisement and every satisfied customer then helps everything else. A second brand should be the exception, for example if a very cheap product would contradict the promise of the first.' },
      { q: 'When should a company create a sub-brand?', a: 'When customers have to recognise a real difference, such as one line for homes and one for professionals, and the main name is still helpful. If the difference can be explained by one ordinary word, use the word and leave out the sub-brand.' },
    ],
    takeaways: ['One name is right for most small companies.', 'Ask the five questions.', 'A second brand costs money every year.', 'Descriptions beat invented names.', 'Merge slowly, and forward old addresses.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'tagline-examples-2027',
    tag: 'Brand',
    title: { before: 'Tagline Examples for 2027: ', em: 'Twenty-Four, and How to Write Your Own' },
    plainTitle: 'Tagline Examples for 2027: Twenty-Four, and How to Write Your Own',
    standfirst:
      '“Quality you can trust.” The butcher has it, the bank has it, and so does the man who sells you the fake watch.',
    description:
      'Twenty-four tagline examples for small businesses in six types, why each works, a method to write your own in an hour, and five tests before you print it.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/tagline-tester.png',
    related: ['unique-selling-proposition-2027', 'linkedin-headline-examples-2027'],
    tldr:
      'A good tagline says in two to seven words what you do, for whom, or what people can rely on, in such a way that a competitor could not simply use it. For a small company, clear beats clever. Collect sentences from customers, write thirty versions, cross out everything general, and test the last three on strangers. Check that nobody else is using it before you print it. If your name already says what you do, you may not need a tagline at all.',
    body: [
      h2('What is a tagline for?'),
      p('It stands beside the name and says what the name does not. If you are called “Sharma & Sons”, nobody knows whether you sell saris or pumps. If you are called “Quick Pump Repair”, you do not need one.'),
      h2('Which examples can you learn from?'),
      p('All of these are made up for imagined companies. Before you use one, check whether somebody already has it.'),
      h2('1. It says what you do'),
      ul('“Pumps, repaired on site.”', '“Lunch for schools.”', '“We move pianos.”', '“Accounts for restaurants.”'),
      h2('2. It makes a promise that can be checked'),
      ul('“Ready by six, or free.”', '“Someone answers. Always a person.”', '“Baked at four, sold by noon.”', '“One price. It is on the door.”'),
      h2('3. It names whom it is for'),
      ul('“Shoes for people who stand all day.”', '“Glasses for children who climb.”', '“For kitchens under 60 square feet.”', '“The gym for beginners.”'),
      h2('4. It says how it feels afterwards'),
      ul('“Sleep. We have the keys.” (security)', '“One thing less to think about.” (cleaning)', '“Home before the rain.” (bus)', '“Your bag stays dry.” (lunch boxes)'),
      h2('5. It takes a position'),
      ul('“Fewer things. Better made.”', '“We repair first.”', '“No sugar. We checked.”', '“Slow on purpose.” (weaving mill)'),
      h2('6. It plays, and still says something'),
      ul('“We are all ears.” (hearing aids)', '“Rice and shine.” (breakfast)', '“Good in a tight spot.” (parking lifts)', '“Hold on to your hats.” (hat shop by the sea)'),
      p('With type 2, you must keep the promise. “Ready by six, or free” costs money when a machine breaks. Only write it if you are ready for that.'),
      h2('How do you write your own in an hour?'),
      ol(
        'Ten minutes: collect sentences in which customers describe you. From messages, reviews, the phone.',
        'Ten minutes: write ten versions of type 1. Dull ones too.',
        'Fifteen minutes: write twenty more, across the other types.',
        'Five minutes: cross out everything that would also suit the shop next door.',
        'Five minutes: shorten the rest by a third.',
        'Fifteen minutes: go outside and test three of them on strangers.'
      ),
      sheet(
        'tagline-tester',
        'Tagline tester with candidate, could a competitor say it, what does a stranger think we sell, can we keep it, can it be said aloud, and already in use',
        'A blank tester made for this article. One “yes” in the column “Could a competitor say it?” and the line is out.'
      ),
      h2('How do you test it?'),
      table(
        ['Test', 'Question'],
        ['Competitor', 'Could the shop next door use it too?'],
        ['Stranger', 'What do they think we sell?'],
        ['Phone', 'Is it understood the first time, when spoken?'],
        ['Truth', 'Would our most annoyed customer laugh?'],
        ['Translation', 'What does it mean in the languages of our customers?']
      ),
      p('The fourth test is the hardest. If someone who waited for three weeks reads “Always on time”, you have a problem that no sentence can solve.'),
      h2('Which words can go?'),
      p('Quality, passion, trust, solutions, excellence, innovation, “since 1998” without anything else, “your partner for”. They are not wrong. They are only used up. If you mean quality, say how it can be seen: “Sewn twice.”'),
      h2('Do you have to have it checked?'),
      p('Search for it on the internet, in the public trademark register of your country, and in your trade. Taglines can be protected, and an expensive letter from a lawyer is a bad start. If you are going to print it on packs or a building, ask a trademark lawyer. That applies to suggestions by an AI too, because it does not know who is using a sentence already.'),
      h2('Can you change it?'),
      p('Yes, but not each spring. Leave it for at least two or three years. You will be tired of it long before customers have noticed it. Change it when you do something different, and not because a new colleague has a nicer idea.'),
      h2('When do you not need one?'),
      p('When your name says it. When you have three customers who know you. When you cannot agree: then the question is not the sentence but what you want to stand for, and that is dealt with under [positioning](/blog/brand-positioning-2027). A blank space beside the logo looks better than “Excellence in everything we do”.'),
      note('My interest in this', 'Distk.in, which I founded, does brand work, including lines like these. The hour above costs nothing, and often the best sentence comes from a customer.'),
    ],
    faqs: [
      { q: 'What is a good tagline for a small business?', a: 'One that says what you do or what people can rely on, in a few ordinary words that a competitor could not simply take over. “Pumps, repaired on site” is better than “Excellence in service”. If a stranger can say what you sell, it is good.' },
      { q: 'What is the difference between a tagline and a slogan?', a: 'A tagline belongs to the name and stays for years. A slogan usually belongs to a campaign and changes. In daily life, many people use both words for the same thing. For a small company, one good sentence is enough for both.' },
      { q: 'How long should a tagline be?', a: 'Two to seven words are a good guide. It should fit on a visiting card, on a van and into a sentence on the phone. If it needs a comma and a second line, there is usually a second thought in it that can go.' },
    ],
    takeaways: ['Clear beats clever.', 'It must not suit the shop next door.', 'Take sentences from customers.', 'Only promise what you can keep.', 'Check whether it is already in use.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'vision-and-mission-statement-examples-2027',
    tag: 'Growth',
    title: { before: 'Vision and Mission Statement Examples for 2027: ', em: 'Two Sentences People Can Repeat' },
    plainTitle: 'Vision and Mission Statement Examples for 2027: Two Sentences People Can Repeat',
    standfirst:
      'It hangs in the entrance, in gold letters, behind the plant. Ask anybody who walks past it every day what it says.',
    description:
      'Vision and mission statement examples for eight small businesses, the difference between them, how to write both in a morning, and how to use them in decisions.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/vision-mission-sheet.png',
    related: ['okr-examples-2027', 'leadership-qualities-2027'],
    tldr:
      'A mission says what you do today, for whom and how. A vision says what will be different one day if you do it well. Each should be one sentence in words that your team would use themselves. You can tell a good one by whether it helps with a decision: because of it, you say no to something. Write them together in a morning, test them on three real decisions, and throw away everything that would suit any company.',
    body: [
      h2('What is the difference?'),
      table(
        ['', 'Mission', 'Vision'],
        ['Question', 'What do we do, for whom, how?', 'What will be different if we succeed?'],
        ['Time', 'Today', 'In five, ten or twenty years'],
        ['Test', 'Would a customer nod?', 'Would you like to get up for it?'],
        ['Mistake', 'A list of products', '“To be the leading provider”']
      ),
      p('“To be the leading provider” is not a vision for anybody except the owner. The customer does not mind which place you are in.'),
      h2('What do examples look like?'),
      p('All eight companies are imagined.'),
      table(
        ['Company', 'Mission', 'Vision'],
        ['Bicycle repair', 'We repair bicycles by the evening of the same day', 'In our district, no bicycle is thrown away because of a small thing'],
        ['School for tailoring', 'We teach women to sew so well that they can live on it', 'A hundred workshops in the district that belong to those who sew there'],
        ['Accountant', 'We do the accounts of small restaurants, and explain them', 'No good cook has to close because of numbers'],
        ['Dairy', 'We collect milk twice a day from 60 farms, and pay weekly', 'Farming is worth it for the children too'],
        ['Software for clinics', 'We make appointment books that work without a course', 'Nobody waits more than ten minutes'],
        ['Hotel', 'We have nine rooms, and know every guest by name', 'People come back with their grandchildren'],
        ['Workshop for metal', 'We make small series from ten pieces, in seven days', 'A good idea never fails because of the first ten pieces'],
        ['Bookshop', 'We recommend one book, and not a hundred', 'Every child in the quarter has a favourite book']
      ),
      p('Read the second column again, and ask what these companies would refuse. The hotel would not build a tenth floor. The workshop would not accept an order for 50,000 pieces. A sentence that rules nothing out says nothing.'),
      sheet(
        'vision-mission-sheet',
        'Vision and mission sheet with whom we serve, what we do, how, what will be different, three real decisions, what we say no to and final sentences',
        'A blank sheet made for this article. The three decisions are the test. Without them, everything sounds good.'
      ),
      h2('How do you write them in a morning?'),
      ol(
        'Invite four to six people, including somebody who deals with customers every day.',
        'Each one writes down: “A customer whom we helped last month, and what was different afterwards.” Read them aloud.',
        'Underline the words that come up more than once.',
        'Everyone writes a mission: “We do … for … by …”',
        'Everyone completes: “If we do this well for ten years, then …”',
        'Put them on the wall. Not a vote but a conversation: which one would you tell your mother?',
        'One person writes the final version overnight. Not the group.'
      ),
      h2('How do you test them?'),
      p('Take three decisions from the last year, one of which was difficult. Would the sentence have helped? An imagined example: a chain wants the bicycle repair shop to repair 300 bicycles a month, but with a delivery time of a week. “By the evening of the same day” says no, or at least: only if the others do not have to wait. That is an uncomfortable and useful answer.'),
      h2('Do you also need values?'),
      p('Only if they describe what you do when it costs something. “Honesty” is on every wall. “We tell the customer when it is our fault, before they notice” is a value. Three such sentences are plenty. If the owner does not keep to them, take them down. An empty wall does less harm.'),
      h2('How do you bring them to life?'),
      ul(
        'Tell new people on the first day, with a story.',
        'Use the sentence when you say no: “That does not fit, because …”',
        'Ask once a year: is it still true?',
        'Put it on the website in normal words, and not in a frame.',
        'Work out the [goals for the quarter](/blog/okr-examples-2027) from it.'
      ),
      h2('Can AI write them?'),
      p('It can write a hundred, and that is the problem: they all sound finished. Use it to cut: “Which words in this sentence would suit any company?” The customer from step two has to come from you.'),
      h2('When do you not need any of this?'),
      p('When you are three people and talk to each other every day. When you are trying to find out whether anybody wants the product. When the company has a problem with money: then the mission for this month is to get the bills paid. And if you need the text only for a form, write one honest sentence there and get on with your work.'),
    ],
    faqs: [
      { q: 'What is the difference between vision and mission?', a: 'The mission describes today: what you do, for whom and how. The vision describes the future: what will be different if you do it well. In short, mission is the work, and vision is what the work is for.' },
      { q: 'What is a good mission statement example for a small business?', a: '“We do the accounts of small restaurants, and explain them.” It says for whom, what and how, and it rules something out. An imagined example, but you can use the pattern: “We do … for … by …”' },
      { q: 'How long should a vision statement be?', a: 'One sentence that somebody can repeat after hearing it once. If you need a second one to explain the first, shorten it. A page of text may be useful for the background, but nobody will remember it.' },
    ],
    takeaways: ['Mission today, vision one day.', 'Start from a real customer.', 'A good sentence rules something out.', 'Test it on three decisions.', 'One person writes the final version.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'how-to-write-a-prompt-2027',
    tag: 'AI',
    title: { before: 'How to Write a Prompt in 2027: ', em: 'Like a Note to a Capable New Colleague' },
    plainTitle: 'How to Write a Prompt in 2027: Like a Note to a Capable New Colleague',
    standfirst:
      '“Write something about our product.” It did. It was about somebody’s product.',
    description:
      'How to write a prompt for work: six parts, four before and after examples, follow-up sentences that improve an answer, what never to paste in, and how to check.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/prompt-builder.png',
    related: ['ai-policy-for-small-teams-2027', 'ai-hallucination-examples-2027'],
    tldr:
      'A good prompt contains what a capable new colleague would need: the task, the background, the material, an example, the form of the result and the limits. Say what the result is for and who will read it. Add your own facts, since otherwise the AI fills the gaps with something that sounds right. Ask it to put questions to you first. Then improve the answer in two or three steps, and check every figure, name and quotation. Never paste in passwords or other people’s personal data.',
    body: [
      h2('What are the six parts?'),
      table(
        ['Part', 'Question', 'Example (imagined)'],
        ['Task', 'What should be done?', '“Write a reply to this complaint”'],
        ['Background', 'What is it for, who reads it?', '“Regular customer, annoyed, delivery five days late”'],
        ['Material', 'Which facts apply?', '“Reason: lorry broke down. New date: Thursday. We are waiving the freight”'],
        ['Example', 'How should it sound?', '“This is how I usually write: …”'],
        ['Form', 'How long, in what shape?', '“Under 90 words, no heading”'],
        ['Limits', 'What must not happen?', '“Promise nothing beyond the facts. Ask me if something is missing”']
      ),
      p('You do not need all six every time. Task, background and material solve most cases. The limits prevent the embarrassing ones.'),
      h2('What do before and after look like?'),
      table(
        ['Before', 'After'],
        ['“Write an advertisement for our filter”', '“Write three versions, each under 25 words, for parents in rented flats. Facts: fits without drilling, ₹1,900, filter lasts six months. No words like revolution. Do not claim anything about health”'],
        ['“Summarise this”', '“Summarise the text below in five lines for my boss, who has to decide by tomorrow whether we extend the contract. Costs and deadlines first. Say what is not in the text”'],
        ['“Give me ideas for the team day”', '“12 people, three of whom cannot walk far, half a day, ₹6,000 in total, no alcohol. Eight ideas in one line each. Then ask me two questions”'],
        ['“Is this contract OK?”', '“List the points in this text that a tenant should ask a lawyer about, with the passage. Do not give an opinion on whether it is valid”']
      ),
      p('The last example shows a limit: the AI helps you to prepare questions. It does not replace the lawyer.'),
      h2('Which follow-up sentences help?'),
      ul(
        '“Before you begin, ask me the three questions whose answers would change the result most.”',
        '“Which of these statements come from my text, and which do you assume?”',
        '“Shorten it by half. Keep the numbers.”',
        '“What would a sceptical customer say to that?”',
        '“Give me two versions that really differ.”',
        '“Say it as you would on the phone.”'
      ),
      p('If the answer is still off after three attempts, begin again with a better first message. A long conversation drags its mistakes along with it.'),
      sheet(
        'prompt-builder',
        'Prompt builder with task, background, material, example, form and limits, plus what I checked and whether we keep it as a template',
        'A blank sheet made for this article. For tasks that come up every week, fill it in once and keep it.'
      ),
      h2('What should you never paste in?'),
      ol(
        'Passwords, codes, account details.',
        'Personal data of customers or staff, unless your company has approved that tool for it.',
        'Secret things that belong to others, such as a customer’s drawing.',
        'Health information, salaries, warnings.'
      ),
      p('Replace names with “Customer A”. Which tools may be used for what should be written down in your company. A [one-page rule](/blog/ai-policy-for-small-teams-2027) is enough.'),
      h2('How do you check the answer?'),
      p('Every figure: where does it come from? Every name and quotation: does it exist? Add up sums yourself. Open links. AI can write wrong things in very good sentences, and these [examples](/blog/ai-hallucination-examples-2027) show how convincing they look. A rule for teams: whoever sends it is responsible for it, as if they had written it themselves.'),
      h2('Do you need tricks and magic words?'),
      p('Hardly. Lists with “200 secret prompts” are mostly the six parts with other people’s facts. “You are a world-class expert” often changes the tone more than the content. It helps more to say what the reader already knows. If you want the same kind of result many times, add two or three good examples. And tools change. What remains is the ability to say clearly what you want. It also helps with people.'),
      h2('How do you introduce it in a team?'),
      p('Everybody brings one task that they do each week. For half an hour, write a prompt for it in pairs, using the six parts. Swap and test: does the other person’s prompt work for you? Collect the good ones in a shared document, with the name of the person who looks after it. After a month, throw out what nobody uses.'),
      h2('When is it better without AI?'),
      p('For condolences, dismissals and serious apologies: write them yourself. When the prompt would take longer than the task. When you do not know enough to notice a mistake. And when you want to think something through: write your own three lines first, and ask afterwards.'),
      note('My interest in this', 'I run AI training for teams, and prompts are part of it. The table with the six parts and a real task will take you a long way without me.'),
    ],
    faqs: [
      { q: 'What makes a good AI prompt?', a: 'It says what should be done, for whom and what for, gives the facts, and names the form and the limits. Read it as if you were new to the company. If you would have to ask something, so would the AI, only it often does not ask but guesses.' },
      { q: 'How long should a prompt be?', a: 'As long as necessary. For a simple rewording, a line will do. For a letter with background and facts, it may be ten lines. The length is not what matters. What matters is whether the facts that would change the result are in it.' },
      { q: 'Can I use the same prompt for ChatGPT, Gemini and Claude?', a: 'In most cases, yes. A clear task with background and facts works with all the usual tools. The results differ in tone and length. If you use a template often, test it again after a change of tool or version.' },
    ],
    takeaways: ['Task, background, material, example, form, limits.', 'Give it your facts, or it will invent some.', 'Let it ask you questions first.', 'Check figures, names and quotations.', 'Never paste in personal data or passwords.'],
    cta: CTA_AI,
  },

  {
    slug: 'ai-in-manufacturing-2027',
    tag: 'AI',
    title: { before: 'AI in Manufacturing in 2027: ', em: 'Where a Small Factory Should Begin' },
    plainTitle: 'AI in Manufacturing in 2027: Where a Small Factory Should Begin',
    standfirst:
      'The video shows a hall without people, blue light and robots. In your hall, the maintenance book is missing two pages.',
    description:
      'AI in manufacturing for small factories: eight uses sorted by effort, an example of camera inspection, what data you need, a 60-day test and safety limits.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/factory-ai-sheet.png',
    related: ['total-productive-maintenance-2027', 'quality-control-checklist-2027'],
    tldr:
      'Small factories should begin with AI in the office and in the maintenance book, and not with robots. Useful first steps are reading enquiries and drawings into a list, searching instructions, writing up fault reports and translating work instructions. Camera inspection and predicting breakdowns can be worth it, but need good data, stable light and somebody responsible. Test one use for 60 days with a figure to compare. Never leave safety functions to a system that can be wrong.',
    body: [
      h2('What can AI do in a factory?'),
      table(
        ['Use', 'Effort', 'Requires'],
        ['1. Turn enquiries into a list: part, quantity, date', 'Small', 'Emails, somebody who checks'],
        ['2. Search instructions and data sheets', 'Small', 'Documents that are up to date'],
        ['3. Put fault reports into clear words', 'Small', 'Voice notes or handwriting'],
        ['4. Translate work instructions', 'Small', 'Somebody who knows both languages'],
        ['5. Find patterns in stops and rejects', 'Medium', 'Some months of clean records'],
        ['6. Estimate demand', 'Medium', 'Two years of sales, or more'],
        ['7. Inspect parts by camera', 'Large', 'Light, pictures of faults, a place to sort'],
        ['8. Predict breakdowns by sensor', 'Large', 'Sensors, and breakdowns to learn from']
      ),
      p('The first four can be tried out this month. The last four are projects. Many companies begin at number eight, because it looks best in the presentation.'),
      h2('What does camera inspection really bring?'),
      p('Let us work out an imagined example. You make 10,000 parts a day, and 1 percent of them are faulty, so 100. The seller says: “The camera detects 95 percent of faults, and is wrong with only 2 percent of good parts.”'),
      table(
        ['', 'Number'],
        ['Faulty parts found', '95'],
        ['Faulty parts missed', '5'],
        ['Good parts sorted out by mistake', '198 (2% of 9,900)'],
        ['Parts that somebody has to look at again', '293'],
        ['Of these, really faulty', 'about one in three']
      ),
      p('That can be excellent: one person looks at 293 parts and not at 10,000. But “only 2 percent wrong” means nearly 200 good parts a day. So always ask for both figures, and test with your own parts, in your own light, in the afternoon too.'),
      h2('What data do you need?'),
      p('Less than you fear, but clean. For number five, a list is enough: date, machine, from, to, reason, who. If “other” is written under reason in half of the cases, no AI will find anything. So the way to AI often leads through the clipboard. Three months of honest records, as described under [OEE](/blog/oee-calculation-2027), already show most patterns without any AI.'),
      sheet(
        'factory-ai-sheet',
        'Factory AI test sheet with the problem, how often, what it costs, today’s figure, data we have, who checks, what happens if it is wrong and decision after 60 days',
        'A blank sheet made for this article. Begin with the problem. If the first box says “We want to do something with AI”, start again.'
      ),
      h2('How do you test it in 60 days?'),
      ol(
        'Choose a problem that costs money every week.',
        'Measure for two weeks how it is today. Without this figure, there is no result later.',
        'Let the tool run beside the old way. Nobody relies on it yet.',
        'Write down every mistake it makes, and every one that it finds.',
        'Ask the people at the machine, and not only the project manager.',
        'After 60 days: better, worse or the same? What does it cost each month, including checking?',
        'Decide. Stopping is a result.'
      ),
      h2('Where must AI not decide?'),
      p('Emergency stops, light barriers, guards, pressure, lifting, everything that protects life and health. These need tested safety equipment according to the rules for machines. A system that is right 99 times out of 100 is not good enough there. Let it warn in addition, but never replace. Do not let AI write a safety instruction that no expert has checked. And if an assistant tells you how to repair something, first comes the person who is allowed to switch off the machine.'),
      h2('What about the people?'),
      p('Tell them early what it is for. If a camera watches the parts, they will ask whether it is watching them. Answer clearly, and keep to it. In many places there are rules on monitoring staff. Involve the experienced ones, because they know that the noise on Thursdays is from the compressor next door. And say honestly what will happen to the time that is saved. If the answer is unpleasant, it will not become more pleasant by being kept secret.'),
      h2('What do you ask a supplier?'),
      ul(
        'Can we test with our own parts before we pay?',
        'How many faults were missed, and how many good parts were rejected?',
        'What happens if the internet is down?',
        'Who owns our data, and where is it?',
        'What does it cost after the first year?',
        'How do we get out again?',
        'May we talk to a factory of our size that has been using it for a year?'
      ),
      h2('When should you wait?'),
      p('When the process itself is unstable. If every shift sets the machine differently, AI learns the chaos. First a [standard](/blog/how-to-write-an-sop-2027), then a check, then perhaps AI. When a simple stop, a sensor for ₹500 or a [poka yoke](/blog/poka-yoke-examples-2027) solves it. And when nobody in the house has time to look after it. A tool without a person responsible for it is switched off after four months, and leaves a cable behind.'),
      note('My interest in this', 'I run AI training for teams, and Distk.in, which I founded, does automation work. Neither of us builds safety systems for machines. For that, you need a specialist.'),
    ],
    faqs: [
      { q: 'How is AI used in manufacturing?', a: 'For inspecting parts by camera, estimating demand, finding patterns in stops, predicting breakdowns and, much more simply, for enquiries, instructions and reports. For small factories, the simple uses are usually the right beginning, since they need little data.' },
      { q: 'Is AI affordable for a small factory?', a: 'Tools for text and documents cost little per person each month. Camera and sensor projects cost much more, above all for light, fitting, sorting and upkeep. Work out what the problem costs you each month. If it is less than the tool, leave it.' },
      { q: 'Will AI replace factory workers?', a: 'Some tasks will change or disappear, others will be added, such as checking and looking after the systems. How it turns out in your company is also your decision. Talk about it openly before the first camera is fitted.' },
    ],
    takeaways: ['Begin with paper, and not with robots.', 'Ask for missed faults and false alarms.', 'Measure today’s figure first.', 'Never leave safety functions to AI.', 'A stable process comes first.'],
    cta: CTA_AI,
  },

  {
    slug: 'storytelling-techniques-2027',
    tag: 'Speaking',
    title: { before: 'Storytelling Techniques for 2027: ', em: 'Six for People With Work to Do' },
    plainTitle: 'Storytelling Techniques for 2027: Six for People With Work to Do',
    standfirst:
      '“Let me tell you a story.” Everyone leans back and checks how long it is until lunch. Better: “On Tuesday, the lift got stuck. With the client in it.”',
    description:
      'Six storytelling techniques for talks, sales and meetings, each with a short example, how to find your own true stories, and when a story is out of place.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/story-bank-sheet.png',
    related: ['how-to-write-a-brand-story-2027', 'how-to-start-a-speech-2027'],
    tldr:
      'Good storytelling at work is short and serves one point. Six techniques help: begin in the middle, show one person who wants something, use one exact detail, let people speak, build in a turn, and end with what it means. Collect small true stories from your week, because they are better than famous ones. A story of a minute is enough for a talk or a sales conversation. Never invent one and pass it off as true. And when people need a figure, give them the figure.',
    body: [
      h2('What does a story need?'),
      p('Someone wants something. Something gets in the way. Something changes. That is all. “We have been successful for 20 years” is not a story, because nothing is in the way.'),
      h2('Which six techniques work?'),
      p('All examples are imagined.'),
      table(
        ['Technique', 'Instead of', 'Better'],
        ['1. Begin in the middle', '“Last year we had a project …”', '“The lift stopped between the third and fourth floors”'],
        ['2. One person', '“Our customers were dissatisfied”', '“Mrs Bose had called four times”'],
        ['3. One exact detail', '“It was very early”', '“The milkman was just coming”'],
        ['4. Let people speak', '“He was surprised”', '“He said, ‘You did that on purpose’”'],
        ['5. A turn', '“And it worked”', '“So we sent the wrong part. It was the better one”'],
        ['6. What it means', '(end)', '“Since then we have asked before we deliver”']
      ),
      p('One detail, and not five. If you describe the carpet, people will wait for something to happen with the carpet.'),
      h2('What does it sound like all together?'),
      note(
        'An imagined story, about 45 seconds',
        'The lift stopped between the third and fourth floors. In it: our largest client and me. He looked at the panel and said, “You maintain this, don’t you?” I said, “Yes.” We had eleven minutes. In the first, I apologised. After that, he asked what we actually check each month. I began to list it, and by point four I noticed that I did not know. I had signed the form for two years. When we were out, he said, “Show me the list on Monday.” Today every technician explains the list to the client once a year, aloud. We have lost no contracts because of it. But we have removed two lines that nobody could explain.'
      ),
      p('Nobody is a hero in it. That is exactly why people believe it.'),
      h2('How do you find your own stories?'),
      p('Write down one line each evening: “What happened today that I would tell at dinner?” After a month, you have thirty lines, and four of them are good. Ask yourself:'),
      ul(
        'When was I wrong?',
        'What did a customer say that I still remember?',
        'What nearly went wrong?',
        'What did I use to believe?',
        'Who taught me something without wanting to?'
      ),
      sheet(
        'story-bank-sheet',
        'Story bank sheet with what happened, who wanted what, what got in the way, one detail, one sentence spoken, what it means and may I tell it',
        'A blank sheet made for this article. The last column, “May I tell it?”, comes before the first audience.'
      ),
      h2('Where can you use them?'),
      table(
        ['Occasion', 'Length', 'What for'],
        ['Talk', '1 to 2 minutes', 'One story for each point'],
        ['Sales conversation', '30 seconds', 'A customer with the same problem'],
        ['Team meeting', '1 minute', 'Why a rule exists'],
        ['Job interview', '1 minute', 'Proof instead of adjectives'],
        ['Website', '5 lines', 'What it was like before and after']
      ),
      h2('Is it allowed to invent?'),
      p('You may use invented examples if you say so: “Imagine a baker …” You may not say, “A customer of ours …” if there was none. You may shorten, leave things out and change names, if you say that you have changed them. Do not move other people’s experiences into your own life. It comes out, usually through somebody who was there. And in sales, an invented customer is simply a lie.'),
      h2('Whom do you have to ask?'),
      p('Everybody who could be recognised. “May I tell the story with the lift? Without your name?” Most people say yes and are pleased. If someone says no, that is the end of it. Never tell stories about somebody’s illness, money or tears. And if you are the only one who looks good in it, tell a different one.'),
      h2('Which mistakes are common?'),
      ol(
        'Too long before anything happens.',
        'Two stories in one.',
        'A moral that is longer than the story.',
        'Announcing it: “Here is a funny story.” Let them decide.',
        'The famous founder in the garage, whom everybody has heard about already.',
        'Telling it in the same words for the hundredth time. People hear that.'
      ),
      h2('When is a story out of place?'),
      p('When the building is on fire. When someone asks, “What does it cost?” Say the price. When people have been laid off. When somebody has complained: listen to their story and leave out yours. And when the figures are against you. A touching single case that hides bad figures is manipulation, however well it is told. For the story of your company, there is [an article of its own](/blog/how-to-write-a-brand-story-2027).'),
      note('My interest in this', 'Speaking at business events is part of my work, and stories are part of speaking. The line in the evening costs a minute and no trainer.'),
    ],
    faqs: [
      { q: 'What are the basic elements of storytelling?', a: 'Somebody who wants something, an obstacle, and a change. For work, a fourth is added: what it means for the listener. If the obstacle is missing, you have a report. If the meaning is missing, people ask themselves why you told it.' },
      { q: 'How do I start a story in a presentation?', a: 'With the moment at which something happens. “The lift stopped between the third and fourth floors.” Time, place and background can be added later in half a sentence, or left out. Do not announce that a story is coming.' },
      { q: 'How long should a story in a business talk be?', a: 'About one to two minutes, in a sales conversation rather half a minute. Tell it aloud and measure the time. Then leave out everything that is not needed for the ending. Usually that is the first third.' },
    ],
    takeaways: ['Someone wants something, and something is in the way.', 'Begin in the middle.', 'One exact detail.', 'Write down a line each evening.', 'Never pass off an invented story as true.'],
    cta: CTA_SPEAKING,
  },
];
