# Ares Dashboard

A modern, locally-hosted digital toolbox with utilities for office work, development, homelab management, and daily productivity.

![Ares Dashboard](https://img.shields.io/badge/Ares-Dashboard-6366f1)

## Features

### Office Tools
- **CSV Converter** - Convert between CSV, JSON, and TSV formats
- **JSON Formatter** - Format, validate, and minify JSON
- **Base64 Tools** - Encode/decode Base64 strings
- **Markdown Preview** - Live markdown editor with preview
- **UUID Generator** - Generate random UUIDs
- **Password Generator** - Create secure passwords with custom options

### Developer Tools
- **cURL Builder** - Build HTTP requests
- **JWT Decoder** - Decode JWT tokens
- **SQL Formatter** - Format SQL queries
- **Color Converter** - Convert between HEX, RGB, HSL
- **HTML Encoder** - Encode/decode HTML entities
- **Timestamp Converter** - Unix timestamp conversions

### Homelab Tools
- **Port Checker** - Check if ports are open
- **IP Lookup** - IP geolocation information
- **Subnet Calculator** - Calculate CIDR ranges
- **DNS Lookup** - Query DNS records
- **SSL Checker** - Verify SSL certificates

### Utilities
- **Calculator** - Scientific calculator
- **Unit Converter** - Length, weight, temperature, data
- **QR Code Generator** - Create QR codes
- **Case Converter** - UPPER, lower, Title, camelCase
- **Clipboard History** - Track copied items locally

### Knowledge Base
- Curated articles and tutorials
- Categories: Homelab, Development, Security, Office
- Search functionality

## Usage

Open `index.html` in your browser:

```bash
# Simple HTTP server (optional)
python3 -m http.server 8080
# Then visit http://localhost:8080
```

Or just double-click `index.html` to open directly.

## Tech Stack

- Pure HTML5, CSS3, JavaScript
- No build step required
- Dark/Light theme support
- LocalStorage for preferences and clipboard history
- Responsive design

## Customization

Edit `tools.js` to add new tools. Each tool needs:
- `name` - Display name
- `render()` - HTML content function
- `init()` - Optional initialization function

## License

MIT
