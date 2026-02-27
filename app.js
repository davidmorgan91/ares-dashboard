// Ares Dashboard - Main App
let currentTheme = localStorage.getItem('theme') || 'dark';
let clipboardHistory = JSON.parse(localStorage.getItem('clipboardHistory') || '[]');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    applyTheme(currentTheme);
    setupNavigation();
    setupClock();
    setupSearch();
    setupQuickAccess();
    setupClipboardTracking();
    renderArticles();
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
    localStorage.setItem('theme', currentTheme);
});

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

// Navigation
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const viewName = item.dataset.view;
            
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            
            views.forEach(v => v.classList.remove('active'));
            document.getElementById(`${viewName}-view`).classList.add('active');
        });
    });
}

// Clock
function setupClock() {
    const clockEl = document.getElementById('clock');
    function updateClock() {
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false 
        });
    }
    updateClock();
    setInterval(updateClock, 1000);
}

// Search
function setupSearch() {
    const searchInput = document.getElementById('globalSearch');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const tools = document.querySelectorAll('.tool-card');
        
        tools.forEach(tool => {
            const text = tool.textContent.toLowerCase();
            tool.style.display = text.includes(query) ? 'block' : 'none';
        });
    });
}

// Quick Access
function setupQuickAccess() {
    const quickTools = [
        { id: 'json-formatter', name: 'JSON Formatter', icon: 'fa-code' },
        { id: 'base64', name: 'Base64 Tools', icon: 'fa-lock' },
        { id: 'password-generator', name: 'Password Gen', icon: 'fa-key' },
        { id: 'timestamp', name: 'Timestamp', icon: 'fa-clock' },
        { id: 'qr-generator', name: 'QR Code', icon: 'fa-qrcode' },
        { id: 'calculator', name: 'Calculator', icon: 'fa-calculator' }
    ];
    
    const container = document.getElementById('quickAccessTools');
    container.innerHTML = quickTools.map(tool => `
        <div class="tool-card" onclick="openTool('${tool.id}')">
            <div class="tool-icon"><i class="fas ${tool.icon}"></i></div>
            <h3>${tool.name}</h3>
        </div>
    `).join('');
}

// Modal System
function openTool(toolId) {
    const modal = document.getElementById('toolModal');
    const title = document.getElementById('modalTitle');
    const body = document.getElementById('modalBody');
    
    const tool = tools[toolId];
    if (!tool) return;
    
    title.textContent = tool.name;
    body.innerHTML = tool.render();
    modal.classList.add('active');
    
    if (tool.init) {
        setTimeout(() => tool.init(), 10);
    }
}

function closeModal() {
    const modal = document.getElementById('toolModal');
    modal.classList.remove('active');
}

// Close modal on backdrop click
document.getElementById('toolModal').addEventListener('click', (e) => {
    if (e.target.id === 'toolModal') closeModal();
});

// Close on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Clipboard History
function setupClipboardTracking() {
    // Note: Real clipboard access requires permissions
    // This is a simple simulation with manual add
}

function addToClipboardHistory(text) {
    if (!text) return;
    clipboardHistory.unshift({ text, time: new Date().toISOString() });
    if (clipboardHistory.length > 50) clipboardHistory.pop();
    localStorage.setItem('clipboardHistory', JSON.stringify(clipboardHistory));
}

function getClipboardHistory() {
    return clipboardHistory;
}

// Articles Data
const articles = [
    {
        id: 1,
        title: 'Getting Started with Docker',
        excerpt: 'Learn the basics of containerization and how to deploy your first Docker container.',
        category: 'Homelab',
        icon: '🐳',
        readTime: '5 min',
        date: '2024-01-15'
    },
    {
        id: 2,
        title: 'Excel Power User Tips',
        excerpt: 'Advanced formulas, pivot tables, and automation techniques for spreadsheet mastery.',
        category: 'Office',
        icon: '📊',
        readTime: '8 min',
        date: '2024-01-12'
    },
    {
        id: 3,
        title: 'Self-Hosting Your Password Manager',
        excerpt: 'A complete guide to setting up Vaultwarden for secure password management.',
        category: 'Security',
        icon: '🔐',
        readTime: '12 min',
        date: '2024-01-10'
    },
    {
        id: 4,
        title: 'Regex Cheatsheet',
        excerpt: 'Quick reference for regular expressions with examples and common patterns.',
        category: 'Development',
        icon: '🔍',
        readTime: '6 min',
        date: '2024-01-08'
    },
    {
        id: 5,
        title: 'Home Network Security',
        excerpt: 'Essential steps to secure your home network and protect your devices.',
        category: 'Security',
        icon: '🛡️',
        readTime: '10 min',
        date: '2024-01-05'
    },
    {
        id: 6,
        title: 'API Design Best Practices',
        excerpt: 'Guidelines for building robust, scalable, and developer-friendly APIs.',
        category: 'Development',
        icon: '🔌',
        readTime: '7 min',
        date: '2024-01-03'
    }
];

function renderArticles() {
    const grid = document.getElementById('articlesGrid');
    grid.innerHTML = articles.map(article => `
        <div class="article-card" onclick="openArticle(${article.id})">
            <div class="article-image">${article.icon}</div>
            <div class="article-content">
                <span class="article-category">${article.category}</span>
                <h3>${article.title}</h3>
                <p>${article.excerpt}</p>
                <div class="article-meta">
                    <span><i class="far fa-clock"></i> ${article.readTime}</span>
                    <span><i class="far fa-calendar"></i> ${article.date}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function openArticle(id) {
    const article = articles.find(a => a.id === id);
    if (!article) return;
    
    const modal = document.getElementById('toolModal');
    const title = document.getElementById('modalTitle');
    const body = document.getElementById('modalBody');
    
    title.textContent = article.title;
    body.innerHTML = `
        <div class="article-full">
            <div style="font-size: 5rem; text-align: center; margin-bottom: 20px;">${article.icon}</div>
            <div style="display: flex; gap: 20px; margin-bottom: 20px; color: var(--text-secondary);">
                <span><i class="fas fa-tag"></i> ${article.category}</span>
                <span><i class="far fa-clock"></i> ${article.readTime}</span>
                <span><i class="far fa-calendar"></i> ${article.date}</span>
            </div>
            <div style="line-height: 1.8; color: var(--text-secondary);">
                <p style="margin-bottom: 20px;">${article.excerpt}</p>
                <p style="margin-bottom: 20px;">This is a placeholder for the full article content. In a complete implementation, this would contain the full markdown-rendered article with images, code blocks, and detailed explanations.</p>
                <h3 style="color: var(--text-primary); margin: 30px 0 15px;">Key Takeaways</h3>
                <ul style="margin-left: 20px;">
                    <li style="margin-bottom: 10px;">Important point number one about ${article.title}</li>
                    <li style="margin-bottom: 10px;">Critical consideration for implementation</li>
                    <li style="margin-bottom: 10px;">Best practices and recommendations</li>
                    <li style="margin-bottom: 10px;">Common pitfalls to avoid</li>
                </ul>
            </div>
        </div>
    `;
    modal.classList.add('active');
}

// Utility Functions
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard!');
        addToClipboardHistory(text);
    });
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: var(--accent);
        color: white;
        padding: 14px 24px;
        border-radius: var(--radius-sm);
        box-shadow: var(--shadow-lg);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

// Add slide-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);
