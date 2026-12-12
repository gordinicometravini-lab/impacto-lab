const fs = require('fs');

// A valid 1x1 black pixel PNG base64, or let's create a clean 1200x630 JPEG/PNG header in Node.
// Actually, Node.js with built-in modules can write a simple SVG to public/og-image.png (social scrapers like WhatsApp, LinkedIn, X, Facebook support SVG or PNG).
// Wait, to guarantee 1200x630 PNG under 600KB, let's write a base64 PNG of 1200x630 or generate it using a simple node script.
// Let's write a python one-liner or node script. Let's check if python is available:
