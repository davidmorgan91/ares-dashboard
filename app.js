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

// Articles Data - Full Content
const articles = [
    {
        id: 1,
        title: 'Getting Started with Docker',
        category: 'Homelab',
        icon: '🐳',
        readTime: '8 min',
        date: '2024-01-15',
        excerpt: 'Learn the basics of containerization and how to deploy your first Docker container.',
        content: `<h2>What is Docker?</h2><p>Docker is a platform for developing, shipping, and running applications in containers. Containers are lightweight, portable, and self-sufficient environments that package an application with all its dependencies.</p><h2>Installation</h2><pre><code>curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh</code></pre><h2>Basic Commands</h2><ul><li><code>docker ps</code> - List running containers</li><li><code>docker images</code> - List downloaded images</li><li><code>docker run -d -p 80:80 nginx</code> - Run nginx</li></ul><h2>Docker Compose</h2><p>For multi-container applications, create a docker-compose.yml file to define your services and run them together.</p>`
    },
    {
        id: 2,
        title: 'Excel Power User Guide',
        category: 'Office',
        icon: '📊',
        readTime: '12 min',
        date: '2024-01-12',
        excerpt: 'Advanced formulas, pivot tables, and automation techniques for spreadsheet mastery.',
        content: `<h2>Essential Shortcuts</h2><ul><li><strong>Ctrl + T</strong> - Create table</li><li><strong>Ctrl + Shift + L</strong> - Toggle filters</li><li><strong>F4</strong> - Repeat last action</li><li><strong>Ctrl + ;</strong> - Insert current date</li></ul><h2>XLOOKUP Formula</h2><p>Stop using VLOOKUP. XLOOKUP is superior:</p><pre><code>=XLOOKUP(A2, B2:B100, D2:D100, "Not found")</code></pre><h2>Pivot Tables</h2><p>Select data → Insert → PivotTable. Drag fields to Rows, Columns, and Values areas. Double-click value fields to change aggregation.</p>`
    },
    {
        id: 3,
        title: 'Self-Hosting Vaultwarden',
        category: 'Security',
        icon: '🔐',
        readTime: '15 min',
        date: '2024-01-10',
        excerpt: 'A complete guide to setting up Vaultwarden for secure password management.',
        content: `<h2>What is Vaultwarden?</h2><p>Vaultwarden is a lightweight Bitwarden server written in Rust. Perfect for self-hosting your own password manager with all premium features free.</p><h2>Quick Start</h2><pre><code>docker run -d --name vaultwarden -v /vw-data/:/data/ -p 80:80 vaultwarden/server:latest</code></pre><h2>Backup Strategy</h2><p>Your passwords are critical. Back up the /data directory daily using automated scripts and store offsite.</p>`
    },
    {
        id: 4,
        title: 'Complete Regex Cheatsheet',
        category: 'Development',
        icon: '🔍',
        readTime: '10 min',
        date: '2024-01-08',
        excerpt: 'Quick reference for regular expressions with examples and common patterns.',
        content: `<h2>Basic Characters</h2><ul><li><code>.</code> - Any character</li><li><code>\\w</code> - Word character</li><li><code>\\d</code> - Digit</li><li><code>\\s</code> - Whitespace</li></ul><h2>Common Patterns</h2><p><strong>Email:</strong> <code>^[\\w.-]+@[\\w.-]+\\.\\w{2,}$</code></p><p><strong>Phone:</strong> <code>^\\(?(\\d{3})\\)?[-.]?(\\d{3})[-.]?(\\d{4})$</code></p><h2>Flags</h2><p>g = global, i = case insensitive, m = multiline</p>`
    },
    {
        id: 5,
        title: 'Home Network Security Guide',
        category: 'Security',
        icon: '🛡️',
        readTime: '14 min',
        date: '2024-01-05',
        excerpt: 'Essential steps to secure your home network and protect your devices.',
        content: `<h2>Router Security</h2><ul><li>Change default admin credentials</li><li>Keep firmware updated</li><li>Disable remote management</li><li>Use WPA3 or WPA2 encryption</li></ul><h2>Network Segmentation</h2><p>Create separate networks for primary devices, IoT devices, and guests. This isolates compromised devices.</p><h2>DNS Security</h2><p>Use secure DNS like Cloudflare (1.1.1.1) or Quad9 (9.9.9.9) for malware blocking and privacy.</p>`
    },
    {
        id: 6,
        title: 'API Design Best Practices',
        category: 'Development',
        icon: '🔌',
        readTime: '11 min',
        date: '2024-01-03',
        excerpt: 'Guidelines for building robust, scalable, and developer-friendly APIs.',
        content: `<h2>Use Nouns, Not Verbs</h2><pre><code>// Bad: GET /getUsers
// Good: GET /users</code></pre><h2>HTTP Methods</h2><ul><li>GET - Retrieve</li><li>POST - Create</li><li>PUT - Update</li><li>DELETE - Remove</li></ul><h2>Status Codes</h2><p>200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error</p>`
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
            <div style="display: flex; gap: 20px; margin-bottom: 20px; color: var(--text-secondary); flex-wrap: wrap;">
                <span><i class="fas fa-tag"></i> ${article.category}</span>
                <span><i class="far fa-clock"></i> ${article.readTime}</span>
                <span><i class="far fa-calendar"></i> ${article.date}</span>
            </div>
            <div style="line-height: 1.8; color: var(--text-secondary);">
                ${article.content}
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
