import type { Post } from './posts';
import { CTA_SALES, h2, note, ol, p, sheet, table, ul } from './posts-2027';
import { CTA_SPEAKING, CTA_TRAINING } from './posts-2027-working';

/**
 * Machines, numbers, writing and conversations. Same rules as posts-2027.ts:
 * one page per question, nothing invented, every example labelled as imagined.
 */

const PUBLISHED = { date: '27 December 2026', isoDate: '2026-12-27' };

export const posts2027Practice: Post[] = [
  {
    slug: 'total-productive-maintenance-2027',
    tag: 'Automation',
    title: { before: 'Total Productive Maintenance in 2027: ', em: 'The Person at the Machine Hears It First' },
    plainTitle: 'Total Productive Maintenance in 2027: The Person at the Machine Hears It First',
    standfirst:
      'The machine has been squeaking since Tuesday. The operator knew. The fitter did not. On Friday, both of them knew.',
    description:
      'Total productive maintenance for a small factory: the eight pillars in plain words, a ten-minute daily check, a first plan for one machine, and what to measure.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/machine-check-sheet.png',
    related: ['oee-calculation-2027', '5s-in-workplace-2027', 'ai-in-manufacturing-2027'],
    tldr:
      'Total productive maintenance, or TPM, means that everyone helps to keep machines running, and not only the repair team. Operators clean, look, listen and report each day. Fitters do planned work before something breaks. Together they remove the causes of stops. A small factory does not need the full programme. Begin with one important machine, a ten-minute daily check, a list of open faults with dates, and one figure: minutes lost each week.',
    body: [
      h2('What is total productive maintenance?'),
      p('An approach that became known in Japanese industry in the 1970s and is closely linked with the name of Seiichi Nakajima. The core idea is simple. Whoever stands at the machine for eight hours notices changes first: a smell, a sound, a warm bearing. If that person has no way to report it, the knowledge is lost until the machine reports it itself.'),
      h2('What are the eight pillars?'),
      table(
        ['Pillar', 'In plain words'],
        ['Autonomous maintenance', 'Operators clean, check and tighten simple things'],
        ['Planned maintenance', 'Parts are changed before they fail'],
        ['Focused improvement', 'A small team removes one cause of loss'],
        ['Quality maintenance', 'The machine is set so that it makes no bad pieces'],
        ['Early equipment management', 'When buying: can it be cleaned and repaired?'],
        ['Training', 'People know their machine'],
        ['Safety, health, environment', 'Nobody gets hurt, nothing leaks'],
        ['TPM in the office', 'Spare parts and papers do not hold up the work']
      ),
      p('You do not have to put up eight pillars. In a small workshop, the first two do most of the work.'),
      h2('What does the ten-minute check look like?'),
      p('An imagined press shop, each morning before the start.'),
      table(
        ['What', 'How', 'If not'],
        ['Oil level', 'Between the two marks', 'Fill up, note the amount'],
        ['Leaks', 'White cloth under the pump', 'Report, do not only wipe it'],
        ['Sound', 'Run empty for a minute', 'Call the fitter if it is new'],
        ['Guard', 'Open it: does the machine stop?', 'Do not start. Report at once'],
        ['Screws on the tool', 'Marked with a line of paint. Is it straight?', 'Tighten, note it'],
        ['Chips and dust', 'Clean, and look while you do', '']
      ),
      p('The line of paint across screw and housing is a favourite. If the line is broken, the screw has turned, and you can see it from a metre away.'),
      sheet(
        'machine-check-sheet',
        'Daily machine check sheet with what to check, how, six days to mark, what was found, who was told and when it was repaired',
        'A blank sheet made for this article. The last column, “repaired on”, decides whether people keep filling in the others.'
      ),
      h2('How do you begin?'),
      ol(
        'Choose the machine that hurts most when it stands still.',
        'Clean it thoroughly, together: operator, fitter and boss. Attach a tag to each fault you find.',
        'Repair the simple ones in the same week.',
        'Write the daily check with the operator. Six points at most.',
        'Agree on who may do what. Operators do not open electrical cabinets.',
        'Hang up the list of open faults, with dates.',
        'After three months, take the next machine.'
      ),
      p('The second step often turns up twenty or thirty things. Do not be shocked, and do not look for the guilty.'),
      h2('How do you plan the maintenance?'),
      p('Take the maker’s manual and your own list of failures. What broke in the last two years, and after how long? If a belt tends to tear after about 14 months, change it after 12, on a Saturday, and keep a spare. If something can be watched, such as heat or vibration, watch it and change it when needed. And some things may simply run until they fail: a lamp, for example.'),
      h2('What do you measure?'),
      p('For the beginning, minutes of unplanned stops each week. Later you can use [OEE](/blog/oee-calculation-2027), which also shows slow running and rejects. Expect the figure to rise in the first weeks, because people are now writing down stops that nobody used to mention.'),
      h2('Why does it fail?'),
      ul(
        'It is called “total”, and means that operators do additional work for nothing.',
        'Reported faults are not repaired. After three weeks nobody reports any.',
        'The check is ticked on Saturday, for the whole week.',
        'Production always comes first, even on the maintenance Saturday.'
      ),
      h2('Where are the limits?'),
      p('Work on electricity, pressure, gas, lifting gear and safety devices belongs to qualified people. Switch the machine off and secure it against being switched on before anybody reaches in. For lifts, boilers and cranes, there are legal inspections, and TPM does not replace them. If you have two hand drills and a compressor, you need a calendar entry and not a programme.'),
    ],
    faqs: [
      { q: 'What is the main goal of TPM?', a: 'Machines that run when they are needed, at the right speed, without rejects and without accidents. It is often summed up as zero breakdowns, zero defects and zero accidents. That is a direction. In practice, count how many minutes you lose each week and reduce them.' },
      { q: 'What is the difference between TPM and preventive maintenance?', a: 'Preventive maintenance is planned work by specialists at certain intervals. TPM includes that and adds the operators, who clean, check and report each day, and teams that remove the causes of losses. Preventive maintenance is one part of TPM.' },
      { q: 'How long does it take to introduce TPM?', a: 'For one machine you need about three months until the daily check is a habit. For a whole factory it takes years. Large programmes that start everywhere at once usually end as posters. One machine that no longer stops convinces people better.' },
    ],
    takeaways: ['Start with the machine that hurts most.', 'Clean together, and look while you do.', 'Six points, ten minutes, each day.', 'Repair what people report.', 'Leave dangerous work to specialists.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'oee-calculation-2027',
    tag: 'Automation',
    title: { before: 'OEE Calculation in 2027: ', em: 'Where Do 146 Minutes a Shift Go?' },
    plainTitle: 'OEE Calculation in 2027: Where Do 146 Minutes a Shift Go?',
    standfirst:
      '“The machine ran all day.” It did. It ran a little slowly, stopped now and then, and made a few pieces twice.',
    description:
      'OEE calculation step by step for one shift: availability, performance and quality, how to turn the result into lost minutes, common tricks and what to do next.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/oee-sheet.png',
    related: ['total-productive-maintenance-2027', 'lead-time-vs-cycle-time-2027'],
    tldr:
      'OEE, or overall equipment effectiveness, shows how much of the planned time a machine spends making good pieces at full speed. Multiply availability, performance and quality. With 88.9, 80 and 95 percent, you get about 68 percent. The figure itself is less useful than the three parts, because they show where time is lost. Turn each into minutes, work on the largest, and compare the machine only with itself. Never use OEE to compare or judge people.',
    body: [
      h2('What is the formula?'),
      p('OEE = availability × performance × quality.'),
      table(
        ['Part', 'Question', 'Formula'],
        ['Availability', 'Did it run?', 'Running time ÷ planned time'],
        ['Performance', 'Did it run fast enough?', 'Pieces made × ideal time for each ÷ running time'],
        ['Quality', 'Were the pieces good?', 'Good pieces ÷ all pieces']
      ),
      h2('What does it look like for one shift?'),
      p('An imagined packing machine. Ideally it needs half a minute for a carton.'),
      table(
        ['', 'Value'],
        ['Shift', '480 minutes'],
        ['Planned breaks', '30 minutes'],
        ['Planned time', '450 minutes'],
        ['Stops: fault, change of film', '50 minutes'],
        ['Running time', '400 minutes'],
        ['Availability', '400 ÷ 450 = 88.9%'],
        ['Cartons made', '640'],
        ['Performance', '640 × 0.5 ÷ 400 = 80%'],
        ['Good cartons', '608'],
        ['Quality', '608 ÷ 640 = 95%'],
        ['OEE', '0.889 × 0.80 × 0.95 = 67.6%']
      ),
      p('Here is a quick check: 608 good cartons × 0.5 minutes = 304 minutes. 304 ÷ 450 = 67.6 percent. If the two results differ, there is a mistake somewhere.'),
      h2('How do you turn it into minutes?'),
      table(
        ['Loss', 'Minutes'],
        ['Stops', '50'],
        ['Slow running and short stops', '80'],
        ['Bad cartons, 32 × 0.5', '16'],
        ['Total', '146 of 450']
      ),
      p('Everybody in the workshop remembers the big stop at eleven. The largest loss is a different one: 80 minutes of slow running that nobody mentioned. This is the reason for doing the calculation.'),
      sheet(
        'oee-sheet',
        'OEE sheet with planned time, stops, pieces made, good pieces, the three percentages, minutes lost for each and the reason seen most often',
        'A blank sheet made for this article. One sheet for each shift, for two weeks, and only for one machine.'
      ),
      h2('How do you collect the figures?'),
      p('By hand is enough. A sheet at the machine: time of each stop, how long, and a reason from a list of six. Stops of less than five minutes get a tally mark. The number of pieces comes from the counter. Do not buy sensors before you have written it down for two weeks. Afterwards you will know what you want to measure.'),
      h2('What is a good value?'),
      p('85 percent is often named as world class. It comes from certain kinds of mass production and says little about your workshop with twelve product changes a day. Compare the machine with itself last month. If you begin at 45 and are at 55 in summer, that is a great deal.'),
      h2('How do people cheat, often without meaning to?'),
      ul(
        'Changeovers are counted as planned, so they disappear.',
        'The “ideal time” is the one that is comfortable to reach. Take the maker’s figure, or the best that you have really seen.',
        'Pieces that were repaired count as good. They count as not good the first time.',
        'Performance above 100 percent. Then the ideal time is wrong.'
      ),
      h2('What do you do with the result?'),
      p('Take the largest of the three losses and ask for the most common reason. For stops, look at [maintenance](/blog/total-productive-maintenance-2027) and at changeovers. For slow running, ask who reduced the speed and why. There is usually a good reason, such as film that tears. For rejects, look for the [cause](/blog/root-cause-analysis-example-2027). Change one thing and measure for two more weeks.'),
      h2('When is OEE the wrong figure?'),
      p('When the machine is not the narrowest place. If it waits for orders, a better OEE only fills the store. When you make single pieces by hand. And always when it is tied to a bonus. Then the figure improves, and the machine does not. Do not hang it up with names. A machine has an OEE, and people do not.'),
    ],
    faqs: [
      { q: 'How is OEE calculated?', a: 'Multiply availability, performance and quality. Availability is running time divided by planned time. Performance is pieces made times the ideal time for each, divided by running time. Quality is good pieces divided by all pieces.' },
      { q: 'Do planned breaks count in OEE?', a: 'Usually not. They are taken out before you begin, so that you measure only planned time. Changeovers are normally counted as a loss of availability. Whatever you decide, write it down and do not change it, or the months cannot be compared.' },
      { q: 'What does an OEE of 100 percent mean?', a: 'That the machine made only good pieces, at full speed, without a stop, for the whole planned time. If you see it on a sheet for longer than an hour, check the ideal time and whether all stops were written down.' },
    ],
    takeaways: ['Availability × performance × quality.', 'Check it with good pieces × ideal time.', 'Turn the losses into minutes.', 'Compare the machine only with itself.', 'Never connect it with pay.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'time-and-motion-study-2027',
    tag: 'Automation',
    title: { before: 'Time and Motion Study in 2027: ', em: 'Watch the Work, Not the Worker' },
    plainTitle: 'Time and Motion Study in 2027: Watch the Work, Not the Worker',
    standfirst:
      'As soon as the stopwatch comes out, everybody works differently. Some are faster. Most are angry.',
    description:
      'Time and motion study for a small company: how to do it fairly, a worked example with standard time, what to look for in movements, and when to leave it alone.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/time-study-sheet.png',
    related: ['lead-time-vs-cycle-time-2027', 'kaizen-examples-2027'],
    tldr:
      'A time and motion study looks at how a job is done and how long it takes. Study the motion first: remove walking, searching, bending and waiting. Then measure the better way over several rounds, leave out unusual events, adjust for the pace, and add an allowance for rest and small interruptions. The result is a fair time for planning and quoting. Tell people beforehand what it is for. If it is used to push them, the figures will be wrong and the trust will be gone.',
    body: [
      h2('What is a time and motion study?'),
      p('Two things that were put together. Frederick Taylor became known for measuring times. Frank and Lillian Gilbreth studied movements, and looked for ways to make work less tiring. For a small company, the second is more useful. A saved walk helps every day. A stopwatch helps nobody by itself.'),
      h2('What is it good for?'),
      ul(
        'You can quote honestly, because you know how long something takes.',
        'You can plan: how many can we make by Friday?',
        'You find movements that are tiring and useless.',
        'New people see the best way that is known.'
      ),
      h2('How do you study the movement?'),
      p('Stand beside the work for five rounds and draw where the person walks. An imagined packing table:'),
      table(
        ['What you see', 'What you try'],
        ['Walks 8 steps for each box', 'Boxes beside the table'],
        ['Bends down for the tape', 'Tape on a hook at elbow height'],
        ['Looks for the right label', 'Labels in the order of the list'],
        ['Turns the box twice', 'Label first, then fill'],
        ['Holds with the left hand while the right writes', 'A simple holder']
      ),
      p('Ask the person first. “What annoys you here?” They usually know three of the five, and have been waiting for the question.'),
      h2('How do you measure the time?'),
      p('Only when the better way is settled. Here is an imagined example with five rounds: 62, 58, 60, 95 and 60 seconds.'),
      ol(
        'Leave out unusual events and write down why. In the round with 95 seconds, the tape fell on the floor.',
        'Average of the others: (62 + 58 + 60 + 60) ÷ 4 = 60 seconds.',
        'Adjust for the pace. An experienced person who works faster than most gets 110 percent: 60 × 1.1 = 66 seconds.',
        'Add an allowance for rest, thirst, and small interruptions, here 15 percent: 66 × 1.15 = about 76 seconds.',
        'So plan about 47 boxes an hour, and not 60.'
      ),
      p('Five rounds are few. For anything important, measure at least twenty, on different days and with several people. The third step is an estimate, so say so. And if “unusual events” happen in every fifth round, they are not unusual. Then the tape needs a holder.'),
      sheet(
        'time-study-sheet',
        'Time study sheet with steps of the job, five rounds, average, unusual events with reasons, movements to remove, allowance and planned time',
        'A blank sheet made for this article. Fill in the column “What can go?” before you look at the clock.'
      ),
      h2('How do you do it fairly?'),
      ol(
        'Say beforehand what it is for, and what it will not be used for.',
        'Keep the promise. Nobody loses their job or pay because of it.',
        'Ask before you film, and delete the film afterwards.',
        'Show the result to the person first.',
        'Do not choose the fastest person as the standard. You would be planning with somebody who is ill twice a month.',
        'Measure your own work in the same way for a day.'
      ),
      p('In many places there are rules about monitoring at work, or a works committee that has to be asked. Find out before you begin.'),
      h2('What do you do with the time you gain?'),
      p('If the job now takes 76 seconds instead of 95, somebody will want 25 percent more boxes. Be careful. Share the gain: a little more output, a little less rush, and time to put things back. Otherwise your next study will find that everything takes exactly as long as before.'),
      h2('Does it work for office work?'),
      p('For things that repeat, yes: entering an order, checking a bill. Count clicks and questions and not seconds. Usually nobody types too slowly. A piece of information is missing. For thinking, designing and talking to people, leave the watch in the drawer.'),
      h2('When should you leave it alone?'),
      p('When the job is done only three times a month. When most of the [lead time](/blog/lead-time-vs-cycle-time-2027) is waiting: saving seconds will not help the customer. When people are afraid for their jobs, work on the trust first. And if the work causes pain in the back or the wrists, do not measure it at all. Change it, and ask someone who knows about ergonomics.'),
    ],
    faqs: [
      { q: 'What is the difference between a time study and a motion study?', a: 'A time study measures how long a job takes. A motion study looks at how it is done and which movements can go. Do the motion study first. Otherwise you will measure very exactly how long the wrong way takes.' },
      { q: 'What is standard time?', a: 'The time that a trained person needs for a job at a normal pace, including an allowance for rest and small interruptions. In the example it is about 76 seconds. It is meant for planning and quoting. It is not the best time that somebody managed once.' },
      { q: 'How many cycles should be timed?', a: 'That depends on how much the times differ. For a rough plan, ten to twenty rounds on two different days are useful. If the times vary a lot, do not measure more often. First find out why the work is so uneven.' },
    ],
    takeaways: ['Improve the movement before you time it.', 'Ask the person first.', 'Add an allowance for rest.', 'Do not take the fastest as the standard.', 'Share the time you gain.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'stock-register-format-2027',
    tag: 'Growth',
    title: { before: 'Stock Register Format for 2027: ', em: 'One Line for Every Movement' },
    plainTitle: 'Stock Register Format for 2027: One Line for Every Movement',
    standfirst:
      'The register says 83. The shelf says 82. One of them is right, and it is always the shelf.',
    description:
      'A stock register format with a filled example, which columns you need, rules for goods in and out, how to count each week and when to change to software.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/stock-register-blank.png',
    related: ['reorder-level-formula-2027', 'economic-order-quantity-formula-2027'],
    tldr:
      'A stock register shows for each item what came in, what went out and what should be there. The columns are date, document number, from or to, in, out, balance and initials. Write each movement on the same day, and include damaged goods, samples and returns. Then count a few items each week and compare. If the register and the shelf differ, correct the register openly with a line of its own, and look for the cause. The register is only as good as the last count.',
    body: [
      h2('What is the format of a stock register?'),
      p('One page or sheet for each item. An imagined example: LED bulb, 9 W, code B-09, reorder at 50.'),
      table(
        ['Date', 'Document', 'From or to', 'In', 'Out', 'Balance'],
        ['1 Mar', '', 'Brought forward', '', '', '40'],
        ['3 Mar', 'Bill 771', 'Supplier', '100', '', '140'],
        ['5 Mar', 'Sale 214', 'Hotel Sagar', '', '25', '115'],
        ['9 Mar', 'Sale 220', 'Counter', '', '30', '85'],
        ['11 Mar', 'Note 6', 'Broken', '', '2', '83'],
        ['14 Mar', 'Count', 'Difference', '', '1', '82']
      ),
      p('The last line is the important one. Somebody counted, found 82, and wrote it down. The register is right again, and everyone can see that a bulb is missing.'),
      h2('Which columns do you need?'),
      table(
        ['Always', 'Only if it helps'],
        ['Date', 'Batch number and expiry date'],
        ['Document number', 'Price or value'],
        ['From or to', 'Place in the store'],
        ['In, out, balance', 'Serial number'],
        ['Initials', 'Who ordered it']
      ),
      p('At the top of the page: name, code, unit, place, and [reorder level](/blog/reorder-level-formula-2027). The unit causes many mistakes. If one person counts boxes and another counts pieces, twelve goods appear or disappear at a time.'),
      sheet(
        'stock-register-blank',
        'Blank stock register for one item with date, document, from or to, in, out, balance, initials, and the reorder level at the top',
        'A blank register made for this article. One sheet for each item, hung where the item is.'
      ),
      h2('Which rules make it work?'),
      ol(
        'Nothing leaves without a line. Not even for the owner’s house.',
        'Write it at the moment when it moves, and not in the evening.',
        'Samples, gifts, breakages and returns are movements as well.',
        'Do not erase. Cross it out so that it can be read, and write the correct line below.',
        'The person who hands out goods should not be the only one who counts them.',
        'Put the register or the phone where the goods are, and not in the office.'
      ),
      h2('How do you count without closing the shop?'),
      p('A few items each week. If you have 200 items and count four a day, you will get through everything in ten weeks. Count the expensive ones and those that sell quickly more often. An [ABC analysis](/blog/abc-analysis-of-inventory-2027) tells you which. Count first, and look into the register afterwards. If you know that there should be 83, you will find 83.'),
      h2('What do you do about a difference?'),
      p('Count again, by another person. Then look for the usual causes: a delivery that was not entered, a wrong unit, goods in a second place, goods that have been sold but not yet collected. Write a line for the difference. If the same item is short each time, change something: lock it, move it, let two people sign. Do not accuse anyone on the basis of one count.'),
      h2('How do you do it in Excel?'),
      p('Use one long list for all items: date, item, document, in, out. Then the balance for an item is =SUMIFS(D:D, B:B, "B-09") − SUMIFS(E:E, B:B, "B-09"). Type an ordinary minus sign in your sheet. Enter only movements, and never type a balance by hand. Make a copy each week, and let only two people change it.'),
      h2('When should you change to software?'),
      p('When goods are sold in several places at once, when you need batch or serial numbers, when there are more than a few hundred items, or when the bill and the stock should be linked. Clean up first. If you import a wrong register, you will have a wrong program, and it will look more convincing.'),
      h2('When do you not need one?'),
      p('For cheap things that everyone uses, such as screws or paper, use two boxes. When the first one is empty, you order, and use the second in the meantime. No writing at all. If tax or licensing rules require you to keep stock records, for example for medicines or alcohol, the law decides on the format. Ask your accountant.'),
    ],
    faqs: [
      { q: 'What is the difference between a stock register and an inventory list?', a: 'An inventory list shows what is there on one day. A stock register shows every movement, so you can see how that figure came about. You need the register for daily work, and the list for the count at the end of the year.' },
      { q: 'How do I maintain a stock register by hand?', a: 'One page for each item, with date, document, in, out, balance and initials. Enter each movement immediately. Count a few items each week, and write differences on a line of their own. A bound book is better than loose sheets.' },
      { q: 'What should I do with damaged goods in the register?', a: 'Write them out like a sale, with a note number and the word “damaged”. Put them in a separate place, so that nobody sells them. At the end of the month you can see how much you lose in this way, and whether packing or storage is the reason.' },
    ],
    takeaways: ['Each movement gets a line, on the same day.', 'Agree on the unit.', 'Count first, and then look at the register.', 'Correct openly and do not erase.', 'Use two boxes for cheap things.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'economic-order-quantity-formula-2027',
    tag: 'Growth',
    title: { before: 'Economic Order Quantity Formula in 2027: ', em: 'How Many at a Time?' },
    plainTitle: 'Economic Order Quantity Formula in 2027: How Many at a Time?',
    standfirst:
      'If you order often, you pay for the ordering. If you order rarely, you pay for the shelf. Somewhere in between you pay least.',
    description:
      'Economic order quantity formula with an example in rupees, a table that shows why being roughly right is enough, how to treat discounts, and when to ignore it.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/eoq-sheet.png',
    related: ['reorder-level-formula-2027', 'inventory-turnover-ratio-2027'],
    tldr:
      'The economic order quantity, or EOQ, is the order size at which the cost of ordering and the cost of storing are lowest together. The formula is the square root of 2 × yearly demand × cost of one order ÷ cost of keeping one piece for a year. With 3,600 pieces, ₹250 and ₹20, it is 300. You do not need to hit it exactly, since the costs hardly change nearby. Use it for goods that sell steadily, and check discounts, shelf life and cash separately.',
    body: [
      h2('What is the formula?'),
      p('EOQ = √(2 × D × S ÷ H). D is the demand for a year in pieces, S is the cost of placing one order, and H is the cost of keeping one piece for a year.'),
      h2('What does an example look like?'),
      p('An imagined company uses 3,600 cartons a year. One order costs ₹250: phone call, checking, unloading, entering the bill. Keeping a carton for a year costs ₹20: space, capital, damage.'),
      p('2 × 3,600 × 250 = 18,00,000. Divided by 20, that is 90,000. The square root is 300. So order 300 at a time, 12 times a year.'),
      table(
        ['Order size', 'Orders a year', 'Ordering', 'Keeping', 'Together'],
        ['150', '24', '₹6,000', '₹1,500', '₹7,500'],
        ['200', '18', '₹4,500', '₹2,000', '₹6,500'],
        ['300', '12', '₹3,000', '₹3,000', '₹6,000'],
        ['400', '9', '₹2,250', '₹4,000', '₹6,250'],
        ['600', '6', '₹1,500', '₹6,000', '₹7,500']
      ),
      p('For keeping, half of the order size is used, because on average half of it is there. Look at the last column: between 200 and 400, the difference is at most ₹500 a year. So if the supplier packs in pallets of 360, order 360 and think no more of it.'),
      h2('Where do you get the two costs from?'),
      table(
        ['Cost', 'What belongs to it', 'What does not'],
        ['One order', 'Work on ordering, receiving, checking and paying, fixed freight', 'The price of the goods'],
        ['Keeping one piece for a year', 'Interest or lost return on the money, space, insurance, damage, ageing', 'Rent that you pay anyway, if the space would otherwise be empty']
      ),
      p('Many people take 15 to 30 percent of the purchase price for keeping. That is a rough guide. If your overdraft costs 14 percent and the goods age quickly, you are nearer the upper end. Since the curve is flat, a rough estimate is good enough.'),
      sheet(
        'eoq-sheet',
        'Order quantity sheet with yearly demand, cost of one order, cost of keeping, five order sizes compared, discount, shelf life and decision',
        'A blank sheet made for this article. The table with five sizes tells you more than the formula does.'
      ),
      h2('What do you do with a discount?'),
      p('Work it out. The supplier offers 2 percent for 600 at a time, and a carton costs ₹50. You save ₹1 on each carton, so ₹3,600 a year. From the table, 600 cost ₹1,500 a year more than 300. The discount is worth it, if you have the space and the cash, and if the cartons will not change. For a new design, the answer may be different.'),
      h2('How do you calculate it in Excel?'),
      p('Put D in B1, S in B2 and H in B3. Then enter =SQRT(2*B1*B2/B3). With the example, it shows 300. Make sure that demand and storage cost refer to the same period. The most common mistake is monthly demand with a yearly cost.'),
      h2('What does EOQ not tell you?'),
      ul(
        'When to order. That is the [reorder level](/blog/reorder-level-formula-2027).',
        'Whether you have the money this month.',
        'Whether the goods will still be good in three months.',
        'Whether the supplier has a minimum quantity.',
        'What happens at Diwali. The formula believes that every day is the same.'
      ),
      h2('How do you make small orders cheaper?'),
      p('This is the more interesting question. If an order costs ₹60 instead of ₹250, the best quantity falls from 300 to about 147, and you need half the space. Put several items into one order. Agree on a fixed day each week. Send a standard list. Pay by monthly bill. You gain more from this than from any calculation with a square root.'),
      h2('When should you forget it?'),
      p('For fresh goods, fashion and spare parts that are needed twice a year. When a truck has to be full anyway. When cash is short: order what you will sell before you have to pay. And for cheap things, take enough for three months, and spend the time on your [A items](/blog/abc-analysis-of-inventory-2027).'),
    ],
    faqs: [
      { q: 'What does EOQ stand for?', a: 'Economic order quantity. It is the order size at which the yearly cost of ordering and of storing are lowest together. The formula goes back to Ford W. Harris in 1913. It assumes steady demand and a fixed price.' },
      { q: 'What happens if I order more than the EOQ?', a: 'You order less often and pay more for storage. If you exceed it by a third, the total rises only a little. In the example it is ₹250 a year for 400 instead of 300. If you order double, it rises by a quarter, unless a discount makes up for it.' },
      { q: 'What is the difference between EOQ and reorder level?', a: 'EOQ answers “How many?” The reorder level answers “When?” For example: when only 120 cartons are left, order 300. You need both, and you can work them out separately.' },
    ],
    takeaways: ['√(2 × demand × order cost ÷ keeping cost).', 'Roughly right is enough.', 'Use the same period for all figures.', 'Work out discounts in rupees.', 'Make ordering itself cheaper.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'marginal-costing-2027',
    tag: 'Growth',
    title: { before: 'Marginal Costing in 2027: ', em: 'Should You Take the Order at ₹400?' },
    plainTitle: 'Marginal Costing in 2027: Should You Take the Order at ₹400?',
    standfirst:
      'The cost sheet says ₹464. The customer says ₹400. The machine is standing still. Who is right?',
    description:
      'Marginal costing explained with one decision: contribution, a special order below full cost, which product to make when machine time is short, and the dangers.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/marginal-cost-sheet.png',
    related: ['break-even-point-formula-2027', 'cost-sheet-format-2027'],
    tldr:
      'Marginal costing looks only at the costs that change when you make one piece more, such as material, piece wages and freight. Price minus these variable costs is the contribution. Rent and salaries are treated as a block for the period. This helps with short decisions: a special order below full cost can still pay if you have free capacity and the contribution is positive. It is dangerous as a basis for normal prices, because in the end somebody has to pay the rent.',
    body: [
      h2('What is marginal costing?'),
      p('A way of sorting costs. One heap changes with the quantity. The other remains, whether you make ten pieces or a thousand.'),
      table(
        ['Changes with quantity', 'Stays the same for now'],
        ['Material', 'Rent'],
        ['Wages paid by the piece', 'Monthly salaries'],
        ['Packing and freight', 'Insurance'],
        ['Commission', 'Wear of machines through time']
      ),
      h2('What is the contribution?'),
      p('An imagined maker of table lamps sells 2,500 a year.'),
      table(
        ['', 'Each', 'For 2,500'],
        ['Price', '₹500', '₹12,50,000'],
        ['Variable costs', '₹320', '₹8,00,000'],
        ['Contribution', '₹180', '₹4,50,000'],
        ['Fixed costs', '', '₹3,60,000'],
        ['Profit', '', '₹90,000']
      ),
      p('Each lamp contributes ₹180 to the rent, and after 2,000 lamps to the profit. That is the [break even point](/blog/break-even-point-formula-2027).'),
      h2('Should you accept the special order?'),
      p('A hotel wants 400 lamps for ₹400 each. If you share out the fixed costs, a lamp costs 320 + 144 = ₹464. That looks like a loss of ₹64 on each. But the rent has already been paid.'),
      table(
        ['', 'Amount'],
        ['Extra contribution, 400 × ₹80', '₹32,000'],
        ['Extra costs for special packing', '− ₹4,000'],
        ['Better off by', '₹28,000']
      ),
      p('So yes, if four things are true:'),
      ol(
        'You really have free capacity, and no normal order has to wait.',
        'Your regular customers do not hear of it and ask for the same price. Or the product is clearly different.',
        'All extra costs are included: overtime, a second delivery, interest until payment.',
        'It is a single order and not your new normal.'
      ),
      sheet(
        'marginal-cost-sheet',
        'Special order sheet with price offered, variable costs, contribution, extra costs, free capacity, effect on regular customers and decision',
        'A blank sheet made for this article. Fill in the box about regular customers before the sum. It decides more often than the figure.'
      ),
      h2('Which product should you make when time is short?'),
      p('Not the one with the largest contribution. The one with the largest contribution for each hour of the bottleneck.'),
      table(
        ['', 'Lamp A', 'Lamp B'],
        ['Contribution each', '₹180', '₹120'],
        ['Machine hours each', '2', '1'],
        ['Contribution for each hour', '₹90', '₹120']
      ),
      p('With 100 free hours, A brings ₹9,000 and B brings ₹12,000. This surprises people who sell A with pride.'),
      h2('Make or buy?'),
      p('A supplier offers a shade for ₹70. Making it yourself costs ₹55 in variable costs and ₹30 in shared fixed costs, so ₹85 in total. If the fixed costs remain anyway, making it is cheaper: 55 against 70. If you could use the machine for something that brings more than ₹15 for each shade, or give it up altogether, buying is better.'),
      h2('How does it differ from absorption costing?'),
      p('Absorption costing gives each piece a share of the fixed costs. If you make 3,000 lamps and sell 2,500, a share of the rent lies in the store with the other 500. In the example that is 500 × ₹120 = ₹60,000. The profit then shows ₹1,50,000 instead of ₹90,000, although not one more lamp was sold. For decisions, marginal costing is clearer. For the accounts and tax, your accountant has to follow the rules on how stock is valued.'),
      h2('What is dangerous about it?'),
      ul(
        'If every order is a “special order”, nobody pays the rent.',
        'Fixed costs are only fixed for a time. With 30 percent more orders, you need a second hall.',
        'Monthly wages do not fall when there is less work. Do not count them as variable just because it is convenient.',
        'Customers learn. Whoever has paid ₹400 once knows that it is possible.'
      ),
      h2('When do you not need it?'),
      p('If nearly all of your costs are fixed, as in consulting, ask what else you could do in the hours. For normal prices, use the [cost sheet](/blog/cost-sheet-format-2027) and what the market pays. And if the machine is full, the answer to ₹400 is simple. No, thank you.'),
    ],
    faqs: [
      { q: 'What is marginal cost with an example?', a: 'The additional cost of one more piece. If a lamp needs material for ₹220, piece wages of ₹60 and packing for ₹40, its marginal cost is ₹320. The rent does not count, because it does not rise with one more lamp.' },
      { q: 'What is the difference between marginal costing and absorption costing?', a: 'Marginal costing gives a product only its variable costs and treats fixed costs as a cost of the period. Absorption costing shares the fixed costs among all pieces. When you produce more than you sell, the profit shown is different.' },
      { q: 'Can I sell below cost?', a: 'Below full cost, for a limited time and with free capacity, it can make sense as long as the contribution is positive. Below variable cost, you lose on every piece. In some cases, very low prices raise questions of competition law, so ask before you do it on a large scale.' },
    ],
    takeaways: ['Sort costs by whether they change.', 'Contribution = price minus variable costs.', 'Special orders: only with free capacity.', 'If time is short, look at contribution for each hour.', 'Normal prices have to carry the rent.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'payback-period-formula-2027',
    tag: 'Growth',
    title: { before: 'Payback Period Formula in 2027: ', em: 'When Do You Get Your Money Back?' },
    plainTitle: 'Payback Period Formula in 2027: When Do You Get Your Money Back?',
    standfirst:
      '“It pays for itself in a year,” says the seller. It is worth asking who will do the paying, and out of what.',
    description:
      'Payback period formula with examples for equal and unequal savings, how to list the real costs of a machine, what payback hides, and questions before you sign.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/payback-sheet.png',
    related: ['break-even-point-formula-2027', 'cash-flow-forecast-2027'],
    tldr:
      'The payback period tells you how long it takes until an investment has brought back what it cost. If the yearly gain is always the same, divide the cost by the gain. If it changes, add up year by year until you reach the cost. Include installation, training and the weeks in which nothing works yet, and count only money that you will really see. Payback says nothing about what comes afterwards, so also look at the total gain over the whole life.',
    body: [
      h2('What is the formula?'),
      p('Payback period = cost ÷ net gain for each period. If a machine costs ₹6,00,000 and leaves ₹25,000 more a month, that is 24 months.'),
      h2('What if the gain changes?'),
      p('Then add it up. An imagined bakery buys an oven for ₹4,00,000.'),
      table(
        ['Year', 'Gain', 'Added up', 'Still open'],
        ['1', '₹1,00,000', '₹1,00,000', '₹3,00,000'],
        ['2', '₹1,50,000', '₹2,50,000', '₹1,50,000'],
        ['3', '₹2,00,000', '₹4,50,000', '']
      ),
      p('After two years, ₹1,50,000 are still open. In the third year ₹2,00,000 come in, so 1,50,000 ÷ 2,00,000 = 0.75 of the year is needed. The payback period is 2.75 years, or two years and nine months.'),
      h2('What belongs to the cost?'),
      ul(
        'Price, freight, installation, connection, permits.',
        'Training, and the time in which people are slower.',
        'Production lost during the change.',
        'Tools, spare parts and software that are not in the price.',
        'What you get for the old machine. Subtract that.'
      ),
      h2('And to the gain?'),
      p('Only money that really comes in or no longer goes out. If a machine saves 10 hours a week and the person stays and does nothing else, you have saved nothing in rupees. If they use the time for orders that you had to refuse before, count the contribution of these orders. Subtract the new running costs: power, service, material. And use the figures from a normal month and not from the brochure.'),
      sheet(
        'payback-sheet',
        'Payback sheet with all costs, gain for each year, added up, still open, life of the machine, what if it is a third less, and decision',
        'A blank sheet made for this article. The line “a third less than hoped” is the one that calms you, or saves you.'
      ),
      h2('What does payback hide?'),
      p('Everything that happens afterwards. Two imagined offers, each for ₹3,00,000:'),
      table(
        ['', 'Machine A', 'Machine B'],
        ['Gain each year', '₹1,50,000', '₹1,00,000'],
        ['Payback', '2 years', '3 years'],
        ['Lasts', '3 years', '8 years'],
        ['Left at the end', '₹1,50,000', '₹5,00,000']
      ),
      p('Payback chooses A. Over the whole life, B is far better, if you can wait a year longer and believe in the eight years. It also ignores that money in three years is worth less than money today. For large sums, ask your accountant for a calculation that includes interest, such as net present value.'),
      h2('How do you test the result?'),
      ol(
        'What if the gain is a third smaller? ₹6,00,000 ÷ ₹16,667 is 36 months instead of 24. Could you live with that?',
        'What if it starts four months later?',
        'What if the largest customer leaves?',
        'Is it still in use when it has been paid back? A phone system with a payback of five years probably is not.',
        'Do we have the cash in the meantime? Look at the [forecast](/blog/cash-flow-forecast-2027).'
      ),
      h2('What is a good payback period?'),
      p('It depends on how sure the gain is and how long the thing lasts. Many small companies want to have their money back within two or three years. For a building that would be absurd, and for software that will be replaced in two years, it is too long. A useful rule: payback should be clearly shorter than half of the time you will really use it.'),
      h2('How do you use it for small things?'),
      p('It is excellent there. A holder for ₹800 that saves ten minutes a day has paid for itself within weeks, if the time is really used. Do not let it wait for a meeting. Set a limit: anything under ₹5,000 with a payback of under three months may be bought without asking.'),
      h2('When is it the wrong question?'),
      p('For safety, for legal duties and for things without which you cannot work. A guard rail does not pay for itself. You buy it. For trying out an idea, ask how much you can afford to lose, as in the article on the [minimum viable product](/blog/minimum-viable-product-examples-2027). And if the machine only gives you capacity that nobody has ordered, there is no payback period. There is just a machine.'),
    ],
    faqs: [
      { q: 'How do you calculate the payback period with uneven cash flows?', a: 'Add the gains year by year until the total passes the cost. Take the full years before that. Then divide the amount still open by the gain of the next year. In the example that is 2 years + 1,50,000 ÷ 2,00,000 = 2.75 years.' },
      { q: 'What is the difference between payback period and ROI?', a: 'Payback says when you have your money back. ROI says how much you gain in relation to what you put in. Something with a short payback can have a small total gain. Look at both, and at how sure the figures are.' },
      { q: 'Is a shorter payback period always better?', a: 'It is safer, because less can go wrong until then. But it can lead you to the cheap machine that lasts three years. Compare what is left at the end of the life as well. If you are short of cash, the shorter one may still be right.' },
    ],
    takeaways: ['Cost ÷ gain, or add it up year by year.', 'Count all costs and only real money.', 'Try it with a third less.', 'Look at what comes after payback.', 'Safety does not need a payback.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'conditional-formatting-excel-2027',
    tag: 'Automation',
    title: { before: 'Conditional Formatting in Excel for 2027: ', em: 'Seven Rules a Small Office Needs' },
    plainTitle: 'Conditional Formatting in Excel for 2027: Seven Rules a Small Office Needs',
    standfirst:
      'The sheet has eleven colours. Yellow meant “ask Priya”. Priya left in August.',
    description:
      'Conditional formatting in Excel with seven ready rules: overdue bills, due this week, low stock, duplicates, weekends and whole rows, plus common mistakes.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/colour-rules-sheet.png',
    related: ['excel-dashboard-for-sales-2027', 'chatgpt-for-excel-2027'],
    tldr:
      'Conditional formatting colours cells by a rule, so that you do not have to do it by hand. Select the cells, choose Home, Conditional Formatting, New Rule, and use a formula. The most useful rules in an office show overdue bills, dates in the next seven days, low stock and duplicates. Use a dollar sign before the column to colour a whole row. Write the formula for the first selected row. Use no more than three colours, and explain them at the top of the sheet.',
    body: [
      h2('How does it work?'),
      ol(
        'Select the data without the heading, for example A2:F200.',
        'Choose Home, then Conditional Formatting, then New Rule.',
        'Choose “Use a formula to determine which cells to format”.',
        'Type the formula for the first row of your selection, here row 2.',
        'Choose a colour and confirm.'
      ),
      p('If the formula gives TRUE for a row, the colour appears. The names of the menus may differ a little in your version. In Google Sheets, you will find it under Format, and the formula goes into “Custom formula is”.'),
      h2('Which seven rules are worth having?'),
      p('Imagine a list of bills with the date in A, customer in B, amount in C, due date in D and paid on in E.'),
      table(
        ['What you want to see', 'Formula'],
        ['1. Overdue and not paid', '=AND($D2<>"", $D2<TODAY(), $E2="")'],
        ['2. Due within 7 days', '=AND($D2>=TODAY(), $D2<=TODAY()+7, $E2="")'],
        ['3. Paid, so grey', '=$E2<>""'],
        ['4. Large amounts', '=$C2>=100000'],
        ['5. Same entry twice', '=COUNTIFS($A$2:$A$200, $A2, $B$2:$B$200, $B2, $C$2:$C$200, $C2)>1'],
        ['6. Weekend', '=WEEKDAY($A2, 2)>5'],
        ['7. Stock at or below reorder level', '=AND($B2<>"", $C2<=$D2)']
      ),
      p('Rule 7 belongs to another list, with the item in B, stock in C and reorder level in D. Rule 5 only finds entries where date, customer and amount are all the same. That is what a bill entered twice looks like.'),
      sheet(
        'colour-rules-sheet',
        'Colour rules sheet with what I want to see, column, rule, colour, what I do when it appears, and who may change the rule',
        'A blank sheet made for this article. If the box “What I do then” stays empty, you do not need the colour.'
      ),
      h2('What does the dollar sign do?'),
      p('It holds something fast. $D2 means: always look at column D, but at the row that you are in. So the whole row turns red, and not just one cell. If you forget the $, Excel looks one column further to the right for each cell, and the colours seem to be scattered at random. That is the most common mistake.'),
      p('The second most common one is a formula for the wrong row. If your selection begins in row 2, the formula needs a 2.'),
      h2('In which order do the rules apply?'),
      p('From top to bottom, under “Manage Rules”. If a bill is large and overdue, the upper rule wins where both set the same thing. Put the most urgent one at the top. If you want to stop there, tick “Stop If True”.'),
      h2('Why does it not work?'),
      table(
        ['What you see', 'Probable reason'],
        ['Nothing is coloured', 'The date is text. Test with =ISNUMBER(D2)'],
        ['Empty rows are red', 'The check for an empty cell is missing, as in rule 1'],
        ['Colours are shifted', 'The formula is for the wrong row'],
        ['The sheet is slow', 'Many rules on whole columns, or dozens of copies'],
        ['There are 40 rules', 'Rows were copied. Delete them, and set up one rule for the whole area'],
        ['The formula is rejected', 'Your version may want semicolons instead of commas']
      ),
      h2('How many colours are good?'),
      p('Three. Red: do something today. Yellow: this week. Grey: finished. If everything is colourful, nothing stands out. Explain them in one line at the top. Some people cannot tell red from green, so add a word in a column of its own, such as “overdue”. This also has the advantage that you can filter by it.'),
      h2('What can data bars and icons do?'),
      p('Data bars are pleasant for comparing amounts in a column. They are ready to use, without a formula. Icons such as traffic lights look good, but by default they split the values by percentages that you did not choose. Check the limits before you show them to anyone. For a real overview, build a small [dashboard](/blog/excel-dashboard-for-sales-2027).'),
      h2('When should you not use it?'),
      p('To store information. A colour that somebody sets by hand cannot be counted, and nobody knows what it means a year later. Use a column. And if ten people need to be reminded of due dates each day, a sheet that has to be opened is the wrong tool. Then you need something that reminds them by itself.'),
      note('Tested how?', 'I checked these formulas against the example list by reasoning, and not in every version of Excel. Try each one with three rows whose answer you know.'),
    ],
    faqs: [
      { q: 'How do I highlight an entire row in Excel based on one cell?', a: 'Select all columns of the list, create a rule with a formula, and put a dollar sign before the column letter, such as =$E2="open". The formula has to refer to the first row of your selection. Then every cell of the row looks at column E.' },
      { q: 'How do I highlight overdue dates in Excel?', a: 'With =AND($D2<>"", $D2<TODAY(), $E2=""), if D holds the due date and E the date of payment. TODAY() changes each day, so the colours are up to date when you open the file.' },
      { q: 'Can I copy conditional formatting to another sheet?', a: 'Yes, with the format painter or with Paste Special, Formats. Afterwards look at “Manage Rules”, because areas are often split up when you copy. If there are many similar rules, delete them and create one for the whole area.' },
    ],
    takeaways: ['Select first, then write the formula for that first row.', 'A $ before the column colours the whole row.', 'Check for empty cells.', 'Three colours, explained at the top.', 'Information belongs in a column.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'how-to-write-a-report-2027',
    tag: 'Growth',
    title: { before: 'How to Write a Report in 2027: ', em: 'The Answer First, on One Page' },
    plainTitle: 'How to Write a Report in 2027: The Answer First, on One Page',
    standfirst:
      'Page one: introduction. Page two: background. Page nine: the thing you wanted to say. The reader got as far as page two.',
    description:
      'How to write a report at work that people read: the question, a one-page structure, an example before and after, how to show figures, and a last check.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/report-planner.png',
    related: ['memo-format-2027', 'minutes-of-meeting-format-2027'],
    tldr:
      'To write a report that people use, find out which decision it is for, and put the answer in the first three lines. Then give the reasons, the facts behind them, what you do not know, and what should happen next. One page is enough for most reports at work, and details go into an appendix. Use headings that say something, give every figure a comparison and a source, and ask somebody who was not involved to read it before you send it.',
    body: [
      h2('What should you know before you write?'),
      table(
        ['Question', 'Example'],
        ['Who will read it?', 'The owner, on a phone, between two meetings'],
        ['What do they have to decide?', 'Whether we keep the second delivery van'],
        ['What do they already believe?', 'That it is needed'],
        ['By when?', 'Thursday'],
        ['How long may it be?', 'One page']
      ),
      p('If you cannot get an answer to the second question, ask: “What will you do with it?” Sometimes the answer is that nobody needs it. That saves you two days.'),
      h2('What is a good structure?'),
      ol(
        'Heading with the subject and the date.',
        'The answer, in three lines.',
        'The reasons, three at most.',
        'The facts for each reason.',
        'What you do not know, or what speaks against it.',
        'What should happen now: who, what, by when.',
        'Appendix: tables, method, photographs.'
      ),
      p('School taught us to do it the other way round: first the introduction, at the end the result. That is right for a story. In a report, the reader wants the end first.'),
      h2('What does the difference look like?'),
      note(
        'Before (imagined)',
        '“In the context of an ongoing review of our logistics, an analysis of the use of both vehicles was carried out from 1 to 30 September. For this purpose, the logbooks were evaluated and talks were held with the staff …”'
      ),
      note(
        'After (imagined)',
        '“We should give back the second van. In September it was used on 7 of 26 days. A hired van for 7 days would have cost ₹17,500, and ours costs ₹38,000 a month. There is one risk: in October and November, there may be up to 15 days. Decision needed by Thursday, because the lease can be ended on the 30th.”'
      ),
      p('The second version contains everything. The reader can say yes or no, or ask the right question.'),
      sheet(
        'report-planner',
        'Report planner with reader, decision, the answer in three lines, three reasons, facts with sources, doubts, next step and appendix',
        'A blank planner made for this article. Fill in the box “the answer” first. If you cannot, you are not ready to write yet.'
      ),
      h2('How do you show figures?'),
      ul(
        'Never alone. “7 days” says little, and “7 of 26 days” says a lot.',
        'With a comparison: last year, plan, another branch.',
        'With a source and a date.',
        'Rounded: ₹38,000 and not ₹37,946.20, unless it is a bill.',
        'One table or one chart for each statement. Its heading is the statement.',
        'If you have estimated something, write “estimated”.'
      ),
      h2('How do you write headings?'),
      p('So that someone who reads only the headings has understood the report. Not “Costs”, but “The van costs twice as much as hiring one”. Test it: copy all the headings into a list. Does the list make sense?'),
      h2('How do you deal with bad news?'),
      p('At the beginning and plainly. “We will be three weeks late.” Then why, what you are doing, and what you need. If it only appears on page four, in the passive voice, you will be asked two things: why it happened, and why you hid it. The second question is worse.'),
      h2('How do you start if you are stuck?'),
      ol(
        'Tell a colleague the result in one minute. Write down what you said.',
        'Write the headings.',
        'Fill in the facts below them, in short points.',
        'Turn the points into sentences.',
        'Leave it for an hour. Cut a quarter.'
      ),
      h2('Can AI help?'),
      p('Yes, with shortening, with a clearer order and with questions such as “What would a critical reader ask?” Do not let it add figures or reasons. It will find plausible ones. Do not paste confidential data into tools that your company has not approved, and read the result as if a stranger had written it, because one did.'),
      h2('What do you check before you send it?'),
      p('Is the answer in the first three lines? Are the names and figures right? Would I sign it? Does it contain anything about a person that I would not say to their face? And could it be an email with five lines? If yes, send the email.'),
    ],
    faqs: [
      { q: 'What is the format of a report?', a: 'At work: heading and date, the answer in three lines, reasons with facts, open questions, next steps, and an appendix. School and university reports often have a fixed order with introduction, method, results and discussion. If your organisation has rules, follow them.' },
      { q: 'How long should a business report be?', a: 'As long as it takes to make the decision, and that is one page in most cases. Long studies are sometimes necessary, for example for a bank or an authority. Even then, put a page in front of them that can stand on its own.' },
      { q: 'What is the difference between a report and a memo?', a: 'A report answers a question with facts, so that someone can decide. A memo tells people something they need to know or do, usually in half a page. If you are only announcing new opening hours, write a memo.' },
    ],
    takeaways: ['Ask what will be decided with it.', 'Put the answer in the first three lines.', 'Give every figure a comparison.', 'Write headings that say something.', 'Bad news first, and plainly.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'memo-format-2027',
    tag: 'Growth',
    title: { before: 'Memo Format for 2027: ', em: 'Half a Page That Everybody Understands' },
    plainTitle: 'Memo Format for 2027: Half a Page That Everybody Understands',
    standfirst:
      '“It has come to our attention that …” Everyone in the room now knows that somebody has parked in the boss’s place.',
    description:
      'Memo format with four parts and three sample memos for a new rule, a change and bad news, when to use a memo, how to announce rules and mistakes to avoid.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/memo-blank.png',
    related: ['how-to-write-a-report-2027', 'email-etiquette-2027'],
    tldr:
      'A memo tells people inside a company something that they need to know or do. The format is simple: to, from, date and subject at the top, then what will change and from when, why, what exactly each person has to do, and whom to ask. Keep it to half a page. Put the important sentence first, and write as you would speak to a colleague. For sensitive news, talk to people first and send the memo afterwards as a reminder.',
    body: [
      h2('What is the format of a memo?'),
      table(
        ['Part', 'What to write'],
        ['To', 'Who really needs it'],
        ['From', 'A name, not only a department'],
        ['Date', ''],
        ['Subject', 'What, and from when: “New entrance from 3 March”'],
        ['1. What', 'The most important sentence'],
        ['2. Why', 'One or two honest sentences'],
        ['3. What you have to do', 'Points, with dates'],
        ['4. Questions', 'Name, number, until when']
      ),
      p('There is no “Dear Sir or Madam” and no closing formula. A friendly first line does no harm.'),
      h2('What does a sample look like?'),
      p('All three are imagined. You may use them and change them.'),
      note(
        'A new rule',
        'To: all in the workshop. From: Sunita Pawar. 22 February. Subject: Safety shoes from 1 March. From Monday, 1 March, please wear safety shoes in the workshop at all times. In January, a mould fell five centimetres from somebody’s foot. The company pays for the shoes. Please tell Anil your size by Thursday. If you cannot wear them for a medical reason, come to me and we will find a solution. Visitors get covers at the door. Questions: Sunita, extension 14.'
      ),
      note(
        'A change',
        'To: sales and accounts. From: Imran Sheikh. 5 May. Subject: Quotations above ₹1 lakh need no signature from 12 May. From 12 May, you may send quotations up to ₹3 lakh without my signature. They used to lie on my desk for four days. Please continue to use the price list, and call me if you want to give a discount of more than 5 percent. We will look at it together on 30 June. Questions: just come in.'
      ),
      note(
        'Bad news',
        'To: everyone. From: Rahul Mehta. 9 August. Subject: Diwali bonus this year. As I said this morning, the bonus this year will be half of last year’s. Our largest customer cancelled in May, and we have not yet replaced the orders. Salaries will be paid in full and on time. I will tell you in January how things stand. If this puts you in a difficult position, come and talk to me. I will not pass it on.'
      ),
      p('Look at the third one: “As I said this morning”. Nobody should learn such a thing from a sheet of paper.'),
      sheet(
        'memo-blank',
        'Blank memo with to, from, date, subject, what changes, why, what you have to do by when, and whom to ask',
        'A blank memo made for this article. If it does not fit on the sheet, it is two memos.'
      ),
      h2('How do you announce a rule so that people follow it?'),
      ol(
        'Give the reason. “Because of the insurance” is a reason. “For organisational reasons” is not.',
        'Say what people should do, and not only what is forbidden.',
        'Make it possible. If everyone needs shoes by Monday, there have to be shoes.',
        'Say what the exceptions are, and who decides on them.',
        'Follow it yourself.'
      ),
      h2('Memo, email, notice or meeting?'),
      table(
        ['Situation', 'Best way'],
        ['Something changes for many people', 'Memo'],
        ['One person has to do something', 'Email or a short talk'],
        ['People without a computer', 'Memo on the board, and read it out at the start of the shift'],
        ['It will cause anger or fear', 'Talk first, memo afterwards'],
        ['You want opinions', 'Meeting'],
        ['One person did something wrong', 'Talk in private. Never a memo to everyone']
      ),
      p('The last line deserves attention. A memo about “certain employees” insults forty people and does not reach the one.'),
      h2('Which phrases can you leave out?'),
      ul(
        '“It has come to our attention that”: say what happened.',
        '“With immediate effect”: write the date.',
        '“Kindly do the needful”: write what.',
        '“Strict action will be taken”: better to say why it matters.',
        '“As already communicated several times”: then the first memos were not clear.'
      ),
      h2('How do you make sure that it arrives?'),
      p('Ask three people the next day what is changing. If you get three answers, write it again, shorter. Translate it if not everyone reads the language well, and let a colleague check the translation. Hang it up with a date for taking it down. An old memo on the board makes all the others invisible. Keep a copy, in a folder by year.'),
      h2('When should you not write one?'),
      p('If you have already sent three this week. If nothing changes. If you are angry: write it, and send it tomorrow, or don’t. And for warnings, dismissals or changes to contracts, a memo is not the right form. There are legal rules for these, so get advice.'),
    ],
    faqs: [
      { q: 'What are the main parts of a memo?', a: 'To, from, date and subject at the top. Below that comes what changes and from when, the reason, what people have to do, and whom they can ask. Half a page is enough. The most important sentence comes first.' },
      { q: 'What is the difference between a memo and a letter?', a: 'A memo stays inside the company, and has neither an address nor a formal greeting. A letter goes to people outside, such as customers or authorities, and follows the rules of politeness for letters. Do not send confidential memos outside by mistake.' },
      { q: 'Does a memo need a signature?', a: 'Usually not. The name under “From” is enough, and many people put their initials beside it. If the memo has legal weight, or if people have to confirm that they have read it, follow the rules of your company.' },
    ],
    takeaways: ['What and from when, in the subject.', 'Give an honest reason.', 'Say exactly what to do.', 'Talk first when the news is bad.', 'Never write to all because of one.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'telephone-etiquette-2027',
    tag: 'Sales',
    title: { before: 'Telephone Etiquette in 2027: ', em: 'What the Caller Hears Before You Speak' },
    plainTitle: 'Telephone Etiquette in 2027: What the Caller Hears Before You Speak',
    standfirst:
      '“Hello?” “Hello.” “Hello?” “Yes, who is it?” Ten seconds have passed, and nobody knows yet whether this is the bank or the bakery.',
    description:
      'Telephone etiquette for small businesses: how to answer, put on hold, transfer, take a message and end a call, with sentences you can use and common mistakes.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/phone-note.png',
    related: ['customer-service-skills-2027', 'how-to-handle-angry-customers-2027', 'how-to-improve-communication-skills-2027'],
    tldr:
      'Good telephone etiquette is mostly order: answer within a few rings, say the company and your name, listen without interrupting, repeat what you have understood, say what happens next and when, and let the caller hang up first. Ask before you put somebody on hold or transfer them, and tell the colleague what it is about, so that nobody has to explain it twice. If you promise to call back, call back, even if you have nothing new to say.',
    body: [
      h2('How should you answer the phone?'),
      p('“Patel Pumps, this is Kavita. How can I help you?” Company, name, question. In that order, because the first syllable is often lost. Speak a little more slowly than you think, above all with the company name. You have said it four thousand times. The caller is hearing it for the first time.'),
      h2('What do you say in which situation?'),
      table(
        ['Situation', 'Not', 'Better'],
        ['Hold', '“One minute.” (Click)', '“I need to look that up. It takes about a minute. Will you stay on the line, or shall I call back?”'],
        ['It takes longer', '(Silence)', '“I am still looking. Thank you for waiting. Another minute?”'],
        ['Transfer', '“That is not my department”', '“Mr Rao knows about that. I will tell him what it is about, and put you through”'],
        ['The person is not there', '“He is out”', '“He is back at three. Shall he call you, or can I help?”'],
        ['You did not understand', '“What?”', '“The line is bad. Could you spell the name for me?”'],
        ['You do not know', '“No idea”', '“I do not know that. I will find out and call you by four”'],
        ['Someone talks for a long time', '“Yes, yes, yes”', '“May I sum up, so that I get it right?”']
      ),
      p('Do not say where a colleague is or why. “He is at the dentist” is nobody’s business.'),
      h2('How do you take a message?'),
      p('Name, number, company, what it is about, how urgent, when they can be reached. Read the number back in pairs. Write down the time and your own initials. “Someone called because of something” is not a message.'),
      sheet(
        'phone-note',
        'Phone message sheet with date, time, name, number read back, what it is about, what was promised, by when, who does it and done',
        'A blank sheet made for this article. The column “promised by when” is the one that customers remember.'
      ),
      h2('How do you end a call?'),
      ol(
        'Sum up: “So we will send two filters, and Ravi comes on Tuesday between 10 and 12.”',
        'Ask: “Is there anything else?”',
        'Thank them by name.',
        'Let them hang up first.',
        'Write down what you promised, before the next call.'
      ),
      h2('What about mobile phones and messages?'),
      ul(
        'If you cannot talk properly, do not pick up. Call back within the hour.',
        'Say at the start, “Is this a good time?”, and accept a no.',
        'Somebody else is in the car and can hear everything? Say so.',
        'Do not use the loudspeaker without asking.',
        'If you want to record the call, you need permission, and in many places a legal reason. Find out before.',
        'After a missed call, a short message helps: who you are and what it is about.',
        'No calls before nine or after eight in the evening, unless it has been agreed.'
      ),
      h2('How do you deal with a shouting caller?'),
      p('Lower your voice and speak more slowly. Let them finish. Then: “I understand that you have been without water since yesterday. I will take care of it. May I ask two questions?” You do not have to put up with insults: “I would like to help you. Please do not shout at me, or I will have to end the call.” Then do so if it goes on, and tell your manager at once. The article on [angry customers](/blog/how-to-handle-angry-customers-2027) goes further.'),
      h2('How do you protect yourself against fraud on the phone?'),
      p('Never give passwords, codes or bank details on the phone, however official the voice sounds. If somebody claims to be from the bank or the head office and is in a hurry, hang up and call the number that you already have. Being polite does not mean obeying. Say this to every new colleague on the first day.'),
      h2('How do you practise it in a team?'),
      p('Call your own company, once a month, with a real question. How many rings? Did you understand the name? Were you transferred? Then practise three situations in pairs for ten minutes, back to back, so that you can only hear each other. Praise what was good, and change one thing.'),
      h2('When do rules get in the way?'),
      p('When everyone reads the same text. “Thank you for calling Patel Pumps, where your satisfaction is our passion” makes people hang up. Agree on the order and leave the words to the person. And if a regular customer has been calling for ten years, “Hello, Mr Das, is it the big pump again?” is perfect etiquette.'),
    ],
    faqs: [
      { q: 'What are the basic rules of telephone etiquette?', a: 'Answer soon, give the company and your name, listen, repeat what you have understood, ask before putting someone on hold, say what happens next and by when, and keep the promise. Speak clearly, and do not eat or type loudly while you talk.' },
      { q: 'How long should you leave a caller on hold?', a: 'Say beforehand how long it will take, and come back after a minute at the latest, even without an answer. If it takes more than two or three minutes, offer to call back at a certain time. People do not mind waiting as much as not knowing.' },
      { q: 'What is a professional way to answer a business call?', a: 'Company, your name, a short offer of help. “Patel Pumps, this is Kavita. How can I help you?” Leave out slogans. Smile if you like, since many people can hear it. Above all, speak slowly enough for the name to be understood.' },
    ],
    takeaways: ['Company, name, question.', 'Ask before hold and transfer.', 'Nobody should have to explain it twice.', 'Say by when, and keep to it.', 'Never give out codes on the phone.'],
    cta: CTA_SALES,
  },

  {
    slug: 'customer-service-skills-2027',
    tag: 'Sales',
    title: { before: 'Customer Service Skills in 2027: ', em: 'Eight You Can See and Practise' },
    plainTitle: 'Customer Service Skills in 2027: Eight You Can See and Practise',
    standfirst:
      '“Must be friendly.” So we hired somebody friendly. They smile very kindly, and the parcel is still in Nagpur.',
    description:
      'Eight customer service skills described so that you can see them, with an exercise for each, how to spot them in an interview and what managers must provide.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/service-skills-sheet.png',
    related: ['how-to-handle-angry-customers-2027', 'telephone-etiquette-2027'],
    tldr:
      'The customer service skills that matter can be seen: listening until the end, asking the one question that helps, explaining simply, saying what happens next, owning a case until it is finished, staying calm, saying no with an alternative, and knowing the product. Practise one a week with real cases, for ten minutes. Friendliness helps, but it does not replace the right to decide. If staff have to ask permission for every small solution, no training will improve the service.',
    body: [
      h2('Which skills matter most?'),
      table(
        ['Skill', 'How you can see it', 'Exercise for ten minutes'],
        ['1. Listening to the end', 'Waits for a second after the customer’s last word', 'In pairs: one talks for a minute, the other repeats it in one sentence'],
        ['2. Asking', '“When did it last work?” instead of “What is the problem?”', 'Solve a case with five questions at most'],
        ['3. Explaining simply', 'No words from inside the company', 'Explain the guarantee to a twelve-year-old'],
        ['4. Saying what comes next', '“You will hear from me by four”', 'End five old emails with a date'],
        ['5. Owning it', 'Calls the customer before they call', 'Go through open cases: who calls whom today?'],
        ['6. Staying calm', 'Voice becomes slower and not louder', 'One person complains, the other breathes and sums up'],
        ['7. Saying no', 'No, the reason, and what is possible', 'Rewrite three refusals'],
        ['8. Knowing the product', 'Has used it themselves', 'Everybody takes one home']
      ),
      p('“Friendly” is not on the list, because you cannot practise it by being told to. Most people become friendlier when they know what to do.'),
      h2('How do you say no well?'),
      note(
        'An imagined example',
        '“I cannot refund it after 60 days. The guarantee covers the motor and not the housing. What I can do is send you a new housing for ₹180, and it will be with you by Friday. Would that help?”'
      ),
      p('A clear no, the reason, a way forward, a question. Not: “Unfortunately, our policy does not permit this.” The customer hears a wall in that sentence, and a door in the other.'),
      h2('What does owning a case look like?'),
      p('An imagined parcel is lost. Someone without this skill says, “You will have to talk to the courier.” Someone with it says: “I will call the courier now. I will let you know by four, even if I have not found out anything.” At four, the phone rings. The parcel is still lost. But the customer has stopped being angry, because someone else is now carrying the worry.'),
      sheet(
        'service-skills-sheet',
        'Service skills sheet with eight skills, the week they are practised, the real case used, what went well and what we change',
        'A blank sheet made for this article. One skill for each week gives you two months.'
      ),
      h2('How do you find these skills in an interview?'),
      p('Ask for an event and not for an opinion. “Tell me about a customer who was wrong. What did you say?” “When did you last say no to someone? What were the words?” Then play a short scene: the interviewer is waiting for a refrigerator. Pay attention to whether the person asks something before they offer a solution. You can teach the product in four weeks. Interest in other people takes longer.'),
      h2('What does the manager have to provide?'),
      ol(
        'A limit for decisions: “Up to ₹1,000 you may solve it without asking.”',
        'One place where the history of the customer can be found.',
        'Enough people at the busy hours. Nobody listens well with nine calls waiting.',
        'Support when a customer crosses the line. No one has to put up with insults.',
        'A quarter of an hour each week for real cases.',
        'Repair of whatever causes the most calls.'
      ),
      p('The first point changes the most. An imagined limit of ₹1,000 used five times a week costs at most ₹5,000. Compare that with the time of everyone who had to ask.'),
      h2('How do you measure service without spoiling it?'),
      p('Count how many cases were solved at the first contact, how many customers had to explain it twice, and how long they waited for a promise to be kept. Be careful with the length of calls. If short calls are rewarded, you get short calls, and then a second one. For questions to customers, see the [feedback questions](/blog/customer-feedback-questions-2027).'),
      h2('What changes with AI?'),
      p('Simple questions, such as opening hours, are answered more and more by machines. What is left for people is harder: unclear, unpleasant, unusual. So listening, judgement and calm are becoming more important. A tool can suggest a draft. The person who sends it is responsible for it.'),
      h2('When is training not the answer?'),
      p('When the product breaks. When delivery dates are invented. When one person answers phones, emails and the counter at the same time. Customers will then be treated kindly by exhausted people, and go somewhere else all the same. Look at the ten most frequent complaints first.'),
      note('My interest in this', 'I run training for teams. The eight exercises above need no trainer. Try them for two months, and then see what is left.'),
    ],
    faqs: [
      { q: 'What are the most important customer service skills?', a: 'Listening to the end, asking useful questions, explaining simply, saying what comes next, and staying responsible until it is solved. Calm, a good way of saying no and knowledge of the product come on top. All of them can be practised.' },
      { q: 'How can I improve my customer service skills quickly?', a: 'Begin with one: end every conversation by saying what happens next and by when, and keep to it. Customers notice this on the first day. Then listen to one of your own calls, if recording is allowed, and choose the next thing to work on.' },
      { q: 'How do I describe customer service skills on a CV?', a: 'With an event and a result. “I handled about 40 calls a day and reduced second calls by sending written confirmations” says more than “excellent communication skills”. Only write what you can explain in an interview.' },
    ],
    takeaways: ['Describe skills so that you can see them.', 'One skill a week, ten minutes, real cases.', 'No, the reason, what is possible.', 'Give people a limit within which they may decide.', 'Repair the cause of the calls.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'thank-you-message-to-customer-2027',
    tag: 'Sales',
    title: { before: 'Thank You Message to a Customer in 2027: ', em: 'Fifteen That Are Not About You' },
    plainTitle: 'Thank You Message to a Customer in 2027: Fifteen That Are Not About You',
    standfirst:
      '“Thank you for your business. Follow us on five platforms and rate us.” That was a request, dressed as a thank you.',
    description:
      'Fifteen thank you messages to customers for a first order, a regular, a referral, a complaint and festivals, a simple pattern, and when a call says it better.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/thank-you-planner.png',
    related: ['customer-retention-strategies-2027', 'how-to-ask-for-referrals-2027'],
    tldr:
      'A good thank you message to a customer is short, names something particular, comes from a person and asks for nothing. Say what you are thankful for, what it meant or what happens next, and sign with your name. Send it within a day or two of the event. Leave out offers, links and requests for reviews. They turn thanks into advertising. For large orders, old customers and people who helped you, use the phone or write three lines by hand.',
    body: [
      h2('What is the pattern?'),
      table(
        ['Part', 'Example (imagined)'],
        ['Name', '“Dear Mrs Thomas,”'],
        ['Something particular', '“thank you for ordering the 40 school bags from us.”'],
        ['What it meant, or what comes next', '“It was our largest order this month. They leave on Thursday.”'],
        ['Sender', '“Joseph, Joseph Bags”']
      ),
      p('If you could send the same text to everyone, it is not thanks. It is a circular.'),
      h2('Which messages can you use?'),
      p('Names and events are imagined. Change them to what really happened.'),
      h2('After an order'),
      ol(
        '“Thank you for your first order, Mr Nair. If anything is not right when it arrives, reply here. I read it myself. Asha.”',
        '“Your cake is in the oven. Thank you for trusting us with the wedding. We are a little nervous too.”',
        '“Thank you for waiting two weeks for the blue one. It has left today. I hope that it was worth it.”',
        '“Dear Dr Iyer, thank you for the order. Installation is on the 14th, and Salim will call you the evening before.”'
      ),
      h2('For regular customers'),
      ol(
        '“This was your tenth order since January, Mrs Khan. I just wanted to say that we notice, and that we are glad.”',
        '“Five years ago today you were our third customer. Thank you for coming back to a shop that did not even have a sign then.”',
        '“You always pay on the day. You have no idea how pleasant that is. Thank you.”',
        '“Thank you for telling us that the lid jams. We have changed it. The new one is in your parcel.”'
      ),
      h2('After a referral or some help'),
      ol(
        '“Your sister was here today and said that you had sent her. Thank you, Meena. We looked after her well.”',
        '“Thank you for taking the time to answer our questions. Because of you, the form now has four lines less.”'
      ),
      h2('After a problem'),
      ol(
        '“Thank you for calling instead of just staying away. The replacement was delivered at 11. I am sorry about the two days.”',
        '“You were patient with us last week, and we did not deserve it. Thank you. It will not happen again in this way.”'
      ),
      h2('At festivals and at the end of the year'),
      ol(
        '“Happy Diwali to you and your family, Mr Shah. The nine of us are closing for three days and eating too much.”',
        '“Eid Mubarak, Mrs Ansari. We wish you a lovely day with your family.”',
        '“The year is ending. You ordered from us eleven times, and complained once, with good reason. Thank you for both.”'
      ),
      p('Before you send festival greetings, think about whether the person celebrates that festival. If you do not know, wish them a good new year.'),
      sheet(
        'thank-you-planner',
        'Thank you planner with customer, what for, something particular, who writes, how it is sent, date and what came back',
        'A blank planner made for this article. Three names each Friday are enough.'
      ),
      h2('Which way should you send it?'),
      table(
        ['Occasion', 'Best way'],
        ['Normal order', 'Message or a line in the parcel'],
        ['First order', 'Message from a person'],
        ['Large or tenth order', 'Call, or a card written by hand'],
        ['Referral', 'Call on the same day'],
        ['After a serious problem', 'Call, from the owner']
      ),
      h2('What spoils a thank you?'),
      ul(
        'A request in the same message: reviews, followers, the next purchase.',
        'A voucher with four conditions.',
        '“Valued customer”.',
        'A sender called “no-reply”.',
        'Thanks after three months.',
        'An invented personal touch. If the machine writes “I thought of you today”, nobody believes it.'
      ),
      p('If you want to ask for a [review](/blog/testimonial-examples-2027) or a referral, do it openly and on another day.'),
      h2('May you automate it?'),
      p('An automatic “We have your order” is useful information. Do not call it thanks. For real thanks, the system can remind you whom to write to, but a person should write the sentence. If you have 400 orders a day, write ten real ones and leave the rest as honest confirmations. As with all messages, only write to people through channels to which they agreed.'),
      h2('When is it better to say nothing?'),
      p('When something is still going wrong. Thanks for an order that has not arrived sounds like mockery. Deal with it first. When you know that somebody is ill or in mourning, do not write “Thank you for your order”. Ask whether they need anything. And do not thank people every time. If someone buys milk each morning, a “Good morning, Mr Rao” is better than any message.'),
    ],
    faqs: [
      { q: 'How do you write a thank you message to a customer?', a: 'Use the name, say exactly what you are thankful for, add one sentence about what it meant or what comes next, and sign as a person. Two or three sentences are enough. Leave out offers and requests.' },
      { q: 'When should I send a thank you message?', a: 'Within one or two days of the event, while both of you still remember it. After an installation, wait until the thing works. For a long relationship, any date will do, and an ordinary Tuesday often makes a stronger impression than New Year.' },
      { q: 'Should I add a discount to a thank you message?', a: 'Better not. A discount asks for the next purchase, and then the message is an offer. If you want to give something, give it without conditions, such as a sample in the parcel. Or send the offer separately, two weeks later.' },
    ],
    takeaways: ['Name something particular.', 'Ask for nothing.', 'Let a person sign it.', 'Within two days.', 'Call for the big things.'],
    cta: CTA_SALES,
  },

  {
    slug: 'consultative-selling-2027',
    tag: 'Sales',
    title: { before: 'Consultative Selling in 2027: ', em: 'Ask First, and Be Ready to Say “You Do Not Need It”' },
    plainTitle: 'Consultative Selling in 2027: Ask First, and Be Ready to Say “You Do Not Need It”',
    standfirst:
      'The doctor who writes the prescription while you are still taking off your coat would worry you. In sales, we call it a good pitch.',
    description:
      'Consultative selling explained with a sample conversation, five kinds of questions, how to give honest advice, when it is worth the time and when it is not.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/diagnosis-sheet.png',
    related: ['lead-qualification-2027', 'sales-presentation-2027', 'spin-selling-2027'],
    tldr:
      'Consultative selling means finding out what the customer really needs before you suggest anything, and being ready to advise against your own product. Ask about the present situation, the problem, what it costs, what a good result looks like and how they will decide. Sum it up, and then recommend one thing with a reason. It is worth the time when the purchase is large, unclear or risky. For a box of screws it is a nuisance. If you never say no, it is only a longer pitch.',
    body: [
      h2('What is consultative selling?'),
      p('Selling the way a good adviser works: first understand, then recommend. The term has been around since the 1970s. The test is simple. Has it ever happened in the last three months that you told someone, “You do not need this”? If not, you are asking questions, but you are not consulting.'),
      h2('How does it differ from ordinary selling?'),
      table(
        ['', 'Presenting', 'Consulting'],
        ['Begins with', 'The product', 'The situation'],
        ['Who talks more', 'The seller', 'The customer'],
        ['Questions', 'Lead to the product', 'Are open to any answer'],
        ['Result', 'Yes or no', 'Yes, no, later, or something else'],
        ['Good for', 'Clear, small purchases', 'Large or unclear ones']
      ),
      h2('Which questions do you ask?'),
      table(
        ['Kind', 'Example'],
        ['1. Situation', '“How do you do it today? Show me.”'],
        ['2. Problem', '“What annoys you most about it?”'],
        ['3. Consequence', '“What happens then? What does that cost you?”'],
        ['4. Result', '“If it were solved in six months, how would you notice?”'],
        ['5. Decision', '“Who else has to be convinced, and of what?”']
      ),
      p('Two or three from each kind are enough. Do not go through them like a form. The best question is often the shortest: “How so?”'),
      h2('What does such a conversation sound like?'),
      note(
        'Imagined. A baker asks a dealer for a second oven',
        '“I need a second oven.” “What is going on at the moment?” “We cannot keep up in the mornings.” “Every day?” “Saturday and Sunday.” “What is the oven doing at four in the morning?” “It is heating up. We start at five.” “And during the week it is enough?” “Easily.” “A second oven costs you about four lakh. Before that, I would try something else on two weekends: start at four, and bake the rolls the evening before until they are almost done. If that is not enough, the small model will do, and not the large one. Shall I come by on Saturday at five, and we will look at it?”'
      ),
      p('Perhaps the dealer sells nothing. Perhaps they sell the small one. In any case, the baker will never ask anybody else again.'),
      sheet(
        'diagnosis-sheet',
        'Diagnosis sheet with situation, problem, what it costs, the result wanted, who decides, what I recommend, what speaks against it and next step',
        'A blank sheet made for this article. Fill in the box “What speaks against it” in front of the customer.'
      ),
      h2('How do you recommend something?'),
      ol(
        'Sum up: “You need more rolls on two mornings, and not all week.”',
        'Ask: “Is that right?”',
        'Recommend one thing and not five.',
        'Give the reason, with their words.',
        'Say what speaks against it: “It needs a power line that you do not have.”',
        'Say what you would do if it were your money. Only if it is true.',
        'Agree on the next step.'
      ),
      h2('What if you earn more with something else?'),
      p('Then you have found the point at which it is decided. Owners should look at the bonus: if the large oven brings three times the commission, nobody will advise people to get up earlier. A bonus for customers who are still there after a year fits better. And say it openly when you have an interest: “Of course I would like to sell the large one.” People can deal with that.'),
      h2('How much advice do you give away free of charge?'),
      p('Diagnosis and direction, yes. A complete plan with drawings, no. A good limit is one conversation and one visit. After that: “I am happy to work it out in detail. That costs ₹8,000, and we will take it off if you order.” Whoever refuses wanted a plan for the cheaper supplier.'),
      h2('How do you practise it?'),
      ul(
        'Record how much of the time you talk, if the customer agrees. Under half is good.',
        'In a role play, the seller may not name any product for ten minutes.',
        'After each visit, write one sentence: what is this customer really worried about?',
        'Collect cases in which you advised against it, and tell them in the team meeting.'
      ),
      h2('When is it the wrong way?'),
      p('When the customer knows what they want. “Twelve metres of cable, please” needs cable and not a conversation about their goals. When the purchase is small. When somebody is in a hurry: help now, ask later. And if you do not know enough about their trade to judge it, do not play the consultant. Say so, and bring someone who does.'),
      note('My interest in this', 'I run sales training, and asking questions takes up much of it. The table with the five kinds is enough to begin with tomorrow.'),
    ],
    faqs: [
      { q: 'What is consultative selling in simple words?', a: 'You find out what somebody needs before you suggest something, and you recommend what fits, even if that is less, or nothing. The customer talks more than you do. It is worth it for large or complicated purchases.' },
      { q: 'What is the difference between consultative selling and solution selling?', a: 'They are close to each other, and many people use them for the same thing. Solution selling usually puts together a package for a known problem. Consultative selling begins earlier, with the question of what the problem is, and leaves room for the answer “nothing”.' },
      { q: 'Does consultative selling take longer?', a: 'The first conversation does. Afterwards you often save time, because there are fewer wrong quotations, fewer objections and fewer returns. If you use it for small purchases, it costs time and annoys people. Decide by the size of the risk for the customer.' },
    ],
    takeaways: ['Situation, problem, cost, result, decision.', 'Sum up before you recommend.', 'One recommendation, with what speaks against it.', 'Be ready to say, “You do not need it.”', 'For small purchases, just sell.'],
    cta: CTA_SALES,
  },

  {
    slug: '360-degree-feedback-2027',
    tag: 'Growth',
    title: { before: '360 Degree Feedback in 2027: ', em: 'Useful for Growing, Dangerous for Grading' },
    plainTitle: '360 Degree Feedback in 2027: Useful for Growing, Dangerous for Grading',
    standfirst:
      'Eight people wrote something about you, anonymously. You will spend the weekend finding out who wrote number five.',
    description:
      '360 degree feedback in a small company: who takes part, six questions that work, how to protect people, how to discuss the result and when not to use it.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/feedback-360-sheet.png',
    related: ['performance-appraisal-form-2027', 'how-to-coach-a-salesperson-2027', 'leadership-qualities-2027'],
    tldr:
      '360 degree feedback collects views from the people around someone: manager, colleagues, staff and sometimes customers, together with their own view. It helps leaders to see what they cannot see themselves. Use it for learning and never for pay or dismissal. Ask six open questions about behaviour, take at least five people, let a neutral person collect the answers, and talk about them in a calm conversation. Then choose one thing to change, and tell the people who helped.',
    body: [
      h2('What is 360 degree feedback?'),
      p('Usually only the manager says how somebody works. But the manager does not see how the person talks to the night shift. In a 360, people from all directions are asked, hence the name. The person also answers the questions about themselves. The most interesting part is the difference between the two.'),
      h2('Who should take part?'),
      table(
        ['Direction', 'How many', 'What they see'],
        ['The person', '1', 'What they meant'],
        ['Manager', '1', 'Results'],
        ['Colleagues', '2 to 3', 'Cooperation'],
        ['Staff', 'All, or at least 3', 'What it is like to work for them'],
        ['Customers or suppliers', '1 to 2, if it fits', 'Reliability']
      ),
      p('The person suggests names, and a neutral one agrees on the list with them. If they only choose friends, they will hear what friends say.'),
      h2('What do you ask?'),
      ol(
        'What does this person do that helps you in your work?',
        'What should they do more often?',
        'What should they stop, or do less?',
        'When did you last see them at their best? What did they do?',
        'What happens when they are under pressure?',
        'What have you never told them, and why?'
      ),
      p('Open questions with room for an example are better than 60 statements with points from 1 to 5. “Strategic vision: 3.4” cannot be changed on Monday. “In meetings, he answers before I have finished” can.'),
      sheet(
        'feedback-360-sheet',
        'Feedback sheet with six questions, my own answer, what several people say, one example, surprise, one thing to change and check date',
        'A blank sheet made for this article. Write down your own answers before you see the others.'
      ),
      h2('How do you protect people?'),
      ul(
        'Say beforehand what it is for, who will see it, and when it will be deleted.',
        'A neutral person collects the answers. In a small company, that can be somebody from outside.',
        'The answers are put together. Examples that give away the writer are changed or left out, after asking the writer.',
        'With fewer than three people in a group, do not show that group separately.',
        'Do not promise complete anonymity if you cannot keep the promise. With six colleagues, people recognise each other’s sentences.',
        'Serious accusations, such as harassment, do not belong in a 360. They need a proper procedure, at once.'
      ),
      h2('How do you talk about the result?'),
      p('Not by email, and not on a Friday. Someone who has experience goes through it with the person, for an hour. First the strengths, and really in detail. Then: “What surprises you?” “What do several people say?” One voice is an opinion. Four are a pattern. The question “Who wrote that?” gets a friendly no.'),
      p('At the end there is one thing. An imagined example: “I will let people finish. In every meeting, I will speak last. I have asked Farah to give me a sign.” One change that others can see is worth more than a plan with nine points.'),
      h2('What happens afterwards?'),
      p('The person thanks those who took part and says what they are going to change. That takes two minutes and is the most important step, because otherwise nobody will be honest next time. After three months they ask two people: “Have you noticed anything?”'),
      h2('Why not use it for pay?'),
      p('Because then it becomes politics. People protect friends, settle scores or write nothing. The one who had to make an unpopular decision is punished. For pay and promotion, use results and the [appraisal](/blog/performance-appraisal-form-2027), and keep the two apart by some months.'),
      h2('Who should begin?'),
      p('The owner. If you want to introduce it, have yourself assessed first, and tell the team what came out: “You say that I change my mind too often. You are right. From now on I will leave a decision alone for a week.” After that, others will dare to do it. If you do not want to do that, you have your answer as to whether it is the right tool for your company.'),
      h2('When should you choose something else?'),
      p('With fewer than about ten people, a conversation is better: “What is one thing I could do to make your work easier?” When there is a conflict in the team, clear that up first, or the form becomes a weapon. When people are afraid for their jobs. And if you have done nothing with the last survey, do not start another one.'),
      note('My interest in this', 'I run training for teams and work with people who lead them. For a first try, you need the six questions and a neutral person, and neither has to be me.'),
    ],
    faqs: [
      { q: 'What is the purpose of 360 degree feedback?', a: 'To show somebody how their behaviour affects others, from several directions, so that they can change something. It is a tool for learning. As a basis for pay or dismissal it is unsuitable, because the answers are then no longer honest.' },
      { q: 'How many people should give 360 degree feedback?', a: 'Usually between five and ten, including the manager, some colleagues and the staff. With fewer, individual voices weigh too much and are easily recognised. With more, it hardly becomes clearer, and it costs everybody time.' },
      { q: 'How do I give honest feedback in a 360?', a: 'Describe something that you saw, what followed from it and what you wish for. Leave out judgements about character. Write nothing that you would be ashamed of if it were read aloud. And do not leave out the good things, because the person needs to know what to keep.' },
    ],
    takeaways: ['For learning, and never for pay.', 'Six open questions, not sixty ticks.', 'Protect those who answer.', 'One voice is an opinion, four are a pattern.', 'The owner goes first.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'stakeholder-mapping-2027',
    tag: 'Growth',
    title: { before: 'Stakeholder Mapping in 2027: ', em: 'Who Can Stop This, and Have You Asked Them?' },
    plainTitle: 'Stakeholder Mapping in 2027: Who Can Stop This, and Have You Asked Them?',
    standfirst:
      'The new software was approved by everyone who will never use it. Mrs Pillai, who will use it all day, heard about it on Monday.',
    description:
      'Stakeholder mapping with an example: how to find everyone who matters, place them by influence and effect, talk to them early, and keep the map honest.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/stakeholder-sheet.png',
    related: ['gantt-chart-example-2027', 'delegation-of-work-2027'],
    tldr:
      'Stakeholder mapping means listing everyone who can influence a project or is affected by it, and deciding how to involve them. Ask two questions about each person: how much can they help or stop it, and how strongly does it change their day? Talk first to those who score high on both. Do not forget people with little power who are strongly affected, since they know why it will not work. Write down what each one worries about, in their own words.',
    body: [
      h2('Who is a stakeholder?'),
      p('Anyone who can influence the thing, or has to live with it. That is more people than those who sit in the meeting. Go through this list:'),
      ul(
        'Who decides? Who pays?',
        'Who has to do the work?',
        'Who will use it each day?',
        'Who loses something: time, influence, a habit?',
        'Who can say no without anybody asking them: authorities, the landlord, the IT person?',
        'Whom do the others ask for advice?',
        'Who outside will notice: customers, neighbours, suppliers?'
      ),
      p('The last but one is easily overlooked. In every company, there is somebody with no title, whose “I do not know about that” ends projects.'),
      h2('What does a map look like?'),
      p('An imagined company with 30 people is introducing a new ordering system.'),
      table(
        ['Who', 'Influence', 'Affected', 'Worry', 'What we do'],
        ['Owner', 'High', 'Low', '“What if it stops during the season?”', 'Two weeks side by side with the old one'],
        ['Mrs Pillai, orders', 'Medium', 'High', '“I will have to type everything twice”', 'Tests from the first week, has a say'],
        ['Store', 'Low', 'High', '“Nobody asks us”', 'Visit, before anything is decided'],
        ['Accountant', 'High', 'Medium', '“My figures at the end of the year”', 'Check the export first'],
        ['Large customer', 'High', 'Low', 'Does not know yet', 'Call four weeks before'],
        ['Sales', 'Medium', 'Low', '“Not in October”', 'Start in November']
      ),
      p('The column with the worry is the map. The rest is sorting.'),
      h2('How do you use the four fields?'),
      table(
        ['', 'Little affected', 'Strongly affected'],
        ['Great influence', 'Keep satisfied: short, clear, no surprises', 'Work closely together: from the first day'],
        ['Little influence', 'Tell them when something changes', 'Ask and listen: they know the details']
      ),
      p('Many guides say that you should merely “keep informed” those in the lower right corner. That is a mistake. They cannot stop the project in a meeting. They can only go on using the old form, and that is enough.'),
      sheet(
        'stakeholder-sheet',
        'Stakeholder sheet with who, influence, how strongly affected, their worry in their own words, what they need, who talks to them and when',
        'A blank sheet made for this article. If you have guessed the worry, write a question mark after it, and go and ask.'
      ),
      h2('How do you find out what people worry about?'),
      p('Ask one at a time, not in a group. “We are thinking about changing the ordering system. What should I know before we decide?” Then keep quiet. Do not defend anything. If someone says, “It will not work”, ask, “What happens then?” You will usually get a list of real problems, for free and in time.'),
      h2('How do you deal with somebody who is against it?'),
      ol(
        'Find out what they would lose. There is always something.',
        'Check whether they are right. Quite often they are.',
        'Change what can be changed, and say that it was because of them.',
        'Say plainly what will not change, and why.',
        'Give them something to decide.',
        'Do not work around them in secret. It comes out.'
      ),
      h2('What must not be on the map?'),
      p('Anything that you would not want the person to read. “Difficult”, “lazy” or “in love with Ravi” do not belong there. Papers like this turn up in the printer. Write what somebody needs, and not what you think of them. If you would be embarrassed to show it to them, you are using it to manipulate, and not to involve.'),
      h2('How often do you update it?'),
      p('At each new stage, and when somebody new arrives. The one who mattered while it was being decided is often not the one who matters when it is introduced. Five minutes at the beginning of the project meeting are enough: “Is anyone missing? Has a worry changed?”'),
      h2('When is it too much?'),
      p('If you want to move a cupboard, ask the two people who use it. For everything that affects fewer than about five people, a conversation in the corridor is enough. And a map does not replace a decision. If you have talked to everybody and there are still two opinions, somebody has to decide, and explain it.'),
    ],
    faqs: [
      { q: 'What is stakeholder mapping used for?', a: 'To see early on who can help or stop a project, and whom it affects, so that you can talk to these people before decisions are made. It is useful for new software, moving, building work, price changes and larger customer projects.' },
      { q: 'What are the four quadrants of a stakeholder map?', a: 'Great or little influence, combined with strongly or little affected. Those with great influence who are strongly affected should be involved from the beginning. Those with little influence who are strongly affected should be asked, because they know the details.' },
      { q: 'What is the difference between a stakeholder and a shareholder?', a: 'A shareholder owns part of the company. A stakeholder is anyone who is affected by a decision or can influence it, such as staff, customers, neighbours or authorities. Every shareholder is a stakeholder, and most stakeholders own nothing.' },
    ],
    takeaways: ['List everyone who can stop it or has to live with it.', 'Influence and effect, two questions.', 'Write down the worry in their words.', 'Ask the people without power too.', 'Write nothing that they may not read.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'farewell-speech-for-colleague-2027',
    tag: 'Speaking',
    title: { before: 'Farewell Speech for a Colleague in 2027: ', em: 'Three Samples, Two Minutes Each' },
    plainTitle: 'Farewell Speech for a Colleague in 2027: Three Samples, Two Minutes Each',
    standfirst:
      '“We will miss her smile and her dedication.” She has been here for eleven years. Surely you can remember something.',
    description:
      'Farewell speech for a colleague: how to find a story in an hour, a simple structure, three samples for a friend, a boss and a retirement, and what to avoid.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/farewell-card.png',
    related: ['welcome-speech-for-event-2027', 'how-to-overcome-stage-fear-2027', 'impromptu-speech-2027'],
    tldr:
      'A good farewell speech for a colleague lasts about two minutes and contains one small true story that only this person could be in. Greet, tell the story, say what we learned from them or what will be missing, wish them something that fits, and raise a glass. Collect memories from three colleagues beforehand. Leave out jokes about age, looks, money, relationships and the reason for leaving. If the parting is difficult, be brief and fair. Speak to the person and not about them.',
    body: [
      h2('How do you find something to say?'),
      p('Ask three colleagues, each for five minutes:'),
      ul(
        'What did you ask her about most often?',
        'What does she always say?',
        'When did she save something for you?',
        'What will go wrong on her first day away?',
        'What was she like in her first week?'
      ),
      p('You will get twenty small things. Choose one. The story about the generator is worth more than ten words such as “dedicated”, “dynamic” and “helpful”, and it proves all three.'),
      h2('What is the structure?'),
      table(
        ['Part', 'Seconds', 'Content'],
        ['1. Address', '10', 'Their name, then everybody'],
        ['2. The story', '50', 'One event, with place and detail'],
        ['3. What it shows', '20', 'What we have learned from them'],
        ['4. What will be missing', '20', 'Something small and concrete'],
        ['5. Wish and toast', '20', 'Something that fits this person']
      ),
      h2('What do the samples sound like?'),
      p('All three are imagined. Take the structure, and put in your own story.'),
      note(
        'Sample 1. For a colleague who is moving on',
        'Dear Nisha, dear all. In my second week here, I sent a price list to the wrong customer. I stood in the corridor, quite pale. Nisha came past, looked at me and said, “How bad, from one to ten?” I said, “Nine.” She said, “Then let us have some tea first.” After the tea it was a four, and by the evening it was sorted out. Since then I have asked many people, “How bad, from one to ten?” It nearly always helps. On Monday, somebody will stand in the corridor and look pale. We will have to make the tea ourselves. Nisha, I wish you colleagues who are as calm as you are. And if they are not, you know what to do. To Nisha!'
      ),
      note(
        'Sample 2. For a boss',
        'Dear Mr Kulkarni. When you came here six years ago, there was a sign on your door: “Please knock.” After a week, the sign was gone. After a month, so was the door. It is in the store, and we checked this morning. You did not always agree with us. But you always told us why, and twice you came back the next day and said, “I was wrong yesterday.” I did not know that bosses could do that. I have tried it since. It hurts, and it works. We wish you a new office with a good view, and people who tell you the truth. Leave the door here. We will look after it. Thank you.'
      ),
      note(
        'Sample 3. For a retirement',
        'Dear Joseph, dear Mrs Joseph, dear colleagues. Thirty-one years. I worked out that you have opened this gate about nine thousand times. When the big flood came, the water was up to the second step, and you were sitting on the third, with the order book on your knees, wrapped in your own raincoat. You were wet. The book was dry. We still have it. Every new person learns from you that you leave things for the next shift the way you would like to find them. From Monday, you may sleep until eight. We do not believe that you will. We wish you health, a garden without pests and a gate that somebody else opens. To Joseph!'
      ),
      sheet(
        'farewell-card',
        'Farewell speech card with name as it is pronounced, memories from three colleagues, the one story, what will be missing, wish and things to leave out',
        'A blank card made for this article. Fill in the box “Leave out” first. It calms you.'
      ),
      h2('What do you leave out?'),
      ul(
        'Age, weight, looks, illness, love life, religion, politics.',
        'Salary, disputes and the reason for leaving.',
        'Stories in which the person looks foolish. If in doubt, ask them beforehand.',
        'Inside jokes that only two people understand.',
        'Your own career.',
        '“We will never find anyone like you”: the successor may be in the room.'
      ),
      h2('What if the parting is difficult?'),
      p('Somebody has been laid off, or is leaving after an argument. Ask the person whether they want a speech at all. If yes: one minute, fair, true. “Arun was here for four years. He built up the store in the way we use it today. Thank you for that, Arun. We wish you all the best.” No joke, no hint, no “at your own request” if it was not. Everybody in the room is listening very carefully to how you talk about someone who is leaving.'),
      h2('What if you hardly knew the person?'),
      p('Then say so, and lend your voice to others. “I have only been here for three months. So I asked around. Four people independently told me the same story …” That is honest, and often better than a speech by someone who knows too much.'),
      h2('How do you speak when you are moved?'),
      p('Write the first and last sentence in large letters on a card. Practise the story aloud three times. The third time, it is easier. If your voice fails, stop, breathe and look at the card. Nobody minds. If you are generally afraid of speaking, [this plan](/blog/how-to-overcome-stage-fear-2027) may help. Look at the person when you say “thank you”, and not at the paper.'),
      h2('When is no speech better?'),
      p('When the person does not like being the centre of attention. Then a card with real sentences from everyone is a finer present. When there are three of you: say it over tea. And if four people want to speak, give each of them one minute, and the last word to the one who is leaving.'),
      note('My interest in this', 'Speaking at business events is part of my work. For a farewell, you need no training. You need one good memory.'),
    ],
    faqs: [
      { q: 'How do you start a farewell speech for a colleague?', a: 'With the name of the person, and then straight into the story: “Dear Nisha, in my second week here I sent a price list to the wrong customer.” Leave out “We are gathered here today”. Everybody knows why they are there.' },
      { q: 'How long should a farewell speech be?', a: 'About two minutes, or 250 words. For a retirement after many years, it may be four. If several people are speaking, share out the stories beforehand. People are standing there with a glass in their hand, and would like to talk to the person themselves.' },
      { q: 'How do I end a farewell speech?', a: 'With a wish that fits this person, then a short toast with the name, so that everyone knows that they may drink. “We wish you a gate that somebody else opens. To Joseph!” If there is a present, hand it over after that, and not in the middle.' },
    ],
    takeaways: ['One small true story.', 'Ask three colleagues beforehand.', 'Speak to the person.', 'Leave out the reason for leaving.', 'Two minutes, a wish, a toast.'],
    cta: CTA_SPEAKING,
  },

  {
    slug: 'event-planning-checklist-2027',
    tag: 'Speaking',
    title: { before: 'Event Planning Checklist for 2027: ', em: 'From Eight Weeks Before to the Day After' },
    plainTitle: 'Event Planning Checklist for 2027: From Eight Weeks Before to the Day After',
    standfirst:
      'The hall was booked, the flowers were lovely, and the microphone needed a kind of battery that is not sold on Sundays.',
    description:
      'Event planning checklist for a business event with 50 to 150 guests: what to do eight weeks, four weeks and one week before, on the day and after, with costs.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/event-day-sheet.png',
    related: ['how-to-brief-a-keynote-speaker-2027', 'welcome-speech-for-event-2027'],
    tldr:
      'An event planning checklist works backwards from the day. Eight weeks before: purpose, budget, date, place. Six weeks: speakers and invitations. Four weeks: catering, technology and permits. One week: final numbers, a plan by the minute and phone numbers. On the day: test everything two hours before, and have one person who only solves problems. The day after: thank people, pay, and write down what you would do differently. First decide what guests should do afterwards. That tells you what you can leave out.',
    body: [
      h2('What do you decide first?'),
      p('One sentence: “After this evening, twenty dealers will know the new pump, and eight will order a sample.” If you cannot finish it, do not book a hall yet. The sentence decides who is invited, how long it lasts and whether you need a band. Usually you do not.'),
      h2('What is on the checklist?'),
      p('For a business event with 50 to 150 guests.'),
      table(
        ['When', 'What'],
        ['8 weeks before', 'Purpose, budget, date. Check festivals, exams, elections and matches. Look at the place at the same time of day. Get the price in writing'],
        ['6 weeks', 'Ask speakers, and [brief them](/blog/how-to-brief-a-keynote-speaker-2027). Save-the-date message. Who is responsible for what?'],
        ['4 weeks', 'Invitation with a reply date. Food and drink. Sound, screen, light. Ask about permits, music rights, insurance and fire safety'],
        ['2 weeks', 'Count replies, and call those who have not answered. Print signs and name badges. Plan for rain'],
        ['1 week', 'Final number to the caterer. Plan by the minute. List of phone numbers. Collect slides'],
        ['The day before', 'Set up, test the sound, walk the way from the street to the chair'],
        ['On the day', 'Be there three hours before, test two hours before, be ready one hour before'],
        ['The day after', 'Thank people. Send what you promised'],
        ['Within a week', 'Pay the bills. Talk for half an hour: what do we keep, what do we change?']
      ),
      h2('What does the plan by the minute look like?'),
      p('Imagined, for an evening.'),
      table(
        ['Time', 'What', 'Who'],
        ['15:00', 'Set up chairs, signs from the street', 'Ravi, Meera'],
        ['16:00', 'Test sound and slides, with the speaker', 'Imran'],
        ['17:30', 'Doors open, tea', 'Meera at the desk'],
        ['18:05', 'Welcome, 2 minutes', 'Sunita'],
        ['18:10', 'Talk, 25 minutes', 'Speaker'],
        ['18:35', 'Questions, 15 minutes', 'Sunita'],
        ['18:50', 'Try out the pump, four stations', 'All'],
        ['19:30', 'Food', 'Caterer'],
        ['21:00', 'Last guests, count keys', 'Ravi']
      ),
      p('Start five minutes late, but not twenty. Otherwise you punish those who were on time, and next year they will not be either.'),
      sheet(
        'event-day-sheet',
        'Event day sheet with time, what happens, who is responsible, what is needed, phone number and what we do if it goes wrong',
        'A blank plan made for this article. Everybody who helps gets a copy, on paper, because phones run out of battery.'
      ),
      h2('What does it cost?'),
      p('Make a list with three columns: planned, agreed, paid. Imagined, for 80 guests: hall ₹25,000, food 80 × ₹450 = ₹36,000, sound and screen ₹12,000, printing ₹6,000, speaker’s travel ₹8,000, others ₹5,000. Together that is ₹92,000. Add 10 percent for surprises, so about ₹1,01,000, or ₹1,265 for each guest. Is an evening with this person worth that to you? With twenty dealers, yes. With eighty people who only came for dinner, perhaps not.'),
      h2('How many will really come?'),
      p('Fewer than say yes. At free events, a third may stay away. With invited business partners it is usually less. Call the day before: “Are you coming tomorrow? There is parking behind the building.” It reminds people without scolding. Tell the caterer the lower number, and agree on how much can be added at short notice.'),
      h2('What is forgotten most often?'),
      ul(
        'Extension cables, tape, batteries, a second microphone, a clicker.',
        'Water for the speaker.',
        'A way for people in a wheelchair, and a chair for those who cannot stand for long.',
        'Food without meat, without nuts, during a fast.',
        'Consent before you photograph people and publish it.',
        'Where the toilets are.',
        'Someone who knows where the fuse box is.',
        'An emergency exit that is not blocked by your own banner.'
      ),
      h2('What do you do when something goes wrong?'),
      p('Choose one person who has no other task on that day. Whoever welcomes guests cannot also look for a cable. Think of three cases beforehand: the speaker does not come, the power fails, twice as many people come. One sentence each is enough. And tell the guests openly what is happening: “The power is back in ten minutes. The tea is still hot.”'),
      h2('How do you know if it was worth it?'),
      p('Go back to the first sentence. How many ordered a sample? Ask after two weeks and not on the evening itself. Applause and full plates are pleasant. They were not the purpose.'),
      h2('When should you not hold an event?'),
      p('When ten phone calls would achieve the same. When you only want to do it because the competitor did. When there are less than four weeks left and you have no speaker. A lunch with eight important customers costs a tenth, and you will have talked to every one of them.'),
      note('My interest in this', 'I speak at business events, so I gain when events take place. Ask yourself the last question honestly all the same.'),
    ],
    faqs: [
      { q: 'What are the main steps in planning an event?', a: 'Purpose, budget, date and place, then speakers and invitations, then food, technology and permits, then the plan by the minute. On the day, test everything early. Afterwards, thank people, pay and write down what you learned.' },
      { q: 'How early should I start planning a business event?', a: 'About eight weeks before for 50 to 150 guests. If you need a well-known speaker, a popular hall or a date in the wedding season, allow several months. A small lunch can be organised within two weeks.' },
      { q: 'What should be in an event budget?', a: 'Place, food, technology, printing, speakers with travel, staff, permits and insurance, plus about ten percent for surprises. Then divide the total by the expected number of guests. This one figure helps you decide more than the whole table.' },
    ],
    takeaways: ['One sentence: what do guests do afterwards?', 'Plan backwards from the day.', 'Everyone has the plan by the minute on paper.', 'One person only solves problems.', 'Work out the cost for each guest.'],
    cta: CTA_SPEAKING,
  },

  {
    slug: 'brand-audit-2027',
    tag: 'Brand',
    title: { before: 'Brand Audit in 2027: ', em: 'What You Say, What People See, What They Tell Others' },
    plainTitle: 'Brand Audit in 2027: What You Say, What People See, What They Tell Others',
    standfirst:
      'The website says “premium”. The bill is printed in dot matrix. The customer says, “Oh, them? They are cheap and quick.”',
    description:
      'A brand audit you can do yourself in a week: collect everything customers see, ask ten people five questions, compare it with your promise and fix three things.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/brand-audit-sheet.png',
    related: ['brand-guidelines-example-2027', 'brand-positioning-2027', 'brand-equity-2027'],
    tldr:
      'A brand audit compares three things: what you want to stand for, what customers actually see and experience, and what they say about you. A small company can do it in a week. Lay out everything a customer gets from you side by side, go through a purchase yourself, and ask ten customers five questions. Then look for gaps, and fix the three that customers notice most. Often the logo is not among them. It is the email that nobody answers.',
    body: [
      h2('What is a brand audit?'),
      p('A check-up. It does not ask whether the logo is beautiful. It asks whether people get what you promise, and whether they would recognise you. At the end there is not a book but a short list.'),
      h2('How do you do it in a week?'),
      table(
        ['Day', 'What', 'Result'],
        ['1', 'Write down in one sentence what you want to be known for', 'The promise'],
        ['2', 'Collect everything that customers see', 'A table or a wall full of things'],
        ['3', 'Buy something from yourself', 'A list with times'],
        ['4', 'Call five customers', 'Their words'],
        ['5', 'Call five more, two of whom have left', 'Patterns'],
        ['6', 'Read reviews and look at what comes up in a search', 'What strangers find'],
        ['7', 'Compare, choose three things', 'Who, what, by when']
      ),
      h2('What do you collect on day two?'),
      ul(
        'Sign, window, van, uniform, visiting card.',
        'Quotation, bill, reminder, delivery note.',
        'Website, map entry, profiles, the last ten posts.',
        'The automatic replies. Send yourself an email.',
        'The voice on the phone, and the music on hold.',
        'Packaging, instructions, what is in the parcel.'
      ),
      p('Lay it all out on the floor. Three things are visible at once: how many logos you have, which phone number is out of date, and which paper nobody has looked at for years. It is usually the reminder.'),
      h2('What do you ask customers?'),
      ol(
        'How would you describe us to a friend, in one sentence?',
        'What did you expect before you bought from us for the first time? Was it like that?',
        'When did we last annoy you?',
        'If we closed tomorrow, what would you miss?',
        'Whom would you go to instead?'
      ),
      p('Write down their words exactly. If eight of ten say “reliable” and nobody says “innovative”, then you are reliable. That is good news. Put it on the website, and take “innovative” down.'),
      sheet(
        'brand-audit-sheet',
        'Brand audit sheet with each point of contact, what we promise, what people see, what customers say, gap from 0 to 3, and who fixes it',
        'A blank sheet made for this article. Give 3 points only if a customer has mentioned it, and not because it bothers you.'
      ),
      h2('What does the result look like?'),
      p('An imagined company for office furniture. The promise is “We make moving easy”.'),
      table(
        ['Contact', 'What people see', 'Gap'],
        ['Website', 'Four pages about the factory, nothing about moving', '3'],
        ['Quotation', '11 pages, price on page 9', '2'],
        ['Delivery', 'Team cleans up, customers praise it', '0'],
        ['Bill', 'Old logo', '1'],
        ['After delivery', 'Nothing', '2'],
        ['Logo', 'A bit old-fashioned', '0, nobody mentioned it']
      ),
      p('So: the website shows a move from beginning to end. The quotation gets a first page with price and date. Somebody calls after two weeks. The old logo on the bill will be changed when the paper runs out. And the money for a new logo stays in the bank.'),
      h2('How do you choose the three things?'),
      p('By how many customers notice it and how much it contradicts the promise. Not by how much it embarrasses you. Owners suffer from colours. Customers suffer from waiting.'),
      h2('Can you be honest with yourself?'),
      p('Only partly. So let others do some of it. Ask somebody who has never been to you to buy something, and to write down what happens. Ask the newest employee what surprised them. Swap audits with a friend from another trade: you do theirs, they do yours. You will be astonished how clearly you see their mistakes.'),
      h2('How often do you need one?'),
      p('Once a year in a small version, half a day. A large one when something changes: a new product, a new generation, a merger, or customers who are suddenly different ones. Photograph everything, and put the pictures beside last year’s.'),
      h2('When is it the wrong time?'),
      p('When you have only been open for three months, there is not much to check yet. Listen to customers and carry on. When deliveries are late, repair that. When you have already decided on a new logo and only want a reason for it, save yourself the audit. And if you do not know what you want to stand for, begin with your [position](/blog/brand-positioning-2027). Without a promise, there is nothing to compare.'),
      note('My interest in this', 'Distk.in, which I founded, does brand work, and I run brand sessions. A week on your own with this list should come before any of that, and it may show that you do not need us.'),
    ],
    faqs: [
      { q: 'What is included in a brand audit?', a: 'Your promise, everything that customers see and hear, the experience of buying, what customers and former customers say, reviews and search results, and a comparison of these. At the end there are a few decisions with names and dates.' },
      { q: 'How much does a brand audit cost?', a: 'If you do it yourself, about a week of time. Agencies charge very different amounts, depending on how many people they interview. Ask what you will have in your hands at the end. A list of three things to fix is worth more than 80 pages with graphs.' },
      { q: 'What is the difference between a brand audit and rebranding?', a: 'The audit finds out how things are. Rebranding changes the name, the look or the position. Many audits show that no rebranding is needed, but better replies, a clear website and one logo everywhere.' },
    ],
    takeaways: ['Promise, what people see, what they say.', 'Lay everything out side by side.', 'Buy from yourself.', 'Use the customers’ words.', 'Fix three things, and leave the logo in peace.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'linkedin-headline-examples-2027',
    tag: 'Brand',
    title: { before: 'LinkedIn Headline Examples for 2027: ', em: 'Say Whom You Help Before They Scroll' },
    plainTitle: 'LinkedIn Headline Examples for 2027: Say Whom You Help Before They Scroll',
    standfirst:
      '“Visionary | Thought Leader | Dreamer | Coffee Lover.” And what do you do on Tuesdays?',
    description:
      'LinkedIn headline examples for owners, salespeople, consultants, job seekers and students, a simple pattern, words to leave out and a five-minute test.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/headline-tester.png',
    related: ['elevator-pitch-examples-2027', 'unique-selling-proposition-2027', 'tagline-examples-2027'],
    tldr:
      'A good LinkedIn headline says what you do and for whom, in words that this person would type into a search. Put the most important part into the first 40 characters or so, because often only the beginning is shown beside your comments. Then add a result, a place or a speciality. Leave out titles that nobody understands, rows of adjectives and claims that you cannot prove. Write three versions, show them to someone outside your trade, and take the one that they can repeat correctly.',
    body: [
      h2('Where is the headline seen?'),
      p('Not only on your profile. It stands under your name in search results, in invitations, in comments and in messages. In most of these places it is cut off. So the first few words have to be able to stand alone. “I am passionate about helping …” is cut off before anything has been said.'),
      h2('What is the pattern?'),
      table(
        ['Part', 'Example (imagined)'],
        ['What you do', '“Repairs industrial pumps”'],
        ['For whom or where', '“for dairies in Gujarat”'],
        ['Something concrete', '“on site within 24 hours”']
      ),
      p('Together: “Repairs industrial pumps for dairies in Gujarat. On site within 24 hours.” Nobody has to think. And someone who runs a dairy remembers it.'),
      h2('Which examples can you follow?'),
      p('All imagined. Only write what is true for you.'),
      table(
        ['Who', 'Headline'],
        ['Owner of a factory', '“Makes corrugated boxes for food exporters. From 500 pieces. Pune”'],
        ['Accountant', '“Accounts and GST for restaurants with one to five kitchens”'],
        ['Salesperson', '“Lab equipment for schools in Kerala. I also tell you what you do not need”'],
        ['HR manager', '“Hiring technicians for cold storage. Jobs in Nashik and Indore”'],
        ['Architect', '“Small houses on small plots. 40 to 120 square metres”'],
        ['Consultant', '“Helps family businesses to hand over the keys without a quarrel”'],
        ['Teacher who is changing jobs', '“Physics teacher, 9 years. Now writing training material for technicians”'],
        ['Looking for work', '“Warehouse planner, 6 years in pharma. Looking for a new role in Hyderabad from March”'],
        ['Student', '“Mechanical engineering, final year. Built a seed drill that is in use on two farms”'],
        ['Founder just starting', '“Building a repair service for school buses. Talking to transport managers right now”']
      ),
      p('The job title alone, such as “Manager at ABC Ltd”, says nothing about any of this. If your title matters, put it second.'),
      h2('Which words can go?'),
      table(
        ['Word', 'Instead'],
        ['Passionate about', 'Say what you do'],
        ['Expert, guru, ninja', 'Say how long, or with what'],
        ['Results-driven', 'Name one result that you can prove'],
        ['Helping businesses grow', 'Which ones, and with what?'],
        ['Serial entrepreneur', 'What are you running now?'],
        ['CEO of a company with one person', 'Say what the company does']
      ),
      sheet(
        'headline-tester',
        'Headline tester with three versions, what is seen in the first 40 characters, what a stranger thinks I do, true and provable, and searched words',
        'A blank tester made for this article. The row “What does a stranger think I do?” is the test.'
      ),
      h2('How do you test it in five minutes?'),
      ol(
        'Write three versions.',
        'Cover everything after about 40 characters. Is it still clear?',
        'Show them to somebody outside your trade for three seconds. Ask, “What do I do?”',
        'Ask yourself: which words would a customer type in to find me? Are they there?',
        'Read it aloud as an introduction: “Hello, I repair pumps for dairies.” Would you say it like that?',
        'Can you prove every word?'
      ),
      p('The number of characters allowed changes from time to time, and how much is shown depends on the device. Look at your profile on your phone once it is saved.'),
      h2('Should you write “open to work”?'),
      p('If you are looking and may say so, yes, but with what you can do in front of it. “Looking for new challenges” does not help anybody to help you. Role, experience, place, from when. If your present employer is not supposed to know, leave it out, and be careful with the settings, because no setting is a guarantee.'),
      h2('What about emojis and lines?'),
      p('One separator, such as a full stop or a vertical line, is enough. Decorative letters from generators look like bold type, but screen readers often cannot read them properly, and search may not recognise them. An emoji does not harm if it fits your trade. Five of them look like a market stall.'),
      h2('Should AI write it for you?'),
      p('Let it make ten suggestions, and give it facts: what, for whom, where, since when. Without facts, you will get “Empowering businesses through innovative solutions”. Cross out everything that anyone else could write. What is left is usually half a line, and that is the good half.'),
      h2('What comes after the headline?'),
      p('A clear photograph, and a first paragraph that continues what the headline promises. Then a sign of life: a comment that helps someone, twice a week. A perfect headline on a silent profile is a sign on a closed shop. And if your customers are not on LinkedIn at all, fix the [sentence that you say](/blog/elevator-pitch-examples-2027) when someone asks what you do. It needs no profile.'),
    ],
    faqs: [
      { q: 'What is a good headline for LinkedIn?', a: 'One that says what you do and for whom, in ordinary words, with the most important thing at the beginning. For example: “Accounts and GST for restaurants with one to five kitchens”. If a stranger can repeat it after three seconds, it is good.' },
      { q: 'How long can a LinkedIn headline be?', a: 'At the time of writing, up to about 220 characters, but this can change. More important is what is seen: in comments and search results, often only the beginning. So write the first 40 characters as if nothing came after them.' },
      { q: 'What should a student write as a LinkedIn headline?', a: 'Subject, year and one thing that you have made or done. “Mechanical engineering, final year. Built a seed drill that is in use on two farms” is better than “Aspiring engineer”. A small true project beats every adjective.' },
    ],
    takeaways: ['What, for whom, something concrete.', 'The first 40 characters have to be enough.', 'Use words that customers search for.', 'Only write what you can prove.', 'Test it on a stranger for three seconds.'],
    cta: CTA_TRAINING,
  },
];
