const prompts = [
    {
        title: "Blog Post Writer",
        category: "writing",
        description: "Generate engaging blog posts on any topic",
        prompt: "Write a comprehensive, SEO-optimized blog post about [TOPIC]. Include:\n- Compelling headline\n- Introduction hook\n- 5-7 main sections with subheadings\n- Practical examples\n- Conclusion with call-to-action\n\nTone: [professional/casual/friendly]\nTarget audience: [describe]\nWord count: ~1500 words"
    },
    {
        title: "Email Marketing Campaign",
        category: "marketing",
        description: "Create high-converting email sequences",
        prompt: "Create a 5-email welcome sequence for [PRODUCT/SERVICE]. For each email include:\n- Subject line (A/B test options)\n- Preview text\n- Body copy\n- CTA\n\nGoal: Convert subscribers to customers\nTone: Friendly and helpful\nHighlight benefits, not features"
    },
    {
        title: "Code Review Assistant",
        category: "coding",
        description: "Get detailed code reviews and improvements",
        prompt: "Review this code and provide:\n1. Code quality assessment (1-10)\n2. Security vulnerabilities\n3. Performance issues\n4. Best practices violations\n5. Refactoring suggestions with examples\n6. Test coverage recommendations\n\nCode:\n[PASTE YOUR CODE HERE]"
    },
    {
        title: "Social Media Content Calendar",
        category: "marketing",
        description: "Plan a month of social media posts",
        prompt: "Create a 30-day social media content calendar for [BRAND/NICHE].\n\nFor each day provide:\n- Platform (Instagram/Twitter/LinkedIn)\n- Post type (educational/promotional/engagement)\n- Caption\n- Hashtags (5-10)\n- Best posting time\n\nMix: 60% value, 30% engagement, 10% promotional"
    },
    {
        title: "UI/UX Design Critique",
        category: "design",
        description: "Get professional design feedback",
        prompt: "Analyze this [website/app] design:\n[URL or description]\n\nProvide critique on:\n1. Visual hierarchy\n2. Color scheme & contrast\n3. Typography\n4. User flow & navigation\n5. Mobile responsiveness\n6. Accessibility (WCAG compliance)\n7. Specific improvement recommendations"
    },
    {
        title: "Business Model Canvas",
        category: "business",
        description: "Create a complete business model",
        prompt: "Create a Business Model Canvas for [BUSINESS IDEA]:\n\n1. Customer Segments\n2. Value Propositions\n3. Channels\n4. Customer Relationships\n5. Revenue Streams\n6. Key Resources\n7. Key Activities\n8. Key Partnerships\n9. Cost Structure\n\nBe specific and actionable for a [industry] startup."
    },
    {
        title: "Meeting Summary Generator",
        category: "productivity",
        description: "Turn meeting notes into actionable summaries",
        prompt: "Transform these meeting notes into a structured summary:\n[PASTE NOTES]\n\nFormat:\n## Meeting Summary\n- Date & Attendees\n- Key Discussion Points (bullet points)\n- Decisions Made\n- Action Items (with owners & deadlines)\n- Next Steps\n- Follow-up needed"
    },
    {
        title: "SEO Meta Description Writer",
        category: "marketing",
        description: "Write compelling meta descriptions",
        prompt: "Write 3 variations of SEO meta descriptions for:\nPage: [PAGE TITLE/URL]\nTarget keyword: [KEYWORD]\n\nRequirements:\n- 150-160 characters\n- Include target keyword naturally\n- Compelling call-to-action\n- Highlight unique value\n\nProvide click-through rate optimization tips."
    },
    {
        title: "Bug Report Template",
        category: "coding",
        description: "Create detailed bug reports",
        prompt: "Generate a comprehensive bug report:\n\n**Bug Description:** [Brief summary]\n\n**Steps to Reproduce:**\n1. \n2. \n3. \n\n**Expected Behavior:**\n**Actual Behavior:**\n**Environment:**\n- OS:\n- Browser/App version:\n- Device:\n\n**Screenshots/Logs:**\n**Severity:** [Critical/High/Medium/Low]\n**Priority:**"
    },
    {
        title: "Landing Page Copy",
        category: "marketing",
        description: "Write high-converting landing page copy",
        prompt: "Write landing page copy for [PRODUCT/SERVICE]:\n\n**Hero Section:**\n- Headline (benefit-focused)\n- Subheadline\n- CTA button text\n\n**Problem Section:** (3 pain points)\n**Solution Section:** (how you solve it)\n**Features:** (3-5 with icons)\n**Social Proof:** (testimonial structure)\n**Pricing:** (value proposition)\n**FAQ:** (5 common objections)\n**Final CTA**"
    },
    {
        title: "API Documentation Writer",
        category: "coding",
        description: "Generate clear API documentation",
        prompt: "Create API documentation for this endpoint:\n\n**Endpoint:** [METHOD] /api/[route]\n\nInclude:\n1. Description & purpose\n2. Authentication required\n3. Request parameters (with types)\n4. Request example (curl + code samples)\n5. Response format (JSON schema)\n6. Success response example\n7. Error responses & codes\n8. Rate limits\n9. Usage notes"
    },
    {
        title: "Color Palette Generator",
        category: "design",
        description: "Get color scheme suggestions",
        prompt: "Create a professional color palette for [BRAND/PROJECT]:\n\nBrand personality: [modern/classic/playful/serious]\nIndustry: [industry]\n\nProvide:\n1. Primary color (+ hex)\n2. Secondary color\n3. Accent colors (2-3)\n4. Neutral colors (background, text)\n5. Usage guidelines\n6. Accessibility check (contrast ratios)\n7. Complementary gradients"
    },
    {
        title: "Competitive Analysis",
        category: "business",
        description: "Analyze competitors systematically",
        prompt: "Conduct competitive analysis for [YOUR PRODUCT] vs [COMPETITORS]:\n\nFor each competitor analyze:\n1. Product/Service offering\n2. Pricing strategy\n3. Target audience\n4. Unique selling points\n5. Strengths\n6. Weaknesses\n7. Market positioning\n8. Marketing channels\n\nConclusion: Your differentiation opportunities"
    },
    {
        title: "LinkedIn Post Creator",
        category: "marketing",
        description: "Write engaging LinkedIn posts",
        prompt: "Write a LinkedIn post about [TOPIC]:\n\nStructure:\n- Hook (first line that stops scroll)\n- Personal story or insight\n- Key takeaways (3-5 points)\n- Call to action (comment/share)\n\nStyle: Professional but conversational\nLength: 150-200 words\nInclude line breaks for readability\nAdd relevant hashtags (3-5)"
    },
    {
        title: "Time Management Optimizer",
        category: "productivity",
        description: "Optimize your daily schedule",
        prompt: "Analyze my typical day and optimize it:\n\nCurrent schedule:\n[Describe your typical day]\n\nGoals:\n[List 3-5 goals]\n\nProvide:\n1. Time audit (where time is wasted)\n2. Optimized schedule (time-blocked)\n3. Productivity techniques to apply\n4. Tasks to eliminate/delegate/automate\n5. Energy management tips\n6. Weekly review template"
    },
    {
        title: "User Persona Creator",
        category: "design",
        description: "Create detailed user personas",
        prompt: "Create a detailed user persona for [PRODUCT/SERVICE]:\n\n**Demographics:**\n- Name & photo description\n- Age, location, job title\n- Income, education\n\n**Psychographics:**\n- Goals & motivations\n- Pain points & frustrations\n- Values & interests\n\n**Behavioral:**\n- Tech proficiency\n- Preferred channels\n- Buying behavior\n\n**Quote:** (in their voice)\n**User Story:**"
    },
    {
        title: "SQL Query Optimizer",
        category: "coding",
        description: "Optimize slow SQL queries",
        prompt: "Optimize this SQL query:\n\n```sql\n[PASTE YOUR QUERY]\n```\n\nDatabase: [MySQL/PostgreSQL/etc]\nTable sizes: [approximate row counts]\n\nProvide:\n1. Performance analysis\n2. Optimized query\n3. Index recommendations\n4. Explain plan interpretation\n5. Alternative approaches\n6. Estimated performance improvement"
    },
    {
        title: "Pitch Deck Outline",
        category: "business",
        description: "Structure an investor pitch deck",
        prompt: "Create a pitch deck outline for [STARTUP IDEA]:\n\n**Slide-by-slide breakdown:**\n1. Problem (market pain)\n2. Solution (your product)\n3. Market Size (TAM/SAM/SOM)\n4. Product Demo (key features)\n5. Business Model (monetization)\n6. Traction (metrics/proof)\n7. Competition (differentiation)\n8. Go-to-Market Strategy\n9. Team (why you'll win)\n10. Financial Projections\n11. The Ask (investment amount & use)\n\nInclude talking points for each slide."
    },
    {
        title: "Regex Pattern Builder",
        category: "coding",
        description: "Generate regex patterns with explanation",
        prompt: "Create a regex pattern to match [DESCRIPTION]:\n\nRequirements:\n- [List specific requirements]\n\nProvide:\n1. Regex pattern\n2. Step-by-step explanation\n3. Test cases (matching & non-matching)\n4. Code examples (JavaScript, Python, etc.)\n5. Common edge cases\n6. Performance considerations"
    },
    {
        title: "Content Repurposing Strategy",
        category: "marketing",
        description: "Turn one content piece into many",
        prompt: "Repurpose this content across platforms:\n\nOriginal: [blog post/video/podcast - describe]\n\nCreate:\n1. Twitter thread (8-12 tweets)\n2. LinkedIn carousel (6-10 slides outline)\n3. Instagram caption + story sequence\n4. YouTube video script\n5. Email newsletter section\n6. Infographic outline\n7. TikTok/Reels hook ideas\n\nMaintain core message, adapt for each platform."
    },
    {
        title: "A/B Test Hypothesis",
        category: "marketing",
        description: "Design effective A/B tests",
        prompt: "Design an A/B test for [WEBSITE ELEMENT]:\n\n**Hypothesis:**\nIf we [CHANGE], then [METRIC] will [INCREASE/DECREASE] because [REASONING].\n\n**Test Setup:**\n- Control version (current)\n- Variant version (proposed change)\n- Primary metric\n- Secondary metrics\n- Sample size needed\n- Test duration\n- Success criteria\n\n**Expected Results & Next Steps:**"
    },
    {
        title: "Architecture Decision Record",
        category: "coding",
        description: "Document technical decisions",
        prompt: "Create an Architecture Decision Record (ADR) for [DECISION]:\n\n**Title:** [Short description]\n**Status:** [Proposed/Accepted/Deprecated]\n**Context:** What problem are we solving?\n**Decision:** What did we decide?\n**Consequences:**\n- Positive:\n- Negative:\n- Neutral:\n\n**Alternatives Considered:**\n**Implementation Notes:**\n**Related Decisions:**"
    },
    {
        title: "Customer Journey Map",
        category: "business",
        description: "Map the customer experience",
        prompt: "Create a customer journey map for [PRODUCT/SERVICE]:\n\nFor each stage:\n\n**1. Awareness**\n**2. Consideration**\n**3. Purchase**\n**4. Onboarding**\n**5. Retention**\n**6. Advocacy**\n\nMap:\n- Customer actions\n- Touchpoints\n- Emotions (high/low points)\n- Pain points\n- Opportunities for improvement\n- Metrics to track"
    },
    {
        title: "Knowledge Base Article",
        category: "writing",
        description: "Write helpful help center articles",
        prompt: "Write a knowledge base article about [TOPIC]:\n\n**Title:** Clear, searchable title\n**Summary:** One-sentence overview\n\n**Content:**\n1. What is [topic]? (simple explanation)\n2. Why it matters\n3. Step-by-step instructions (with screenshots)\n4. Common issues & solutions\n5. Tips & best practices\n6. Related articles\n\nTone: Helpful and clear\nFormat: Short paragraphs, bullet points, numbered lists"
    },
    {
        title: "OKR Framework",
        category: "productivity",
        description: "Set objectives and key results",
        prompt: "Create OKRs (Objectives & Key Results) for [TEAM/PROJECT]:\n\nQuarter: Q[X] [YEAR]\n\n**Objective 1:** [Inspiring goal]\nKey Results:\n- KR1: [Measurable outcome]\n- KR2: [Measurable outcome]\n- KR3: [Measurable outcome]\n\n**Objective 2:** [Inspiring goal]\n[...repeat...]\n\nGuidelines:\n- Objectives: Ambitious, qualitative\n- Key Results: Measurable, specific, time-bound\n- Alignment: How these support company goals"
    }
];

let currentCategory = 'all';
let searchTerm = '';

function renderPrompts() {
    const container = document.getElementById('promptsContainer');
    
    const filtered = prompts.filter(p => {
        const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
        const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            p.prompt.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:var(--text-secondary);grid-column:1/-1;">No prompts found. Try a different search or category.</p>';
        return;
    }

    container.innerHTML = filtered.map((p, index) => `
        <div class="prompt-card">
            <h3>${p.title}</h3>
            <span class="category">${p.category}</span>
            <p class="description">${p.description}</p>
            <div class="prompt-text">${p.prompt}</div>
            <button class="copy-btn" onclick="copyPrompt(${index}, this)">📋 Copy Prompt</button>
        </div>
    `).join('');
}

function copyPrompt(index, button) {
    const filtered = prompts.filter(p => {
        const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
        const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            p.prompt.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });
    
    const prompt = filtered[index].prompt;
    
    navigator.clipboard.writeText(prompt).then(() => {
        button.textContent = '✅ Copied!';
        button.classList.add('copied');
        setTimeout(() => {
            button.textContent = '📋 Copy Prompt';
            button.classList.remove('copied');
        }, 2000);
    });
}

// Event listeners
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        renderPrompts();
    });
});

document.getElementById('searchInput').addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderPrompts();
});

// Initial render
renderPrompts();
