export const GYM_INFO = {
  brandName: 'Strong Physique Fitness',
  brandSuffix: 'Pro',
  fullName: 'Strong Physique Fitness Gym',
  hashtag: '#SPFFamily',
  tagline: 'The fastest growing fitness community in downtown Lemery',
  priceHoldPromise: 'Kami na lang ang hindi nagtataas ng presyo — para tuloy-tuloy ang progress mo.',
  promoValidUntil: 'December 31, 2026',
  motto: 'Quality coaching. Affordable. Walang compromise.',
  yearsStrong: '7+',
  coachYears: '13',
  certCount: '10',
  followers: '2.1K+',
  addressLine1: '2nd Level of AUB & Watsons',
  addressLine2: 'Illustre Avenue, District III, Lemery, Batangas 4209',
  coordinates: {
    lat: 13.881678857219,
    lng: 120.91495,
  },
  hours: {
    weekdays: 'Monday – Saturday: 6:30 AM – 9:30 PM',
    sunday: 'Sunday: Closed',
    note: 'Mon–Sat floor hours posted May 1 (appointments confirmed via Messenger).',
  },
  phoneDisplay: '0956-842-8080',
  phoneHref: 'tel:+639568428080',
  email: 'strongphysiquefitness@gmail.com',
  emailHref: 'mailto:strongphysiquefitness@gmail.com',
  facebookUrl: 'https://www.facebook.com/Strongphysiquefitnessgym',
  messengerBaseUrl: 'https://m.me/Strongphysiquefitnessgym',
  instagramHandle: '@strongphysiquefitness',
  instagramUrl: 'https://www.instagram.com/strongphysiquefitness',
  tiktokHandle: '@Jerraldfitness',
  tiktokUrl: 'https://www.tiktok.com/@Jerraldfitness',
};

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  priceFormatted: string;
  period: string;
  tier: 'pass' | 'membership' | 'coaching';
  badge?: string;
  savings?: string;
  shortDesc: string;
  features: string[];
  highlighted?: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'walk-in',
    name: 'Walk-in Trial',
    price: 100,
    priceFormatted: '₱100',
    period: 'per session',
    tier: 'pass',
    shortDesc: 'Try the floor, meet Coach Jerrald, and feel the #SPFFamily vibe.',
    features: ['Full gym floor access', 'Functional & turf zone', 'No commitment'],
  },
  {
    id: 'weekly',
    name: 'Weekly Pass',
    price: 350,
    priceFormatted: '₱350',
    period: '7 days',
    tier: 'pass',
    savings: 'Ideal for short stays',
    shortDesc: 'Train all week in Downtown Lemery without locking into a month.',
    features: ['Mon–Sat unlimited entry', 'Full equipment access', 'Friendly community'],
  },
  {
    id: 'half-month',
    name: 'Half-Month',
    price: 600,
    priceFormatted: '₱600',
    period: '15 days',
    tier: 'pass',
    savings: 'Save vs walk-in',
    shortDesc: 'A solid two-week ramp-up before committing to your routine.',
    features: ['15 days floor access', 'Strength & conditioning zones', 'Water refill station'],
  },
  {
    id: 'monthly',
    name: 'Monthly Membership',
    price: 1000,
    priceFormatted: '₱1,000',
    period: 'per month',
    tier: 'membership',
    badge: 'Most Popular',
    savings: 'Only ~₱38/day (Mon–Sat)',
    shortDesc: 'Our unchanged flagship rate for consistent progress all month long.',
    features: [
      'Unlimited Mon–Sat gym access',
      'Clean, uncrowded 2nd-floor studio',
      'Strength, free weights & turf zone',
      'Basic floor guidance from coaches',
    ],
  },
  {
    id: 'three-months',
    name: 'Basic 3 Months',
    price: 2500,
    priceFormatted: '₱2,500',
    period: '3 months',
    tier: 'membership',
    savings: 'Save ₱500 vs monthly',
    shortDesc: 'Commit to a full 90-day training block and lock in your rate.',
    features: [
      '90 days unlimited Mon–Sat access',
      '₱833/month effective rate',
      'Free initial orientation',
      'Full access to #SPFFamily events',
    ],
  },
  {
    id: 'six-months',
    name: 'Basic 6 Months',
    price: 4500,
    priceFormatted: '₱4,500',
    period: '6 months',
    tier: 'membership',
    badge: 'Limited Offer',
    savings: 'Save ₱1,500 vs monthly (₱750/mo)',
    shortDesc: 'Half a year of iron-clad consistency at a locked-in promo rate.',
    features: [
      '180 days unlimited Mon–Sat access',
      '₱750/month effective rate',
      'Priority schedule guidance',
      'Long-term rate protection',
    ],
  },
  {
    id: 'one-year',
    name: 'Basic 1 Year',
    price: 8500,
    priceFormatted: '₱8,500',
    period: '1 year',
    tier: 'membership',
    badge: 'Best Value',
    savings: 'Save ₱3,500 vs monthly (~₱708/mo)',
    shortDesc: 'Our lowest rate of the year — commit for 12 full months before the Dec 31 promo ends.',
    features: [
      '12 months unlimited Mon–Sat access',
      'Lowest effective rate (~₱708/month)',
      'Priority schedule guidance',
      'Full-year rate lock',
    ],
  },
  {
    id: 'pt-3-months',
    name: '3 Months Personal Training',
    price: 15000,
    priceFormatted: '₱15,000',
    period: '3 months',
    tier: 'coaching',
    badge: 'Starter PT',
    savings: 'Direct with Coach Jerrald',
    shortDesc: 'Structured natural body transformation with macro monitoring, form mastery, and strict accountability.',
    features: [
      'Dedicated 1-on-1 sessions with Coach Jerrald',
      'Custom carb-cycle & macro nutrition plan',
      'Proper progression & rehab-safe form',
      'Weekly progress check-ins & accountability',
    ],
  },
  {
    id: 'pt-6-months',
    name: '6 Months Personal Training',
    price: 30000,
    priceFormatted: '₱30,000',
    period: '6 months',
    tier: 'coaching',
    badge: '+1 Month Free',
    highlighted: true,
    savings: '7 months total 1-on-1 coaching',
    shortDesc: 'Consistency lang! Build lasting strength and visible recomp with a full bonus month included.',
    features: [
      '6 months + 1 month FREE (7 months total)',
      'Dedicated 1-on-1 coaching with Coach Jerrald',
      'Updated macro & carb-cycle adjustments',
      'Bi-weekly body recomp & strength tracking',
    ],
  },
  {
    id: 'pt-12-months',
    name: '12 Months Personal Training',
    price: 68000,
    priceFormatted: '₱68,000',
    period: '12 months',
    tier: 'coaching',
    badge: '+3 Months Free',
    savings: '15 months total 1-on-1 coaching',
    shortDesc: 'Complete lifestyle and physique overhaul backed by 3 full bonus months of direct coaching.',
    features: [
      '12 months + 3 months FREE (15 months total)',
      'Full-year 1-on-1 coaching with Coach Jerrald',
      'Phase-by-phase cut, bulk & maintenance plans',
      'Priority scheduling & direct accountability',
    ],
  },
];

export const COACH_INFO = {
  name: 'Jerrald Matanguihan',
  nickname: 'Coach Jerrald',
  role: 'Founder & Head Coach',
  experience: 'Almost 13 Years in the Fitness Industry',
  quote:
    'As a Personal Trainer, my goal is to do a 1-on-1 coaching program and teach you the way to improve yourself along your journey.',
  bio: 'Leading by example in Downtown Lemery, Coach Jerrald combines almost 13 years of hands-on coaching with evidence-based programming and natural nutrition — no fat burners, no magic pills, just sustainable discipline.',
  certifications: [
    'Certified Personal Trainer (CPT)',
    'Certified Fitness Coach',
    'Certified Nutritionist (Sport / Obesity / Nutrition)',
    'Certified Functional Fitness Coach',
    'Certified Body Building / Rehab / Sports Coach',
    'Certified CPR / AED First Aider',
    'Certified Body Recomp Specialist',
    'Certified Strength & Conditioning Coach (CSCS)',
    'Certified K1 Kickboxing Instructor',
    'PSC National Coach Level 1 (NSCC)',
  ],
};

export interface TransformationStory {
  id: string;
  name: string;
  tag: string;
  duration: string;
  beforeMetric: string;
  afterMetric: string;
  deltaLabel: string;
  headline: string;
  summary: string;
  methodPoints: string[];
  image: string;
  imageAlt: string;
  photoNote?: string;
}

export const TRANSFORMATIONS: TransformationStory[] = [
  {
    id: 'edelyn',
    name: 'Ate Edelyn Dolores Diel',
    tag: 'Natural Fat Loss',
    duration: '14 Weeks',
    beforeMetric: '84.7 kg',
    afterMetric: '65.0 kg',
    deltaLabel: '-19.7 kg',
    headline: 'Almost 20 kg lost — zero fat burners, zero shortcuts.',
    summary:
      'Through properly monitored macros, disciplined strength training, and a structured routine built around her real schedule, Ate Edelyn dropped from 84.70 kg to 65 kg in just 14 weeks.',
    methodPoints: [
      'No fat burners or magic pills',
      'Macro-monitored nutrition plan',
      'Consistent 1-on-1 accountability',
    ],
    image: '/images/transform-edelyn-real.png',
    imageAlt: 'Ate Edelyn Dolores Diel real 14-week before and after transformation collage from Facebook',
  },
  {
    id: 'jerrald',
    name: 'Coach Jerrald Matanguihan',
    tag: 'Project: Fit Fat to Fit 2',
    duration: '90 Days',
    beforeMetric: '105.0 kg',
    afterMetric: '77.0 kg',
    deltaLabel: '-28.0 kg',
    headline: 'A coach who lives the discipline he teaches every day.',
    summary:
      'Over 90 relentless days, Coach Jerrald transformed from 105 kg down to 77 kg while prepping for the 2027 competition stage — proving that the SPF coaching protocol delivers under real-world pressure.',
    methodPoints: [
      'Structured 90-day body recomp block',
      'Carb-cycling & modified diet protocol',
      'Road to 2027 competition prep',
    ],
    image: '/images/transform-jerrald-real.png',
    imageAlt: 'Coach Jerrald Matanguihan real before and after transformation collage showing 105 kg to 82 kg progress',
    photoNote: 'Progress collage from Coach Jerrald’s Facebook (105 kg → 82 kg milestone during the 90-day cut to 77 kg).',
  },
  {
    id: 'nanay-fe',
    name: 'Nanay Fe',
    tag: 'Senior Strength',
    duration: '74–77 Years Old',
    beforeMetric: '74 yrs',
    afterMetric: '77 yrs',
    deltaLabel: 'Still Lifting',
    headline: 'Age is just a number. No excuses.',
    summary:
      'One of the most inspiring pillars of the #SPFFamily, Nanay Fe shows up for coached leg days and functional mobility sessions — proving strength training is for every generation in Lemery.',
    methodPoints: [
      'Joint-safe functional & rehab programming',
      'Coach-supervised leg & balance sessions',
      'Welcoming multi-generational community',
    ],
    image: '/images/transform-nanay-fe-real.png',
    imageAlt: 'Nanay Fe training on the squat machine with Coach Jerrald spotting her at Strong Physique Fitness Gym',
    photoNote: 'Real frame from Strong Physique Fitness Gym’s Facebook Reel featuring Nanay Fe.',
  },
  {
    id: 'carla',
    name: 'Carla Joan Hawak',
    tag: '3-Month PT Program',
    duration: '3 Months',
    beforeMetric: 'Day 1',
    afterMetric: 'Month 3',
    deltaLabel: 'PT Graduate',
    headline: 'Built stronger habits through strict, supportive coaching.',
    summary:
      'Across a focused 3-month Personal Training block, Carla mastered proper lifting mechanics, stayed accountable to every session, and experienced firsthand what guided training can unlock.',
    methodPoints: [
      'Form mastery & proper basic programming',
      'Strict coaching protocols with zero guesswork',
      'Sustainable confidence on the gym floor',
    ],
    image: '/images/transform-carla-real.png',
    imageAlt: 'Carla Joan Hawak performing squats during her 3-month personal training program at Strong Physique Fitness Gym',
    photoNote: 'Real frame from Strong Physique Fitness Gym’s Facebook Reel.',
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  date: string;
  quote: string;
  highlight: string;
}

export const MEMBER_REVIEWS: ReviewItem[] = [
  {
    id: 'ra-suarez',
    author: 'RA Suarez',
    date: 'Facebook Recommendation',
    highlight: 'Not overcrowded • Malinis at mabango',
    quote:
      'Not overcrowded— Mabait yung owner at mga member— Malinis at mabango— Magaling din magturo instructor—',
  },
  {
    id: 'athan-matira',
    author: 'Athan Matira',
    date: 'Facebook Recommendation',
    highlight: 'Madidisiplina ka pa',
    quote:
      'Dito masarap mag buhat magaling instructor madidisiplina ka pa. kaya Dito na kayu mag buhat kung gusto nyu maging fit at healthy mababaet pa mga tao.',
  },
  {
    id: 'armyr-encarnacion',
    author: 'Armyr Encarnacion',
    date: 'Facebook Recommendation',
    highlight: 'Mabait ang mga tao',
    quote: 'Mabait ang mga tao, magaling ang instructor, malinis ang lugar.',
  },
];

export const FACILITY_HIGHLIGHTS = [
  {
    title: 'Uncrowded 2nd-Floor Studio',
    desc: 'Focus on your sets without waiting on every rack or bench — located right above AUB & Watsons.',
  },
  {
    title: 'Clean & Fresh Environment',
    desc: 'Praised by members as "malinis at mabango" with matte black rubber flooring and natural daylight.',
  },
  {
    title: 'Full Strength & Free Weights',
    desc: 'Cable crossover dual-pulley rig, pull-up station, adjustable benches, hex dumbbells, kettlebells, and EZ curl bars.',
  },
  {
    title: 'Functional Green Turf Zone',
    desc: 'Glass-partitioned conditioning strip built for mobility, core work, senior training, and athletic drills.',
  },
  {
    title: 'Water Station & CCTV Security',
    desc: 'Stay hydrated during heavy sessions inside a safe, well-monitored, welcoming training space.',
  },
  {
    title: 'Welcoming #SPFFamily Culture',
    desc: 'Students, working professionals, bodybuilders, and seniors training side-by-side with zero intimidation.',
  },
];

export type RecommenderGoalId = 'fat-loss' | 'muscle' | 'beginner' | 'senior';
export type RecommenderStyleId = 'self-guided' | 'coached';

export interface RecommenderGoal {
  id: RecommenderGoalId;
  label: string;
  desc: string;
}

export const RECOMMENDER_GOALS: RecommenderGoal[] = [
  {
    id: 'fat-loss',
    label: 'Fat Loss & Recomp',
    desc: 'Drop body fat naturally with sustainable nutrition & strength.',
  },
  {
    id: 'muscle',
    label: 'Muscle & Strength',
    desc: 'Build lean size, power, and structured hypertrophy.',
  },
  {
    id: 'beginner',
    label: 'Beginner Foundation',
    desc: 'Learn proper form safely inside a friendly, uncrowded gym.',
  },
  {
    id: 'senior',
    label: 'Senior / Functional',
    desc: 'Improve mobility, balance, and everyday joint-safe strength.',
  },
];

export const RECOMMENDER_STYLES: { id: RecommenderStyleId; label: string; desc: string }[] = [
  {
    id: 'self-guided',
    label: 'Self-Guided Gym Floor',
    desc: 'Train on your own schedule with our affordable membership rates.',
  },
  {
    id: 'coached',
    label: '1-on-1 Coached Program',
    desc: 'Work directly with Coach Jerrald for custom macros, form & accountability.',
  },
];

export interface RecommendationResult {
  planId: string;
  programTitle: string;
  whyItFits: string;
  bonusNote: string;
}

export function getRecommendation(
  goal: RecommenderGoalId,
  style: RecommenderStyleId
): RecommendationResult {
  if (style === 'coached') {
    const map: Record<RecommenderGoalId, RecommendationResult> = {
      'fat-loss': {
        planId: 'pt-3-months',
        programTitle: '16-Week Style Body Recomp & Carb Cycling',
        whyItFits:
          'Direct 1-on-1 coaching with macro monitoring — the exact natural system behind Ate Edelyn’s 19.7 kg drop and Coach Jerrald’s 90-day transformation.',
        bonusNote: 'Zero fat burners required. Pure discipline & coached accountability.',
      },
      muscle: {
        planId: 'pt-3-months',
        programTitle: 'Bodybuilding & Strength Specialist Program',
        whyItFits:
          'Work directly with a PSC Level 1 & CSCS-certified coach on progressive overload, hypertrophy splits, and recovery tailored to your frame.',
        bonusNote: 'Includes nutrition targets for clean weight gain and muscle retention.',
      },
      beginner: {
        planId: 'pt-3-months',
        programTitle: 'Proper Basic Fitness Programming (1-on-1)',
        whyItFits:
          'Skip the guesswork and injury risk. Master every compound lift, breathing cue, and workout habit under Coach Jerrald’s watchful eye.',
        bonusNote: 'Walk out after 3 months with lifelong training confidence.',
      },
      senior: {
        planId: 'pt-3-months',
        programTitle: 'Functional Mobility & Rehab-Safe Strength',
        whyItFits:
          'Inspired by our #SPFFamily senior athletes like Nanay Fe — gentle, progressive, CPR/AED-certified coaching designed to build real-life strength safely.',
        bonusNote: 'Individually paced for joint comfort, balance, and energy.',
      },
    };
    return map[goal];
  }

  const selfMap: Record<RecommenderGoalId, RecommendationResult> = {
    'fat-loss': {
      planId: 'six-months',
      programTitle: '6-Month Transformation Consistency Pass',
      whyItFits:
        'Lasting fat loss rewards showing up week after week. Lock in our lowest effective rate at ₱750/month and save ₱1,500 vs paying monthly.',
      bonusNote: 'Unchanged price-hold rate — Mon to Sat, 6:30 AM to 9:30 PM.',
    },
    muscle: {
      planId: 'three-months',
      programTitle: 'Basic 3-Month Strength Block',
      whyItFits:
        'A full 90-day cycle is ideal for measurable strength and physique progression. Save ₱500 vs monthly while accessing all racks, cables, and free weights.',
      bonusNote: 'Upgrade anytime to 1-on-1 PT if you want custom coaching.',
    },
    beginner: {
      planId: 'monthly',
      programTitle: 'Monthly Membership + Trial First',
      whyItFits:
        'Start comfortably with our flagship ₱1,000/month rate (only ~₱38 per training day) — or drop in for a ₱100 walk-in session first to feel the vibe.',
      bonusNote: 'Friendly, uncrowded studio where every beginner feels welcome.',
    },
    senior: {
      planId: 'monthly',
      programTitle: 'Monthly Flexible Studio Membership',
      whyItFits:
        'Train in a clean, uncrowded 2nd-floor space with green turf for mobility and coaches nearby. Start flexible at ₱1,000/month with zero long contract.',
      bonusNote: 'Daytime hours from 6:30 AM are extra calm and comfortable.',
    },
  };
  return selfMap[goal];
}
