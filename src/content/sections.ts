import { posts, type Post } from './posts';

/**
 * How the Journal is arranged. Each post belongs to exactly one section; the
 * build fails if a new post is missing here or listed twice.
 */
const plan: { id: string; title: string; text: string; slugs: string }[] = [
  {
    id: 'finding-customers',
    title: 'Finding and winning customers',
    text: 'From the first sentence to a signed order.',
    slugs: `how-to-sell-a-product-2027 elevator-pitch-examples-2027 consultative-selling-2027 spin-selling-2027 personal-selling-2027 sales-script-2027 lead-qualification-2027 sales-presentation-2027
      business-proposal-format-2027 how-to-write-a-quotation-2027 how-to-handle-sales-objections-2027 sales-closing-techniques-2027
      exhibition-stall-ideas-2027 whatsapp-marketing-message-2027 how-to-ask-for-referrals-2027 b2b-cold-email-rules-by-country-2027
      how-to-get-overseas-clients-2027`,
  },
  {
    id: 'sales-team',
    title: 'Running and training a sales team',
    text: 'Stages, numbers, coaching and pay.',
    slugs: `sales-pipeline-stages-2027 sales-funnel-2027 sales-manager-responsibilities-2027 sales-kpis-for-small-teams-2027 sales-forecasting-methods-2027
      sales-training-program-2027 how-to-train-a-sales-team-2026 how-to-train-sales-team-on-products-2027
      virtual-sales-training-2027 sales-workshop-agenda-2027 b2b-sales-training-topics-2027
      how-to-coach-a-salesperson-2027 sales-interview-questions-2027 sales-incentive-plan-2027
      how-to-compare-sales-training-companies-2027 how-to-manage-distributors-2027 channel-sales-2027`,
  },
  {
    id: 'keeping-customers',
    title: 'Keeping customers',
    text: 'Service, feedback and the second order.',
    slugs: `customer-retention-strategies-2027 customer-service-skills-2027 telephone-etiquette-2027 thank-you-message-to-customer-2027 customer-journey-map-example-2027 customer-feedback-questions-2027
      net-promoter-score-calculation-2027 how-to-handle-angry-customers-2027 key-account-management-2027 service-level-agreement-example-2027
      cross-selling-and-upselling-2027`,
  },
  {
    id: 'money-and-stock',
    title: 'Money, pricing and stock',
    text: 'Worked examples in rupees, with a sheet for each.',
    slugs: `how-to-price-a-product-2027 cost-sheet-format-2027 marginal-costing-2027 how-to-calculate-profit-margin-2027 break-even-point-formula-2027 unit-economics-2027 payback-period-formula-2027
      cash-flow-forecast-2027 working-capital-cycle-2027 how-to-ask-a-client-for-payment-2027 petty-cash-book-format-2027
      reorder-level-formula-2027 abc-analysis-of-inventory-2027 economic-order-quantity-formula-2027 stock-register-format-2027 inventory-turnover-ratio-2027 dead-stock-2027 purchase-order-format-2027 vendor-evaluation-form-2027`,
  },
  {
    id: 'people-and-meetings',
    title: 'People, meetings and planning',
    text: 'Hiring, handing over work, and meetings that end on time.',
    slugs: `leadership-qualities-2027 team-leader-responsibilities-2027 how-to-improve-communication-skills-2027 how-to-write-a-job-description-2027 employee-onboarding-checklist-2027 skill-matrix-2027 training-needs-analysis-2027 performance-appraisal-form-2027 360-degree-feedback-2027 employee-retention-strategies-2027 employee-engagement-activities-2027
      exit-interview-questions-2027 delegation-of-work-2027 meeting-agenda-format-2027
      minutes-of-meeting-format-2027 how-to-write-a-report-2027 memo-format-2027 daily-standup-meeting-2027 okr-examples-2027 vision-and-mission-statement-examples-2027 gantt-chart-example-2027 stakeholder-mapping-2027 email-etiquette-2027`,
  },
  {
    id: 'ai',
    title: 'AI at work',
    text: 'What to use it for, what to keep away from it, and how to check.',
    slugs: `ai-tools-for-small-business-2027 how-to-write-a-prompt-2027 how-to-integrate-ai-into-a-small-business-2026
      ai-policy-for-small-teams-2027 ai-hallucination-examples-2027 ai-training-for-employees-2027
      ai-workshop-for-business-2027 chatgpt-for-excel-2027 ai-for-accounting-2027 ai-for-hr-2027
      ai-for-customer-service-2027 ai-in-manufacturing-2027 how-to-hire-an-ai-consultant-2027 dpdp-act-for-smes-using-ai-tools-2026
      how-to-get-recommended-by-chatgpt-and-google-ai-mode-2026`,
  },
  {
    id: 'automation-and-process',
    title: 'Automation and better processes',
    text: 'Improve the work first, then automate what is left.',
    slugs: `how-to-write-an-sop-2027 kaizen-examples-2027 5s-in-workplace-2027 poka-yoke-examples-2027 lead-time-vs-cycle-time-2027 time-and-motion-study-2027 total-productive-maintenance-2027 oee-calculation-2027 root-cause-analysis-example-2027
      quality-control-checklist-2027 business-automation-tools-2027 automation-vs-ai-agent-which-do-you-need-2026
      why-business-automation-fails-2026 whatsapp-business-automation-2027 crm-for-small-business-2027
      excel-dashboard-for-sales-2027 conditional-formatting-excel-2027 how-to-hire-an-automation-consultant-2027
      digital-transformation-training-2027 what-digital-transformation-means-for-an-sme-2026`,
  },
  {
    id: 'brand',
    title: 'Brand and marketing',
    text: 'What you stand for, and how to show it.',
    slugs: `brand-positioning-2027 marketing-plan-example-2027 customer-segmentation-2027 brand-equity-2027 brand-architecture-2027 brand-audit-2027 unique-selling-proposition-2027 tagline-examples-2027 what-founders-get-wrong-about-brand-2026
      how-to-write-a-brand-story-2027 linkedin-headline-examples-2027 customer-persona-2027 competitor-analysis-example-2027
      how-to-run-a-branding-workshop-2027 brand-guidelines-example-2027 packaging-design-ideas-2027 visual-merchandising-2027
      company-profile-format-2027 product-catalogue-design-2027 how-to-write-a-case-study-2027 testimonial-examples-2027
      what-does-a-brand-consultant-do-2027 marketing-consultant-for-small-business-2027`,
  },
  {
    id: 'starting-and-advice',
    title: 'Starting up and getting advice',
    text: 'Testing an idea, and choosing whom to listen to.',
    slugs: `market-research-for-small-business-2027 swot-analysis-example-2027 minimum-viable-product-examples-2027
      how-to-find-product-market-fit-2026 startup-consultant-2027 how-to-find-a-business-mentor-2027
      trainer-coach-or-consultant-2027 business-consultant-for-small-business-2027
      how-to-choose-an-online-business-coach-2027 working-with-a-consultant-in-another-country-2027`,
  },
  {
    id: 'speaking-and-podcasts',
    title: 'Speaking and podcasts',
    text: 'On a stage, on a screen and behind a microphone.',
    slugs: `public-speaking-tips-2027 how-to-start-a-speech-2027 impromptu-speech-2027 storytelling-techniques-2027 how-to-give-a-presentation-2027 how-to-overcome-stage-fear-2027 welcome-speech-for-event-2027 farewell-speech-for-colleague-2027 event-planning-checklist-2027
      how-to-brief-a-keynote-speaker-2027 virtual-keynote-speaker-2027 how-to-start-a-business-podcast-2027
      podcast-name-ideas-2027 podcast-script-2027 podcast-guesting-for-founders-2026
      how-to-get-on-podcasts-as-a-guest-2026 podcast-guest-pitch-template-2026
      podcast-guest-application-what-hosts-look-for-2026 podcast-guest-one-sheet-2026
      how-to-prepare-for-a-podcast-interview-2026`,
  },
];

const bySlug = new Map(posts.map((p) => [p.slug, p]));
const seen = new Set<string>();

export const sections = plan.map(({ slugs, ...section }) => ({
  ...section,
  posts: slugs.split(/\s+/).map((slug): Post => {
    const post = bySlug.get(slug);
    if (!post) throw new Error(`sections.ts: no post called ${slug}`);
    if (seen.has(slug)) throw new Error(`sections.ts: ${slug} is listed twice`);
    seen.add(slug);
    return post;
  }),
}));

const missing = posts.filter((p) => !seen.has(p.slug)).map((p) => p.slug);
if (missing.length) {
  throw new Error(`sections.ts: add to a section: ${missing.join(', ')}`);
}

/**
 * Posts for the read-next block: up to three chosen by hand, in the order they
 * are written, then the next one in the same section. The last one goes round
 * the section in a ring, so that every post is linked from at least one other.
 */
export function readNext(post: Post): Post[] {
  const section = sections.find((s) => s.posts.includes(post))!.posts;
  const at = section.indexOf(post);
  const neighbour = section[(at + 1) % section.length];
  const chosen = (post.related ?? [])
    .map((slug) => bySlug.get(slug))
    .filter((p): p is Post => Boolean(p) && p !== post && p !== neighbour)
    .slice(0, 3);
  const list = [...chosen, neighbour];
  for (let i = 2; list.length < 4 && i < section.length; i++) {
    const next = section[(at + i) % section.length];
    if (!list.includes(next)) list.push(next);
  }
  return list;
}
