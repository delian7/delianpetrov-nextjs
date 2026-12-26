import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";

/* Shared site content — single source of truth for the classic page,
   DelianOS apps, and the static /about /resume /projects /testimonials
   /contact routes. Extracted from the original src/app/page.tsx. */

// Project hero images
import fridgeGuideHero from "../images/fridgeguide/hero2.png";
import metroGroupHero from "../images/metrogroup/card.png";
import seastatusHero from "../images/seastatus/new-home.png";
import visageHero from "../images/visage/card.png";
import wanderfulHero from "../images/wanderfultanzania/safari3.png";
import resilientHeartsHero from "../images/resilienthearts/hero-new.jpg";

// Project logos
import fridgeGuideLogo from "../images/fridgeguide/fridgeguide_logo.png";
import metroGroupLogo from "../images/metrogroup/logo.png";
import seastatusLogo from "../images/seastatus_logo.png";
import visageLogo from "../images/visage_logo.png";
import wanderfulLogo from "../images/wanderfultanzania/wanderful-tanzania-logo-white.png";
import resilientHeartsLogo from "../images/resilient-hearts-logo.png";

// Project screenshots
import wanderfulWild from "../images/wanderfultanzania/wild-at-heart.png";
import wanderfulPayment from "../images/wanderfultanzania/payment-plans.png";
import wanderfulSnippets from "../images/wanderfultanzania/snippets.png";
import fridgeUiLoop from "../images/fridgeguide/ui-loop.gif";
import fridgeAdmin from "../images/fridgeguide/admin.png";
import fridgeAiGood from "../images/fridgeguide/ai-for-good.webp";
import metroHero from "../images/metrogroup/hero.png";
import metroChart from "../images/metrogroup/chart.png";
import seastatusCover from "../images/seastatus/seastatus-cs-cover.png";
import seastatusSofar from "../images/seastatus/sofar-product.png";
import visageHeroFull from "../images/visage/hero.png";
import visageColors from "../images/visage/visage-colors.png";
import visageTemplates from "../images/visage/visage-templates.png";
import spxDashboard from "../images/spx/spx_dashboard.png";
// Resilient Hearts screenshots
import resilientHeartsScreenshot1 from "../images/resilienthearts/screenshot-1.jpg";
import resilientHeartsScreenshot2 from "../images/resilienthearts/screenshot-2.jpg";
import resilientHeartsScreenshot3 from "../images/resilienthearts/screenshot-3.jpg";
import resilientHeartsScreenshot4 from "../images/resilienthearts/screenshot-4.jpg";
import resilientHeartsScreenshot5 from "../images/resilienthearts/screenshot-5.jpg";

// Timeline logos
import metaLogo from "../images/meta_logo.png";
import salonLogo from "../images/saloninteractive_logo.png";
import cryoportLogo from "../images/cryoport_logo.jpg";
import legalshieldLogo from "../images/legalshield_logo.png";
import uciLogo from "../images/uci_logo.jpg";
import gsaLogo from "../images/gsa_logo.png";
import anttechLogo from "../images/anttech_logo.png";

/* ─── TYPES ─── */

export interface Project {
  key: string;
  monogram: string;
  gradient: string;
  tag: string;
  title: string;
  description: string;
  techs: string[];
  heroImage: StaticImageData;
  logo: string;
  subtitle: string;
  role: string;
  overview: string;
  screenshots: string[];
  highlights: string[];
  fullTech: string[];
  link?: string;
}

export interface TimelineEntry {
  year: string;
  role: string;
  company: string;
  logoSrc: string;
  noBg?: boolean;
  milestone?: boolean;
  description?: string;
  highlights?: ReactNode[];
  skills?: string[];
}

/* ─── DATA (sourced from repo modal components) ─── */

export const projects: Project[] = [
  {
    key: "spxdashboard",
    monogram: "SPX",
    gradient: "linear-gradient(135deg, rgba(6,78,59,0.88), rgba(16,185,129,0.62))",
    tag: "Options Trading",
    title: "SPX Iron Condor Dashboard",
    description: "Personal dashboard for trading SPX iron condors — live option chain via Schwab, P&L visualization, strike selection, and macro calendar",
    techs: ["React", "TypeScript", "Schwab API"],
    heroImage: spxDashboard,
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='10' fill='%23064e3b'/%3E%3Cpolyline points='8,34 16,24 24,28 32,16 40,20' fill='none' stroke='%2310b981' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cline x1='8' y1='38' x2='40' y2='38' stroke='%2310b981' stroke-width='1' opacity='0.4'/%3E%3C/svg%3E",
    subtitle: "Personal trading dashboard for SPX iron condors",
    role: "Creator",
    overview:
      "Built to replace the tab-switching I was doing between IBKR, OptionStrat, and a macro calendar every time I set up an iron condor. The dashboard pulls a live, authenticated options chain from Schwab's API, computes a market condition score from VIX level/rank, SPX trend, and IV rank, and overlays a P&L payoff diagram on the expiration you select. FOMC, CPI, and NFP events are mapped onto the calendar so it's obvious which expirations carry macro risk. SPX-only — Section 1256 tax treatment (60/40 long/short-term split) is a hard constraint, not an afterthought.",
    screenshots: [spxDashboard.src],
    highlights: [
      "Live Schwab API integration for authenticated, real-time SPX option chain data",
      "Market condition score from VIX level/rank, SPX 20-day trend, IV rank, and macro event proximity — green, yellow, or red",
      "P&L payoff diagram with breakevens, 1σ expected move cone, probability of profit, and greeks per contract",
      "FOMC, CPI, and NFP events mapped onto the expiration calendar — risky windows are flagged before you pick a strike",
      "Strike input via % OTM, delta, or manual — toggle between modes without losing your setup",
      "SPX-only: Section 1256 tax treatment (60/40 long/short-term split regardless of hold period) preserved by design",
    ],
    fullTech: ["React", "TypeScript", "Schwab API", "Chart.js", "Tailwind CSS", "Vite"],
  },
  {
    key: "resilienthearts",
    monogram: "RH",
    gradient: "linear-gradient(135deg, rgba(139,92,246,0.8), rgba(236,72,153,0.65))",
    tag: "Nonprofit / Volunteer Tech",
    title: "Resilient Hearts Volunteer Dashboard",
    description: "Volunteer management dashboard for Resilient Hearts Animal Sanctuary — skills tracking, daycare staffing, and volunteer progression",
    techs: ["Next.js", "TypeScript", "InitLive API", "Tailwind CSS"],
    heroImage: resilientHeartsHero,
    logo: resilientHeartsLogo.src,
    subtitle: "Volunteer management dashboard for Resilient Hearts Animal Sanctuary",
    role: "Creator & Lead Developer",
    overview:
      "Built for Resilient Hearts Animal Sanctuary, a nonprofit running a volunteer-staffed daycare (8am–6pm), adoptions, and skills-training programs. The dashboard integrates with InitLive (formerly Bloomerang Volunteer) to provide Supers (volunteer leads) real-time visibility into who's signed up, their qualification tags, and certification status. Volunteers progress through skills training — completing modules unlocks additional job opportunities like front-door operations and adoption events. Features include a filterable volunteer directory, skills gap analysis, daily staffing summaries, and role-based access (Supers see operational data, Admins see full analytics). Replaces manual spreadsheet coordination with a live, mobile-responsive dashboard that loads in under 3 seconds.",
    screenshots: [
      resilientHeartsScreenshot1.src,
      resilientHeartsScreenshot2.src,
      resilientHeartsScreenshot3.src,
      resilientHeartsScreenshot4.src,
      resilientHeartsScreenshot5.src,
    ],
    highlights: [
      "Live InitLive API integration for real-time volunteer signups and qualification data",
      "Skills progression tracking — volunteers graduate through training to unlock advanced roles",
      "Daily staffing view: who's scheduled, qualified, and available for daycare coverage",
      "Skills gap analysis identifies which certifications are most/least held across the volunteer base",
      "Role-based access: Supers (operational), Volunteers (self-service), Admin (full analytics)",
      "Mobile-responsive design for on-site daycare management on tablets/phones",
      "Cost-efficient: read-only analytics layer on top of existing Bloomerang/InitLive investment",
    ],
    fullTech: ["Next.js", "TypeScript", "InitLive API", "Tailwind CSS", "React", "Node.js"],
  },
  {
    key: "wanderfultanzania",
    monogram: "WT",
    gradient: "linear-gradient(135deg, rgba(26,92,46,0.7), rgba(61,163,93,0.7))",
    tag: "E-Commerce",
    title: "WanderfulTanzania",
    description: "WordPress site with WooCommerce and Stripe integration",
    techs: ["WordPress", "WooCommerce", "Stripe"],
    heroImage: wanderfulHero,
    logo: wanderfulLogo.src,
    subtitle: "WordPress site with WooCommerce and Stripe integration",
    role: "Webmaster",
    overview:
      "Wanderful Tanzania is a premium safari tour company that brings travelers into the wild heart of Tanzania. As their webmaster, I've been responsible for maintaining and enhancing their digital presence, focusing on creating seamless booking experiences for their luxury safari packages. I developed and integrated a custom WordPress plugin that bridges WooCommerce with Stripe's payment API, enabling flexible payment plans with dynamic business logic that automatically adjusts available payment options based on the safari's start date.",
    screenshots: [wanderfulWild.src, wanderfulPayment.src, wanderfulSnippets.src],
    highlights: [
      "Flexible payment system handling both full payments and installment plans for high-value safari packages",
      "Custom WordPress plugin bridging WooCommerce with Stripe payment API",
      "Dynamic business logic adjusting payment options based on safari start date",
      "Streamlined booking process increasing payment plan adoption",
    ],
    fullTech: ["WordPress", "WooCommerce", "PHP", "Stripe API", "Custom Plugin Development", "JavaScript", "MySQL"],
    link: "https://wanderfultanzania.com",
  },
  {
    key: "fridgeguide",
    monogram: "FG",
    gradient: "linear-gradient(135deg, rgba(74,26,138,0.7), rgba(124,58,237,0.7))",
    tag: "Artificial Intelligence",
    title: "FridgeGuide AI",
    description: "AI designed to categorize groceries and create new recipes",
    techs: ["Ruby on Rails", "React Native", "Azure"],
    heroImage: fridgeGuideHero,
    logo: fridgeGuideLogo.src,
    subtitle: "AI designed to categorize groceries and create new recipes",
    role: "Principal Software Engineer",
    overview:
      "FridgeGuide AI was born from a vision to revolutionize food interaction at home. Initially a consumer app, it integrated AI to track groceries, reduce waste, and generate personalized recipes. As it evolved, the technology pivoted to a B2B solution for food pantries — simplifying inventory management, tracking expiration dates, and creating meal plans using available resources. Features like donor logging and volunteer coordination streamline operations.",
    screenshots: [fridgeUiLoop.src, fridgeAdmin.src, fridgeAiGood.src],
    highlights: [
      "Food banks face challenges in tracking donations and managing expiration dates",
      "Pivoted from consumer app to B2B solution for food pantries",
      "User-friendly design and AI tools contributing to UN Sustainable Development Goals",
    ],
    fullTech: ["Ruby on Rails", "React Native", "Microsoft Azure", "Eden AI", "ChatGPT Streaming", "Firebase Push Notifications"],
  },
  {
    key: "metrogroup",
    monogram: "MG",
    gradient: "linear-gradient(135deg, rgba(26,58,92,0.7), rgba(37,99,235,0.7))",
    tag: "FinTech",
    title: "MetroGroup Realty Finance",
    description: "Reporting financial metrics using AWS Lambda & interactive charts",
    techs: ["AWS Lambda", "AmCharts", "Google Sheets"],
    heroImage: metroGroupHero,
    logo: metroGroupLogo.src,
    subtitle: "Reporting financial metrics using AWS Lambda & interactive charts",
    role: "Developer",
    overview:
      "MetroGroup Realty Finance needed a solution to track and visualize their daily financial data in a dynamic, user-friendly format, enabling the creation of a historical dataset for financial trend analysis. Automated the process of appending daily financial updates to a Google Sheet to build a historical dataset. Developed an AWS Lambda function to read the Google Sheet, parse the data into JSON format, and send it to the front-end. Integrated AmCharts to ingest the JSON data and render interactive line charts, providing a clear visual representation of financial trends.",
    screenshots: [metroHero.src, metroChart.src],
    highlights: [
      "Automating daily data updates and converting data into a format suitable for the front-end",
      "Cost-effective, reliable, and easily maintainable without complex infrastructure",
      "Serverless architecture minimized costs while maintaining scalability",
      "Seamless Google Sheets integration for straightforward data management",
    ],
    fullTech: ["Google Sheets API", "AWS Lambda (Ruby)", "AmCharts", "JSON"],
    link: "https://metrogroupfinance.com",
  },
  {
    key: "seastatus",
    monogram: "SS",
    gradient: "linear-gradient(135deg, rgba(12,74,110,0.7), rgba(6,182,212,0.7))",
    tag: "Mobile / iOS",
    title: "SeaStatus",
    description: "iOS On-the-Go Marine Weather App",
    techs: ["Ruby on Rails", "Ionic", "Google Cloud"],
    heroImage: seastatusHero,
    logo: seastatusLogo.src,
    subtitle: "iOS On-the-Go Marine Weather App",
    role: "Co-Founder & Lead Engineer",
    overview:
      "We developed a Ruby on Rails application delivering personalized marine weather data for SeaStatus, taking it from concept to MVP in just two months. The platform aggregates weather data from APIs like NOAA, Dark Sky, and PlanetOS, using Regex for time zone and location-based parsing. We utilized Ionic to efficiently build iOS, Android, and web apps from a single codebase. Cached location data with Amazon CloudFront for fast loading. Built the backend on Google Cloud to fetch and store data in Firestore via delayed jobs.",
    screenshots: [seastatusCover.src, seastatusSofar.src],
    highlights: [
      "Pre-seed startup requiring a cost-effective, resource-efficient solution",
      "Aggregated data from NOAA, Dark Sky, PlanetOS, WeatherFlow, and WorldTides",
      "Scheduled personalized push notifications using Node.js cloud functions",
      "Launched MVP in 2 months and won $25,000 from the Big Ocean Button Challenge",
      "Acquired by Sofar Ocean Technologies for a successful startup exit",
    ],
    fullTech: ["Ruby on Rails", "Google Cloud", "Firebase", "Ionic Framework"],
  },
  {
    key: "visage",
    monogram: "VS",
    gradient: "linear-gradient(135deg, rgba(88,28,135,0.7), rgba(168,85,247,0.7))",
    tag: "Design Tool",
    title: "Visage",
    description: "Brand creation and visualization tool",
    techs: ["Ruby on Rails", "AWS", "Knockout.js"],
    heroImage: visageHero,
    logo: visageLogo.src,
    subtitle: "Brand creation and visualization tool",
    role: "Full Stack Engineer",
    overview:
      "Visage Software is a web-based design platform that empowers users to create visual content and reports with ease. The platform is aimed at helping individuals and teams design high-quality, customized visual assets without requiring advanced design skills or software. Built with drag-and-drop design functionality, customizable templates and asset libraries, responsive design principles, and export options for PNG and PDF.",
    screenshots: [visageHeroFull.src, visageColors.src, visageTemplates.src],
    highlights: [
      "Intuitive interface catering to users with various levels of design experience",
      "Customizable templates and asset libraries for quick professional designs",
      "Responsive content rendering across all devices and screen sizes",
      "Export options in multiple formats (PNG, PDF) for seamless reporting",
    ],
    fullTech: ["Ruby on Rails", "AWS S3", "AWS Lambda", "Knockout.js"],
  },
];

/* ─── HACKS & BUILDS (side projects — cards link out to standalone pages) ─── */

export interface Hack {
  key: string;
  monogram: string;
  gradient: string;
  tag: string;
  title: string;
  description: string;
  techs: string[];
  href: string;
}

export const hacks: Hack[] = [
  {
    key: "notion-hitlist",
    monogram: "NH",
    gradient: "linear-gradient(135deg, rgba(26,26,46,0.9), rgba(105,68,255,0.55))",
    tag: "Automation / Notion",
    title: "Notion Hitlist: To-Dos Worked by an Agent",
    description: "Your to-do list is the remote control for your AI agent — check a box in Notion and the work comes back done.",
    techs: ["Notion", "Raspberry Pi", "Cloudflare Tunnel", "Python"],
    href: "/hacks/notion-hitlist.html",
  },
];

export const timeline: TimelineEntry[] = [
  { year: "2025", role: "Senior Software Engineer", company: "Meta", logoSrc: metaLogo.src, milestone: true,
    description: "Monetization Team at Meta. Building AI-powered upsell experiences for Facebook and Messenger across iOS and Android, and a paygating feature controlling link-sharing volume in posts for creators and Pages — the latter covered by BBC News in December 2025. Joined after 73 companies, ~200 interviews, and 6 months of preparation.",
    highlights: [
      "Shipped AI-driven upsell flows for Facebook and Messenger on iOS and Android, surfacing Meta Verified subscription offers at high-intent moments",
      "Built the Paygating FB/MBS Links in Posts feature — limiting free link-sharing in posts and gating higher volume behind a subscription, targeted at professional mode users and Pages",
      <>Media coverage: <a href="https://www.bbc.com/news/articles/cp9kv3lezgro" target="_blank" rel="noopener noreferrer">BBC News</a>, <a href="https://techcrunch.com/2025/12/17/facebook-is-testing-a-link-posting-limit-for-professional-accounts-and-pages/" target="_blank" rel="noopener noreferrer">TechCrunch</a> (Meta confirmed directly), <a href="https://www.engadget.com/social-media/a-facebook-test-makes-link-sharing-a-paid-feature-for-creators-224632957.html" target="_blank" rel="noopener noreferrer">Engadget</a></>,
      "Joined after an intensive 6-month interview journey across 73 companies and ~200 interviews",
    ],
    skills: ["iOS", "Android", "SQL", "React", "TypeScript", "GraphQL"],
  },
  { year: "2024", role: "Co-Founder, Principal Software Engineer", company: "FridgeGuide AI", logoSrc: fridgeGuideLogo.src,
    description: "Oversaw designing, developing, and implementing AI-driven features and scalable backend infrastructure for a grocery and meal planning mobile application, improving user engagement by 40%.",
    highlights: [
      "Implemented AI response streaming for real-time voice and receipt scanning using ChatGPT 4o, reducing user wait time by 80% through chunked delivery",
      "Developed custom AI prompts achieving a 95% success rate in identifying and categorizing groceries",
      "Showcased at the UN AI for Good Global Summit in Geneva, Switzerland",
      "Featured on the Foreign Founders podcast and interviewed for the #I_make_AI campaign",
      "Launched on the App Store with React Native",
    ],
    skills: ["Ruby on Rails", "React Native", "Azure", "Eden AI", "ChatGPT Streaming", "Firebase"],
  },
  { year: "2022", role: "Senior Software Engineer", company: "SalonInteractive", logoSrc: salonLogo.src, noBg: true,
    description: "Key player in both backend and frontend for a $1.2M business software solution company serving the professional beauty industry, improving application response times by 60%.",
    highlights: [
      "Transitioned infrastructure from Google Cloud to Heroku, reducing response times by 25% and increasing throughput by 40% during peak loads",
      "Directed migration of legacy code to Rails 6.0 with Webpacker, reducing boot time by 22% and server response time by 15%",
      "Designed subscription management system with Stripe, leading to $600/month revenue increase",
      "Established CircleCI automated testing suite, increasing code coverage from 78% to 89% and reducing post-deployment bugs by 25%",
    ],
    skills: ["Ruby on Rails", "React", "Alpine.js", "Stripe", "CircleCI", "K6"],
  },
  { year: "2020", role: "Software Engineer", company: "Cryoport", logoSrc: cryoportLogo.src, noBg: true,
    description: "Senior engineer for a $233M supply chain solutions company, implementing tracking systems integrating 4G and GPS-enabled devices for cryogenic shipments, improving reliability by 40%.",
    highlights: [
      "Built robust tracking system integrating 4G and GPS-enabled devices for cryogenic shipments",
      "Elevated to interim Scrum Master within 7 months, improving sprint velocity and burn-down performance by 30%",
      "Spearheaded JIRA linter GitHub Action preventing PR merges with missing fields, reducing communication errors by 43%",
    ],
    skills: ["JavaScript", "React", "OOP", "Data Modeling", "Scrum"],
  },
  { year: "2018", role: "Senior Software Engineer", company: "LegalShield", logoSrc: legalshieldLogo.src, noBg: true,
    description: "Integrated and optimized Elastic Search for over 11M users and 7M legal service requests, reducing average search time by 60% from 3 seconds to 1.2 seconds.",
    highlights: [
      "Optimized Elastic Search for 11M+ users, reducing search time by 60% (3s → 1.2s) and boosting satisfaction scores by 25%",
      "Introduced OKTA SSO OAuth2 strategy serving 50 partner firms, reducing login-related support tickets by 40% with 99.9% uptime",
    ],
    skills: ["Ruby on Rails", "Elastic Search", "OAuth2", "OKTA SSO"],
  },
  { year: "2016", role: "Co-Founder / Lead Engineer", company: "SeaStatus", logoSrc: seastatusLogo.src,
    description: "Launched the MVP in 4 months for a marine weather data aggregation platform, driving a 290% increase in monthly active users (2.9K within 18 months).",
    highlights: [
      "290% increase in monthly active users — 2.9K within 18 months",
      "Secured $25K by winning 2 categories in the Xprize Big Ocean Button Challenge",
      "Improved weather prediction accuracy by 35% by integrating multiple data sets",
      "Successful exit — acquired by Sofar Ocean Technologies",
    ],
    skills: ["Ruby on Rails", "Ionic", "Google Cloud", "Firebase", "NOAA API"],
  },
  { year: "2015", role: "Full Stack Engineer", company: "Visage", logoSrc: visageLogo.src,
    description: "Championed an enterprise solution for mapping user text and charts onto Google Sheets, leading to adoption by LinkedIn offices in the US, UK, and India, generating over 100 monthly workforce reports.",
    highlights: [
      "Adopted by LinkedIn offices in US, UK, and India generating 100+ monthly state and national workforce reports",
      "Evaluated in-house Selenium grid with AWS Docker Containers and Lambda, storing assets on S3",
      "Designed persistent download tracker using pub/sub and browser session storage",
      "Utilized FabricJS to create custom SVG shape/polygon editor",
      "Automated graphic asset delivery to third-party services via Zapier",
    ],
    skills: ["Ruby on Rails", "AWS S3", "AWS Lambda", "Knockout.js", "FabricJS", "Selenium"],
  },
  { year: "2015", role: "B.S. Informatics", company: "University of California, Irvine", logoSrc: uciLogo.src, noBg: true, milestone: true,
    description: "Graduated with a Bachelor of Science in Informatics with a Minor in Management from the University of California, Irvine.",
  },
  { year: "2014", role: "Google Student Ambassador", company: "UC Irvine", logoSrc: gsaLogo.src, noBg: true,
    description: "Selected as a Google Student Ambassador at UC Irvine, representing Google on campus and organizing tech events for the student community.",
  },
  { year: "2012", role: "Lead Technician", company: "AntTech Repair Center @ UCI", logoSrc: anttechLogo.src, noBg: true,
    description: "Oversaw 30 machines and reported to five managers. Led dynamic technical projects for university bookstore and maintained in-house computer integrity under strict campus firewall regulations.",
    highlights: [
      "Maintained and provided backup for Linux and macOS-based server systems through CRON shell scripts",
      "Earned certification as Apple Macintosh Technician for Mac, Windows, and Linux-based PCs",
      "Developed roadmap for other student technicians",
    ],
  },
];

/* ─── TESTIMONIALS DATA ─── */

export const testimonials = [
  {
    initials: "MC",
    name: "Marta Chodulski-Squires",
    role: "Staff Technical Recruiter at TwelveLabs",
    context: "Worked together at Meta",
    quote: 'He was truly an exceptional candidate to partner with. Delian impressed me with his preparation, communication, and steady professionalism. He is not only technically strong, but he brings a thoughtful, collaborative mindset that any team would be lucky to have.',
  },
  {
    initials: "RA",
    name: "Rob Abney",
    role: "GTM Strategy & Brand Leader",
    context: "Worked together at SalonInteractive",
    quote: "Delian's technical expertise and problem-solving skills played a key role in building a platform that is both scalable and user-friendly. His impact wasn't just in development — he also contributed to our get-things-done mindset, ensuring the engineering team delivered high-quality work aligned with our business goals.",
  },
  {
    initials: "VH",
    name: "Vanessa Holland",
    role: "Engineering Manager",
    context: "Managed Delian at LegalShield",
    quote: 'He is able to bridge the gap between business requirements and engineering best practices. His "solve anything" attitude paired with his breadth of knowledge and ability to express his opinions in a humble yet assertive manner makes him emerge as a natural leader on any team.',
  },
  {
    initials: "RC",
    name: "Ross Crooks",
    role: "Co-founder @ Column Five",
    context: "Worked together at Visage",
    quote: "He possesses a rare mix of curiosity, excitement and confidence that makes working with him a joy. He's a strong communicator, always willing to shoot straight. I would highly recommend him as a strong addition to any team.",
  },
  {
    initials: "SP",
    name: "Sean Parent",
    role: "Senior Software Developer",
    context: "Worked together at Visage",
    quote: 'If I had to use one word to describe him, it would be "balanced." He strikes a wonderful balance between assertiveness and humility. In the constant tug-of-war between shipping quickly and crafting perfect code, he\'s able to play either side the situation calls for. He\'s proven equally adept at navigating front-end and back-end — a rare feat.',
  },
];

export const RESUME_PDF_ID = "1v_0nUb3ROf64cBAjJzVWqS7zLsuzDT6u";
export const RESUME_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${RESUME_PDF_ID}`;
export const RESUME_VIEW_URL = `https://drive.google.com/file/d/${RESUME_PDF_ID}/view`;

export const CONTACT_EMAIL = "hello@delianpetrov.com";

export const stats = [
  { n: "11+", l: "Years Experience" },
  { n: "7", l: "Languages" },
  { n: "6", l: "Shipped Products" },
  { n: "3", l: "Spoken Languages" },
];
