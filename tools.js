// Ares Dashboard - Tools Collection
const tools = {
    'csv-converter': {
        name: 'CSV Converter',
        render: () => `
            <div class="tool-section">
                <label>Input Data</label>
                <textarea class="tool-textarea" id="csvInput" placeholder="Paste CSV, JSON, or tab-separated data here..."></textarea>
            </div>
            <div class="tool-section">
                <label>Convert To</label>
                <div class="options-grid">
                    <button class="option-btn" onclick="convertCSV('json')">JSON</button>
                    <button class="option-btn" onclick="convertCSV('csv')">CSV</button>
                    <button class="option-btn" onclick="convertCSV('tsv')">TSV</button>
                </div>
            </div>
            <div class="tool-section">
                <label>Output</label>
                <div class="tool-output" id="csvOutput">Result will appear here...</div>
                <div class="tool-actions">
                    <button class="tool-btn" onclick="copyOutput('csvOutput')"><i class="fas fa-copy"></i> Copy</button>
                </div>
            </div>
        `,
        init: () => {}
    },

    'json-formatter': {
        name: 'JSON Formatter',
        render: () => `
            <div class="tool-section">
                <label>JSON Input</label>
                <textarea class="tool-textarea" id="jsonInput" placeholder='{"example": "Paste your JSON here"}'></textarea>
            </div>
            <div class="tool-row">
                <button class="tool-btn" onclick="formatJSON()"><i class="fas fa-magic"></i> Format</button>
                <button class="tool-btn secondary" onclick="minifyJSON()"><i class="fas fa-compress"></i> Minify</button>
                <button class="tool-btn secondary" onclick="validateJSON()"><i class="fas fa-check"></i> Validate</button>
            </div>
            <div class="tool-section">
                <label>Output</label>
                <div class="tool-output" id="jsonOutput">Formatted JSON will appear here...</div>
            </div>
        `,
        init: () => {}
    },

    'base64': {
        name: 'Base64 Tools',
        render: () => `
            <div class="tool-section">
                <label>Input Text</label>
                <textarea class="tool-textarea" id="base64Input" placeholder="Text to encode/decode..."></textarea>
            </div>
            <div class="tool-row">
                <button class="tool-btn" onclick="encodeBase64()"><i class="fas fa-lock"></i> Encode</button>
                <button class="tool-btn secondary" onclick="decodeBase64()"><i class="fas fa-unlock"></i> Decode</button>
            </div>
            <div class="tool-section">
                <label>Output</label>
                <div class="tool-output" id="base64Output">Result will appear here...</div>
            </div>
        `,
        init: () => {}
    },

    'uuid-generator': {
        name: 'UUID Generator',
        render: () => `
            <div class="tool-section">
                <label>Number of UUIDs</label>
                <div class="slider-container">
                    <input type="range" min="1" max="50" value="5" id="uuidCount" oninput="document.getElementById('uuidCountVal').textContent=this.value">
                    <span class="slider-value" id="uuidCountVal">5</span>
                </div>
            </div>
            <button class="tool-btn" onclick="generateUUIDs()"><i class="fas fa-sync"></i> Generate</button>
            <div class="tool-section">
                <label>Generated UUIDs</label>
                <div class="tool-output" id="uuidOutput">Click generate...</div>
            </div>
        `,
        init: () => {}
    },

    'password-generator': {
        name: 'Password Generator',
        render: () => `
            <div class="tool-section">
                <label>Password Length: <span id="pwdLenVal">16</span></label>
                <input type="range" min="8" max="64" value="16" id="pwdLength" oninput="document.getElementById('pwdLenVal').textContent=this.value" style="width: 100%;">
            </div>
            <div class="tool-section">
                <label>Character Types</label>
                <div class="checkbox-grid">
                    <label class="checkbox-item"><input type="checkbox" id="pwdUpper" checked><span>ABC</span></label>
                    <label class="checkbox-item"><input type="checkbox" id="pwdLower" checked><span>abc</span></label>
                    <label class="checkbox-item"><input type="checkbox" id="pwdNumbers" checked><span>123</span></label>
                    <label class="checkbox-item"><input type="checkbox" id="pwdSymbols" checked><span>!@#</span></label>
                </div>
            </div>
            <button class="tool-btn" onclick="generatePassword()"><i class="fas fa-key"></i> Generate Password</button>
            <div class="tool-section">
                <label>Generated Password</label>
                <div class="tool-output" id="pwdOutput" style="font-size: 1.2rem; font-family: monospace;">Click generate...</div>
            </div>
        `,
        init: () => {}
    },

    'timestamp': {
        name: 'Timestamp Converter',
        render: () => `
            <div class="tool-section">
                <label>Unix Timestamp (seconds)</label>
                <div class="tool-row">
                    <input type="text" class="tool-input" id="tsInput" placeholder="1700000000">
                    <button class="tool-btn" onclick="tsNow()">Now</button>
                </div>
            </div>
            <button class="tool-btn" onclick="convertTimestamp()"><i class="fas fa-exchange-alt"></i> Convert</button>
            <div class="tool-section">
                <label>Local Time</label><div class="tool-output" id="tsLocal">...</div>
            </div>
            <div class="tool-section">
                <label>UTC Time</label><div class="tool-output" id="tsUTC">...</div>
            </div>
            <div class="tool-section">
                <label>ISO 8601</label><div class="tool-output" id="tsISO">...</div>
            </div>
        `,
        init: () => {}
    },

    'calculator': {
        name: 'Calculator',
        render: () => `
            <div class="calc-display" id="calcDisplay" style="background: var(--bg-primary); padding: 20px; border-radius: var(--radius-sm); font-size: 2rem; text-align: right; margin-bottom: 15px; font-family: monospace; min-height: 70px;">0</div>
            <div class="calc-buttons" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;">
                <button class="option-btn" onclick="calcClear()" style="background: var(--error); color: white;">C</button>
                <button class="option-btn" onclick="calcOp('/')">/</button>
                <button class="option-btn" onclick="calcOp('*')">×</button>
                <button class="option-btn" onclick="calcBack()">⌫</button>
                <button class="option-btn" onclick="calcNum('7')">7</button>
                <button class="option-btn" onclick="calcNum('8')">8</button>
                <button class="option-btn" onclick="calcNum('9')">9</button>
                <button class="option-btn" onclick="calcOp('-')">-</button>
                <button class="option-btn" onclick="calcNum('4')">4</button>
                <button class="option-btn" onclick="calcNum('5')">5</button>
                <button class="option-btn" onclick="calcNum('6')">6</button>
                <button class="option-btn" onclick="calcOp('+')">+</button>
                <button class="option-btn" onclick="calcNum('1')">1</button>
                <button class="option-btn" onclick="calcNum('2')">2</button>
                <button class="option-btn" onclick="calcNum('3')">3</button>
                <button class="option-btn" onclick="calcEqual()" style="background: var(--accent); color: white; grid-row: span 2;">=</button>
                <button class="option-btn" onclick="calcNum('0')" style="grid-column: span 2;">0</button>
                <button class="option-btn" onclick="calcNum('.')">.</button>
            </div>
        `,
        init: () => { window.calcValue = '0'; window.calcReset = false; }
    },

    'case-converter': {
        name: 'Case Converter',
        render: () => `
            <div class="tool-section">
                <label>Input Text</label>
                <textarea class="tool-textarea" id="caseInput" placeholder="Type or paste text here..."></textarea>
            </div>
            <div class="tool-section">
                <label>Convert To</label>
                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;">
                    <button class="option-btn" onclick="convertCase('upper')">UPPER</button>
                    <button class="option-btn" onclick="convertCase('lower')">lower</button>
                    <button class="option-btn" onclick="convertCase('title')">Title</button>
                    <button class="option-btn" onclick="convertCase('camel')">camelCase</button>
                </div>
            </div>
            <div class="tool-section">
                <label>Output</label>
                <div class="tool-output" id="caseOutput">Result will appear here...</div>
            </div>
        `,
        init: () => {}
    },

    'qr-generator': {
        name: 'QR Code Generator',
        render: () => `
            <div class="tool-section">
                <label>Text or URL</label>
                <textarea class="tool-textarea" id="qrInput" placeholder="https://example.com" style="min-height: 80px;"></textarea>
            </div>
            <button class="tool-btn" onclick="generateQR()"><i class="fas fa-qrcode"></i> Generate</button>
            <div id="qrOutput" style="display: flex; justify-content: center; padding: 20px; background: white; border-radius: var(--radius-sm); margin-top: 15px; min-height: 200px;">
                <span style="color: #666;">QR code will appear here</span>
            </div>
        `,
        init: () => {}
    },

    // Additional Office Tools
    'word-counter': {
        name: 'Word & Character Counter',
        render: () => `
            <div class="tool-section">
                <label>Paste your text</label>
                <textarea class="tool-textarea" id="wcInput" placeholder="Type or paste text here..." oninput="updateWordCount()"></textarea>
            </div>
            <div class="tool-section" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px;">
                <div style="background: var(--bg-tertiary); padding: 20px; border-radius: var(--radius-sm); text-align: center;">
                    <div style="font-size: 2rem; font-weight: 700; color: var(--accent);" id="wcWords">0</div>
                    <div style="color: var(--text-secondary); font-size: 0.9rem;">Words</div>
                </div>
                <div style="background: var(--bg-tertiary); padding: 20px; border-radius: var(--radius-sm); text-align: center;">
                    <div style="font-size: 2rem; font-weight: 700; color: var(--accent);" id="wcChars">0</div>
                    <div style="color: var(--text-secondary); font-size: 0.9rem;">Characters</div>
                </div>
                <div style="background: var(--bg-tertiary); padding: 20px; border-radius: var(--radius-sm); text-align: center;">
                    <div style="font-size: 2rem; font-weight: 700; color: var(--accent);" id="wcCharsNoSpace">0</div>
                    <div style="color: var(--text-secondary); font-size: 0.9rem;">No Spaces</div>
                </div>
                <div style="background: var(--bg-tertiary); padding: 20px; border-radius: var(--radius-sm); text-align: center;">
                    <div style="font-size: 2rem; font-weight: 700; color: var(--accent);" id="wcLines">0</div>
                    <div style="color: var(--text-secondary); font-size: 0.9rem;">Lines</div>
                </div>
            </div>
        `,
        init: () => {}
    },

    'list-sorter': {
        name: 'List Sorter',
        render: () => `
            <div class="tool-section">
                <label>Input List (one item per line)</label>
                <textarea class="tool-textarea" id="sortInput" placeholder="Apple&#10;Banana&#10;Cherry"></textarea>
            </div>
            <div class="tool-row">
                <button class="tool-btn" onclick="sortList('asc')"><i class="fas fa-sort-alpha-down"></i> A-Z</button>
                <button class="tool-btn secondary" onclick="sortList('desc')"><i class="fas fa-sort-alpha-up"></i> Z-A</button>
                <button class="tool-btn secondary" onclick="sortList('random')"><i class="fas fa-random"></i> Random</button>
                <button class="tool-btn secondary" onclick="reverseList()"><i class="fas fa-exchange-alt"></i> Reverse</button>
            </div>
            <div class="tool-section">
                <label>Sorted Output</label>
                <div class="tool-output" id="sortOutput">Sorted list will appear here...</div>
                <div class="tool-actions">
                    <button class="tool-btn" onclick="copyOutput('sortOutput')"><i class="fas fa-copy"></i> Copy</button>
                </div>
            </div>
        `,
        init: () => {}
    },

    'duplicate-remover': {
        name: 'Duplicate Remover',
        render: () => `
            <div class="tool-section">
                <label>Input List (one item per line)</label>
                <textarea class="tool-textarea" id="dupInput" placeholder="Apple&#10;Apple&#10;Banana&#10;Cherry&#10;Cherry"></textarea>
            </div>
            <div class="tool-row">
                <button class="tool-btn" onclick="removeDuplicates(false)"><i class="fas fa-filter"></i> Remove Duplicates</button>
                <button class="tool-btn secondary" onclick="removeDuplicates(true)"><i class="fas fa-filter"></i> Keep Only Duplicates</button>
            </div>
            <div class="tool-section">
                <label>Result</label>
                <div class="tool-output" id="dupOutput">Result will appear here...</div>
                <div style="display: flex; gap: 20px; margin-top: 10px; color: var(--text-secondary);">
                    <span>Original: <strong id="dupOriginalCount">0</strong></span>
                    <span>Result: <strong id="dupResultCount">0</strong></span>
                    <span>Removed: <strong id="dupRemovedCount">0</strong></span>
                </div>
            </div>
        `,
        init: () => {}
    },

    'url-encoder': {
        name: 'URL Encoder/Decoder',
        render: () => `
            <div class="tool-section">
                <label>Input Text</label>
                <textarea class="tool-textarea" id="urlInput" placeholder="https://example.com/search?q=hello world"></textarea>
            </div>
            <div class="tool-row">
                <button class="tool-btn" onclick="encodeURL()"><i class="fas fa-link"></i> Encode URL</button>
                <button class="tool-btn secondary" onclick="decodeURL()"><i class="fas fa-unlink"></i> Decode URL</button>
            </div>
            <div class="tool-section">
                <label>Output</label>
                <div class="tool-output" id="urlOutput">Result will appear here...</div>
                <div class="tool-actions">
                    <button class="tool-btn" onclick="copyOutput('urlOutput')"><i class="fas fa-copy"></i> Copy</button>
                </div>
            </div>
        `,
        init: () => {}
    },

    'random-picker': {
        name: 'Random Picker',
        render: () => `
            <div class="tool-section">
                <label>Enter Items (one per line)</label>
                <textarea class="tool-textarea" id="pickerInput" placeholder="Option A&#10;Option B&#10;Option C&#10;Option D"></textarea>
            </div>
            <div class="tool-section">
                <label>How many to pick?</label>
                <input type="number" class="tool-input" id="pickerCount" value="1" min="1" max="100" style="width: 100px;">
                <label class="checkbox-item" style="margin-top: 10px;">
                    <input type="checkbox" id="pickerUnique" checked>
                    <span>Unique items only (no duplicates)</span>
                </label>
            </div>
            <button class="tool-btn" onclick="pickRandom()"><i class="fas fa-dice"></i> Pick Random</button>
            <div class="tool-section">
                <label>Result</label>
                <div class="tool-output" id="pickerOutput" style="font-size: 1.2rem; font-weight: 600;">Click pick to select...</div>
            </div>
        `,
        init: () => {}
    }
};

// ============== TOOL FUNCTIONS ==============

function copyOutput(id) {
    const el = document.getElementById(id);
    navigator.clipboard.writeText(el.textContent).then(() => showToast('Copied!'));
}

function convertCSV(to) {
    const input = document.getElementById('csvInput').value.trim();
    const output = document.getElementById('csvOutput');
    if (!input) return output.textContent = 'Please enter some data';
    try {
        if (to === 'json') {
            const lines = input.split('\n').filter(l => l.trim());
            const headers = lines[0].split(',').map(h => h.trim());
            const result = lines.slice(1).map(line => {
                const values = line.split(',');
                const obj = {};
                headers.forEach((h, i) => obj[h] = values[i]?.trim() || '');
                return obj;
            });
            output.textContent = JSON.stringify(result, null, 2);
        } else if (to === 'tsv') {
            output.textContent = input.replace(/,/g, '\t');
        } else {
            output.textContent = input;
        }
        output.classList.add('has-content');
    } catch (e) { output.textContent = 'Error: ' + e.message; }
}

function formatJSON() {
    const input = document.getElementById('jsonInput').value;
    const output = document.getElementById('jsonOutput');
    try {
        output.textContent = JSON.stringify(JSON.parse(input), null, 2);
        output.classList.add('has-content');
    } catch { output.textContent = 'Invalid JSON'; }
}

function minifyJSON() {
    const input = document.getElementById('jsonInput').value;
    const output = document.getElementById('jsonOutput');
    try {
        output.textContent = JSON.stringify(JSON.parse(input));
        output.classList.add('has-content');
    } catch { output.textContent = 'Invalid JSON'; }
}

function encodeBase64() {
    const input = document.getElementById('base64Input').value;
    const output = document.getElementById('base64Output');
    try {
        output.textContent = btoa(input);
        output.classList.add('has-content');
    } catch { output.textContent = 'Error encoding'; }
}

function decodeBase64() {
    const input = document.getElementById('base64Input').value;
    const output = document.getElementById('base64Output');
    try {
        output.textContent = atob(input);
        output.classList.add('has-content');
    } catch { output.textContent = 'Invalid Base64'; }
}

function generateUUIDs() {
    const count = parseInt(document.getElementById('uuidCount').value);
    const output = document.getElementById('uuidOutput');
    const uuids = [];
    for (let i = 0; i < count; i++) {
        uuids.push(crypto.randomUUID());
    }
    output.textContent = uuids.join('\n');
    output.classList.add('has-content');
}

function generatePassword() {
    const length = parseInt(document.getElementById('pwdLength').value);
    const upper = document.getElementById('pwdUpper').checked;
    const lower = document.getElementById('pwdLower').checked;
    const numbers = document.getElementById('pwdNumbers').checked;
    const symbols = document.getElementById('pwdSymbols').checked;
    
    let chars = '';
    if (upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (numbers) chars += '0123456789';
    if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    if (!chars) return document.getElementById('pwdOutput').textContent = 'Select at least one type';
    
    let pwd = '';
    for (let i = 0; i < length; i++) {
        pwd += chars[Math.floor(Math.random() * chars.length)];
    }
    document.getElementById('pwdOutput').textContent = pwd;
}

function tsNow() {
    document.getElementById('tsInput').value = Math.floor(Date.now() / 1000);
    convertTimestamp();
}

function convertTimestamp() {
    const ts = parseInt(document.getElementById('tsInput').value) * 1000;
    const date = new Date(ts);
    document.getElementById('tsLocal').textContent = date.toLocaleString();
    document.getElementById('tsUTC').textContent = date.toUTCString();
    document.getElementById('tsISO').textContent = date.toISOString();
}

// Calculator
function calcNum(n) {
    if (window.calcReset) { window.calcValue = '0'; window.calcReset = false; }
    window.calcValue = window.calcValue === '0' ? n : window.calcValue + n;
    document.getElementById('calcDisplay').textContent = window.calcValue;
}

function calcOp(op) {
    window.calcValue += ' ' + op + ' ';
    window.calcReset = false;
    document.getElementById('calcDisplay').textContent = window.calcValue;
}

function calcEqual() {
    try {
        window.calcValue = String(eval(window.calcValue.replace('×', '*')));
        document.getElementById('calcDisplay').textContent = window.calcValue;
        window.calcReset = true;
    } catch {
        document.getElementById('calcDisplay').textContent = 'Error';
        window.calcValue = '0';
    }
}

function calcClear() {
    window.calcValue = '0';
    document.getElementById('calcDisplay').textContent = '0';
}

function calcBack() {
    window.calcValue = window.calcValue.slice(0, -1) || '0';
    document.getElementById('calcDisplay').textContent = window.calcValue;
}

// Case Converter
function convertCase(type) {
    const input = document.getElementById('caseInput').value;
    const output = document.getElementById('caseOutput');
    
    switch(type) {
        case 'upper': output.textContent = input.toUpperCase(); break;
        case 'lower': output.textContent = input.toLowerCase(); break;
        case 'title': output.textContent = input.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()); break;
        case 'camel': output.textContent = input.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, c) => c.toUpperCase()); break;
    }
    output.classList.add('has-content');
}

// QR Generator
function generateQR() {
    const text = document.getElementById('qrInput').value;
    const output = document.getElementById('qrOutput');
    if (!text) return output.innerHTML = '<span style="color: #666;">Enter text first</span>';
    
    const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(text)}`;
    output.innerHTML = `<img src="${apiUrl}" alt="QR Code" style="max-width: 100%;">`;
}

// Markdown Parser
function parseMarkdown(text) {
    return text
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/\*\*(.*)\*\*/gim, '<b>$1</b>')
        .replace(/\*(.*)\*/gim, '<i>$1</i>')
        .replace(/`([^`]+)`/gim, '<code>$1</code>')
        .replace(/```[\s\S]*?```/gim, '<pre><code>$&</code></pre>')
        .replace(/\n/gim, '<br>');
}

// Clipboard
function renderClipboardList() {
    const list = document.getElementById('clipboardList');
    const history = JSON.parse(localStorage.getItem('clipboardHistory') || '[]');
    if (!history.length) return list.innerHTML = '<p style="color: var(--text-muted);">No clipboard history yet</p>';
    
    list.innerHTML = history.map((item, i) => `
        <div style="padding: 12px; background: var(--bg-tertiary); border-radius: var(--radius-sm); margin-bottom: 8px; cursor: pointer;" onclick="navigator.clipboard.writeText('${item.text.replace(/'/g, "\\'")}');showToast('Copied!')">
            <div style="font-size: 0.85rem; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.text}</div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">${new Date(item.time).toLocaleString()}</div>
        </div>
    `).join('');
}

function clearClipboardHistory() {
    localStorage.removeItem('clipboardHistory');
    renderClipboardList();
}

function showToast(msg) {
    const toast = document.createElement('div');
    toast.style.cssText = 'position:fixed;bottom:30px;right:30px;background:var(--accent);color:white;padding:14px 24px;border-radius:8px;z-index:2000;';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

// Word Counter Functions
function updateWordCount() {
    const text = document.getElementById('wcInput').value;
    document.getElementById('wcWords').textContent = text.trim() ? text.trim().split(/\s+/).length : 0;
    document.getElementById('wcChars').textContent = text.length;
    document.getElementById('wcCharsNoSpace').textContent = text.replace(/\s/g, '').length;
    document.getElementById('wcLines').textContent = text ? text.split('\n').length : 0;
}

// List Sorter Functions
function sortList(order) {
    const input = document.getElementById('sortInput').value;
    const output = document.getElementById('sortOutput');
    let lines = input.split('\n').filter(l => l.trim());
    
    if (order === 'asc') {
        lines.sort((a, b) => a.localeCompare(b));
    } else if (order === 'desc') {
        lines.sort((a, b) => b.localeCompare(a));
    } else if (order === 'random') {
        lines.sort(() => Math.random() - 0.5);
    }
    
    output.textContent = lines.join('\n');
    output.classList.add('has-content');
}

function reverseList() {
    const input = document.getElementById('sortInput').value;
    const output = document.getElementById('sortOutput');
    const lines = input.split('\n');
    output.textContent = lines.reverse().join('\n');
    output.classList.add('has-content');
}

// Duplicate Remover Functions
function removeDuplicates(keepOnlyDups) {
    const input = document.getElementById('dupInput').value;
    const output = document.getElementById('dupOutput');
    const lines = input.split('\n');
    const originalCount = lines.length;
    
    let result;
    if (keepOnlyDups) {
        const counts = {};
        lines.forEach(line => counts[line] = (counts[line] || 0) + 1);
        result = lines.filter(line => counts[line] > 1);
        result = [...new Set(result)]; // Remove duplicates from result itself
    } else {
        result = [...new Set(lines)];
    }
    
    output.textContent = result.join('\n');
    output.classList.add('has-content');
    document.getElementById('dupOriginalCount').textContent = originalCount;
    document.getElementById('dupResultCount').textContent = result.length;
    document.getElementById('dupRemovedCount').textContent = originalCount - result.length;
}

// URL Encoder Functions
function encodeURL() {
    const input = document.getElementById('urlInput').value;
    const output = document.getElementById('urlOutput');
    output.textContent = encodeURIComponent(input);
    output.classList.add('has-content');
}

function decodeURL() {
    const input = document.getElementById('urlInput').value;
    const output = document.getElementById('urlOutput');
    try {
        output.textContent = decodeURIComponent(input);
        output.classList.add('has-content');
    } catch {
        output.textContent = 'Invalid encoded URL';
    }
}

// Random Picker Functions
function pickRandom() {
    const input = document.getElementById('pickerInput').value;
    const count = parseInt(document.getElementById('pickerCount').value) || 1;
    const unique = document.getElementById('pickerUnique').checked;
    const output = document.getElementById('pickerOutput');
    
    const items = input.split('\n').filter(i => i.trim());
    if (items.length === 0) return output.textContent = 'Enter some items first';
    
    if (unique && count > items.length) {
        return output.textContent = `Cannot pick ${count} unique items from ${items.length}`;
    }
    
    let result = [];
    if (unique) {
        const shuffled = [...items].sort(() => Math.random() - 0.5);
        result = shuffled.slice(0, count);
    } else {
        for (let i = 0; i < count; i++) {
            result.push(items[Math.floor(Math.random() * items.length)]);
        }
    }
    
    output.innerHTML = result.map((r, i) => `<div style="padding: 8px; background: var(--bg-tertiary); margin: 4px 0; border-radius: var(--radius-sm);">${i + 1}. ${r}</div>`).join('');
}
