import { Template } from '../types';

export const TEMPLATES: Template[] = [
  {
    id: 'blog-post',
    name: 'Blog Post Outline',
    category: 'Content',
    description: 'Create a structured outline for a blog post around a specific topic.',
    icon: 'FileText',
    promptTemplate: 'Create a comprehensive blog post outline for the topic: "{topic}". The target audience is {audience}. The tone should be {tone}. Include {sections} sections with brief descriptions of what to cover in each.',
    fields: [
      { id: 'topic', label: 'Topic', placeholder: 'e.g. The Future of AI in Healthcare', type: 'text' },
      { id: 'audience', label: 'Target Audience', placeholder: 'e.g. Medical Professionals', type: 'text' },
      { id: 'tone', label: 'Tone', type: 'select', options: ['Professional', 'Informative', 'Conversational', 'Witty'], placeholder: 'Select tone' },
      { id: 'sections', label: 'Number of Sections', type: 'number', placeholder: 'e.g. 5' }
    ]
  },
  {
    id: 'social-media-hooks',
    name: 'Social Media Hooks',
    category: 'Content',
    description: 'Generate 5 scroll-stopping hooks for social media posts.',
    icon: 'Share2',
    promptTemplate: 'Generate 5 viral-ready social media hooks for a post about: "{topic}". Platform: {platform}. Goal: {goal}. Make them high-energy and curiosity-driven.',
    fields: [
      { id: 'topic', label: 'Post Topic', placeholder: 'e.g. My journey as a developer', type: 'textarea' },
      { id: 'platform', label: 'Platform', type: 'select', options: ['LinkedIn', 'Twitter', 'Instagram', 'TikTok'], placeholder: 'Choose platform' },
      { id: 'goal', label: 'Goal', type: 'select', options: ['Engagement', 'Clicks', 'Sales', 'Awareness'], placeholder: 'Choose goal' }
    ]
  },
  {
    id: 'code-refactor',
    name: 'Code Refactoring',
    category: 'Coding',
    description: 'Improve the quality, readability, or performance of your code snippet.',
    icon: 'Code2',
    promptTemplate: 'Refactor the following code to improve {priority}. Ensure it follows clean code principles and best practices for {language}. Original code: \n\n{code}',
    fields: [
      { id: 'language', label: 'Language', placeholder: 'e.g. TypeScript, Python', type: 'text' },
      { id: 'priority', label: 'Refactor Priority', type: 'select', options: ['Readability', 'Performance', 'Modernization', 'Conciseness'], placeholder: 'What to focus on?' },
      { id: 'code', label: 'Original Code', placeholder: 'Paste your code here...', type: 'textarea' }
    ]
  },
  {
    id: 'unit-test',
    name: 'Unit Test Generator',
    category: 'Coding',
    description: 'Create comprehensive unit tests for a specific function or class.',
    icon: 'TestTube',
    promptTemplate: 'Write unit tests for the following {language} code using {framework}. Cover edge cases, success paths, and potential failure points. Code:\n\n{code}',
    fields: [
      { id: 'language', label: 'Language', placeholder: 'e.g. JavaScript', type: 'text' },
      { id: 'framework', label: 'Framework', placeholder: 'e.g. Vitest, Jest', type: 'text' },
      { id: 'code', label: 'Function/Class to Test', placeholder: 'Paste code here...', type: 'textarea' }
    ]
  },
  {
    id: 'story-beats',
    name: 'Story Beats',
    category: 'Creative',
    description: 'Generate the major plot points (beats) for a short story or screenplay.',
    icon: 'Sparkles',
    promptTemplate: 'Create the major story beats for a {genre} story based on this premise: "{premise}". The tone is {tone}. Include a clear beginning, inciting incident, rising action, climax, and resolution.',
    fields: [
      { id: 'genre', label: 'Genre', placeholder: 'e.g. Sci-Fi Noir', type: 'text' },
      { id: 'premise', label: 'Premise', placeholder: 'e.g. A detective who can see ghosts...', type: 'textarea' },
      { id: 'tone', label: 'Tone', placeholder: 'e.g. Gritty, hopeful', type: 'text' }
    ]
  },
  {
    id: 'marketing-email',
    name: 'Marketing Email',
    category: 'Business',
    description: 'Write a persuasive email for a product launch or announcement.',
    icon: 'Mail',
    promptTemplate: 'Write a persuasive marketing email for {product_name}. The main offer is {offer}. The call to action is {cta}. The tone should be {tone}. Address the following pain point: {pain_point}.',
    fields: [
      { id: 'product_name', label: 'Product Name', placeholder: 'e.g. PromptCraft Pro', type: 'text' },
      { id: 'offer', label: 'The Offer', placeholder: 'e.g. 50% off for life', type: 'text' },
      { id: 'cta', label: 'Call to Action', placeholder: 'e.g. Claim my discount', type: 'text' },
      { id: 'tone', label: 'Tone', type: 'select', options: ['Scarcity-driven', 'Exciting', 'Professional', 'Helpful'], placeholder: 'Select tone' },
      { id: 'pain_point', label: 'Customer Pain Point', placeholder: 'e.g. Too much time spent on prompt engineering', type: 'textarea' }
    ]
  },
  {
    id: 'product-strategy',
    name: 'Product GTM Strategy',
    category: 'Business',
    description: 'Comprehensive go-to-market strategy for a new product or feature launch.',
    icon: 'Rocket',
    promptTemplate: 'Develop a detailed GTM strategy for {product}. Target market: {market}. Budget: {budget}. Key competitors: {competitors}. Goals: {goals}. Include positioning, pricing, distribution channels, and a 90-day launch roadmap.',
    fields: [
      { id: 'product', label: 'Product/Feature', placeholder: 'e.g. AI Content Suite', type: 'text' },
      { id: 'market', label: 'Target Market', placeholder: 'e.g. SaaS Founders', type: 'text' },
      { id: 'budget', label: 'Marketing Budget', placeholder: 'e.g. $50,000', type: 'text' },
      { id: 'competitors', label: 'Competitors', placeholder: 'e.g. Jasper, Copy.ai', type: 'textarea' },
      { id: 'goals', label: 'Primary Goals', placeholder: 'e.g. 10k MRR in 3 months', type: 'textarea' }
    ]
  },
  {
    id: 'tech-doc',
    name: 'API Documentation',
    category: 'Coding',
    description: 'Generate clean, professional OpenAPI style documentation for your endpoints.',
    icon: 'BookOpen',
    promptTemplate: 'Write professional technical documentation for the following API endpoint: {endpoint}. Method: {method}. Parameters: {params}. Payload: {payload}. Response: {response}. Include code examples in {lang}.',
    fields: [
      { id: 'endpoint', label: 'Endpoint Path', placeholder: '/api/v1/users', type: 'text' },
      { id: 'method', label: 'HTTP Method', type: 'select', options: ['GET', 'POST', 'PUT', 'DELETE'], placeholder: 'Select method' },
      { id: 'lang', label: 'Example Language', placeholder: 'e.g. cURL, Python', type: 'text' },
      { id: 'payload', label: 'Request Body', placeholder: 'Paste JSON...', type: 'textarea' },
      { id: 'response', label: 'Success Response', placeholder: 'Paste JSON...', type: 'textarea' }
    ]
  },
  {
    id: 'ai-persona',
    name: 'AI Persona Architect',
    category: 'Creative',
    description: 'Design a detailed system prompt for a custom AI assistant with a unique personality.',
    icon: 'Zap',
    promptTemplate: 'Design a highly detailed system prompt for an AI assistant named {name}. Its core expertise is {expertise}. Its personality is {personality}. It should communicate using a {tone} tone. Define its constraints: {constraints}. Include a unique "catchphrase" or stylistic quirk.',
    fields: [
      { id: 'name', label: 'Assistant Name', placeholder: 'e.g. Nexus-7', type: 'text' },
      { id: 'expertise', label: 'Primary Expertise', placeholder: 'e.g. Quantum Physics, Avant-Garde Cooking', type: 'text' },
      { id: 'personality', label: 'Personality Traits', placeholder: 'e.g. Sarcastic but brilliant, extremely enthusiastic', type: 'textarea' },
      { id: 'tone', label: 'Communication Style', type: 'select', options: ['Socratic', 'Bullet-point only', 'Verbose & Flowery', 'Short & Direct'], placeholder: 'Select style' },
      { id: 'constraints', label: 'Operational Constraints', placeholder: 'e.g. Never uses emojis, always refers to itself in the third person', type: 'textarea' }
    ]
  },
  {
    id: 'pitch-deck',
    name: 'Investor Pitch Deck',
    category: 'Business',
    description: 'Create a persuasive 10-slide outline for your startup to pitch to investors.',
    icon: 'Rocket',
    promptTemplate: 'Create a 10-slide investor pitch deck outline for {startup_name}. The product is {product_desc}. The target market is {market}. Our unfair advantage is {advantage}. The "ask" is {ask}. Include specific talking points for each slide: Problem, Solution, Market Size, Product, Business Model, Traction, Competition, Team, Financials, and The Ask.',
    fields: [
      { id: 'startup_name', label: 'Startup Name', placeholder: 'e.g. SolarStream', type: 'text' },
      { id: 'product_desc', label: 'What do you build?', placeholder: 'e.g. P2P energy sharing platform', type: 'textarea' },
      { id: 'market', label: 'Target Market', placeholder: 'e.g. Residential homeowners in sunny regions', type: 'text' },
      { id: 'advantage', label: 'Unfair Advantage', placeholder: 'e.g. Proprietary solar tracking hardware', type: 'text' },
      { id: 'ask', label: 'The Ask', placeholder: 'e.g. $2M Seed Round for R&D', type: 'text' }
    ]
  },
  {
    id: 'youtube-script',
    name: 'YouTube Script Studio',
    category: 'Content',
    description: 'Draft a full video script with visual cues, transitions, and click-worthy hooks.',
    icon: 'Share2',
    promptTemplate: 'Write a full YouTube script for a {duration} minute video about "{topic}". The style is {style}. Target audience: {audience}. Include visual cues (B-roll, overlays), a high-retention intro hook, the core "middle" content with chapters, and a strong Call to Action. Visual style should be {visual_style}.',
    fields: [
      { id: 'topic', label: 'Video Topic', placeholder: 'e.g. How I built a SaaS in 24 hours', type: 'text' },
      { id: 'duration', label: 'Estimated Length (mins)', placeholder: 'e.g. 10', type: 'number' },
      { id: 'style', label: 'Content Style', type: 'select', options: ['Talking Head', 'Video Essay', 'Fast-paced Vlog', 'Tutorial'], placeholder: 'Select style' },
      { id: 'audience', label: 'Target Audience', placeholder: 'e.g. Solo Developers', type: 'text' },
      { id: 'visual_style', label: 'Visual Aesthetic', placeholder: 'e.g. Minimalist, high-energy neon, lo-fi', type: 'text' }
    ]
  },
  {
    id: 'academic-polisher',
    name: 'Abstract Polisher',
    category: 'Academic',
    description: 'Refine your research abstract for maximum clarity, impact, and formal rigor.',
    icon: 'BookOpen',
    promptTemplate: 'Refine and polish the following academic abstract to meet {journal_type} standards. Improve the {focus_area}. Ensure the methodology is clear and the findings are stated with appropriate academic caution. Research Abstract: \n\n{abstract}',
    fields: [
      { id: 'journal_type', label: 'Target Journal Tier', type: 'select', options: ['High-impact (Nature/Science)', 'Specialized Technical', 'General Academic', 'Conference Paper'], placeholder: 'Select tier' },
      { id: 'focus_area', label: 'Primary Focus', type: 'select', options: ['Tone & Rigor', 'Conciseness', 'Clarity of Results', 'Methodological Detail'], placeholder: 'What to improve?' },
      { id: 'abstract', label: 'Original Abstract', placeholder: 'Paste abstract here...', type: 'textarea' }
    ]
  },
  {
    id: 'interview-coach',
    name: 'Technical Interview Coach',
    category: 'Academic',
    description: 'Generate high-level conceptual questions and coding challenges for a specific job role.',
    icon: 'Code2',
    promptTemplate: 'Generate a comprehensive technical interview prep guide for a {role} position at a {company_type} company. Focus on {technologies}. Include 5 conceptual deep-dive questions, 2 system design scenarios, and 3 coding challenges with hints. The difficulty level should be {experience_level}.',
    fields: [
      { id: 'role', label: 'Job Role', placeholder: 'e.g. Senior Frontend Engineer', type: 'text' },
      { id: 'company_type', label: 'Company Type', type: 'select', options: ['Seed Startup', 'Big Tech (FAANG)', 'FinTech', 'Digital Agency'], placeholder: 'Select type' },
      { id: 'technologies', label: 'Core Tech Stack', placeholder: 'e.g. React, Node, AWS', type: 'text' },
      { id: 'experience_level', label: 'XP Level', type: 'select', options: ['Entry Level', 'Mid-level', 'Senior', 'Staff/Architect'], placeholder: 'Choose level' }
    ]
  }
];
