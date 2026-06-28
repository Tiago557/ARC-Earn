import { Bounty, UserProfile, PayoutRecord, ActivityRecord } from './types';

const ARC_EARN_AVATAR = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 96 96%22%3E%3Crect width=%2296%22 height=%2296%22 rx=%2224%22 fill=%22%230A0B0F%22/%3E%3Ccircle cx=%2248%22 cy=%2248%22 r=%2234%22 fill=%22%232775CA%22 fill-opacity=%22.18%22 stroke=%22%2360A5FA%22 stroke-width=%223%22/%3E%3Cpath d=%22M30 62 45 28h6l15 34h-8l-3-8H41l-3 8h-8Zm14-15h8l-4-10-4 10Z%22 fill=%22%2360A5FA%22/%3E%3C/svg%3E';

export const MOCK_BOUNTIES: Bounty[] = [
  {
    id: 'bounty-1',
    title: 'Landing Page Hero 3D Spline Animation & Glassmorphism UI',
    description: 'We need a high-end interactive 3D hero asset for an upcoming Arc Earn launch on the Arc testnet. Must feature responsive lighting, subtle grain, and seamless integration with Next.js & TailwindCSS.',
    rewardUSDC: 150,
    category: 'Design',
    creatorName: 'Arc Earn Studio',
    creatorAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x71C...89A1',
    difficulty: 'Expert',
    timeRemaining: '2 days left',
    deadline: 'June 28, 2026',
    applicantsCount: 14,
    status: 'Open',
    tags: ['UI/UX', 'Spline', '3D Design', 'DeFi'],
    createdDate: 'June 22, 2026',
    requirements: [
      'Provide Figma prototypes and exported WebGL/Spline scene',
      'Optimize asset bundle size under 1.5MB for mobile devices',
      'Include dark mode lighting variations matching #0A0B0F palettes'
    ]
  },
  {
    id: 'bounty-2',
    title: 'AI Research Report for Arc Earn Bounty Markets',
    description: 'Conduct an exhaustive analysis of Arc Earn bounty market design. Deliver a structured 15-page markdown dossier with reward matrix comparison and risk profiling.',
    rewardUSDC: 450,
    category: 'Research & AI',
    creatorName: 'Arc Earn Labs',
    creatorAvatar: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x44B...10CE',
    difficulty: 'Intermediate',
    timeRemaining: '4 days left',
    deadline: 'June 30, 2026',
    applicantsCount: 9,
    status: 'Open',
    tags: ['DeFi', 'Tokenomics', 'Research', 'AI Analysis'],
    createdDate: 'June 21, 2026',
    requirements: [
      'Detailed breakdown of fee structures and Arc Earn revenue models',
      'Synthesize key takeaways into 5 executive presentation slides',
      'Cite verifiable on-chain data metrics from Dune or Nansen'
    ]
  },
  {
    id: 'bounty-3',
    title: 'Full Smart Contract Security & Gas Optimization UI Audit',
    description: 'Perform a comprehensive frontend UX audit reviewing wallet connection edge cases, transaction simulation states, and signature requests for our stablecoin staking vault.',
    rewardUSDC: 800,
    category: 'Audit',
    creatorName: 'Nexus Shield Security',
    creatorAvatar: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x99D...43F2',
    difficulty: 'Expert',
    timeRemaining: '1 day left',
    deadline: 'June 26, 2026',
    applicantsCount: 6,
    status: 'Open',
    tags: ['Security', 'UX Audit', 'Ethers.js', 'Web3'],
    createdDate: 'June 20, 2026',
    requirements: [
      'Identify potential phishing or blind-signing UX vulnerabilities',
      'Provide actionable code remediation snippets in React/TypeScript',
      'Verify compatibility across MetaMask, Rabby, and Phantom wallets'
    ]
  },
  {
    id: 'bounty-4',
    title: 'Translate Whitepaper & Governance Docs to Japanese & Korean',
    description: 'Translate our Core Architecture Whitepaper v2.4 (approx. 6,500 words) into native technical Japanese and Korean with precise crypto terminology.',
    rewardUSDC: 350,
    category: 'Content & Copy',
    creatorName: 'Arcana DAO',
    creatorAvatar: ARC_EARN_AVATAR,
    creatorAddress: '0x12A...99EE',
    difficulty: 'Intermediate',
    timeRemaining: '5 days left',
    deadline: 'July 2, 2026',
    applicantsCount: 18,
    status: 'Open',
    tags: ['Localization', 'Translation', 'Governance', 'DAO'],
    createdDate: 'June 23, 2026',
    requirements: [
      'Must have verifiable translation portfolio in Web3 DeFi space',
      'Glossary alignment check with Arc testnet community terms',
      'Format output neatly in GitBook compatible markdown'
    ]
  },
  {
    id: 'bounty-5',
    title: 'Develop Zero-Knowledge Proof (ZKP) Explainer Video & Copy',
    description: 'Craft an engaging 90-second animated explainer script and storyboard illustrating how confidential USDC transfers function within the Arc ecosystem.',
    rewardUSDC: 600,
    category: 'Marketing',
    creatorName: 'Cipher Labs',
    creatorAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x88E...77B1',
    difficulty: 'Intermediate',
    timeRemaining: '3 days left',
    deadline: 'June 29, 2026',
    applicantsCount: 11,
    status: 'In Progress',
    tags: ['Video', 'Storytelling', 'Zero-Knowledge', 'Copywriting'],
    createdDate: 'June 19, 2026',
    requirements: [
      'Script must balance technical accuracy with accessible metaphors',
      'Include moodboard and visual style guide references',
      'Voiceover pacing notes required for audio sync'
    ]
  },
  {
    id: 'bounty-6',
    title: 'Implement Dune Analytics Dashboard for USDC Bounty Velocity',
    description: 'Construct a public live Dune SQL dashboard tracking total bounty creation volume, average settlement times, and earner retention rates on Arc Earn.',
    rewardUSDC: 500,
    category: 'Development',
    creatorName: 'Arc Core Metrics',
    creatorAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x33C...55A9',
    difficulty: 'Expert',
    timeRemaining: '6 days left',
    deadline: 'July 3, 2026',
    applicantsCount: 8,
    status: 'Open',
    tags: ['Dune SQL', 'Analytics', 'On-chain Data', 'PostgreSQL'],
    createdDate: 'June 24, 2026',
    requirements: [
      'Clean parameterized SQL queries with materialized views',
      'Include visual bar charts and cumulative TVL line graphs',
      'Document query logic for community verification'
    ]
  },
  {
    id: 'bounty-7',
    title: 'Design Minimalist Iconography Pack (80+ Crypto Icons)',
    description: 'Design a bespoke, crisp vector icon set representing stablecoins, reputation tiers, gas boosters, and reputation badges adhering to Arc Earn glass aesthetics.',
    rewardUSDC: 750,
    category: 'Design',
    creatorName: 'Studio Glass',
    creatorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0xAA1...22D4',
    difficulty: 'Intermediate',
    timeRemaining: '4 days left',
    deadline: 'July 1, 2026',
    applicantsCount: 22,
    status: 'Open',
    tags: ['Iconography', 'Vector', 'Figma', 'Design System'],
    createdDate: 'June 22, 2026',
    requirements: [
      'Deliver SVG, PNG (2x/3x), and organized Figma component library',
      'Stroke width consistency (1.5px standard) across all glyphs',
      'Include linear and duo-tone glow variations'
    ]
  },
  {
    id: 'bounty-8',
    title: 'Summarize 100+ Governance Forum Threads into AI Digest',
    description: 'Build an automated Python script utilizing Gemini API to scrape, cluster, and summarize weekly DAO discussions into a clean 5-minute newsletter.',
    rewardUSDC: 400,
    category: 'Research & AI',
    creatorName: 'GovScan Network',
    creatorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x55F...88C3',
    difficulty: 'Beginner',
    timeRemaining: '3 days left',
    deadline: 'June 29, 2026',
    applicantsCount: 15,
    status: 'Open',
    tags: ['Python', 'Gemini AI', 'Automation', 'NLP'],
    createdDate: 'June 23, 2026',
    requirements: [
      'Handle Discourse forum API pagination gracefully',
      'Prompt engineering must eliminate fluff and highlight sentiment',
      'Export ready-to-send HTML and plain markdown formats'
    ]
  },
  {
    id: 'bounty-9',
    title: 'Write Technical Tutorial: Building Stablecoin Bounties with Arc SDK',
    description: 'Author an in-depth developer guide showing how third-party dApps can programmatically spawn USDC bounties using our TypeScript SDK.',
    rewardUSDC: 300,
    category: 'Content & Copy',
    creatorName: 'DevRel Guild',
    creatorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x77B...11A2',
    difficulty: 'Intermediate',
    timeRemaining: '5 days left',
    deadline: 'July 2, 2026',
    applicantsCount: 7,
    status: 'Open',
    tags: ['Tutorial', 'TypeScript', 'SDK', 'DevRel'],
    createdDate: 'June 21, 2026',
    requirements: [
      'Working code repository companion on GitHub',
      'Step-by-step walkthrough of authentication and escrow deposit',
      'Include troubleshooting FAQ section'
    ]
  },
  {
    id: 'bounty-10',
    title: 'Optimize Next.js App Router Bundle & Core Web Vitals',
    description: 'Refactor client-side component boundaries and lazy loading strategies to achieve 99+ mobile Lighthouse performance scores on high-traffic landing pages.',
    rewardUSDC: 650,
    category: 'Development',
    creatorName: 'Velocity Systems',
    creatorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x99E...00B4',
    difficulty: 'Expert',
    timeRemaining: '2 days left',
    deadline: 'June 27, 2026',
    applicantsCount: 5,
    status: 'Under Review',
    tags: ['Next.js', 'Performance', 'React 19', 'Optimization'],
    createdDate: 'June 18, 2026',
    requirements: [
      'Eliminate layout shifts (CLS < 0.01) during dynamic card rendering',
      'Optimize font loading and Framer Motion layout animations',
      'Before/After profiling reports demonstrating memory improvements'
    ]
  },
  {
    id: 'bounty-11',
    title: 'Create Viral Twitter/X Thread Series for Arc Reputation System',
    description: 'Write a compelling 8-part storytelling thread explaining why on-chain economic reputation will replace traditional resumes and credit scores.',
    rewardUSDC: 200,
    category: 'Marketing',
    creatorName: 'Alpha Growth Syndicate',
    creatorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x22C...44F1',
    difficulty: 'Beginner',
    timeRemaining: '1 day left',
    deadline: 'June 25, 2026',
    applicantsCount: 31,
    status: 'Open',
    tags: ['Copywriting', 'Social Media', 'Viral Marketing', 'Web3'],
    createdDate: 'June 23, 2026',
    requirements: [
      'Strong hook sentence in tweet #1 maximizing click-through rate',
      'Include custom data infographics concepts for threads #3 and #6',
      'Tone must be sophisticated, insightful, and visionary'
    ]
  },
  {
    id: 'bounty-12',
    title: 'Figma UI Kit Creation for Arc Earn Mobile Companion App',
    description: 'Translate our web design language into a cohesive iOS/Android mobile app UI layout featuring bottom glass navigation bars and thumb-optimized swipe cards.',
    rewardUSDC: 900,
    category: 'Design',
    creatorName: 'Arc Mobile Core',
    creatorAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x66A...88D2',
    difficulty: 'Expert',
    timeRemaining: '7 days left',
    deadline: 'July 5, 2026',
    applicantsCount: 19,
    status: 'Open',
    tags: ['Mobile UI', 'Figma', 'iOS', 'Glassmorphism'],
    createdDate: 'June 24, 2026',
    requirements: [
      'Full auto-layout support with responsive variable constraints',
      'Design 15 key screens including onboarding, claim flow, and wallet modal',
      'Dark theme primary with OLED black contrast options'
    ]
  },
  {
    id: 'bounty-13',
    title: 'Build Telegram Bot for Real-Time Bounty Notifications',
    description: 'Create a Node.js Telegram bot that alerts subscribed freelancers instantly when new bounties matching their chosen categories are funded.',
    rewardUSDC: 350,
    category: 'Development',
    creatorName: 'BotSmith Collective',
    creatorAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x11B...33C9',
    difficulty: 'Intermediate',
    timeRemaining: '4 days left',
    deadline: 'June 30, 2026',
    applicantsCount: 12,
    status: 'Open',
    tags: ['Telegram Bot', 'Node.js', 'Webhooks', 'Notifications'],
    createdDate: 'June 21, 2026',
    requirements: [
      'Inline keyboard buttons for quick "Apply" redirect to web dApp',
      'User preference filtering by USDC minimum threshold',
      'Rate limiting protection against spam broadcasts'
    ]
  },
  {
    id: 'bounty-14',
    title: 'Legal & Compliance Framework Review for Decentralized Bounties',
    description: 'Draft a clear legal memo outlining tax classification and cross-border KYC considerations for stablecoin peer-to-peer bounty payments.',
    rewardUSDC: 1200,
    category: 'Research & AI',
    creatorName: 'Lexis Web3 Counsel',
    creatorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x44E...99A1',
    difficulty: 'Expert',
    timeRemaining: '5 days left',
    deadline: 'July 2, 2026',
    applicantsCount: 4,
    status: 'Open',
    tags: ['Legal', 'Compliance', 'USDC Regulations', 'Fintech'],
    createdDate: 'June 20, 2026',
    requirements: [
      'Review EU MiCA regulations and US SEC stablecoin guidelines',
      'Provide template Terms of Service disclaimer for bounty creators',
      'Executive summary suitable for DAO treasury sign-off'
    ]
  },
  {
    id: 'bounty-15',
    title: 'SEO Content Pillar Page: The Ultimate Guide to Earning USDC Online',
    description: 'Write a comprehensive 4,000-word SEO evergreen pillar guide targeting high-volume keywords around stablecoin freelance jobs and instant crypto payouts.',
    rewardUSDC: 280,
    category: 'Content & Copy',
    creatorName: 'Organic Growth Labs',
    creatorAvatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x88D...22F3',
    difficulty: 'Beginner',
    timeRemaining: '3 days left',
    deadline: 'June 29, 2026',
    applicantsCount: 25,
    status: 'Open',
    tags: ['SEO', 'Copywriting', 'Content Strategy', 'USDC'],
    createdDate: 'June 22, 2026',
    requirements: [
      'Include internal linking strategy and semantic keyword density check',
      'Break content into scannable H2/H3 headers with bullet summaries',
      'Optimize meta title and description for Google SERP CTR'
    ]
  },
  {
    id: 'bounty-16',
    title: 'Audit Subgraph Indexing Logic for Arc Reputation Ledger',
    description: 'Inspect our GraphQL schema and event mapping logic to ensure reputation points are accurately calculated and indexed without race conditions.',
    rewardUSDC: 550,
    category: 'Audit',
    creatorName: 'GraphNode Guild',
    creatorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x33A...66C4',
    difficulty: 'Expert',
    timeRemaining: '2 days left',
    deadline: 'June 27, 2026',
    applicantsCount: 6,
    status: 'Completed',
    tags: ['The Graph', 'GraphQL', 'Smart Contracts', 'Indexing'],
    createdDate: 'June 15, 2026',
    requirements: [
      'Ensure reorg safety and deterministic entity ID generation',
      'Optimize query execution speed for top 1000 leaderboard requests',
      'Validate unit tests against simulated chain fork events'
    ]
  },
  {
    id: 'bounty-17',
    title: 'Design Interactive Landing Page Calculator for Earner Yields',
    description: 'Design a sleek widget where users can input weekly hours and skill level to calculate projected monthly USDC earnings and reputation tier growth.',
    rewardUSDC: 320,
    category: 'Design',
    creatorName: 'YieldCraft UI',
    creatorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x55B...11E8',
    difficulty: 'Beginner',
    timeRemaining: '4 days left',
    deadline: 'June 30, 2026',
    applicantsCount: 16,
    status: 'Open',
    tags: ['Interactive UI', 'Widget Design', 'Figma', 'Fintech'],
    createdDate: 'June 23, 2026',
    requirements: [
      'Slider controls with glowing blue/cyan active tracks',
      'Smooth numerical count-up state transition animations',
      'Mobile drawer layout adaptation'
    ]
  },
  {
    id: 'bounty-18',
    title: 'Develop Automated Bounty Quality Scorer using AI',
    description: 'Create an API endpoint handler that evaluates newly submitted bounty descriptions for clarity, fair pricing, and feasibility, assigning a 1-100 quality score.',
    rewardUSDC: 480,
    category: 'Research & AI',
    creatorName: 'Arc Intelligence',
    creatorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x99A...77C1',
    difficulty: 'Intermediate',
    timeRemaining: '5 days left',
    deadline: 'July 1, 2026',
    applicantsCount: 10,
    status: 'Open',
    tags: ['AI Scorer', 'TypeScript', 'Gemini', 'NLP'],
    createdDate: 'June 22, 2026',
    requirements: [
      'Define clear JSON schema for scoring justification output',
      'Flag abusive or vague listings automatically for moderation',
      'Include caching layer to minimize API token consumption'
    ]
  },
  {
    id: 'bounty-19',
    title: 'Community Discord Server Architecture & Role Gating Setup',
    description: 'Structure our official Discord server with Guild.xyz or Collab.Land verification, connecting reputation tiers to VIP earner lounges and bounty alpha channels.',
    rewardUSDC: 250,
    category: 'Marketing',
    creatorName: 'Community Ops',
    creatorAvatar: ARC_EARN_AVATAR,
    creatorAddress: '0x22E...99B5',
    difficulty: 'Beginner',
    timeRemaining: '2 days left',
    deadline: 'June 27, 2026',
    applicantsCount: 13,
    status: 'Open',
    tags: ['Discord', 'Community', 'Token Gating', 'Web3 Ops'],
    createdDate: 'June 24, 2026',
    requirements: [
      'Clean onboarding flow with automated anti-bot captcha verification',
      'Configure webhook channels for real-time payout announcements',
      'Moderation bot setup with custom keyword filtering'
    ]
  },
  {
    id: 'bounty-20',
    title: 'Build Reusable Glassmorphism Toast Notification Component',
    description: 'Craft a sleek, accessible Framer Motion animated toast alert system for transaction confirmations, USDC claims, and reputation level-ups.',
    rewardUSDC: 180,
    category: 'Development',
    creatorName: 'Design Systems Core',
    creatorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    creatorAddress: '0x11D...44A8',
    difficulty: 'Beginner',
    timeRemaining: '3 days left',
    deadline: 'June 29, 2026',
    applicantsCount: 20,
    status: 'Open',
    tags: ['React', 'Framer Motion', 'UI Component', 'Tailwind'],
    createdDate: 'June 23, 2026',
    requirements: [
      'Support success, warning, error, and USDC reward claim styles',
      'Swipe-to-dismiss touch gesture support on mobile devices',
      'Zero external dependencies beyond Framer Motion and Lucide'
    ]
  }
];

export const MOCK_LEADERBOARD: UserProfile[] = [
  {
    address: '0x71C...89A1',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    reputationScore: 98,
    bio: 'Senior Smart Contract Auditor & Zero-Knowledge Systems Architect. Solved 40+ high-tier bounties.',
    totalEarnedUSDC: 48500,
    completedTasks: 42,
    successRate: 100,
    bountiesCreated: 12,
    rank: 1,
    badge: 'Grandmaster Earner',
    rankMovement: 'same'
  },
  {
    address: '0x44B...10CE',
    name: 'Kenji Sato',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    reputationScore: 96,
    bio: 'Full-Stack Next.js & WebGL Virtuoso. Creating futuristic interfaces for Arc Earn applications.',
    totalEarnedUSDC: 39200,
    completedTasks: 38,
    successRate: 98,
    bountiesCreated: 5,
    rank: 2,
    badge: 'Elite Earner',
    rankMovement: 'up'
  },
  {
    address: '0x99D...43F2',
    name: 'Marcus Vale',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    reputationScore: 94,
    bio: 'AI Strategist & DeFi Quantitative Researcher. Dune Analytics wizard.',
    totalEarnedUSDC: 35100,
    completedTasks: 31,
    successRate: 97,
    bountiesCreated: 8,
    rank: 3,
    badge: 'Elite Earner',
    rankMovement: 'down'
  },
  {
    address: '0x12A...99EE',
    name: 'Sophia Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    reputationScore: 92,
    bio: 'Product Designer & Design Systems Lead. Arc Earn contributor.',
    totalEarnedUSDC: 28400,
    completedTasks: 29,
    successRate: 96,
    bountiesCreated: 4,
    rank: 4,
    badge: 'Master Earner',
    rankMovement: 'up'
  },
  {
    address: '0x88E...77B1',
    name: 'Dmitri Volkov',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    reputationScore: 91,
    bio: 'Rust & Solidity Core Dev. Specializing in high-throughput rollups and cross-chain messaging.',
    totalEarnedUSDC: 26800,
    completedTasks: 24,
    successRate: 95,
    bountiesCreated: 15,
    rank: 5,
    badge: 'Master Earner',
    rankMovement: 'same'
  },
  {
    address: '0x33C...55A9',
    name: 'Amara Okafor',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    reputationScore: 89,
    bio: 'Web3 Technical Writer & Multilingual Localization Specialist.',
    totalEarnedUSDC: 21500,
    completedTasks: 45,
    successRate: 99,
    bountiesCreated: 2,
    rank: 6,
    badge: 'Veteran Earner',
    rankMovement: 'up'
  },
  {
    address: '0xAA1...22D4',
    name: 'Liam Thorne',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    reputationScore: 87,
    bio: 'Security Researcher & Whitehat Hacker. Bug bounty hunter.',
    totalEarnedUSDC: 19800,
    completedTasks: 16,
    successRate: 94,
    bountiesCreated: 1,
    rank: 7,
    badge: 'Veteran Earner',
    rankMovement: 'down'
  },
  {
    address: '0x55F...88C3',
    name: 'Zoe Martinez',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    reputationScore: 85,
    bio: 'Growth Hacker & Viral Web3 Copywriter. Scaled USDC bounty campaigns to $100M+ volume.',
    totalEarnedUSDC: 17400,
    completedTasks: 34,
    successRate: 93,
    bountiesCreated: 9,
    rank: 8,
    badge: 'Rising Star',
    rankMovement: 'up'
  },
  {
    address: '0x77B...11A2',
    name: 'Tariq Al-Mansoor',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    reputationScore: 83,
    bio: 'Python & AI Engineer. Building autonomous agent swarms for DAO governance.',
    totalEarnedUSDC: 15200,
    completedTasks: 21,
    successRate: 95,
    bountiesCreated: 6,
    rank: 9,
    badge: 'Rising Star',
    rankMovement: 'same'
  },
  {
    address: '0x99E...00B4',
    name: 'Chloé Dubois',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    reputationScore: 82,
    bio: 'Motion Graphic Designer & 3D Generalist. Spline & Blender specialist.',
    totalEarnedUSDC: 14100,
    completedTasks: 18,
    successRate: 92,
    bountiesCreated: 3,
    rank: 10,
    badge: 'Rising Star',
    rankMovement: 'down'
  }
];

export const CURRENT_USER: UserProfile = {
  address: '0x8F3...42E9',
  name: 'Arc Earn Participant',
  avatar: ARC_EARN_AVATAR,
  reputationScore: 92,
  bio: 'Senior DeFi Frontend Architect & Web3 Product Strategist. Passionate about instant stablecoin settlement and frictionless talent coordination.',
  totalEarnedUSDC: 14250,
  completedTasks: 28,
  successRate: 98.4,
  bountiesCreated: 6,
  rank: 14,
  badge: 'Master Earner',
  rankMovement: 'up'
};

export const MOCK_PAYOUTS: PayoutRecord[] = [
  {
    id: 'pay-1',
    taskTitle: 'Full Smart Contract Security & Gas Optimization UI Audit',
    earnerName: 'Elena Rostova',
    earnerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    amountUSDC: 800,
    timestamp: '2 mins ago',
    txHash: '0x48a...9bc1'
  },
  {
    id: 'pay-2',
    taskTitle: 'AI Competitor Research & Tokenomics Benchmarking Report',
    earnerName: 'Marcus Vale',
    earnerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    amountUSDC: 450,
    timestamp: '18 mins ago',
    txHash: '0x81f...33e4'
  },
  {
    id: 'pay-3',
    taskTitle: 'Design Minimalist Iconography Pack (80+ Crypto Icons)',
    earnerName: 'Sophia Chen',
    earnerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    amountUSDC: 750,
    timestamp: '1 hour ago',
    txHash: '0x19c...77b2'
  },
  {
    id: 'pay-4',
    taskTitle: 'Translate Whitepaper & Governance Docs to Japanese & Korean',
    earnerName: 'Amara Okafor',
    earnerAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    amountUSDC: 350,
    timestamp: '3 hours ago',
    txHash: '0x62d...00a5'
  },
  {
    id: 'pay-5',
    taskTitle: 'Develop Zero-Knowledge Proof (ZKP) Explainer Video & Copy',
    earnerName: 'Chloé Dubois',
    earnerAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    amountUSDC: 600,
    timestamp: '5 hours ago',
    txHash: '0x99a...41e8'
  },
  {
    id: 'pay-6',
    taskTitle: 'Implement Dune Analytics Dashboard for USDC Bounty Velocity',
    earnerName: 'Kenji Sato',
    earnerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    amountUSDC: 500,
    timestamp: '8 hours ago',
    txHash: '0x33b...88f1'
  },
  {
    id: 'pay-7',
    taskTitle: 'Summarize 100+ Governance Forum Threads into AI Digest',
    earnerName: 'Tariq Al-Mansoor',
    earnerAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    amountUSDC: 400,
    timestamp: '12 hours ago',
    txHash: '0x55e...22c4'
  },
  {
    id: 'pay-8',
    taskTitle: 'Build Reusable Glassmorphism Toast Notification Component',
    earnerName: 'Arc Earn Participant',
    earnerAvatar: CURRENT_USER.avatar,
    amountUSDC: 180,
    timestamp: '1 day ago',
    txHash: '0x77f...11b9'
  },
  {
    id: 'pay-9',
    taskTitle: 'Create Viral Twitter/X Thread Series for Arc Reputation System',
    earnerName: 'Zoe Martinez',
    earnerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    amountUSDC: 200,
    timestamp: '1 day ago',
    txHash: '0x22a...99d3'
  },
  {
    id: 'pay-10',
    taskTitle: 'Write Technical Tutorial: Building Stablecoin Bounties with Arc SDK',
    earnerName: 'Dmitri Volkov',
    earnerAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    amountUSDC: 300,
    timestamp: '2 days ago',
    txHash: '0x44c...55e7'
  }
];

export const MOCK_ACTIVITY: ActivityRecord[] = [
  {
    id: 'act-1',
    type: 'reward_claimed',
    title: 'Elena Rostova claimed 800 USDC reward',
    user: '0x71C...89A1',
    amount: 800,
    time: '2 mins ago'
  },
  {
    id: 'act-2',
    type: 'bounty_created',
    title: 'Arc Earn Labs funded new bounty (450 USDC)',
    user: '0x44B...10CE',
    amount: 450,
    time: '15 mins ago'
  },
  {
    id: 'act-3',
    type: 'application_submitted',
    title: 'Kenji Sato applied for "Figma UI Kit Creation"',
    user: '0x44B...10CE',
    time: '24 mins ago'
  },
  {
    id: 'act-4',
    type: 'reputation_up',
    title: 'Sophia Chen reached 92 Economic Reputation Score',
    user: '0x12A...99EE',
    time: '45 mins ago'
  },
  {
    id: 'act-5',
    type: 'reward_claimed',
    title: 'Sophia Chen claimed 750 USDC reward',
    user: '0x12A...99EE',
    amount: 750,
    time: '1 hour ago'
  },
  {
    id: 'act-6',
    type: 'bounty_created',
    title: 'Arcana DAO deposited 350 USDC into Escrow Vault',
    user: '0x12A...99EE',
    amount: 350,
    time: '2 hours ago'
  },
  {
    id: 'act-7',
    type: 'application_submitted',
    title: 'Arc Earn participant applied for "Optimize Next.js App Router Bundle"',
    user: '0x8F3...42E9',
    time: '3 hours ago'
  },
  {
    id: 'act-8',
    type: 'reputation_up',
    title: 'Elena Rostova achieved "Grandmaster Earner" badge',
    user: '0x71C...89A1',
    time: '4 hours ago'
  },
  {
    id: 'act-9',
    type: 'reward_claimed',
    title: 'Chloé Dubois claimed 600 USDC reward',
    user: '0x99E...00B4',
    amount: 600,
    time: '5 hours ago'
  },
  {
    id: 'act-10',
    type: 'bounty_created',
    title: 'Studio Glass spawned new bounty listing (750 USDC)',
    user: '0xAA1...22D4',
    amount: 750,
    time: '7 hours ago'
  },
  {
    id: 'act-11',
    type: 'application_submitted',
    title: 'Liam Thorne submitted audit proposal for Subgraph Indexing',
    user: '0xAA1...22D4',
    time: '9 hours ago'
  },
  {
    id: 'act-12',
    type: 'reward_claimed',
    title: 'Kenji Sato claimed 500 USDC instant payout',
    user: '0x44B...10CE',
    amount: 500,
    time: '10 hours ago'
  }
];

export const REPUTATION_TIERS = [
  { min: 95, name: 'Grandmaster Earner', color: 'from-amber-400 to-yellow-200', text: 'text-amber-300', multiplier: '1.25x Payout Boost' },
  { min: 90, name: 'Elite Earner', color: 'from-blue-400 to-cyan-300', text: 'text-blue-300', multiplier: '1.15x Payout Boost' },
  { min: 85, name: 'Master Earner', color: 'from-purple-400 to-indigo-300', text: 'text-purple-300', multiplier: '1.10x Payout Boost' },
  { min: 80, name: 'Veteran Earner', color: 'from-emerald-400 to-teal-300', text: 'text-emerald-300', multiplier: '1.05x Payout Boost' },
  { min: 0, name: 'Rising Star', color: 'from-slate-400 to-gray-300', text: 'text-slate-300', multiplier: 'Standard Payout' }
];
