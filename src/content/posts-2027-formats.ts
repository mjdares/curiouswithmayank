import type { Post } from './posts';
import { CTA_SALES, h2, note, ol, p, sheet, table, ul } from './posts-2027';
import { CTA_SPEAKING, CTA_TRAINING } from './posts-2027-working';

/**
 * Formats and methods for the shop floor, the store and the office. Same rules
 * as posts-2027.ts: one page per question, nothing invented, every example
 * company labelled as imagined.
 */

const PUBLISHED = { date: '27 December 2026', isoDate: '2026-12-27' };

export const posts2027Formats: Post[] = [
  {
    slug: 'cost-sheet-format-2027',
    tag: 'Growth',
    title: { before: 'Cost Sheet Format for 2027: ', em: 'From Steel to Selling Price, Step by Step' },
    plainTitle: 'Cost Sheet Format for 2027: From Steel to Selling Price, Step by Step',
    standfirst:
      'You know what the steel costs. Do you know what the lunch box costs, with the power, the supervisor, the office and the van in it?',
    description:
      'A cost sheet format with a worked example for 500 pieces: prime cost, works cost, cost of production, cost of sales and profit, and how to share overheads.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/cost-sheet-blank.png',
    related: ['how-to-price-a-product-2027', 'how-to-calculate-profit-margin-2027', 'marginal-costing-2027'],
    tldr:
      'A cost sheet lists all costs of a product or order, step by step. Direct material, labour and direct expenses give the prime cost. Add factory overheads for the works cost, office overheads for the cost of production, and selling and delivery for the cost of sales. Add profit, and you have the selling price. Divide each line by the number of pieces. The hardest part is sharing the overheads fairly, so choose one clear basis, such as machine hours.',
    body: [
      h2('What is the format of a cost sheet?'),
      p('An imagined maker of steel lunch boxes, with an order for 500 pieces.'),
      table(
        ['Line', 'Total', 'Each'],
        ['Direct material used', '₹75,000', '₹150'],
        ['Direct labour', '₹25,000', '₹50'],
        ['Direct expenses (hire of a die)', '₹5,000', '₹10'],
        ['Prime cost', '₹1,05,000', '₹210'],
        ['Factory overheads', '₹20,000', '₹40'],
        ['Works cost', '₹1,25,000', '₹250'],
        ['Office overheads', '₹10,000', '₹20'],
        ['Cost of production', '₹1,35,000', '₹270'],
        ['Selling and delivery', '₹15,000', '₹30'],
        ['Cost of sales', '₹1,50,000', '₹300'],
        ['Profit', '₹50,000', '₹100'],
        ['Sales', '₹2,00,000', '₹400']
      ),
      p('Without the overheads, the box seems to cost ₹210. With them, it costs ₹300. A price of ₹280 would look like a good profit and be a loss.'),
      h2('How do you work out the material used?'),
      p('Not everything you bought was used. Take the stock at the start, add purchases, and take away the stock at the end. In the example: 10,000 + 80,000 − 15,000 = ₹75,000. Include carriage to your gate. Deduct what you receive for scrap.'),
      h2('What belongs in which line?'),
      table(
        ['Line', 'Typical costs'],
        ['Direct labour', 'People who work on this product'],
        ['Factory overheads', 'Power, supervisor, factory rent, repairs, machine wear'],
        ['Office overheads', 'Office salaries, accountant, telephone, software'],
        ['Selling and delivery', 'Commission, samples, packing for transport, freight'],
        ['Usually not in the cost sheet', 'Income tax, fines, interest, private spending']
      ),
      h2('How do you share the overheads?'),
      p('The electricity bill does not say which box it was for. So choose something that drives the cost. In the imagined factory, overheads are ₹2,00,000 a month and the machines run for 400 hours. That is ₹500 an hour. This order needs 40 hours, so it carries ₹20,000.'),
      ul(
        'Machine hours suit work that is done mainly by machines.',
        'Labour hours suit work that is done by hand.',
        'A percentage of material is easy, and unfair to products with expensive material.'
      ),
      p('Choose one basis, write it down and stay with it for a year. A rough basis that never changes teaches you more than a perfect one that changes every month.'),
      sheet(
        'cost-sheet-blank',
        'Blank cost sheet with material, labour, prime cost, factory, office and selling overheads, profit, sales, total and cost for each piece',
        'A blank sheet made for this article. Fill in the estimate before the order, and the last column after it.'
      ),
      h2('What if you do not sell everything?'),
      p('If only 400 of the 500 boxes are sold, the other 100 remain in the store at the cost of production: 100 × ₹270 = ₹27,000. Take this away before you add the cost of selling. Otherwise the 400 boxes look too expensive, and next month looks wonderful for no reason.'),
      h2('How do you use a cost sheet?'),
      ol(
        'Fill in the estimate before you quote.',
        'Fill in the actual figures when the order is finished.',
        'Look for the one line with the largest difference.',
        'Ask why, on the shop floor and not in the office.',
        'Correct the next estimate.'
      ),
      p('The comparison is the real value. An estimate that nobody checks only repeats its mistakes neatly.'),
      h2('Which mistakes are common?'),
      ul(
        'The owner’s own work is missing. Put in what you would have to pay someone.',
        'Rejected pieces are missing. If 10 of 510 fail, 500 have to carry them.',
        'The machine is “paid for”, so it costs nothing. One day you will need another.',
        'GST that you can claim back is counted as a cost.',
        'The sheet dates from last year, and the steel does not.'
      ),
      h2('When do you not need one?'),
      p('For a one-off job for a friend. For a trader who buys and sells the same thing, a simple [margin calculation](/blog/how-to-calculate-profit-margin-2027) does the job. And a cost sheet does not tell you what customers will pay. It tells you where you should stop. The article on [pricing](/blog/how-to-price-a-product-2027) deals with the rest.'),
      note('Before you rely on it', 'For tax, stock valuation or a tender, ask your accountant which costs may be included. The rules there can differ from what helps you to decide.'),
    ],
    faqs: [
      { q: 'What is prime cost in a cost sheet?', a: 'The sum of direct material, direct labour and direct expenses. It is everything that you can trace to the product without having to share it out. In the example it is ₹1,05,000 for 500 boxes, or ₹210 each.' },
      { q: 'What is the difference between a cost sheet and a profit and loss account?', a: 'A cost sheet looks at one product or order and is made for decisions inside the company. A profit and loss account looks at the whole business over a period and follows accounting rules. The totals can differ, for instance because of interest and tax.' },
      { q: 'How often should a cost sheet be updated?', a: 'When the price of an important material changes, when wages change, and at least once every three months. Check the overhead rate once a year. Old cost sheets are the most common reason for orders that keep everyone busy and earn nothing.' },
    ],
    takeaways: ['Go from prime cost to cost of sales, step by step.', 'Choose one basis for overheads and keep it.', 'Material used is not material bought.', 'Compare the estimate with the result.', 'Count your own work.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'purchase-order-format-2027',
    tag: 'Growth',
    title: { before: 'Purchase Order Format for 2027: ', em: 'Twelve Lines That Prevent an Argument' },
    plainTitle: 'Purchase Order Format for 2027: Twelve Lines That Prevent an Argument',
    standfirst:
      '“But I told him on the phone, the thick ones.” The supplier remembers the call as well. In his version, they were thin.',
    description:
      'A purchase order format with twelve fields, a filled example, a simple approval rule, how to match order, delivery and bill, and when a message is enough.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/purchase-order-blank.png',
    related: ['vendor-evaluation-form-2027', 'reorder-level-formula-2027', 'stock-register-format-2027'],
    tldr:
      'A purchase order says in writing what you are buying, how much, at what price, by when and on what terms. Twelve fields are enough: number, date, your details, supplier, item with specification, quantity, unit price, tax, delivery date and place, payment terms, what happens with faults, and who approved it. Send it before the work begins and ask for a confirmation. When the bill arrives, compare it with the order and the delivery before you pay.',
    body: [
      h2('What is the format of a purchase order?'),
      table(
        ['Field', 'What to write'],
        ['1. Order number', 'Running number, used once'],
        ['2. Date', 'Date of the order'],
        ['3. Buyer', 'Name, address, GSTIN if registered, contact'],
        ['4. Supplier', 'Name, address, contact'],
        ['5. Item', 'Exact specification, size, colour, grade'],
        ['6. Quantity', 'With the unit: pieces, kilograms, boxes of 12'],
        ['7. Price', 'For each unit, and the total'],
        ['8. Tax and freight', 'Included or extra, and who pays'],
        ['9. Delivery', 'Date, place, and hours when someone is there'],
        ['10. Payment', 'Days, and counted from when'],
        ['11. If something is wrong', 'How long you have to report it, and what follows'],
        ['12. Approved by', 'Name and signature']
      ),
      p('The fifth line causes most quarrels. “Box, brown” is not a specification. “Box, 5-ply, 300 × 200 × 150 mm inside, plain, like the sample of 3 May” is one.'),
      h2('What does a filled example look like?'),
      note(
        'Imagined order',
        'PO 2027/014, 11 January 2027. To: Lakshmi Packaging. 500 boxes, 5-ply, 300 × 200 × 150 mm inside, like sample B, at ₹18: ₹9,000. 20 rolls of tape, 48 mm, transparent, at ₹60: ₹1,200. Total ₹10,200 plus GST, freight included. Delivery by 20 January to Gate 2, from 9 to 5, not on Sunday. Payment 30 days after delivery of the full quantity. We report visible faults within 3 working days, and you replace them within 5. Please put the order number on the bill. Approved: N. Kulkarni.'
      ),
      sheet(
        'purchase-order-blank',
        'Blank purchase order with order number, date, buyer, supplier, items, quantity, price, delivery, payment, faults and approval',
        'A blank order made for this article. Make the box for the specification larger than you think you need.'
      ),
      h2('Who may order what?'),
      p('Write one rule and hang it up. An imagined example:'),
      table(
        ['Amount', 'Who decides'],
        ['Up to ₹2,000', 'Anyone, from petty cash, with a receipt'],
        ['Up to ₹25,000', 'Head of the department'],
        ['Above that', 'The owner, with two quotations'],
        ['New supplier, any amount', 'Second person checks the bank details by phone']
      ),
      p('The last line protects you from a common fraud. Someone sends a bill or a “change of bank account” in the name of a supplier. Call the number you already have, and not the one in the message.'),
      h2('How do you check the bill?'),
      p('Put three papers side by side: the order, the note of what arrived, and the bill. Is the quantity the same on all three? Is the price the one you ordered at? If yes, pay on time. If not, do not pay a part and hope. Call, agree, and ask for a corrected document.'),
      p('The person who orders should not be the only one who confirms that the goods arrived. In a small company, two people are enough to do this.'),
      h2('Is a purchase order binding?'),
      p('In general, an order that the supplier accepts can form a contract. How exactly depends on the law, the wording and what happened between you. So ask for a written “accepted”. For large sums, moulds, exclusive goods or suppliers abroad, let a lawyer look at the terms.'),
      h2('How do you number and store them?'),
      p('Year and running number are enough. Keep the order, the delivery note and the bill together under that number. Do not delete a cancelled order. Mark it as cancelled, so that nobody looks for number 15 in March.'),
      h2('When is a message enough?'),
      p('For milk, tea and small things from a shop where you pay at once. For regular goods at a fixed price, make one agreement for the year, and send only date and quantity after that. Do not introduce orders for everything on the same day. Begin with your five largest suppliers.'),
    ],
    faqs: [
      { q: 'What is the difference between a purchase order and an invoice?', a: 'The buyer sends the purchase order before delivery: this is what we want. The supplier sends the invoice afterwards: this is what you owe. If both carry the same order number, they can be compared in a minute.' },
      { q: 'Can I send a purchase order by email or WhatsApp?', a: 'Yes, that is common. Send it as a file and not as a chat message, ask for a written confirmation, and store both under the order number. A voice message is not a good order. Nobody can find the size in it three weeks later.' },
      { q: 'Does a small business need purchase orders?', a: 'As soon as more than one person buys, or a mistake would hurt. If you order boxes for ₹10,000 by phone and they are 2 cm too small, you have paid for the format many times over.' },
    ],
    takeaways: ['Write the specification so that a stranger could deliver.', 'Say when, where, and when somebody is there.', 'Ask for a written confirmation.', 'Compare the order, delivery and bill.', 'Check new bank details by phone.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'inventory-turnover-ratio-2027',
    tag: 'Growth',
    title: { before: 'Inventory Turnover Ratio in 2027: ', em: 'How Long Your Money Sits on the Shelf' },
    plainTitle: 'Inventory Turnover Ratio in 2027: How Long Your Money Sits on the Shelf',
    standfirst:
      'A turnover of 6 sounds healthy. It is the average of something that sells every month and something that was already here when the shop was painted.',
    description:
      'Inventory turnover ratio explained: the formula, an example in rupees, how to turn it into days, why one average misleads you, and how to improve it safely.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/turnover-sheet.png',
    related: ['abc-analysis-of-inventory-2027', 'dead-stock-2027', 'stock-register-format-2027'],
    tldr:
      'The inventory turnover ratio shows how many times a year you sell and replace your stock. Divide the cost of goods sold by the average inventory. With ₹60 lakh and ₹10 lakh, the ratio is 6, so goods stay for about 61 days. Use cost in both figures and not the selling price. Then work it out for each product group, because one average hides the slow goods. A very high figure is not always good. You may be running out.',
    body: [
      h2('What is the formula?'),
      p('Inventory turnover ratio = cost of goods sold ÷ average inventory. For the average, add the stock at the start and at the end, and divide by two.'),
      h2('What does an example look like?'),
      p('An imagined shop for kitchen goods, one year.'),
      table(
        ['', 'Amount'],
        ['Cost of goods sold', '₹60,00,000'],
        ['Stock at the start', '₹9,00,000'],
        ['Stock at the end', '₹11,00,000'],
        ['Average stock', '₹10,00,000'],
        ['Turnover', '60 ÷ 10 = 6 times'],
        ['Days on the shelf', '365 ÷ 6 = about 61']
      ),
      p('Days are easier to imagine than times. “Our money lies here for two months” is a sentence that everybody understands.'),
      h2('Why does one figure mislead you?'),
      p('Because it is an average. Here is the same shop by group.'),
      table(
        ['Group', 'Cost of goods sold', 'Average stock', 'Times', 'Days'],
        ['Daily goods', '₹36,00,000', '₹3,00,000', '12', '30'],
        ['Appliances', '₹18,00,000', '₹3,00,000', '6', '61'],
        ['Special dinner sets', '₹6,00,000', '₹4,00,000', '1.5', '243'],
        ['Total', '₹60,00,000', '₹10,00,000', '6', '61']
      ),
      p('The dinner sets bring a tenth of the business and hold 40 percent of the money. The total of 6 gave no hint of it. If the shop halves that group’s stock to ₹2 lakh and sells just as much, the average falls to ₹8 lakh, the ratio rises to 7.5, and ₹2 lakh are back in the bank.'),
      sheet(
        'turnover-sheet',
        'Inventory turnover sheet with product group, cost of goods sold, average stock, times, days, margin and what we will do',
        'A blank sheet made for this article. The column for the margin protects you from throwing out goods that are slow but earn well.'
      ),
      h2('What is a good ratio?'),
      p('It depends on the trade. Milk has to turn within days. Spare parts for old machines may lie for a year, and customers are grateful for it. Do not chase a figure from the internet. Compare yourself with last year, and one group with another.'),
      p('Look at the margin as well. Goods that turn twice a year and earn 60 percent may be better for you than goods that turn ten times and earn 4.'),
      h2('How do you improve it?'),
      ol(
        'Order less, more often, where the supplier and freight allow it.',
        'Set a [reorder level](/blog/reorder-level-formula-2027) for the goods that sell steadily.',
        'Remove varieties that nobody asks for. Three sizes instead of seven.',
        'Sell old goods before they become [dead stock](/blog/dead-stock-2027).',
        'Take slow goods on order only, or on commission.',
        'Ask before each large discount from a supplier: how many months is this for?'
      ),
      h2('When is a high ratio a warning?'),
      p('When customers often hear “Sorry, tomorrow”. Then you do not turn quickly. You are empty. So watch a second figure: how many times this week did we have to say no? If the ratio rises and the number of refusals does too, you have saved in the wrong place.'),
      h2('Which mistakes are common?'),
      ul(
        'Sales are used instead of cost. That makes the ratio too high by your whole margin.',
        'The stock is only counted on 31 March, when it is at its lowest. Use twelve month-ends if you can.',
        'The stock list includes goods that no longer exist. Count first.',
        'A seasonal business compares May with November.'
      ),
      h2('When can you ignore it?'),
      p('If you make everything to order, look at [lead time](/blog/lead-time-vs-cycle-time-2027) instead. If you have only been open for four months, the figure says little. And if you offer services with a box of screws in the van, count the screws and forget the ratio.'),
    ],
    faqs: [
      { q: 'How do you convert inventory turnover into days?', a: 'Divide 365 by the ratio. A ratio of 6 means about 61 days, 12 means about 30, and 1.5 means about 243. If you calculated the ratio for a single quarter, divide the days of that quarter by it.' },
      { q: 'Should I use sales or cost of goods sold?', a: 'Cost of goods sold, because stock is also valued at cost. If you use sales, the ratio rises whenever you raise prices, although nothing leaves the shelf faster. If you only have sales figures, say so beside the number and do not mix the two.' },
      { q: 'Is a high inventory turnover ratio always good?', a: 'No. It can mean that goods sell quickly. It can also mean that shelves are empty and customers leave. Look at missed sales as well, and at whether small, frequent orders cost you more in freight than you gain.' },
    ],
    takeaways: ['Cost of goods sold ÷ average stock.', 'Turn it into days.', 'Calculate it for each group.', 'Look at the margin beside it.', 'Count how often you had to say no.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'petty-cash-book-format-2027',
    tag: 'Growth',
    title: { before: 'Petty Cash Book Format for 2027: ', em: 'Small Money, No Mystery' },
    plainTitle: 'Petty Cash Book Format for 2027: Small Money, No Mystery',
    standfirst:
      'There is ₹340 too little in the tin. Everyone remembers the tea. Nobody remembers the auto.',
    description:
      'A petty cash book format with a filled example, how the fixed float works, six simple rules, how to count and close the month, and what to do if it is short.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/petty-cash-sheet.png',
    related: ['cash-flow-forecast-2027', 'purchase-order-format-2027'],
    tldr:
      'A petty cash book records small cash payments: date, voucher number, what it was for, who received it, amount out and balance. The easiest system is a fixed float. Put ₹5,000 in the tin. When it runs low, refill exactly what the vouchers show, so that it holds ₹5,000 again. At any moment, cash plus vouchers must equal the float. One person keeps the tin, and another one counts it from time to time.',
    body: [
      h2('What is the format of a petty cash book?'),
      p('An imagined office with a float of ₹5,000.'),
      table(
        ['Date', 'No.', 'For what', 'Out', 'Balance'],
        ['1 Feb', '', 'Float', '', '5,000'],
        ['2 Feb', '41', 'Tea and milk', '320', '4,680'],
        ['4 Feb', '42', 'Courier to Pune', '450', '4,230'],
        ['5 Feb', '43', 'Auto to the bank', '180', '4,050'],
        ['9 Feb', '44', 'Paper, two pens', '610', '3,440'],
        ['11 Feb', '45', 'Lock repair', '350', '3,090'],
        ['12 Feb', '', 'Refill', '', '5,000']
      ),
      p('The five vouchers add up to ₹1,910, and that is the amount refilled. If you want to know what you spend it on, add columns for types: tea, travel, post, repairs, others. Five are enough.'),
      h2('How does the fixed float work?'),
      p('It is called the imprest system. The rule fits on the lid of the tin: cash + vouchers = ₹5,000. Always. If there is ₹3,090 in cash and vouchers for ₹1,910, everything is right. You can check it in two minutes without opening the book.'),
      h2('How large should the float be?'),
      p('Enough for about two weeks. Add up what you spent in the last two months, take the average for two weeks, and round up a little. If you refill it every three days, it is too small. If ₹4,000 always lies there untouched, it is too large, and a temptation.'),
      sheet(
        'petty-cash-sheet',
        'Petty cash sheet with date, voucher number, purpose, paid to, type, amount out, balance, and a line for the count and two signatures',
        'A blank sheet made for this article. The two signatures at the bottom protect the person who keeps the tin.'
      ),
      h2('Which rules do you need?'),
      ol(
        'One person has the key, and one deputy.',
        'No money without a voucher, not even for the owner.',
        'Attach the receipt. If there is none, write what, where and who, and have it signed.',
        'A limit for each payment, for example ₹1,000. Anything above goes through the bank.',
        'No loans to staff, and no private purchases “until tomorrow”.',
        'Money from customers never goes into this tin.'
      ),
      p('The second rule stands or falls with the owner. If you take ₹500 on your way out and say, “I will tell you later”, the system ended today.'),
      h2('How do you close the month?'),
      p('Count the cash with a second person. Compare it with the book. Refill, so that the expenses fall in the right month. Hand the vouchers to whoever does the accounts. This takes ten minutes if it is done each month, and a whole Saturday if it is done in March.'),
      h2('What if money is missing?'),
      p('First look for the usual reasons: a voucher not written, two numbers swapped, wrong change. If the difference is 9, 90 or 900, swapped digits are a good guess. Write the difference into the book openly, with the date. If it is small and rare, that is life. If it happens every month, change the procedure before you suspect a person: smaller float, more frequent counts, fewer hands.'),
      h2('Do you still need cash at all?'),
      p('Often less than you think. Many small payments can be made by UPI or card from a business account, and then the bank writes the book for you. Keep a private phone out of it, though. If people pay from their own accounts and are paid back, use the same voucher. Tax rules may limit cash payments and require certain documents, so ask your accountant for the current limits.'),
      h2('When is it too much?'),
      p('If you pay for four things a month in cash, an envelope with receipts and a list on the front is a petty cash book. If you handle large amounts in cash every day, petty cash is not enough. You need a proper cash book and advice.'),
    ],
    faqs: [
      { q: 'What is the imprest system of petty cash?', a: 'A fixed amount is placed in the tin. When it runs low, exactly the amount spent is refilled against the vouchers. So cash and vouchers together always equal the fixed amount, and anyone can check it quickly.' },
      { q: 'What should a petty cash voucher contain?', a: 'A number, the date, what was bought, the amount, who received the money and who approved it. Attach the shop’s receipt. For an auto or a tip without a receipt, a short signed note is better than nothing.' },
      { q: 'Can I keep the petty cash book in Excel?', a: 'Yes. Use one line for each payment and a formula for the balance. Print it at the end of the month or lock the file, and keep the paper vouchers. A list in which anyone can change last week’s figures is not a record.' },
    ],
    takeaways: ['Cash plus vouchers equals the float.', 'No voucher, no money. For the owner too.', 'Set a limit for each payment.', 'Two people count.', 'Write down differences openly.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'unit-economics-2027',
    tag: 'Growth',
    title: { before: 'Unit Economics in 2027: ', em: 'Does One More Customer Make You Richer?' },
    plainTitle: 'Unit Economics in 2027: Does One More Customer Make You Richer?',
    standfirst:
      '“We lose a little on each order, but we make up for it in volume.” It is an old joke. It is also a business plan, more often than you would like.',
    description:
      'Unit economics explained with one order in rupees: contribution, what a new customer costs, when they pay back, how many you need, and what to repair first.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/unit-economics-sheet.png',
    related: ['break-even-point-formula-2027', 'customer-retention-strategies-2027', 'payback-period-formula-2027'],
    tldr:
      'Unit economics asks whether you earn money on one order or one customer before rent and salaries. Take the price and subtract every cost that comes with the order: goods, packing, delivery, payment fee and returns. The rest is the contribution. Then compare it with what it costs to win a customer. If a customer costs ₹500 and brings ₹340 for each order, you need a second order. Repair this sum before you spend more on advertising.',
    body: [
      h2('What is a unit?'),
      p('The thing you sell again and again: an order, a customer, a room for a night, a trip, a month of service. Choose the one in which you think. If customers buy once, take the order. If they come back, take the customer.'),
      h2('What does one order bring?'),
      p('An imagined online shop for spices, average order.'),
      table(
        ['', 'Amount'],
        ['Price without GST', '₹1,200'],
        ['Goods', '− ₹600'],
        ['Box and packing', '− ₹60'],
        ['Delivery', '− ₹110'],
        ['Payment fee', '− ₹25'],
        ['Returns and damage, spread over all orders', '− ₹65'],
        ['Contribution', '₹340']
      ),
      p('The line that is usually missing is the last but one. Add up what all returns cost in a month, and divide by all orders. Only then is it an honest number.'),
      h2('What does a new customer cost?'),
      p('Add everything you spent in a month on winning customers: advertising, discount for the first order, commission, the person who does it. Divide by the number of new customers. Suppose it is ₹500 here.'),
      table(
        ['After', 'Contribution so far', 'Minus ₹500'],
        ['1 order', '₹340', '− ₹160'],
        ['2 orders', '₹680', '+ ₹180'],
        ['3 orders', '₹1,020', '+ ₹520']
      ),
      p('So everything depends on the second order. If most people buy only once, the shop loses ₹160 for each new customer, and a successful campaign makes it poorer faster.'),
      h2('How many customers do you need?'),
      p('Rent, salaries and software are ₹2,60,000 a month. If an average customer orders three times and leaves ₹520, you need 2,60,000 ÷ 520 = 500 new customers a month to cover them. That is a figure you can talk about: can we find 500 people a month? If not, the sum has to change, and not the poster.'),
      p('Remember that the three orders do not come on the same day. You pay the ₹500 now. That gap needs cash, so put it into your [cash flow forecast](/blog/cash-flow-forecast-2027).'),
      sheet(
        'unit-economics-sheet',
        'Unit economics sheet with price, five costs of an order, contribution, cost of a new customer and result after one, two and three orders',
        'A blank sheet made for this article. Fill it in with last month’s figures and not with next year’s hopes.'
      ),
      h2('What should you repair first?'),
      ol(
        'Orders that are too small. Delivery costs the same for ₹300 as for ₹1,200.',
        'Returns. Find the reason. It is often a photograph or a size.',
        'The second order. A message after three weeks is cheaper than a new customer.',
        'The price. If contribution is ₹340, ₹40 more is almost 12 percent more contribution, as long as people still buy.',
        'Advertising that brings people who never return.'
      ),
      p('Buying cheaper goods is not on the list. It is the first idea people have, and customers often notice it first.'),
      h2('How do you calculate it for services?'),
      p('In the same way. The largest cost is time. An imagined repair visit brings ₹900. The technician needs two hours including the journey at ₹200 an hour, plus ₹80 for fuel and ₹120 for small parts. That leaves ₹300. If the technician has to come a second time without charge, that costs another ₹480, and the job has lost ₹180. That is why the first visit matters so much.'),
      h2('Which mistakes make it look better than it is?'),
      ul(
        'GST is counted as income.',
        'Your own hours are free.',
        'Customers who would have come anyway are counted as won by advertising.',
        'The best month is used as an average.',
        'You assume that people will order for five years, and you have been open for eight months.'
      ),
      h2('When is it the wrong tool?'),
      p('For a few large projects a year, make a calculation for each project. In the first weeks of a new idea, the figures are too small to say much. And good unit economics do not prove that enough people want it. They only say that growth will help you, if it comes. For the whole company, use the [break even point](/blog/break-even-point-formula-2027).'),
    ],
    faqs: [
      { q: 'What is unit economics in simple words?', a: 'It is the profit or loss on one unit, such as an order or a customer, before the fixed costs of the company. If it is negative, each additional sale makes things worse. If it is positive, enough sales can cover the rent and leave a profit.' },
      { q: 'What is a good ratio of customer value to acquisition cost?', a: 'You will often hear 3 to 1. It is a rule of thumb from subscription businesses and not a law. For a small company, it is more useful to know after how many orders and weeks you have your money back, because you have to pay for that time.' },
      { q: 'What is the difference between contribution and profit?', a: 'Contribution is what is left of a sale after the costs that come with it. Rent, salaries and other fixed costs still have to be paid from it. What remains after that is profit, before tax and interest.' },
    ],
    takeaways: ['Choose the unit you sell again and again.', 'Subtract all costs, including returns.', 'Compare it with the cost of a new customer.', 'Know after which order you are ahead.', 'Repair the sum before you advertise.'],
    cta: CTA_TRAINING,
  },

  {
    slug: '5s-in-workplace-2027',
    tag: 'Automation',
    title: { before: '5S in the Workplace in 2027: ', em: 'One Table First, Not the Whole Factory' },
    plainTitle: '5S in the Workplace in 2027: One Table First, Not the Whole Factory',
    standfirst:
      'The posters are up. The lines on the floor are yellow. The 13 mm spanner is where it always is, which is to say, nobody knows.',
    description:
      '5S in the workplace explained with examples for a workshop, an office and a store, a plan for one area in one day, and how to keep it from fading in March.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/5s-check.png',
    related: ['kaizen-examples-2027', 'poka-yoke-examples-2027'],
    tldr:
      '5S is a way of arranging a workplace so that people find things at once and see problems early. The steps are sort, set in order, shine, standardise and sustain. Start with one table or shelf, with the people who work there, and finish it in a day. Remove what is not used, give each thing a place that shows when it is missing, and clean while you check. The fifth step is a five-minute habit, and it decides whether the rest survives.',
    body: [
      h2('What are the five steps?'),
      table(
        ['Step', 'Japanese', 'Question', 'Example'],
        ['Sort', 'Seiri', 'Do we need this here?', 'Four of six hammers leave the bench'],
        ['Set in order', 'Seiton', 'Where does it live?', 'A drawn outline behind each tool'],
        ['Shine', 'Seiso', 'What does the dirt tell us?', 'Oil under the press: a seal leaks'],
        ['Standardise', 'Seiketsu', 'How should it look?', 'A photograph on the wall'],
        ['Sustain', 'Shitsuke', 'Is it still so?', 'Five minutes before going home']
      ),
      p('It is not about looking tidy for visitors. The test is simple. Ask someone from another department to bring you the 13 mm spanner. Count the seconds.'),
      h2('How do you do it in one day?'),
      ol(
        'Choose one small area that annoys people. Take a photograph.',
        'Ask those who work there. If they are not present, do not begin.',
        'Take everything out. Put a red label on what has not been used for three months.',
        'Put the labelled things in a corner with a date. What nobody has collected in 30 days goes.',
        'Put back the things used every hour within reach, daily things one step away, rare things in the store.',
        'Give each thing a place that shows a gap when it is empty.',
        'Clean, and write down everything that is loose, worn or leaking.',
        'Take a second photograph from the same place. It becomes the standard.'
      ),
      p('Before you throw things away, ask who they belong to. Do not put chemicals, batteries and old machine parts in the normal bin.'),
      sheet(
        '5s-check',
        '5S check sheet for one area with five steps, a question for each, a score from 0 to 2, what we saw and what we will change',
        'A blank sheet made for this article. It is for the people who work there, and not for giving marks to others.'
      ),
      h2('What does it look like in an office or a shop?'),
      table(
        ['Place', 'Before', 'After'],
        ['Shared drive', '“Final_new_2_really final”', 'One folder for each customer, date first in the name'],
        ['Counter', 'Pens, keys, old bills', 'Three things, each with its own spot'],
        ['Stockroom', 'Boxes in front of boxes', 'Labels at the front, heavy ones below'],
        ['Reception', 'Forms from 2023', 'One tray, with a card “Order more” near the bottom'],
        ['Kitchen', 'Four open packets of salt', 'One open, one spare']
      ),
      h2('Why does it fade after a few weeks?'),
      p('Because it was a campaign. There was a day with T-shirts, and nobody has five minutes on an ordinary Tuesday. Or because the boss’s own desk was an exception. Or because the places were chosen by somebody who does not work there.'),
      p('What helps: a fixed time each day, a photograph to compare with, and a short walk each week with one question: “What was hard to put back?” If something never lies in its place, the place is wrong, and not the person.'),
      h2('How do you measure whether it helps?'),
      p('Not by points. Measure one thing that hurts: minutes spent looking for tools, wrong parts taken, time to change a machine, near accidents. Write it down for a week before and a week after. In an imagined workshop, six people look for something for ten minutes a day. That is one hour a day, for which nobody ever wrote a bill.'),
      h2('What is 6S?'),
      p('Some companies add safety as a sixth. If your work is dangerous, look at safety first, before the labels: exits, guards, cables, lifting. 5S helps with it, but it does not replace the safety rules for your trade.'),
      h2('When should you leave it?'),
      p('When people are working two shifts to catch up with orders. Wait until next month. When a workshop is moving in six weeks. And when it is meant as a way to check up on people. Then they will hide the hammer, and quite right. Begin with something smaller, such as an idea from the [kaizen examples](/blog/kaizen-examples-2027).'),
    ],
    faqs: [
      { q: 'What does 5S stand for?', a: 'For five Japanese words: seiri, seiton, seiso, seiketsu and shitsuke. In English they are usually called sort, set in order, shine, standardise and sustain. The method became widely known through Japanese manufacturing.' },
      { q: 'How long does it take to introduce 5S?', a: 'One day for a table or a shelf, and a few weeks until the habit holds. Go on to the next area only when the first has stayed in order for a month. A whole factory at once usually produces posters.' },
      { q: 'What is a red tag in 5S?', a: 'A label for things that nobody seems to need here. Write the date and who labelled it. The thing goes to a collecting place. If nobody needs it within an agreed time, for example 30 days, it is sold, moved or thrown away.' },
    ],
    takeaways: ['Start with one table, with the people who use it.', 'Each thing gets a place that shows a gap.', 'Cleaning is checking.', 'Five minutes each day beats one big day.', 'If it never lies there, the place is wrong.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'poka-yoke-examples-2027',
    tag: 'Automation',
    title: { before: 'Poka Yoke Examples for 2027: ', em: 'Make the Mistake Impossible, Not Forbidden' },
    plainTitle: 'Poka Yoke Examples for 2027: Make the Mistake Impossible, Not Forbidden',
    standfirst:
      'There is a sign: “PLEASE CHECK THE SIDE!!!” The three exclamation marks tell you how well the sign works.',
    description:
      'Poka yoke examples from factories, shops, kitchens and offices, three levels of protection, how to find your own in an hour, and what to do before you spend.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/poka-yoke-sheet.png',
    related: ['quality-control-checklist-2027', 'root-cause-analysis-example-2027', 'total-productive-maintenance-2027'],
    tldr:
      'Poka yoke means arranging work so that a mistake cannot happen, or is noticed at once. Good poka yoke examples are simple: a part that fits only one way, a tray with exactly eight screws, a form that cannot be sent without a phone number. Prefer a solution that prevents the mistake to one that warns, and a warning to a sign. Watch where a mistake happens, ask what made it easy, and try something made of cardboard before you buy anything.',
    body: [
      h2('What does poka yoke mean?'),
      p('It is Japanese and means roughly “avoiding mistakes”. The idea is associated with the engineer Shigeo Shingo and with Toyota’s way of working. The thought behind it is friendly: people make mistakes, even careful ones. So change the work and not the person.'),
      h2('Which examples do you know already?'),
      ul(
        'A SIM card has a cut corner, so it goes in only one way.',
        'Many washing machines do not start while the door is open.',
        'A sink has an overflow hole.',
        'Some cash machines return the card before the money, so that you do not forget it.',
        'Your email program asks where the attachment is, if you wrote “attached”.'
      ),
      h2('What does it look like at work?'),
      p('These examples are imagined.'),
      table(
        ['Place', 'Mistake', 'Solution'],
        ['Assembly', 'Bracket fitted the wrong way round', 'One pin moved by 5 mm, so that it fits only one way'],
        ['Assembly', 'A screw is forgotten', 'Tray with eight holes. One left over is one missing'],
        ['Packing', 'Manual is missing', 'The manual lies on top of the empty box and has to be moved'],
        ['Kitchen', 'Nut paste in the wrong dish', 'A red spoon and a red lid, and nothing else is red'],
        ['Shop', 'Wrong size sold', 'Size printed large on the end that faces the customer'],
        ['Office', 'Quotation with an old price', 'The template takes the price from one list'],
        ['Office', 'Order without a phone number', 'The form does not go on without it'],
        ['Store', 'Old goods stay at the back', 'Fill from behind, take from the front'],
        ['Workshop', 'Tool left in the machine', 'The board with outlines has a gap before you start']
      ),
      h2('Which kind is best?'),
      table(
        ['Level', 'What happens', 'How reliable'],
        ['1. Prevent', 'The mistake cannot be made', 'Very'],
        ['2. Detect', 'It is noticed at once, and the work stops', 'Good'],
        ['3. Warn', 'A light, a colour, a sound', 'Until people get used to it'],
        ['4. Ask people to be careful', 'A sign', 'For about a week']
      ),
      p('Try to go one level up. A sign becomes a colour. A colour becomes a shape.'),
      sheet(
        'poka-yoke-sheet',
        'Mistake proofing sheet with the mistake, how often, what made it easy, four levels of solution, the cardboard test and the result',
        'A blank sheet made for this article. The question “What made it easy?” is the important one.'
      ),
      h2('How do you find your own in an hour?'),
      ol(
        'Choose one mistake that comes back. Look at the last ten complaints.',
        'Go to the place. Watch the work five times without saying anything.',
        'Ask, “What makes it easy to get this wrong?” Two parts look the same. The label is behind. The phone rings.',
        'Ask the people who do it for three ideas. They usually have had one for years.',
        'Build the cheapest one from cardboard, tape or paint.',
        'Try it for a week, and try hard to get it wrong.',
        'Then make it properly.'
      ),
      p('The sixth step is fun and matters. If you can get round it easily, someone will do so at half past five.'),
      h2('What can go wrong with it?'),
      ul(
        'It is in the way, and people remove it. Then it was a bad solution. Ask them.',
        'It beeps for everything. After a day, nobody hears it.',
        'It protects against a mistake that happens once in five years, and costs time every hour.',
        'It hides the cause. If parts keep arriving bent, talk to the supplier.'
      ),
      p('Never bypass or change a safety device on a machine by yourself. Changes there need someone who is qualified, and the maker’s instructions.'),
      h2('When does it not help?'),
      p('Where judgement is needed: a diagnosis, a design, a difficult conversation. There, a second pair of eyes is better. When you do not know why the mistake happens, start with the [root cause](/blog/root-cause-analysis-example-2027). And if everything changes each week, the solution will always be for last week’s mistake.'),
    ],
    faqs: [
      { q: 'What is a simple example of poka yoke?', a: 'A tray with exactly as many holes as the product needs screws. If a screw is still there at the end, one is missing in the product. It costs almost nothing, needs no training, and shows the mistake before the product leaves the table.' },
      { q: 'What is the difference between poka yoke and quality control?', a: 'Quality control looks for mistakes that have already been made. Poka yoke makes them impossible or shows them while the work is going on. You still need some checks, but fewer, and you find less to throw away.' },
      { q: 'Does poka yoke work in an office?', a: 'Yes. Required fields, fixed lists instead of free text, templates that take prices from one place and a second approval for new bank details are all examples. Keep them few. A form with thirty required fields teaches people to type “xxx”.' },
    ],
    takeaways: ['Change the work and not the person.', 'Prevent first, detect second, warn third.', 'Ask what made the mistake easy.', 'Test it in cardboard.', 'If people remove it, ask them why.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'lead-time-vs-cycle-time-2027',
    tag: 'Automation',
    title: { before: 'Lead Time vs Cycle Time in 2027: ', em: 'Five Hours of Work, Ten Days of Waiting' },
    plainTitle: 'Lead Time vs Cycle Time in 2027: Five Hours of Work, Ten Days of Waiting',
    standfirst:
      'The tailor needs five hours for a suit. The customer needs it on Friday. Between the two lies a shelf.',
    description:
      'Lead time vs cycle time in plain words: what each one measures, an example hour by hour, how takt time fits in, and how to shorten the wait without overtime.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/lead-time-sheet.png',
    related: ['kaizen-examples-2027', 'customer-journey-map-example-2027'],
    tldr:
      'Lead time is what the customer feels: from the order to the delivery. Cycle time is what the worker feels: how long it takes to do one piece or one step. In most small companies, the work takes hours and the lead time takes days, because the job lies waiting between steps. So working faster hardly helps. Reduce the number of open jobs, find the longest wait and remove it. Then promise a date that you can really keep.',
    body: [
      h2('What is the difference?'),
      table(
        ['', 'Lead time', 'Cycle time'],
        ['Starts', 'When the customer orders', 'When work on a piece or step begins'],
        ['Ends', 'When the customer has it', 'When that piece or step is done'],
        ['Who cares', 'The customer', 'The team'],
        ['Contains', 'Work and waiting', 'Mostly work'],
        ['Example', '10 days', '5 hours']
      ),
      p('Be careful: people use “cycle time” in different ways. In a factory, it is often the time between two finished pieces. In software teams, it often runs from the start of work to the end. Agree on one meaning, and write it beside the number.'),
      h2('What does it look like for one order?'),
      p('An imagined tailor. The suit is ordered on 1 June and collected on 11 June.'),
      table(
        ['Step', 'Work', 'Waiting before it'],
        ['Cutting', '1 hour', '3 days, until the cutter is free'],
        ['Sewing', '3 hours', '2 days, on the shelf'],
        ['Fitting', '30 minutes', '4 days, until the customer comes'],
        ['Finishing and ironing', '30 minutes', '1 day'],
        ['Total', '5 hours', 'About 10 days']
      ),
      p('If the tailor needs a third less time for sewing, the customer saves one hour in ten days and does not notice it. If the fitting is booked on the day of the order, they may save three days. Nobody has to hurry for that.'),
      h2('Why do open jobs make everything slower?'),
      p('There is a simple relation, called Little’s law: average lead time = open jobs ÷ jobs finished in a day. If 60 suits are open and 6 are finished a day, each one takes about 10 days. If only 30 are open, it takes about 5. The team works at the same speed.'),
      p('That is why it feels good to start everything at once, and is slow. An order that has been started is not a promise. It is one more thing on the shelf.'),
      sheet(
        'lead-time-sheet',
        'Lead time sheet with step, start, end, working time, waiting time, reason for waiting and what we change, for one real order',
        'A blank sheet made for this article. Attach it to one real order, and let it travel along.'
      ),
      h2('How do you measure it?'),
      ol(
        'Attach a sheet to ten ordinary orders. Not to the urgent ones.',
        'Everyone writes down when they began and when they finished.',
        'Add up the work and the waiting separately.',
        'Mark the longest wait.',
        'Ask what the job was waiting for: a person, a machine, material, an answer, a signature?'
      ),
      p('Often it is an answer. A question to the customer, sent on Thursday, asked again on Tuesday.'),
      h2('How do you shorten the lead time?'),
      ul(
        'Begin fewer jobs. Start a new one when one is finished.',
        'Ask all questions on the first day, with a list.',
        'Pass on small lots, 5 pieces instead of 50.',
        'Give the narrowest place, usually one machine or one person, only work that is ready to be done.',
        'Train a second person for that place. A [skill matrix](/blog/skill-matrix-2027) shows you who.',
        'Fix dates for things that depend on the customer.'
      ),
      h2('What is takt time?'),
      p('The rhythm that demand asks for. If you work 420 minutes a day and customers need 84 pieces, you have 5 minutes for each. If your cycle time at the narrowest place is 6 minutes, no speech will help. You will fall behind by about 14 pieces a day until you change something.'),
      h2('What do you promise the customer?'),
      p('Not the average. A large part of your orders take longer than that. Look at your last twenty orders, and choose the number of days that 18 of them met. Promise that. Then be a little early. People forgive a long date more easily than a broken one.'),
      h2('When does the difference not matter?'),
      p('If you sell from the shelf, the lead time for the customer is a minute, and your supplier’s lead time matters instead. It belongs in the [reorder level](/blog/reorder-level-formula-2027). With three orders a month, look at each one and leave out averages. And in an emergency, stop measuring and help.'),
    ],
    faqs: [
      { q: 'Is lead time always longer than cycle time?', a: 'For a single order that begins when the customer asks, yes, usually by far. Lead time contains the work and all the waiting. If you find that both are nearly the same, either you have almost no queue, or you started the clock too late.' },
      { q: 'How do you calculate lead time?', a: 'Date of delivery minus date of order, for each order. Count calendar days, because the customer does. For an estimate, divide the number of open jobs by the number you finish in a day. Look at the spread as well as the average.' },
      { q: 'What is the difference between takt time and cycle time?', a: 'Takt time comes from the customers: available time divided by the pieces they need. Cycle time comes from your work: how long you really take for a piece. If the cycle time is longer than the takt time, you will fall behind.' },
    ],
    takeaways: ['Lead time is what the customer feels.', 'Most of it is waiting.', 'Fewer open jobs, faster delivery.', 'Look for the longest wait and not the slowest person.', 'Promise what 18 of 20 orders met.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'skill-matrix-2027',
    tag: 'Growth',
    title: { before: 'Skill Matrix for 2027: ', em: 'Who Can Do It When Ravi Is Away?' },
    plainTitle: 'Skill Matrix for 2027: Who Can Do It When Ravi Is Away?',
    standfirst:
      'Ravi knows how to match the colours. Ravi has a wedding in March, for nine days. You have just found your training plan.',
    description:
      'A skill matrix with a filled example and format: five levels, how to rate fairly, how to spot tasks that depend on one person, and how to plan training from it.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/skill-matrix-sheet.png',
    related: ['training-needs-analysis-2027', 'delegation-of-work-2027'],
    tldr:
      'A skill matrix is a table with people on one side and tasks on the other. Each box shows how well a person can do a task, from 0 for not at all to 4 for able to teach it. Read it by task: if only one person can do something alone, that is your greatest risk. List tasks and not qualities, rate by watching and not by feeling, and use it for training, never for ranking people. Update it every three months.',
    body: [
      h2('What does a skill matrix look like?'),
      p('An imagined print shop with four people.'),
      table(
        ['Task', 'Asha', 'Ravi', 'Imran', 'Leela', 'Can do it alone'],
        ['Cutting', '4', '3', '1', '0', '2'],
        ['Printing', '1', '4', '3', '1', '2'],
        ['Binding', '3', '0', '1', '4', '2'],
        ['Matching colours', '1', '4', '1', '0', '1'],
        ['Quoting', '0', '1', '0', '3', '1']
      ),
      p('Do not add up the columns. The point is not that Ravi has the most points. The point is the last column. Colours depend on Ravi, quotations depend on Leela, and both take holidays.'),
      h2('Which levels should you use?'),
      table(
        ['Level', 'Meaning', 'How you can tell'],
        ['0', 'Has not done it', ''],
        ['1', 'Is learning', 'Somebody stands beside them'],
        ['2', 'Can do it with help', 'Asks now and then'],
        ['3', 'Can do it alone', 'Usual quality in the usual time'],
        ['4', 'Can teach it', 'Has shown it to someone, and they can do it']
      ),
      p('Not everybody has to be a 4. Two or three people at level 3 for each important task is a good aim.'),
      h2('How do you make one?'),
      ol(
        'Write down ten to fifteen tasks. Tasks, such as “Close the till”, and not qualities, such as “teamwork”.',
        'Mark those that would stop the work within a day.',
        'Let each person rate themselves.',
        'Have someone who has seen the work rate them too.',
        'Talk about the boxes that differ. “Show me” settles it better than arguing.',
        'Count for each task how many can do it alone.',
        'Hang it up, if everyone agrees.'
      ),
      p('Careful people rate themselves too low, and confident people too high. That is why the fourth step matters.'),
      sheet(
        'skill-matrix-sheet',
        'Blank skill matrix with tasks, five columns for people, the number who can do it alone, the number needed and the next person to learn',
        'A blank matrix made for this article. The last column, “Who learns it next?”, turns the table into a plan.'
      ),
      h2('How do you get from the table to training?'),
      p('Take the most dangerous line. In the example that is matching colours. Who is nearest, and who wants to? Imran prints already. Then agree: “By the end of February, Imran matches colours alone on simple jobs. Ravi spends two hours on it every Wednesday.” A name, a date and time that has been set aside. Without the third, it stays a wish.'),
      p('Ravi has to gain from it as well. If people fear that they will be less important once others can do it, they will not teach. Say clearly that teaching counts, and mean it when you talk about pay.'),
      h2('How do you use it when planning?'),
      ul(
        'Before you approve leave: does someone at level 3 remain for each important task?',
        'Before you hire: which line is thin? That belongs in the [job description](/blog/how-to-write-a-job-description-2027).',
        'Before you accept a large order: how many can really do it?',
        'When someone gives notice: which lines fall to zero?'
      ),
      h2('What should you not do with it?'),
      p('Do not use it for ranking or for a bonus. On that day, all numbers become 4. Do not write in health, age or private matters. Do not hang it where customers can see it. And remember that some jobs require a licence or a certificate, such as electrical work or driving a forklift. A 3 in the table does not replace it. Add a column for the date on which it expires.'),
      h2('When is it too much?'),
      p('With two people, you know it. In a team where everyone has a different profession, there is little to compare. There, ask only one question: who stands in for whom, and what would they need to know? A page of notes for each job is worth more than a coloured table.'),
      note('My interest in this', 'I run training sessions. A skill matrix may show that you do not need one, because the best teacher is already standing at the next machine.'),
    ],
    faqs: [
      { q: 'What is the format of a skill matrix?', a: 'Tasks in the rows, people in the columns, and a number from 0 to 4 in each box. Add a column for how many can do the task alone, one for how many you need, and one for who learns it next. A spreadsheet or a sheet of paper is enough.' },
      { q: 'What is the difference between a skill matrix and an appraisal?', a: 'A skill matrix shows who can do which task, so that the work is safe and training makes sense. An appraisal is a conversation about a person’s results, wishes and future. If you mix them, people stop being honest about what they cannot do.' },
      { q: 'How often should a skill matrix be updated?', a: 'Every three months, and whenever someone joins, leaves or finishes learning something. It takes a quarter of an hour. A skill that has not been used for a year has often dropped by a level, so check it.' },
    ],
    takeaways: ['List tasks and not qualities.', 'Read it by task and not by person.', 'One person alone is a risk.', 'Name, date and time set aside.', 'Never use it for ranking.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'training-needs-analysis-2027',
    tag: 'Growth',
    title: { before: 'Training Needs Analysis in 2027: ', em: 'First Ask Whether It Is Training at All' },
    plainTitle: 'Training Needs Analysis in 2027: First Ask Whether It Is Training at All',
    standfirst:
      '“They need communication training.” Perhaps. Or they need to be told about the price change before the customers are.',
    description:
      'Training needs analysis for a small company: four questions that show whether training will help, how to find the gap, an example, and how to check the result.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/training-needs-sheet.png',
    related: ['skill-matrix-2027', 'sales-training-program-2027'],
    tldr:
      'A training needs analysis finds out which skill is missing, for whom, and whether training is the right answer. Start with a result that is not good enough, and not with a course. Watch the work. Then ask: do people know what is expected, do they have the tools and time, do they want to, and could they do it if they had to? Only the last one is a case for training. Fix the others first. They are cheaper and work faster.',
    body: [
      h2('What is a training needs analysis?'),
      p('A short investigation before you spend money on training. It answers three questions: what should people be able to do, what do they do today, and why is there a gap? A list of courses that staff would like is not an analysis. It is a list of wishes, and it can be nice to have as well.'),
      h2('Is it a training problem at all?'),
      p('Ask four questions, in this order.'),
      table(
        ['Question', 'If the answer is no', 'What helps'],
        ['Do they know what is expected?', 'Nobody ever said it', 'Say it, and show an example'],
        ['Do they have the time, tools and information?', 'The system is down half the day', 'Repair it'],
        ['Is it worth it for them to do it?', 'Whoever is careful finishes last and is scolded', 'Change what you praise'],
        ['Could they do it if they had to?', 'They have never learned it', 'Training, and practice']
      ),
      p('The old test for the last one: could they do it if a great deal depended on it? If yes, they do not need a course. Something else is in the way.'),
      h2('How do you do it step by step?'),
      ol(
        'Name a result with a number: “Of 40 quotations, 8 become orders. We want 11.”',
        'Watch the work. Listen to five calls, or stand beside it for a morning.',
        'Compare someone who does it well with someone who does not. What exactly do they do differently?',
        'Ask the people themselves: “What makes this difficult?”',
        'Go through the four questions.',
        'Write down the skill as something you can see: “Asks about the budget before sending a price”.',
        'Decide who needs it. It is seldom everybody.',
        'Decide how you will notice in eight weeks that it has worked.'
      ),
      sheet(
        'training-needs-sheet',
        'Training needs sheet with the result that is missing, what we saw, four questions, the skill to learn, for whom and how we check it',
        'A blank sheet made for this article. If you cannot fill in the box “What we saw”, nobody has looked yet.'
      ),
      h2('What does an example look like?'),
      p('An imagined dealer in water pumps. The owner wants “closing training” for six salespeople.'),
      table(
        ['What they looked at', 'What they found'],
        ['Ten lost quotations', 'Seven were sent after more than four days'],
        ['Why so late?', 'Prices had to be approved by the owner'],
        ['Five calls', 'Four people asked good questions, two did not'],
        ['The same two', 'Joined in spring, nobody had shown them']
      ),
      p('Result: approval is no longer needed up to a limit. The two new people go along with an experienced colleague for three weeks and practise questions. The closing training for six is cancelled. It would have been enjoyable, and the quotations would still have been late.'),
      h2('How do you ask people what they need?'),
      p('“Which training would you like?” brings answers such as “Excel” and “leadership”. Better: “What took you longest last week?”, “What do you ask others about most often?”, “Where are you afraid of making a mistake?” and “What did nobody show you when you began?” Promise that the answers have no consequences, and keep the promise.'),
      h2('Which kind of training fits?'),
      table(
        ['Need', 'Try first'],
        ['One person, one task', 'A colleague who shows it, then practice'],
        ['A few facts or steps', 'One page, or a short video'],
        ['A skill that needs practice, several people', 'A session with exercises, and a follow-up'],
        ['A law or a licence', 'The recognised course'],
        ['A habit', 'Short reminders and feedback from the manager']
      ),
      h2('How do you check whether it helped?'),
      p('Go back to step one. Not “Did you like it?”, but “Do they ask about the budget now?” after three weeks, and “Do more quotations become orders?” after eight. If the first is yes and the second is no, you trained the wrong skill. That is worth knowing too.'),
      h2('When can you skip the analysis?'),
      p('When a new machine arrives and nobody can operate it. When the law requires a course. When someone wants to learn something and it costs little, say yes. And do not turn it into a six-month project with a questionnaire. For a team of ten, two mornings are enough.'),
      note('My interest in this', 'I sell training. It is therefore in my interest that you say “They need training”. Please go through the four questions before you call me, or anyone else.'),
    ],
    faqs: [
      { q: 'What are the main steps in a training needs analysis?', a: 'Name the result that is missing, watch the work, find out why there is a gap, decide whether training is the answer, describe the skill, choose who needs it, and agree on how to check it. For a small team this takes a few days.' },
      { q: 'What are the three levels of training needs analysis?', a: 'They are usually called the organisation, the job and the person. What does the company want to achieve? What does the job require? Who is missing what? In a small company, you can answer all three in one conversation, as long as you have watched the work.' },
      { q: 'Who should carry out a training needs analysis?', a: 'The person who is responsible for the result, together with those who do the work. A trainer can help with questions, but check their advice, since they earn money if the answer is training. Someone from another department often sees more than all of them.' },
    ],
    takeaways: ['Start with a result and not with a course.', 'Watch before you ask.', 'Go through the four questions.', 'Write the skill as something you can see.', 'Decide beforehand how you will check it.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'performance-appraisal-form-2027',
    tag: 'Growth',
    title: { before: 'Performance Appraisal Form for 2027: ', em: 'One Page, and No Surprises' },
    plainTitle: 'Performance Appraisal Form for 2027: One Page, and No Surprises',
    standfirst:
      '“In July you were a little rude to a customer.” It is March. Neither of you remembers the customer.',
    description:
      'A performance appraisal form on one page, with sample comments that help, how to prepare and hold the talk, mistakes to avoid, and what to do about pay.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/appraisal-form.png',
    related: ['how-to-coach-a-salesperson-2027', 'employee-retention-strategies-2027', '360-degree-feedback-2027'],
    tldr:
      'A useful performance appraisal form fits on one page: what was agreed, what was achieved, two things that went well, one thing to change, what the person needs from you, what they want next, and what you both agree on. Write examples and not adjectives. Both sides fill it in before the talk. Nothing in it should be new, because you have said it on the day it happened. Talk about pay on a different day, or people will hear nothing else.',
    body: [
      h2('What belongs on the form?'),
      table(
        ['Box', 'Question'],
        ['1. Agreed', 'What did we want to achieve this half year?'],
        ['2. Achieved', 'What came of it? Numbers, or examples'],
        ['3. Went well', 'Two things, with an example each'],
        ['4. To change', 'One thing, with an example'],
        ['5. From me', 'What do you need, or what should I stop doing?'],
        ['6. Next', 'What do you want to learn or do?'],
        ['7. Agreement', 'Who does what by when?'],
        ['8. Your comment', 'What do you see differently?']
      ),
      p('There is no list of twenty qualities with points from 1 to 5. “Initiative: 3” helps nobody. Three compared with whom? And what should they do on Monday?'),
      sheet(
        'appraisal-form',
        'One page appraisal form with agreed, achieved, two things that went well, one to change, needs from the manager, next step and agreement',
        'A blank form made for this article. Give it to both sides a week before the talk.'
      ),
      h2('How do you write comments that help?'),
      p('Say what you saw, what followed from it, and what you wish for.'),
      table(
        ['Empty', 'Useful (imagined)'],
        ['“Good communication skills”', '“You called all eleven customers before the price change. We had no complaints”'],
        ['“Needs to be more proactive”', '“In May the stock ran out twice. Please tell me when there are fewer than ten left”'],
        ['“Not a team player”', '“You left three handovers empty. The late shift had to call you. Please write three lines each time”'],
        ['“Excellent”', '“The new packing table was your idea. It saves about an hour a day”'],
        ['“Attitude problem”', 'Leave it out until you can say what you saw']
      ),
      p('If you do not have an example, you do not have a comment. You have a mood.'),
      h2('How do you prepare?'),
      ol(
        'Keep a note for each person and write one line a week. Good things too.',
        'Give them the form a week before, and fill in your own copy.',
        'Look at the whole period and not just the last three weeks.',
        'Ask one other person who works with them for an example.',
        'Book an hour, in a room where nobody walks through.',
        'Ask yourself: is there anything here that they have never heard from me? Then say it today and not in the appraisal.'
      ),
      h2('How do you hold the talk?'),
      p('Let them begin: “How do you see it?” Many people are stricter with themselves than you would be. Then add what you saw. Speak about the one thing to change calmly and clearly, with the example, and then stop talking. Ask what makes it difficult. Finish with box 7, and write it down together. If you spoke for more than half of the time, it was a speech.'),
      h2('Should pay be part of it?'),
      p('Talk about it on another day, two or three weeks later. As soon as money is on the table, people defend themselves, and they are right to. But tell them when that talk will be, and what it depends on. If there is no increase, say so plainly, with the reason, and do not hide behind the form.'),
      h2('Which mistakes make it unfair?'),
      ul(
        'The last month counts more than the year.',
        'People who are like you do better.',
        'Someone who was ill, or on maternity leave, is compared as if they had been there.',
        'You rate a person for something that the system prevented.',
        'Everyone gets a “good”, because you want to avoid the talk.',
        'You write one thing and say another.'
      ),
      p('Read all your forms one after the other before you talk to the first person. Would the comments be the same if the name were different?'),
      h2('What if the performance is really poor?'),
      p('Then do not wait for the appraisal. Talk now, agree on something you can check, offer help, and set a date. Keep a fair written record. If it may lead to a warning or a dismissal, ask someone who knows labour law before you act. An appraisal form is not the right paper for that.'),
      h2('Can AI write the comments?'),
      p('It can shorten your sentence or make it kinder. It was not there in May. If you let it invent the comment, people will recognise it, and from then on they will not believe the good ones either. Do not type names or private details into a tool that the company has not approved.'),
      h2('When do you not need a form?'),
      p('With four people who sit at the same table every day, a talk twice a year and three lines afterwards are enough. The form is there for the talk. If the form is filled in and the talk is left out, leave out the form as well, and save the paper.'),
    ],
    faqs: [
      { q: 'What should I write in a performance appraisal?', a: 'What was agreed, what was achieved, two examples of good work, one thing to change with an example, and what happens next. Use sentences about what someone did and not about what they are like. “You called all customers” is better than “good communicator”.' },
      { q: 'How often should appraisals be held?', a: 'Twice a year for the longer talk, and short talks every few weeks. If you only speak once a year, you will forget the good things and save up the bad ones. New people need a talk after one month and after three.' },
      { q: 'How do I fill in a self appraisal form?', a: 'Collect three results with a number or an example, one thing that did not go well and what you learned, one thing you need from your manager, and what you want to learn. Be honest about the difficult part. It makes the rest more believable.' },
    ],
    takeaways: ['One page, and examples instead of adjectives.', 'Both sides fill it in beforehand.', 'Nothing in it should be new.', 'Two things that went well, one to change.', 'Talk about pay on another day.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'employee-engagement-activities-2027',
    tag: 'Growth',
    title: { before: 'Employee Engagement Activities for 2027: ', em: 'Sixteen Without a Forced Smile' },
    plainTitle: 'Employee Engagement Activities for 2027: Sixteen Without a Forced Smile',
    standfirst:
      'Friday, 5 pm, “Fun Hour”. Attendance is compulsory. Three people are looking at the clock, and one of them is from HR.',
    description:
      'Sixteen employee engagement activities for small teams that cost little, sorted by what they achieve, plus how to choose, what annoys people and how to check.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/engagement-planner.png',
    related: ['employee-retention-strategies-2027', 'employee-onboarding-checklist-2027'],
    tldr:
      'Good employee engagement activities make work better, and do not only interrupt it. People are engaged when they see what their work is for, may decide something, learn, and are noticed. So let the packing team meet a customer, let staff choose the new chairs, and say thank you for something particular. Games and food are pleasant extras. Keep everything voluntary and within working hours. First remove one thing that annoys everybody. No party makes up for a late salary.',
    body: [
      h2('What makes people engaged?'),
      p('Ask yourself when you last forgot the time at work. There was probably a clear purpose, you could decide how to do it, it was a little difficult, and somebody noticed. A quiz creates none of these. It creates a quiz.'),
      h2('Which activities are worth trying?'),
      table(
        ['What it gives', 'Activities'],
        ['Seeing what it is for', '1. A customer comes and tells how they use it. 2. The office spends a morning on the shop floor, and the other way round. 3. Read one letter from a customer aloud each Monday. 4. Show the figures once a month, in plain words'],
        ['Deciding something', '5. The team chooses its own tools or chairs, within a budget. 6. ₹5,000 a quarter for improvements, with no approval needed. 7. “Stop one thing”: each month, one useless task is dropped. 8. People make their own rota, with fixed rules'],
        ['Learning', '9. Twenty minutes in which someone shows what they are good at. 10. Swap jobs for a day. 11. One hour a week for learning, in the calendar. 12. “My best mistake”, and the boss goes first'],
        ['Belonging', '13. Lunch together, with a different table each time. 14. Thank someone for something particular, in front of others if they like that. 15. New people have a helper. 16. Do something useful together, chosen by the team']
      ),
      p('Number 7 usually wins, although nobody would call it an activity.'),
      h2('How do you choose?'),
      ol(
        'Ask five people: “What was the best day here this year? What was the most annoying?”',
        'Repair one annoying thing. Say that it is repaired.',
        'Choose two activities from different rows.',
        'Ask who would like to organise them. If nobody would, take others.',
        'Do them for three months, and at the same time each month.',
        'Ask again, and drop what nobody missed.'
      ),
      sheet(
        'engagement-planner',
        'Engagement planner with month, activity, what it is meant to give, who organises it, cost, who took part and keep or drop',
        'A blank planner made for this article. The last column needs courage, above all if the boss had the idea.'
      ),
      h2('What annoys people?'),
      ul(
        'Compulsory fun, and fun after working hours.',
        'Games that embarrass people: dancing, touching, private questions.',
        'Food that a third of the team does not eat, or a date in the middle of a fast.',
        'Alcohol as the main idea.',
        'Photographs for social media without asking.',
        'A prize for the “employee of the month” that goes round in alphabetical order.',
        'A survey after which nothing happens.'
      ),
      p('Nobody should have to give a reason for not taking part. “I would rather finish this” is a good sentence.'),
      h2('How do you include people on shifts and at home?'),
      p('If all activities take place on Thursday at four in the head office, you are engaging the head office. Change the time and place. Give the night shift its own breakfast, and come yourself. For people at home, send the thing beforehand and keep it short. A video call with twelve silent faces and a hat is nobody’s best day.'),
      h2('What does it cost?'),
      p('Most of the sixteen cost time and not money. An hour a month for ten people is ten hours. That is honest work time, so plan it, and do not expect the same output on that day. If you cannot spare it, choose numbers 3 and 14, which take five minutes.'),
      h2('How do you know whether it works?'),
      p('Not by smiles in photographs. Look at: who makes suggestions, how many come unasked, whether people help each other across departments, how many leave in the first year, and what they say in the [exit interview](/blog/exit-interview-questions-2027). Change comes over months. And be careful with cause and effect. A good quarter can also come from good orders.'),
      h2('When are activities the wrong answer?'),
      p('When salaries come late, when a manager shouts, when two people are doing the work of four. Then an activity feels like mockery. Deal with that first. The article on [retention](/blog/employee-retention-strategies-2027) lists the usual reasons why people leave. Cake is not among them.'),
    ],
    faqs: [
      { q: 'What are some low cost employee engagement activities?', a: 'Read a customer’s letter aloud, drop one useless task a month, let someone show what they are good at for twenty minutes, swap jobs for a day, and thank people for something particular. They cost time and attention and hardly any money.' },
      { q: 'What is the difference between engagement and motivation?', a: 'Motivation is the drive to do something, and it can come from a bonus. Engagement is the connection with the work and the people, which shows when nobody is looking. Activities can support it. They cannot replace fair pay, clear tasks and decent treatment.' },
      { q: 'How often should engagement activities take place?', a: 'Small ones each week, such as a thank you or a letter from a customer, and one larger one a month. Regular and short is better than one big event a year. Leave the busy weeks free, and say so beforehand.' },
    ],
    takeaways: ['Improve the work before you decorate it.', 'Repair one annoying thing first.', 'Voluntary, and within working hours.', 'Think of the night shift.', 'Drop what nobody misses.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'gantt-chart-example-2027',
    tag: 'Growth',
    title: { before: 'Gantt Chart Example for 2027: ', em: 'Opening a Shop in Eight Weeks' },
    plainTitle: 'Gantt Chart Example for 2027: Opening a Shop in Eight Weeks',
    standfirst:
      'The painter came on Monday. The electrician came on Wednesday, and opened the wall.',
    description:
      'A Gantt chart example for opening a shop in eight weeks: how to read it, how to build one in Excel or on paper, how to find the critical path and keep it alive.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/gantt-blank.png',
    related: ['okr-examples-2027', 'meeting-agenda-format-2027', 'stakeholder-mapping-2027'],
    tldr:
      'A Gantt chart shows tasks as bars along a calendar, so that you can see what happens when and what has to wait for what. Write down the tasks, how long each takes and what has to be finished before it. Then draw the bars. The longest chain of tasks that depend on each other is the critical path. If one of them is a day late, so is the whole project. Watch those tasks, and update the chart once a week.',
    body: [
      h2('What does a Gantt chart look like?'),
      p('An imagined tea shop. Each square is a week, from 1 to 8.'),
      table(
        ['Task', 'Weeks 1 to 8', 'Has to wait for'],
        ['A. Sign the lease', '■□□□□□□□', ''],
        ['B. Design and measure', '■■□□□□□□', ''],
        ['C. Order furniture, delivery', '□□■■■■□□', 'B'],
        ['D. Electrical work', '□□■■□□□□', 'A, B'],
        ['E. Painting', '□□□□■□□□', 'D'],
        ['F. Find two people', '□■■■□□□□', 'A'],
        ['G. Train them', '□□□□□■■□', 'F'],
        ['H. Install furniture', '□□□□□□■□', 'C, E'],
        ['I. Open', '□□□□□□□■', 'G, H']
      ),
      p('You can see at a glance that the painter comes after the electrician, and that week 7 will be busy.'),
      h2('What is the critical path?'),
      p('The longest chain. Here it is B, C, H and I: two weeks of design, four weeks of waiting for furniture, one week to install it, then opening. There is no gap in it. If the furniture arrives a week late, you open a week late.'),
      p('Painting is different. It ends in week 5, and the furniture is installed in week 7. If the painter is a week late, nothing happens. This gap is called float. So call the furniture maker twice a week, and leave the painter in peace.'),
      h2('How do you make one?'),
      ol(
        'Write down the end: “Doors open on 1 March”.',
        'List the tasks on slips of paper, about ten to fifteen.',
        'Ask those who do the work how long it takes. Do not guess for them.',
        'For each slip: what has to be finished before it?',
        'Lay the slips in order, and draw the bars.',
        'Find the longest chain, and mark it.',
        'Write one name beside each task.',
        'Look at where one person has three bars in the same week.'
      ),
      p('Ask suppliers for a delivery date in writing. “About a month” is a mood and not a duration.'),
      sheet(
        'gantt-blank',
        'Blank Gantt chart with task, who, what it waits for and twelve numbered columns for weeks to fill in as bars',
        'A blank chart made for this article. Use a pencil. If you use a pen, you believe in the plan too much.'
      ),
      h2('How do you make one in Excel?'),
      p('Tasks in column A, start week in B, number of weeks in C, and the weeks 1, 2, 3 and so on in row 1 from column E. In E2 enter =IF(AND(E$1>=$B2, E$1<$B2+$C2), 1, ""), and copy it across and down. Then colour the cells that contain 1 with conditional formatting. If you change a start week, the bar moves.'),
      h2('How much reserve should you plan?'),
      p('Do not hide a little in each task, because it will be used up. Put a visible reserve at the end: “Ready in week 8, opening announced for week 9”. For things that depend on permits, public offices or imported goods, ask someone who did it recently how long it really took.'),
      h2('How do you keep it alive?'),
      p('Once a week, ten minutes, three questions. What is finished? What will be late? What does that move? Change the bars. Do not change the past, so that you can see later where you were wrong. A Gantt chart that has not changed for a month either describes a miracle or has been forgotten.'),
      h2('Which mistakes are common?'),
      ul(
        'Ninety lines. Nobody reads them. Make a separate small chart for a part.',
        'Tasks without a name beside them.',
        '“90 percent done”, for three weeks. Ask what is still missing.',
        'Waiting times are missing: drying, delivery, approval.',
        'The chart is drawn so that the wished-for date fits.'
      ),
      h2('When is a Gantt chart the wrong tool?'),
      p('For work that comes in every day, use a board with “to do, doing, done”. For something new, where you do not know in week 1 what you will need in week 4, plan two weeks exactly and the rest roughly. And for five tasks and two people, a list with dates is enough.'),
    ],
    faqs: [
      { q: 'What is a Gantt chart used for?', a: 'To see the tasks of a project on a calendar: when each begins and ends, what has to wait for what, and where there is a gap. It helps you to agree on dates with several people. It is named after the engineer Henry Gantt.' },
      { q: 'What is the difference between a Gantt chart and a timeline?', a: 'A timeline shows dates in order. A Gantt chart shows how long tasks take, which run side by side and which depend on each other. For a talk with a client a timeline is often enough. To run the project, you need the bars.' },
      { q: 'Can I make a Gantt chart for free?', a: 'Yes, with squared paper, or in any spreadsheet with the formula shown above. Special programs help when many people change the plan, or when there are dozens of dependencies. Start simple, and change when it really gets in your way.' },
    ],
    takeaways: ['Ask what has to be finished first.', 'Find the longest chain and watch it.', 'Plan for waiting and drying.', 'Put the reserve at the end, visibly.', 'Update it once a week.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'swot-analysis-example-2027',
    tag: 'Growth',
    title: { before: 'SWOT Analysis Example for 2027: ', em: 'From Four Boxes to Three Decisions' },
    plainTitle: 'SWOT Analysis Example for 2027: From Four Boxes to Three Decisions',
    standfirst:
      'Strengths: quality, experience, team. Weaknesses: marketing. You could hang it in any office in the world, and it probably does.',
    description:
      'A SWOT analysis example for a small bakery, with proof beside each point, how to cross the boxes and reach three decisions, and mistakes that make it useless.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/swot-sheet.png',
    related: ['competitor-analysis-example-2027', 'okr-examples-2027'],
    tldr:
      'A SWOT analysis sorts what matters into strengths and weaknesses, which are inside the company, and opportunities and threats, which come from outside. It is only useful if you begin with a question, write proof beside each point, and then combine the boxes: which strength helps with which opportunity, and which weakness makes a threat dangerous? Keep three to five points in each box, and finish with no more than three decisions, each with a name and a date.',
    body: [
      h2('What do the four boxes mean?'),
      table(
        ['', 'Helps', 'Harms'],
        ['Inside: you can change it', 'Strengths', 'Weaknesses'],
        ['Outside: it happens anyway', 'Opportunities', 'Threats']
      ),
      p('The test for inside or outside: would it still exist if your company did not? The new metro station would. So it is an opportunity. “We could sell online” is not an opportunity. It is an idea for what to do, and it comes later.'),
      h2('What does an example look like?'),
      p('An imagined bakery with one shop and nine employees. The question is: “Should we open a second shop this year?”'),
      table(
        ['Box', 'Point', 'Proof'],
        ['Strength', 'Bread sells out', 'Empty by 11 on 22 of 26 days'],
        ['Strength', 'Regular customers', 'About 60 percent come each week, counted for two weeks'],
        ['Weakness', 'Only the owner knows the dough', 'Shop closed for 6 days when he was ill'],
        ['Weakness', 'Little cash', 'Enough for five weeks of costs'],
        ['Opportunity', 'Metro station opens in autumn', 'Announced, 300 m away'],
        ['Opportunity', 'Two offices asked for breakfast', 'Emails from May and June'],
        ['Threat', 'A chain is opening opposite', 'Sign on the window'],
        ['Threat', 'Flour price', 'Up twice since January']
      ),
      p('The third column makes the difference. If there is no proof, write a question mark, and find out. “Good quality” without proof is a compliment that you pay yourself.'),
      h2('How do you get from the boxes to decisions?'),
      p('Cross them. Ask four questions.'),
      table(
        ['Cross', 'Question', 'In the bakery'],
        ['Strength × opportunity', 'What can we use now?', 'Bread sells out and offices are asking: bake a second round for them'],
        ['Weakness × opportunity', 'What do we have to repair first?', 'Someone else has to know the dough before we grow'],
        ['Strength × threat', 'What protects us?', 'Regular customers: get to know them before the chain opens'],
        ['Weakness × threat', 'Where is it dangerous?', 'Little cash and rising flour prices: no loan for a shop now']
      ),
      p('The answer to the question is: not this year. Instead there are three decisions. Breakfast for the two offices from August, by Meera. The dough is written down and taught to Salim by the end of September. A reserve for ten weeks before anyone talks about rent.'),
      sheet(
        'swot-sheet',
        'SWOT sheet with the question at the top, four boxes with room for proof, four crossed questions and three decisions with name and date',
        'A blank sheet made for this article. The question at the top is missing in most SWOTs, and with it the use.'
      ),
      h2('How do you do it in two hours?'),
      ol(
        'Write down one question that you have to decide.',
        'Everyone writes points alone for ten minutes. Then collect them. This way you also hear the quiet ones.',
        'Sort into inside and outside.',
        'Ask for proof for each point.',
        'Keep the three to five most important in each box.',
        'Cross the boxes.',
        'Decide on three things at most, with a name and a date.',
        'Write down what you are not going to do.'
      ),
      p('Invite someone who talks to customers all day, and someone who has only been there for a few months. Let the owner speak last.'),
      h2('Which mistakes make it useless?'),
      ul(
        'No question. Then everything is important.',
        'Wishes under strengths, plans under opportunities.',
        'The weakness that everyone knows is not written down, because he is in the room.',
        'Thirty points.',
        'It is made for the bank and never looked at again.'
      ),
      h2('Can AI write a SWOT?'),
      p('It will give you a very tidy one, and it will fit every bakery. It can help with questions: “What might we have overlooked?” It does not know that the bread is gone by 11. Collect your own facts first, and check anything it says about your market.'),
      h2('When should you use something else?'),
      p('If you want to compare yourself with others, start with a [competitor analysis](/blog/competitor-analysis-example-2027). If you know what to do and are not doing it, you need a plan and not an analysis. If a customer is waiting, call them. And do not make one each quarter. Once a year, or before a large decision, is enough.'),
    ],
    faqs: [
      { q: 'What does SWOT stand for?', a: 'Strengths, weaknesses, opportunities and threats. The first two describe your company from the inside, and the last two describe what comes from outside. Together they should answer one particular question, such as whether to open a second shop.' },
      { q: 'What is the difference between a weakness and a threat?', a: 'A weakness is inside, and you can work on it, such as knowledge that only one person has. A threat comes from outside and happens without you, such as a new competitor. It becomes dangerous where it meets a weakness.' },
      { q: 'Can I do a personal SWOT analysis?', a: 'Yes, in the same way. Begin with a question, such as “Should I apply for this job?”, and write proof for every point. Ask two people who have worked with you for one strength and one weakness each. Their answers are often different from yours.' },
    ],
    takeaways: ['Begin with one question.', 'Write proof beside each point.', 'Inside or outside: would it exist without you?', 'Cross the boxes.', 'Three decisions, with names and dates.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'service-level-agreement-example-2027',
    tag: 'Growth',
    title: { before: 'Service Level Agreement Example for 2027: ', em: 'What “Soon” Means in Hours' },
    plainTitle: 'Service Level Agreement Example for 2027: What “Soon” Means in Hours',
    standfirst:
      '“We will look at it as soon as possible.” For the supplier, that is Thursday. For the customer, it was an hour ago.',
    description:
      'A service level agreement example for a small service company: priorities, response and repair times, what 99 percent really means, exceptions and reporting.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/sla-sheet.png',
    related: ['key-account-management-2027', 'how-to-handle-angry-customers-2027', 'telephone-etiquette-2027'],
    tldr:
      'A service level agreement states how fast and how well a service will be delivered, how this is measured, and what happens if it is not. For a small company, two pages are enough: what is covered, hours, three priorities with response and repair times, what the customer has to do, exceptions, a monthly report and a remedy. Promise only what you have already achieved in the last three months. Keep response time and repair time apart. Most arguments come from mixing them.',
    body: [
      h2('What does an example look like?'),
      p('An imagined company looks after the computers of an office with 40 people, Monday to Friday, 9 to 6.'),
      table(
        ['Priority', 'Meaning', 'We respond within', 'Works again within'],
        ['1. Standstill', 'Nobody can work', '30 minutes', '4 working hours'],
        ['2. Hindered', 'One department, or a way round exists', '2 working hours', '1 working day'],
        ['3. Annoying', 'One person, or a question', '1 working day', '5 working days']
      ),
      p('“Respond” means that a person who can help gets in touch, and not that an automatic email arrives. “Works again” may be a temporary solution. Write both down.'),
      h2('What belongs in the agreement?'),
      ol(
        'What is covered, and what is not: “Printers yes, mobile phones no.”',
        'Hours and holidays, and which time zone.',
        'How to report something: one number, one address.',
        'Who decides on the priority. For example: the customer names it, and we can change it with a reason.',
        'The times, as in the table.',
        'How it is measured, and when the clock stops.',
        'What the customer has to do: access, a contact person, answers.',
        'Exceptions: planned maintenance, power cuts, things beyond your control.',
        'The report, and how often you meet.',
        'What happens if the times are not kept.',
        'How either side can change or end it.'
      ),
      sheet(
        'sla-sheet',
        'Service level sheet with what is covered, hours, three priorities, response and repair times, when the clock stops, report and remedy',
        'A blank sheet made for this article. Fill it in with the customer, beginning with “What would stop your work?”'
      ),
      h2('What do 99 and 99.9 percent mean?'),
      p('They sound the same. For something that has to run around the clock, in a month with 30 days, which is 720 hours, they are not.'),
      table(
        ['Promise', 'May be down each month'],
        ['99 percent', '7.2 hours'],
        ['99.5 percent', '3.6 hours'],
        ['99.9 percent', 'About 43 minutes'],
        ['99.99 percent', 'About 4 minutes']
      ),
      p('Do not promise 99.9 because it looks good on the website. If you depend on another provider who promises 99.5, you cannot simply promise more yourself.'),
      h2('How do you choose the times?'),
      p('Look back. How long did it take in the last three months, for each kind of problem? If you managed four hours in 17 of 20 cases, then “4 hours in 85 percent of cases” is honest. Promise the figure that you can keep on a day when somebody is ill. Then ask the customer what an hour of standstill costs them. If it costs them ₹2,000, they do not need the package for ₹40,000 a month.'),
      h2('When does the clock stop?'),
      p('When you are waiting for the customer: for access, an answer or an approval. Say so in writing at that moment: “We need the password from Mr Das. The clock is paused from 11:20.” Without this sentence, you will have an argument at the end of the month. Do not misuse it. Customers notice questions that are only asked in order to stop a clock.'),
      h2('What happens if you miss it?'),
      p('A modest credit on the next bill is common, with a limit. More important is a duty to explain: what happened, why, and what you will change. Heavy penalties lead to everything being called priority 3. For large contracts, let a lawyer check the wording on penalties and liability.'),
      h2('What belongs in the report?'),
      p('Half a page each month: how many cases of each priority, how many within the time, which ones were not and why, and one suggestion. If the same printer appears in four reports, the answer is a new printer and not a faster technician. A customer who sees that you count honestly forgives a bad month.'),
      h2('Do you need one inside your own company?'),
      p('Sometimes a light version helps. “Accounts answers within one working day. In return, bills arrive with an order number.” Write it on one page with both sides at the table. If departments start to charge each other penalties, you have overdone it.'),
      h2('When is an SLA too much?'),
      p('For a customer with one small job, write a date in the [quotation](/blog/how-to-write-a-quotation-2027). When you do not know yet how long things take, measure for three months first. And if trust is gone, an agreement will not bring it back. It will only give the quarrel page numbers.'),
      note('Please note', 'The example shows how such an agreement is built. It is not legal advice, and it does not replace a contract for your case.'),
    ],
    faqs: [
      { q: 'What is the difference between response time and resolution time?', a: 'Response time ends when someone who can help gets in touch. Resolution time ends when the customer can work again, perhaps with a temporary solution. Always state both. A quick “We are looking into it” does not help if it takes three days.' },
      { q: 'What are the three types of service level agreement?', a: 'They are usually described as based on the customer, on the service, or on several levels. A customer agreement covers all services for one customer. A service agreement is the same for all customers. The third combines general rules with special ones.' },
      { q: 'Is an SLA legally binding?', a: 'It can be, if it is part of a contract. An internal agreement between departments usually is not. How far penalties can be enforced depends on the wording and on the law, so have important agreements checked.' },
    ],
    takeaways: ['Separate response and repair.', 'Promise what you have already achieved.', 'Write down when the clock stops.', 'Turn percentages into hours.', 'Report honestly, including the misses.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'sales-closing-techniques-2027',
    tag: 'Sales',
    title: { before: 'Sales Closing Techniques for 2027: ', em: 'Seven Honest Ones, Five to Forget' },
    plainTitle: 'Sales Closing Techniques for 2027: Seven Honest Ones, Five to Forget',
    standfirst:
      '“If I could show you a way to save money, would you sign today?” The customer has read the same book.',
    description:
      'Seven honest sales closing techniques with words you can use, five old tricks to forget, how to tell that a buyer is ready, and what to do after yes or no.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/closing-card.png',
    related: ['how-to-handle-sales-objections-2027', 'sales-pipeline-stages-2027', 'consultative-selling-2027'],
    tldr:
      'The sales closing techniques that last are simple: sum up what the buyer said, ask what is still missing, offer a next step, and then be quiet. If the conversation before it was good, closing is a short question and not a trick. If it was not, no sentence will save it. Leave out false deadlines, guilt and “only today” prices. They win an order and lose a customer. And after a no, ask one question and leave the door open.',
    body: [
      h2('What does closing really mean?'),
      p('Helping someone to make a decision that they are ready to make. It can be a no. A clear no on Tuesday is worth more to you than a friendly “We will see” until autumn.'),
      h2('Which techniques are honest and work?'),
      table(
        ['Technique', 'What you say', 'Good when'],
        ['1. Sum up', '“You need it before Diwali, it has to fit the old frame, and your partner wants a two-year guarantee. Did I miss anything?”', 'Always, first'],
        ['2. Ask directly', '“Shall we do it?”', 'Everything has been answered'],
        ['3. What is missing?', '“What would you still need in order to decide?”', 'They hesitate'],
        ['4. Next small step', '“Shall we start with one shop, for a month?”', 'The risk feels large'],
        ['5. Real choice', '“Delivery on the 10th, or in two parts from the 4th?”', 'They have already said yes in principle'],
        ['6. Work backwards', '“If you want to open on 1 March, we have to order by 20 January. Does that work?”', 'There is a real date'],
        ['7. Scale', '“From 0 to 10, how sure are you? What would make it a 9?”', 'You cannot read them']
      ),
      p('The most difficult part comes after the question. Say nothing. Count the tiles on the wall. Whoever speaks now usually begins to offer a discount that nobody asked for.'),
      h2('Which tricks should you forget?'),
      table(
        ['Trick', 'Why'],
        ['“This price is only valid today”', 'If it is still valid tomorrow, you lied'],
        ['“I have another customer who wants it”', 'Say it only if it is true'],
        ['Filling in the form as if they had said yes', 'People sign, go home and cancel'],
        ['“So you do not care about the safety of your family?”', 'Guilt is not a reason to buy'],
        ['Calling the manager for a “special exception”', 'Everybody has seen this film']
      ),
      p('In some countries, false claims about time or stock are also against consumer law. A real deadline is fine: “The factory closes on the 24th.”'),
      sheet(
        'closing-card',
        'Closing card with what the buyer said, what is missing, who else decides, the question to ask, the next step, the date and their words',
        'A blank card made for this article. Fill in the first three boxes before you go in.'
      ),
      h2('How can you tell that somebody is ready?'),
      ul(
        'They ask about details that only matter to an owner: “Where would we put the old one?”',
        'They speak of “when” and no longer of “if”.',
        'They ask the same question about the guarantee a second time.',
        'They bring in the person who pays.',
        'They become quiet and count.'
      ),
      p('If you see this, stop presenting. Many orders are lost because somebody still had four slides.'),
      h2('What do you do with “I will think about it”?'),
      p('Take it seriously. “Of course. What will you be thinking about most?” Often it is one thing, and you can help with it. If they want to be left in peace, agree on a date: “Shall I call on Thursday, or would you prefer to call me?” For more on this, see [handling objections](/blog/how-to-handle-sales-objections-2027).'),
      h2('What do you do after yes?'),
      ol(
        'Thank them, in one sentence.',
        'Say what happens next, with a date.',
        'Send the confirmation on the same day.',
        'Stop selling. Do not praise it any further.',
        'Call after the delivery, before they call you.'
      ),
      h2('And after no?'),
      p('“Thank you for telling me clearly. May I ask what decided it?” Listen, do not argue, write it down. “May I get in touch again in spring?” If they say no to that as well, respect it. Ten written reasons are the best sales training that you can get for nothing.'),
      h2('When should you not try to close?'),
      p('When it does not fit them. Say, “I do not think this is right for you, because …” It costs you one order. When the person cannot decide: ask how the decision will be made. When someone is under pressure, ill or grieving, give them time. And when you do not know yet what they need, you are three conversations too early. Go back to [qualification](/blog/lead-qualification-2027).'),
      note('My interest in this', 'I run sales training. The seven sentences above cost nothing. Practise them aloud with a colleague this week.'),
    ],
    faqs: [
      { q: 'What is the best closing technique in sales?', a: 'There is none that suits every case. A good standard is to sum up what the buyer said, ask whether anything is missing, and then ask directly whether you should go ahead. It works because the decision was prepared before it, and not because of the words.' },
      { q: 'What is an assumptive close?', a: 'The seller acts as if the customer had already agreed, for example by asking for the delivery address. If the customer has really said yes, this is simply polite. If not, it is pressure, and many people cancel later.' },
      { q: 'How many times should you ask for the order?', a: 'Ask clearly once, and listen. If something is missing, solve it and ask again. If the answer is no, one question about the reason is fine. After that, asking again is no longer persistence. It is a reason not to pick up the phone.' },
    ],
    takeaways: ['Sum up first, then ask.', 'After the question, be quiet.', 'Use only real deadlines.', 'After yes, stop selling.', 'After no, ask one question and thank them.'],
    cta: CTA_SALES,
  },

  {
    slug: 'whatsapp-marketing-message-2027',
    tag: 'Sales',
    title: { before: 'WhatsApp Marketing Message Examples for 2027: ', em: 'Twelve People Will Not Mute' },
    plainTitle: 'WhatsApp Marketing Message Examples for 2027: Twelve People Will Not Mute',
    standfirst:
      'Between a message from their sister and one from the school, there is yours: “DEAR CUSTOMER!!! MEGA OFFER”. It will be a short friendship.',
    description:
      'Twelve WhatsApp marketing message examples for shops and services, a five-part pattern, how often to write, how to ask for permission and what to measure.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/whatsapp-message-planner.png',
    related: ['whatsapp-business-automation-2027', 'customer-retention-strategies-2027'],
    tldr:
      'A good WhatsApp marketing message is short, expected and useful to this one person. It says who is writing, gives one piece of news, states the important detail such as price or date, asks for one action, and shows how to stop. Send it only to people who agreed to hear from you. Two to four a month are plenty for most businesses. Count replies and orders, and also how many people leave. If it is useful only to you, do not send it.',
    body: [
      h2('What is the pattern?'),
      table(
        ['Part', 'Example (imagined)'],
        ['1. Who is writing', '“Hello Mrs Rao, this is Farida from Green Leaf Nursery.”'],
        ['2. One piece of news', '“The curry leaf plants you asked about are here.”'],
        ['3. The detail', '“₹120 each, we have 30, until Sunday.”'],
        ['4. One action', '“Shall I keep two for you?”'],
        ['5. How to stop', '“Reply STOP if you do not want these messages.”']
      ),
      p('Read it aloud. Would you say it like that at the counter? If not, change it.'),
      h2('Which messages can you copy?'),
      p('All names and offers are imagined. Replace them with your own true ones.'),
      ol(
        'Back in stock: “Hello Arun, the size 9 you asked for has arrived. Shall we hold it until Saturday?”',
        'Reminder: “Your water filter was changed six months ago. Would Tuesday or Thursday suit you for the next one?”',
        'Season: “Mangoes from Ratnagiri arrive on Friday. ₹900 a dozen. Reply with the number of dozens.”',
        'Useful tip: “Before the monsoon: clean the drain on your balcony. Here is a one-minute video. No offer today.”',
        'Festival: “Happy Diwali from all six of us. We are closed on the 8th and 9th, and back on the 10th.”',
        'Offer: “For our regular customers: servicing for ₹700 instead of ₹900, until 15 March. Would you like a date?”',
        'New: “We now repair mixers as well. Send us a photograph, and we will tell you whether it is worth it.”',
        'After buying: “How is the new chair? If anything wobbles, tell me and I will come by.”',
        'Asking: “Should we stay open until 9 on Fridays? Please reply 1 for yes, 2 for no.”',
        'Event: “Free bicycle check on Sunday from 8 to 11 in the park. Come along, no registration.”',
        'Price change: “From 1 April, a haircut costs ₹250 instead of ₹220. Appointments booked before then stay at ₹220.”',
        'Farewell: “We have not heard from you for a year. Would you still like messages? If you do not reply, we will stop.”'
      ),
      p('Number 4 sells nothing, and it is the reason why people open number 6.'),
      h2('Whom may you write to?'),
      p('To people who said that they want to hear from you on WhatsApp. A phone number on a bill is not a yes. Ask at the counter or in a form: “May we send you our offers on WhatsApp, about twice a month?” Write down the date and where they said so. Never buy lists, and do not put customers in a group where they can see each other’s numbers.'),
      p('WhatsApp has its own rules for business messages, prices and templates, and they change. You will find what applied recently, with sources, in the article on [WhatsApp business automation](/blog/whatsapp-business-automation-2027). Privacy law applies as well.'),
      sheet(
        'whatsapp-message-planner',
        'WhatsApp message planner with date, for whom, news, detail, one action, sent, replies, orders and how many asked to stop',
        'A blank planner made for this article. The column “asked to stop” is the most honest reader you have.'
      ),
      h2('How often and when?'),
      p('Two to four times a month. More only if people have asked for it, such as a daily lunch menu. Write when you can answer. If you send 200 messages at six and close at half past, you will annoy exactly those who wanted to buy. Send them in groups of 30 to 50, so that you can keep up. Not before nine, and not after eight in the evening.'),
      h2('How do you write it so that it does not look like advertising?'),
      ul(
        'No capital letters, one exclamation mark at most.',
        'One or two emojis, or none.',
        'The most important thing in the first line. That is all they see on the locked screen.',
        'One picture of the real thing, and not a poster full of small print.',
        'Under 60 words.',
        'A link only if it helps, and to a page that people recognise as yours.'
      ),
      h2('What should you measure?'),
      p('Imagine that you wrote to 200 people. 24 reply, 9 buy, and 2 ask you to stop. Write down all three figures. If the replies fall from one message to the next and the number of stops rises, you are writing too often, or about yourself. Blue ticks say little, because many people have turned them off.'),
      h2('What happens after a reply?'),
      p('A person answers, soon. If you use an automatic reply, let it say when a person will be there, and keep to it. If somebody writes “Stop”, confirm in one sentence, and stop on all lists. Do not ask why.'),
      h2('When is WhatsApp the wrong way?'),
      p('For bad news, call. For contracts and private data, use a suitable channel. For people who do not know you, it is an intrusion. And if you have nothing to say this month, say nothing. Silence has never been muted.'),
    ],
    faqs: [
      { q: 'How do I write a WhatsApp marketing message?', a: 'Say who you are, give one piece of news, add the price or date, ask for one action and tell them how to stop. Keep it under 60 words and write as you would speak at the counter. Send it only to people who have agreed.' },
      { q: 'Is it legal to send marketing messages on WhatsApp?', a: 'It depends on the country and on consent. WhatsApp itself requires businesses to have permission, and privacy laws often do too. Ask people clearly, keep a record, and stop when they say so. If in doubt, get advice before a large campaign.' },
      { q: 'How many marketing messages should I send a month?', a: 'For most small businesses, two to four. Look at how many people ask you to stop. If that number rises, write less often. A daily message is only right when people have asked for something daily, such as a menu.' },
    ],
    takeaways: ['Permission first.', 'One piece of news, one action.', 'The first line has to be enough.', 'Send only when you can answer.', 'Count those who leave as well.'],
    cta: CTA_SALES,
  },

  {
    slug: 'visual-merchandising-2027',
    tag: 'Brand',
    title: { before: 'Visual Merchandising in 2027: ', em: 'Let the Shop Do Some of the Talking' },
    plainTitle: 'Visual Merchandising in 2027: Let the Shop Do Some of the Talking',
    standfirst:
      'A customer stands in the shop and asks, “Do you have umbrellas?” It is raining. They are behind the calendars.',
    description:
      'Visual merchandising for small shops: window, entrance, shelves, light and signs, how to change one table in an hour, and how to count whether it sells more.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/shop-walk-sheet.png',
    related: ['packaging-design-ideas-2027', 'cross-selling-and-upselling-2027', 'brand-audit-2027'],
    tldr:
      'Visual merchandising means arranging a shop so that people understand it, find things and discover something. For a small shop, five places matter: the window, the first steps inside, eye level, the way to the till, and the signs. Show one idea in the window and not everything. Put things together that are used together. Write prices large. Change one table at a time, count sales for two weeks before and after, and keep what works.',
    body: [
      h2('What is visual merchandising?'),
      p('Everything a customer sees before anybody speaks to them: window, order, light, colours, signs. Every shop has it. In some it was planned. In others it is what was left when the boxes had been unpacked.'),
      h2('Which places matter most?'),
      table(
        ['Place', 'Task', 'Common mistake'],
        ['Window', 'Say in three seconds what you are', 'Forty products, sun-bleached'],
        ['First two metres', 'Let people arrive', 'A basket that people stumble over'],
        ['Table at the front', 'Show what is new or in season', 'The leftovers from last season'],
        ['Eye level', 'What you want to sell, or what people look for', 'Large packs that should be below'],
        ['Till', 'One small thing that people forget', 'Twelve small things and a calendar'],
        ['Back wall', 'Draw people through the shop', 'Dark']
      ),
      h2('How do you walk through your own shop?'),
      ol(
        'Go out. Cross the street. Come back as a stranger.',
        'Look at the window for three seconds and turn round. What do you remember?',
        'Go in and stop where people usually stop. What do you see first?',
        'Look for one ordinary thing without help. Count the seconds.',
        'Get down on your knees. Children and lower shelves live there.',
        'Take ten photographs. On a photograph, you see the cable that you stopped seeing in 2019.',
        'Ask someone who has never been there to do the same.'
      ),
      sheet(
        'shop-walk-sheet',
        'Shop walk sheet with six places, what I see first, what is in the way, what we change, date and sales before and after',
        'A blank sheet made for this article. Do the walk on a normal Tuesday and not after tidying up.'
      ),
      h2('What makes a good window?'),
      p('One idea. An imagined shop for household goods shows a table laid for two with a lamp and a pot, and one sign: “Dinner in 20 minutes”. Not eighteen pots. Leave space around it. Put the most important thing at the eye level of people walking past, and light it in the evening, when they have time to look. Change it every three or four weeks, because the same people pass each day.'),
      h2('How do you arrange things inside?'),
      ul(
        'By use and not by supplier. Tea, strainer, cups and biscuits together.',
        'By question. “Gifts under ₹500” is a shelf that customers understand.',
        'Few of each at the front, the stock behind it.',
        'One colour next to another in blocks. The eye finds order faster than names.',
        'Heavy things below, dangerous things out of the reach of children.',
        'Leave enough room for two people, a pram or a wheelchair.'
      ),
      p('Things that people need every day may be further back, so that they pass other shelves. But do not hide them. Somebody who has to search for milk for five minutes will buy it elsewhere.'),
      h2('How do you write signs?'),
      p('Large, short, useful. Not “Premium quality umbrella”, but “Folds up small enough for a handbag. ₹450.” Every product should have a visible price. Many people do not ask. They leave. Handwriting is fine if it can be read from two metres. Take down old signs. “Diwali Offer” in February says that nobody here looks.'),
      h2('How do you know whether it sells more?'),
      p('Change one thing at a time. Count for two weeks before and two weeks after. An imagined result: umbrellas behind the calendars, 6 sold; umbrellas in a stand by the door, 19 sold. Did it rain more? Look at another product that you did not move. If that went up as well, it was the weather.'),
      h2('What does it cost?'),
      p('Most of it costs nothing: clearing out, moving, cleaning, larger prices. The first money should go into light, since good lamps do more than new shelves. After that comes a sign outside. Furniture comes last.'),
      h2('When is it not the problem?'),
      p('If few people come past, the most beautiful window will not help. Then you need other ways to be found. If people come in and ask for things you do not have, change the range. If they are treated badly, no lamp will help. And if you sell to regular customers over a counter, clean and quick may be all the merchandising you need.'),
      note('My interest in this', 'Distk.in, which I founded, does brand work. For this subject, begin with a free Tuesday morning and a phone camera.'),
    ],
    faqs: [
      { q: 'What are the main elements of visual merchandising?', a: 'The window, the entrance, how shelves and tables are arranged, light, colour, signs and prices. For a small shop, begin with the window, the first two metres and visible prices. These three usually show a difference fastest.' },
      { q: 'How often should a shop window be changed?', a: 'Every three to four weeks for most shops, and for seasons and festivals. If the same people pass each day, an unchanged window becomes invisible. One changed idea is enough. You do not have to rebuild everything.' },
      { q: 'Does visual merchandising work for online shops?', a: 'The ideas do. Show one thing first, group things by use, make the price visible, use honest photographs and leave space. The first screen on a phone is your window. Test one change at a time there too, and count orders and not clicks.' },
    ],
    takeaways: ['One idea in the window.', 'Arrange by use and not by supplier.', 'Make every price visible.', 'Light before furniture.', 'Change one thing and count.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'testimonial-examples-2027',
    tag: 'Brand',
    title: { before: 'Testimonial Examples for 2027: ', em: 'And How to Ask Without Begging' },
    plainTitle: 'Testimonial Examples for 2027: And How to Ask Without Begging',
    standfirst:
      '“Great service, highly recommended! R. K., Mumbai.” Nobody has ever bought anything because of R. K.',
    description:
      'Testimonial examples that people believe, a simple three-part pattern, five questions that bring good answers, how to ask, get permission and stay honest.',
    ...PUBLISHED,
    readTime: '5 min read',
    image: '/journal/testimonial-request-card.png',
    related: ['how-to-write-a-case-study-2027', 'how-to-ask-for-referrals-2027', 'linkedin-headline-examples-2027'],
    tldr:
      'A believable testimonial names a problem, says what changed and sounds like a person. “We waited three weeks for spare parts. Now they come in two days” is better than ten adjectives. You get such sentences by asking good questions, such as “What nearly stopped you from choosing us?” Ask soon after a success, offer to write down what was said, and let the person approve the exact text. Never invent, embellish or buy one. That is wrong, and in many places it is illegal.',
    body: [
      h2('What do good testimonials look like?'),
      p('These examples are imagined and show the pattern. Do not use them as if they were real.'),
      table(
        ['Weak', 'Strong'],
        ['“Excellent company!”', '“They called before I did. That had never happened to me with a plumber”'],
        ['“Very professional team”', '“Three people, two days, and on Sunday evening the kitchen was cleaner than before”'],
        ['“Best training ever”', '“I expected slides. We listened to our own calls for two hours. On Monday I threw my script away”'],
        ['“Good quality, good price”', '“They were not the cheapest. It is the first pump that has survived the second summer”'],
        ['“Highly recommended”', '“I was afraid of moving our data. It took one afternoon, and nothing was missing”']
      ),
      p('The fourth one mentions something that is not perfect. That is why you believe it.'),
      h2('What is the pattern?'),
      ol(
        'Before: what was the problem or the worry?',
        'What happened: one detail that only a customer can know.',
        'After: what is different now?'
      ),
      p('Two or three sentences are enough. Add the name, what the person does, and the place, if they agree to it.'),
      h2('Which questions bring good answers?'),
      ul(
        'What was going on when you began to look for someone?',
        'What nearly stopped you from choosing us?',
        'What surprised you?',
        'What is different now? Is there a number for it?',
        'What would you say to a friend who is thinking about it?'
      ),
      p('Do not ask, “Could you write us a testimonial?” Then they sit in front of an empty page and write “Excellent company”.'),
      sheet(
        'testimonial-request-card',
        'Testimonial card with five questions, the customer’s words, the text we suggest, where it will appear, name shown and approval date',
        'A blank card made for this article. Without the last box, approval, nothing goes on the website.'
      ),
      h2('How do you ask?'),
      note(
        'An imagined message',
        '“Hello Mr Fernandes, you told me on the phone that the night shift no longer has to call the technician. May I ask you three questions about it? It takes five minutes. I would write down what you say and send it to you. It will only go on our website if you like it, and you can take it back at any time.”'
      ),
      p('The right moment is when somebody has just praised you. Say, “Thank you. May I write that down?” If they do not want to, thank them and never mention it again. A discount in exchange is not a good idea. If anything was given, it has to be said openly.'),
      h2('May you edit the text?'),
      p('You may shorten it and correct spelling, as long as the meaning stays the same. Send the final version and wait for a clear yes. Do not turn “quite good” into “good”. If an AI tool shortens it, compare every word with the original, because it likes to add enthusiasm.'),
      h2('What about permission and privacy?'),
      p('Keep a note of who agreed to what, when, and for which places: website, brochure, advertisement. A photograph and a company logo need their own yes. For health, finances, children or anything private, be especially careful. Often it is better without a name, or not to publish it at all. Some professions are not allowed to advertise with testimonials, so check the rules of yours.'),
      h2('Are reviews on Google the same?'),
      p('No. A testimonial is chosen by you, and people know that. A review on another site is written without you, so it is trusted more. Ask all customers for reviews, and not only the happy ones. Do not pay for them, do not write any yourself and do not let staff do it. Answer the bad ones calmly. A 4.6 with honest answers convinces people more than a spotless 5.0.'),
      h2('Where do you put them?'),
      p('Beside the doubt. The sentence about moving data belongs next to the section on moving data, and the one about price belongs beside the price. A page with forty testimonials is read by nobody but your competitors. Add the year, and replace those that are older than three years.'),
      h2('What if you do not have any yet?'),
      p('Then write nothing, or write honestly: “We have been open since June. Here is how we work, and here is what happens if you are not satisfied.” That is worth more than an invented Mrs K. Do three jobs well, and ask the three people.'),
      note('My interest in this', 'Distk.in, which I founded, does brand work, and testimonials are often part of a website. You can collect them without any agency.'),
    ],
    faqs: [
      { q: 'How do you write a good testimonial?', a: 'Say what the problem was, name one detail of what happened, and say what is different now. Two or three sentences in your own words are enough. If something was not perfect, you may mention it. It makes the rest more believable.' },
      { q: 'How do I ask a client for a testimonial?', a: 'Soon after a success, with one concrete reference to it. Offer to ask three questions and to write down the answers. Tell them where it will appear, and that nothing is published without their approval. Accept a no without asking why.' },
      { q: 'Can I use a testimonial without a name?', a: 'Yes, if there is a reason, such as privacy, and you say so. It is weaker, so let it contain a detail that sounds like real life. Never add an invented name. If you have to choose between anonymous and invented, there is no choice.' },
    ],
    takeaways: ['Problem, detail, difference.', 'Ask questions and not for “a testimonial”.', 'Let them approve the exact text.', 'Put it beside the doubt.', 'Never invent or buy one.'],
    cta: CTA_TRAINING,
  },

  {
    slug: 'how-to-give-a-presentation-2027',
    tag: 'Speaking',
    title: { before: 'How to Give a Presentation in 2027: ', em: 'One Message, Ten Slides, No Reading Aloud' },
    plainTitle: 'How to Give a Presentation in 2027: One Message, Ten Slides, No Reading Aloud',
    standfirst:
      '“I know you cannot read this, but …” Then why is it on the wall?',
    description:
      'How to give a presentation at work: find one message, build it on paper, make slides people can read, practise three times and deal with questions and failures.',
    ...PUBLISHED,
    readTime: '6 min read',
    image: '/journal/presentation-planner.png',
    related: ['how-to-start-a-speech-2027', 'sales-presentation-2027', 'farewell-speech-for-colleague-2027'],
    tldr:
      'To give a good presentation, decide first what people should know or do at the end, and write it as one sentence. Build three points around it, on paper, before you open any program. Use one idea for each slide, with large type and few words. Say the rest. Practise aloud three times, with a clock. Begin with something that concerns the listeners, stop before the time is up, and leave the last slide with your message on the wall during questions.',
    body: [
      h2('What do you need to know before you begin?'),
      table(
        ['Question', 'Why'],
        ['Who is sitting there, and what do they know?', 'You leave out half of it'],
        ['What should they do afterwards?', 'That is your last slide'],
        ['How many minutes, including questions?', '20 minutes mean 14 for you'],
        ['What are they worried about?', 'That is your beginning'],
        ['Would an email do?', 'Then write one']
      ),
      h2('How do you find the message?'),
      p('Finish this sentence: “If they remember only one thing tomorrow, it is that …” For example: “… we lose more orders through slow quotations than through high prices.” If you need two sentences, you have two presentations. Choose.'),
      h2('How do you build it?'),
      p('With paper, not with slides. An imagined talk of 14 minutes to the management:'),
      table(
        ['Part', 'Minutes', 'Content'],
        ['Beginning', '1', '“Last month, eleven customers chose someone else. I called all eleven”'],
        ['The message', '1', 'We are too slow and not too expensive'],
        ['Point 1', '3', 'What the eleven said'],
        ['Point 2', '3', 'Where the days go'],
        ['Point 3', '3', 'What it would cost to change'],
        ['Doubts', '1', '“You might say that we tried this in 2024”'],
        ['End', '2', 'The message again, and what I need from you today']
      ),
      p('Three points. If you have seven, the listeners will choose for themselves which three they keep.'),
      sheet(
        'presentation-planner',
        'Presentation planner with who listens, what they should do, one sentence, three points with proof, beginning, doubt, end and time',
        'A blank planner made for this article. Fill in “What should they do?” before you think about a picture.'
      ),
      h2('What makes a good slide?'),
      ul(
        'One idea. If you say “and on the right you can see”, make two of it.',
        'A sentence as the heading: “Most quotations take five days”, and not “Quotations: overview”.',
        'Type so large that it can be read from the back. 28 points is a good lower limit.',
        'One chart with one line coloured, and the others grey.',
        'No complete paragraphs. People read faster than you speak, and do not listen while they do it.',
        'The details go into a separate paper that you hand out afterwards.'
      ),
      p('Put the slides on the wall, walk to the last row and look. Whatever you cannot read there, take out.'),
      h2('How do you practise?'),
      ol(
        'Once aloud, alone, with a clock. It will be too long.',
        'Cut something. Not by speaking faster, but by leaving out a point.',
        'Once in front of somebody who does not know the subject. Ask what they remember.',
        'Once in the real room with the real cable.',
        'Learn the first two sentences and the last one by heart. Nothing else.'
      ),
      h2('What do you do with your hands, eyes and voice?'),
      p('Stand still when you say something important. Look at one person for a whole sentence, and then at another. Your hands may do what they do when you tell a story to a friend. Speak a little louder and slower than feels right, and pause after a number. If you are very nervous, there is a plan in the article on [stage fear](/blog/how-to-overcome-stage-fear-2027). Look at the people and not at the wall behind you. It knows the slides already.'),
      h2('What do you do when something goes wrong?'),
      table(
        ['What happens', 'What you do'],
        ['The projector stays dark', 'Begin without it. You have three points on a card'],
        ['You lose the thread', 'Drink some water, look at the card, say the last sentence again'],
        ['You only have half the time', 'Beginning, message, point 1, end'],
        ['A question you cannot answer', '“I do not know. I will write to you by Thursday”'],
        ['Someone gives a long speech', '“Thank you. What is your question?”, kindly'],
        ['Everybody looks at the phone', 'Stop. Ask a question. Wait']
      ),
      h2('How do you finish?'),
      p('Not with “That was it”, and not with a slide that says “Thank you” or “Questions?” Finish with your sentence and the request: “I need a yes today for a four-week trial.” Leave this slide up while people ask questions. Stop two minutes early. Nobody has ever complained.'),
      h2('Should AI make the slides?'),
      p('It can suggest an outline, shorten text and think of questions that the audience may ask. If you let it make everything, you will be standing in front of something that you do not know well. People notice at the first question. Check every figure, and put in your own examples.'),
      h2('When should you not give a presentation?'),
      p('When a decision needs a discussion: send two pages beforehand and use the time to talk. When there are three people: sit down at a table with one sheet of paper. And when you would only be reading aloud what is on the slides, send the slides, and give everyone half an hour of their life back.'),
      note('My interest in this', 'Speaking at business events is part of my work. This article is about presentations at work, where the content matters more than the stage.'),
    ],
    faqs: [
      { q: 'How many slides do I need for a 10 minute presentation?', a: 'About five to ten, with one idea on each. The number matters less than whether you can do it without hurry. Say it aloud with a clock. If you are over the time, take out a point and not only a slide.' },
      { q: 'How do I start a presentation?', a: 'With something that concerns the people in the room: a number, a short true story or a question. Your name and the agenda can wait for the second sentence. Learn the beginning by heart, because that is when you are most nervous.' },
      { q: 'Is it all right to use notes?', a: 'Yes. A card with your three points and the figures looks prepared. Do not write out whole sentences, or you will read them. If you have to read something exactly, such as a quotation, say so and read it slowly.' },
    ],
    takeaways: ['One sentence that should stay.', 'Paper first, slides later.', 'One idea on each slide.', 'Aloud, three times, with a clock.', 'End with your request, two minutes early.'],
    cta: CTA_SPEAKING,
  },
];
