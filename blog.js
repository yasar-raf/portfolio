/**
 * Yasar Arafath J - Blog Page
 * Dynamic blog post loading and filtering
 */

(function() {
    'use strict';

    // ===================================
    // DOM Elements
    // ===================================
    const blogGrid = document.getElementById('blog-grid');
    const emptyState = document.getElementById('empty-state');
    const filterButtons = document.querySelectorAll('.filter-btn');

    let currentFilter = 'all';

    // ===================================
    // Blog Posts Data
    // ===================================
    const allPosts = [
        {
            "id": 1,
            "title": "What You DON'T Need to Know as a Product Manager (That's OK)",
            "excerpt": "PMs sometimes feel pressure to understand every technical detail. You don't. Learn the balance between too little, too much, and just right technical knowledge for effective product management.",
            "content": "<p>You don't need deep algorithms or system internals — just the high-level tech basics, what they solve, key trade-offs, and when to pull in engineering.</p><h2><strong><em>What You DON'T Need to Know</em></strong></h2><p>PMs sometimes feel pressure to understand every technical detail. You don't.</p><p>You can safely <strong>NOT</strong> know:</p><ul style='padding-left: 20px; margin-left: 0;'><li>How to implement a binary search tree</li><li>The difference between O(n) and O(log n) complexity</li><li>How exactly a GPU processes tensor operations</li><li>The intricacies of memory management in C++</li><li>Exactly which AWS service to choose</li><li>How to write production code</li><li>Database indexing algorithms</li><li>Network protocol specifications</li></ul><br><h2><strong><em>What You DO Need to Know</em></strong></h2><p>You need to know enough to:</p><ul style='padding-left: 20px; margin-left: 0;'><li>Ask intelligent questions</li><li>Understand what problems different technologies solve</li><li>Evaluate trade-offs (speed vs cost vs complexity)</li><li>Recognize when something is complex</li><li>Translate technical constraints to stakeholders</li><li>Know when to defer to engineering expertise</li></ul><br><h2><strong><em>The Balance</em></strong></h2><h3><strong><em>Too Little Technical Knowledge</em></strong></h3><p><strong>PM:</strong> \"Just make it work, I don't care how\"</p><p><strong>Result:</strong></p><ul style='padding-left: 20px; margin-left: 0;'><li>Engineers frustrated</li><li>Bad decisions made</li><li>No collaboration</li><li>Unrealistic expectations</li></ul><br><h3><strong><em>Too Much Technical Knowledge</em></strong></h3><p><strong>PM:</strong> \"Actually, we should use Kafka instead of RabbitMQ because of partition rebalancing...\"</p><p><strong>Result:</strong></p><ul style='padding-left: 20px; margin-left: 0;'><li>You're doing engineer's job</li><li>Neglecting PM responsibilities</li><li>Team unclear on roles</li><li>Decision paralysis</li></ul><br><h3><strong><em>Just Right Technical Knowledge</em></strong></h3><p><strong>PM:</strong> \"Help me understand the trade-offs so we can make the best decision for the product\"</p><p><strong>Result:</strong></p><ul style='padding-left: 20px; margin-left: 0;'><li>Collaborative decision-making</li><li>Clear roles</li><li>Informed choices</li><li>Mutual respect</li></ul><br><h2><strong><em>Real Example</em></strong></h2><p><strong>Engineer:</strong> \"We need to migrate to microservices\"</p><p>❌ <strong>Too Little:</strong> \"What are microservices?\"</p><p>❌ <strong>Too Much:</strong> \"Let's use event-driven architecture with CQRS and event sourcing...\"</p><p>✅ <strong>Just Right:</strong> \"What problems with our current setup does this solve? What's the migration cost and risk? How does this affect our ability to ship features?\"</p><br><h3><strong><em>Another Example</em></strong></h3><p><strong>Engineer:</strong> \"The API is slow because of N+1 queries\"</p><p>❌ <strong>Too Little:</strong> \"Just fix it\" (dismissive)</p><p>❌ <strong>Too Much:</strong> \"We should implement eager loading with joins and add database indexes on foreign keys...\" (too technical)</p><p>✅ <strong>Just Right:</strong> \"Help me understand: Is this a database issue or code issue? How many users are affected? Can we fix this incrementally or does it need a full rewrite?\"</p><br><h2><strong><em>Your Role</em></strong></h2><p><strong>Trust engineers on:</strong> Implementation details, technology choices, architecture decisions</p><p><strong>Lead the team on:</strong> Strategic direction, product priorities, customer problems, business trade-offs</p><br><h2><strong><em>The Bottom Line</em></strong></h2><p>Your job is <strong>synthesis and decision-making</strong>, not technical implementation.</p><p>Know enough to be a <strong>good thought partner</strong>. Not enough to do their job.</p>",
            "category": "product",
            "tags": ["Product Management", "Technical Knowledge", "Collaboration", "Leadership", "Engineering"],
            "author": "Curious PM",
            "authorRole": "PM Community",
            "date": "2025-11-20",
            "readingTime": 7,
            "url": "/post1"
        },
        {
    "id": 2,
    "title": "What You DON'T Need to Know About AI as a Product Manager (And What Actually Matters)",
    "excerpt": "AI PMs often feel they must understand every model, equation, and framework. You don’t. Learn what AI knowledge actually helps you make better product decisions—and what is safe to ignore.",
    "content": "<p>As an AI Product Manager, you don’t need to be a data scientist or ML engineer. You need to understand what AI can and cannot do, the risks involved, and how to translate AI capabilities into real customer value.</p><h2><strong><em>What You DON'T Need to Know</em></strong></h2><p>AI can feel intimidating. Many PMs think they must deeply understand math-heavy concepts to be credible. You don’t.</p><p>You can safely <strong>NOT</strong> know:</p><ul style='padding-left: 20px; margin-left: 0;'><li>The mathematics behind gradient descent or backpropagation</li><li>How transformers are implemented internally</li><li>The exact difference between every neural network architecture</li><li>How to tune hyperparameters by hand</li><li>How to write training pipelines in PyTorch or TensorFlow</li><li>Low-level GPU optimization techniques</li><li>How to label datasets yourself</li></ul><br><h2><strong><em>What You DO Need to Know</em></strong></h2><p>You need enough AI understanding to:</p><ul style='padding-left: 20px; margin-left: 0;'><li>Identify where AI adds real user value vs hype</li><li>Understand data requirements and data quality risks</li><li>Evaluate accuracy, latency, cost, and reliability trade-offs</li><li>Recognize limitations like bias, hallucinations, and drift</li><li>Ask the right questions to data scientists and engineers</li><li>Translate AI uncertainty into business and UX decisions</li></ul><br><h2><strong><em>The Balance</em></strong></h2><h3><strong><em>Too Little AI Knowledge</em></strong></h3><p><strong>PM:</strong> \"Just add AI to this feature\"</p><p><strong>Result:</strong></p><ul style='padding-left: 20px; margin-left: 0;'><li>Unclear success metrics</li><li>Unrealistic expectations</li><li>High delivery risk</li><li>AI features that don’t solve real problems</li></ul><br><h3><strong><em>Too Much AI Knowledge</em></strong></h3><p><strong>PM:</strong> \"We should fine-tune a transformer with LoRA and adjust learning rates to reduce loss...\"</p><p><strong>Result:</strong></p><ul style='padding-left: 20px; margin-left: 0;'><li>Stepping into engineering territory</li><li>Losing focus on user outcomes</li><li>Confusing ownership and accountability</li><li>Slower product decisions</li></ul><br><h3><strong><em>Just Right AI Knowledge</em></strong></h3><p><strong>PM:</strong> \"What data do we need? What does success look like? What are the failure modes?\"</p><p><strong>Result:</strong></p><ul style='padding-left: 20px; margin-left: 0;'><li>Clear product goals</li><li>Aligned team expectations</li><li>Faster iteration cycles</li><li>Responsible AI decisions</li></ul><br><h2><strong><em>Real Example</em></strong></h2><p><strong>Engineer:</strong> \"We should use an LLM for this feature\"</p><p>❌ <strong>Too Little:</strong> \"Okay, just plug it in\"</p><p>❌ <strong>Too Much:</strong> \"Let’s fine-tune a 7B parameter model with custom embeddings and RLHF\"</p><p>✅ <strong>Just Right:</strong> \"What problem does the LLM solve better than rules? What’s the cost per request? How do we handle wrong or unsafe outputs?\"</p><br><h3><strong><em>Another Example</em></strong></h3><p><strong>Data Scientist:</strong> \"Model accuracy is 82%\"</p><p>❌ <strong>Too Little:</strong> \"Is that good or bad?\"</p><p>❌ <strong>Too Much:</strong> \"Can we improve precision by optimizing recall and F1 score with class weighting?\"</p><p>✅ <strong>Just Right:</strong> \"What does the 18% failure look like to users? Is it acceptable? Can we mitigate it with UX or human review?\"</p><br><h2><strong><em>Your Role as an AI PM</em></strong></h2><p><strong>Trust engineers and data scientists on:</strong> Model selection, training techniques, infrastructure, evaluation methods</p><p><strong>Lead on:</strong> Problem framing, success metrics, data strategy, ethical considerations, customer impact, and business trade-offs</p><br><h2><strong><em>The Bottom Line</em></strong></h2><p>AI Product Management is about <strong>decision-making under uncertainty</strong>.</p><p>Your value comes from asking the right questions, setting the right expectations, and ensuring AI serves the product—not the other way around.</p>",
    "category": "ai",
    "tags": ["AI Product Management", "Machine Learning", "LLMs", "Data Strategy", "Responsible AI"],
    "author": "Chat GPT",
    "authorRole": "LLM AI",
    "date": "2025-12-19",
    "readingTime": 8,
    "url": "#"
},
{
    "id": 3,
    "title": "Why Most Technology Decisions Fail (And How Strong Teams Get Them Right)",
    "excerpt": "Technology failures rarely happen because of bad code. They happen because of bad decisions. This post breaks down where tech decisions go wrong and how experienced teams think differently.",
    "content": "<p>When a system fails, the root cause is rarely the programming language or framework. More often, it’s a decision made under pressure—without enough context, constraints, or long-term thinking.</p><p>Strong technology teams don’t avoid complexity. They manage it intentionally.</p><br><h2><strong><em>Where Technology Decisions Go Wrong</em></strong></h2><h3><strong>1. Choosing Tools Before Understanding the Problem</strong></h3><p>Teams often start with solutions: a new framework, a faster database, or a trendy architecture.</p><p><strong>Result:</strong> Technology is forced to fit the problem, instead of the problem shaping the technology.</p><br><h3><strong>2. Optimizing Too Early</strong></h3><p>Premature optimization—whether for performance, scale, or cost—adds complexity before it’s needed.</p><p><strong>Result:</strong> Systems become harder to change, debug, and evolve.</p><br><h3><strong>3. Ignoring Operational Reality</strong></h3><p>Designs look great on whiteboards but fail in production.</p><ul style='padding-left: 20px; margin-left: 0;'><li>Monitoring is unclear</li><li>Failures are hard to diagnose</li><li>Recovery is slow</li></ul><br><h3><strong>4. Treating Architecture as a One-Time Decision</strong></h3><p>Technology evolves. Traffic grows. Teams change.</p><p>Static architectures don’t survive dynamic environments.</p><br><h2><strong><em>How Strong Technology Teams Think</em></strong></h2><h3><strong>Start with Constraints</strong></h3><p>Good teams explicitly define constraints:</p><ul style='padding-left: 20px; margin-left: 0;'><li>Expected scale</li><li>Team size and expertise</li><li>Operational maturity</li><li>Budget and time</li></ul><br><h3><strong>Favor Reversible Decisions</strong></h3><p>If a decision is hard to reverse, teams slow down and validate.</p><p>If it’s reversible, they experiment and iterate.</p><br><h3><strong>Design for Change, Not Perfection</strong></h3><p>The goal is not a perfect system. The goal is a system that can evolve safely.</p><br><h2><strong><em>Real-World Example</em></strong></h2><p>A team considers migrating to microservices.</p><p>Instead of asking <em>“Is microservices better?”</em>, strong teams ask:</p><ul style='padding-left: 20px; margin-left: 0;'><li>What problems are we solving right now?</li><li>Which pain points are most expensive?</li><li>What new risks are we introducing?</li><li>Can we incrementally evolve instead?</li></ul><br><h2><strong><em>The Mental Model</em></strong></h2><p>Technology choices are not about being modern.</p><p>They are about:</p><ul style='padding-left: 20px; margin-left: 0;'><li>Reducing future risk</li><li>Preserving flexibility</li><li>Supporting the team that operates the system</li></ul><br><h2><strong><em>The Bottom Line</em></strong></h2><p>Strong technology decisions balance <strong>today’s needs</strong> with <strong>tomorrow’s uncertainty</strong>.</p><p>Tools matter. Architecture matters. But judgment matters more.</p>",
    "category": "tech",
    "tags": ["Technology", "Software Architecture", "System Design", "Engineering Decisions", "Scalability"],
    "author": "Curious Technologist",
    "authorRole": "Engineering & Systems",
    "date": "2025-11-28",
    "readingTime": 8,
    "url": "#"
}

    ];

    // ===================================
    // Load Blog Posts
    // ===================================
    function loadBlogPosts() {
        renderBlogPosts(allPosts);
    }

    // ===================================
    // Render Blog Posts
    // ===================================
    function renderBlogPosts(posts) {
        // Clear loading state
        blogGrid.innerHTML = '';

        if (posts.length === 0) {
            emptyState.style.display = 'flex';
            return;
        }

        emptyState.style.display = 'none';

        posts.forEach((post, index) => {
            const article = document.createElement('article');
            article.className = 'blog-card reveal';
            article.style.transitionDelay = `${index * 0.1}s`;
            article.setAttribute('data-category', post.category);

            // Format date
            const postDate = new Date(post.date);
            const formattedDate = postDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            // Calculate reading time
            const readingTime = post.readingTime || calculateReadingTime(post.content);

            article.setAttribute('data-post-id', post.id);
            article.style.cursor = 'pointer';

            article.innerHTML = `
                <div class="blog-card-header">
                    <span class="blog-category">${getCategoryLabel(post.category)}</span>
                    <div class="blog-meta">
                        <span class="blog-date">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            ${formattedDate}
                        </span>
                        <span class="blog-reading-time">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                            </svg>
                            ${readingTime} min read
                        </span>
                    </div>
                </div>
                <h2 class="blog-card-title">${post.title}</h2>
                <p class="blog-card-excerpt">${post.excerpt}</p>
                <div class="blog-card-footer">
                    <div class="blog-author">
                        <div class="blog-author-avatar">${post.author.charAt(0)}</div>
                        <div class="blog-author-info">
                            <span class="blog-author-name">${post.author}</span>
                            <span class="blog-author-role">${post.authorRole || 'Product Manager'}</span>
                        </div>
                    </div>
                    <div class="blog-tags">
                        ${post.tags.map(tag => `<span class="blog-tag">${tag}</span>`).join('')}
                    </div>
                </div>
                <span class="blog-card-link" aria-label="Read more about ${post.title}">
                    Read More
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </span>
            `;

            blogGrid.appendChild(article);
        });

        // Add click event listeners to blog cards
        const blogCards = document.querySelectorAll('.blog-card');
        blogCards.forEach(card => {
            card.addEventListener('click', (e) => {
                const postId = parseInt(card.getAttribute('data-post-id'));
                const post = allPosts.find(p => p.id === postId);
                if (post) {
                    openPostModal(post);
                }
            });
        });

        // Trigger reveal animations
        setTimeout(() => {
            const cards = document.querySelectorAll('.blog-card');
            cards.forEach(card => card.classList.add('active'));
        }, 100);
    }

    // ===================================
    // Open Post Modal
    // ===================================
    function openPostModal(post) {
        // Format date
        const postDate = new Date(post.date);
        const formattedDate = postDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const readingTime = post.readingTime || calculateReadingTime(post.content);

        // Create modal
        const modal = document.createElement('div');
        modal.className = 'blog-modal';
        modal.innerHTML = `
            <div class="blog-modal-overlay"></div>
            <div class="blog-modal-content">
                <button class="blog-modal-close" aria-label="Close modal">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <article class="blog-post-full">
                    <div class="blog-post-header">
                        <span class="blog-category">${getCategoryLabel(post.category)}</span>
                        <h1 class="blog-post-title">${post.title}</h1>
                        <div class="blog-post-meta">
                            <div class="blog-author">
                                <div class="blog-author-avatar">${post.author.charAt(0)}</div>
                                <div class="blog-author-info">
                                    <span class="blog-author-name">${post.author}</span>
                                    <span class="blog-author-role">${post.authorRole || 'Product Manager'}</span>
                                </div>
                            </div>
                            <div class="blog-meta-details">
                                <span class="blog-date">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <polyline points="12 6 12 12 16 14"></polyline>
                                    </svg>
                                    ${formattedDate}
                                </span>
                                <span class="blog-reading-time">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                                    </svg>
                                    ${readingTime} min read
                                </span>
                            </div>
                        </div>
                        <div class="blog-tags">
                            ${post.tags.map(tag => `<span class="blog-tag">${tag}</span>`).join('')}
                        </div>
                    </div>
                    <div class="blog-post-content">
                        ${formatPostContent(post.content)}
                    </div>
                </article>
            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        // Add animations
        setTimeout(() => modal.classList.add('active'), 10);

        // Close modal events
        const closeBtn = modal.querySelector('.blog-modal-close');
        const overlay = modal.querySelector('.blog-modal-overlay');

        closeBtn.addEventListener('click', () => closeModal(modal));
        overlay.addEventListener('click', () => closeModal(modal));

        // Close on Escape key
        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape') {
                closeModal(modal);
                document.removeEventListener('keydown', escHandler);
            }
        });
    }

    // ===================================
    // Close Modal
    // ===================================
    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => modal.remove(), 300);
    }

    // ===================================
    // Format Post Content
    // ===================================
    function formatPostContent(content) {
        // If content contains HTML tags, return as-is
        if (/<[a-z][\s\S]*>/i.test(content)) {
            return content;
        }
        // Otherwise, convert line breaks to paragraphs
        const paragraphs = content.split('\n\n').filter(p => p.trim());
        return paragraphs.map(p => `<p>${p.trim()}</p>`).join('');
    }

    // ===================================
    // Filter Blog Posts
    // ===================================
    function filterPosts(category) {
        currentFilter = category;

        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-category') === category) {
                btn.classList.add('active');
            }
        });

        // Filter posts
        const filteredPosts = category === 'all'
            ? allPosts
            : allPosts.filter(post => post.category === category);

        renderBlogPosts(filteredPosts);
    }

    // ===================================
    // Helper Functions
    // ===================================
    function getCategoryLabel(category) {
        const labels = {
            'ai': 'AI',
            'product': 'Product Management',
            'tech': 'Technology'
        };
        return labels[category] || category;
    }

    function calculateReadingTime(content) {
        const wordsPerMinute = 200;
        const wordCount = content.split(/\s+/).length;
        return Math.ceil(wordCount / wordsPerMinute);
    }

    // ===================================
    // Event Listeners
    // ===================================
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-category');
            filterPosts(category);
        });
    });

    // ===================================
    // Initialize
    // ===================================
    window.addEventListener('load', () => {
        loadBlogPosts();
    });

})();
