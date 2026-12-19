import express from 'express';

const router = express.Router();

/**
 * GET /api/placeholder/disease/:id
 * Generate a placeholder SVG image for diseases
 */
router.get('/disease/:id', (req, res) => {
  const { id } = req.params;
  const { name, crop, category, severity } = req.query;

  // Color schemes based on category
  const categoryColors = {
    'Fungal': { bg: '#7B3F00', accent: '#A0522D', text: 'Fungus', icon: '🍄' },
    'Bacterial': { bg: '#1565C0', accent: '#1976D2', text: 'Bacteria', icon: '🦠' },
    'Viral': { bg: '#C62828', accent: '#D32F2F', text: 'Virus', icon: '🧬' },
    'Nematode': { bg: '#F57C00', accent: '#FF9800', text: 'Nematode', icon: '🪱' },
    'Pest': { bg: '#6A1B9A', accent: '#7B1FA2', text: 'Pest', icon: '🐛' }
  };

  const severityColors = {
    'Critical': '#B71C1C',
    'High': '#E65100',
    'Moderate': '#F57F17',
    'Low': '#388E3C'
  };

  const cropIcons = {
    'Tomato': '🍅',
    'Rice': '🌾',
    'Wheat': '🌾',
    'Potato': '🥔',
    'Maize': '🌽',
    'Chilli': '🌶️',
    'Cabbage': '🥬'
  };

  const colors = categoryColors[category] || { bg: '#388E3C', accent: '#4CAF50', text: 'Disease', icon: '🌱' };
  const severityColor = severityColors[severity] || '#9E9E9E';
  const cropIcon = cropIcons[crop] || '🌱';
  const diseaseIcon = colors.icon;

  const svg = `
<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
  <!-- Background gradient -->
  <defs>
    <linearGradient id="bg-gradient-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${colors.bg};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${colors.accent};stop-opacity:1" />
    </linearGradient>
    <pattern id="grid-${id}" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
      <circle cx="20" cy="20" r="1.5" fill="rgba(255,255,255,0.15)" />
    </pattern>
    <filter id="shadow-${id}">
      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.4"/>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="400" height="300" fill="url(#bg-gradient-${id})"/>
  <rect width="400" height="300" fill="url(#grid-${id})"/>

  <!-- Large decorative circles -->
  <circle cx="60" cy="60" r="45" fill="rgba(255,255,255,0.08)"/>
  <circle cx="340" cy="240" r="55" fill="rgba(255,255,255,0.08)"/>
  <circle cx="380" cy="50" r="35" fill="rgba(255,255,255,0.08)"/>

  <!-- Main Disease Icon (Large and centered) -->
  <text x="200" y="125" font-size="80" text-anchor="middle" opacity="0.95" filter="url(#shadow-${id})">${diseaseIcon}</text>

  <!-- Crop Icon (Large, bottom-right of disease icon) -->
  <text x="260" y="130" font-size="48" text-anchor="middle" opacity="0.85">${cropIcon}</text>

  <!-- Disease Name (Bold and prominent) -->
  <text x="200" y="175" font-size="24" font-weight="bold" text-anchor="middle" fill="white" font-family="Arial, sans-serif" filter="url(#shadow-${id})">
    ${(name || 'Disease Name').substring(0, 25)}
  </text>

  <!-- Crop Name (Secondary) -->
  <text x="200" y="205" font-size="18" text-anchor="middle" fill="rgba(255,255,255,0.95)" font-family="Arial, sans-serif" font-weight="600">
    ${crop || 'Unknown Crop'}
  </text>

  <!-- Category Badge (left, more prominent) -->
  <rect x="15" y="15" width="130" height="38" rx="19" fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.5)" stroke-width="2"/>
  <text x="80" y="40" font-size="15" font-weight="bold" text-anchor="middle" fill="white" font-family="Arial, sans-serif">
    ${colors.text}
  </text>

  <!-- Severity Badge (right, color-coded) -->
  <rect x="255" y="15" width="130" height="38" rx="19" fill="${severityColor}" stroke="white" stroke-width="2.5"/>
  <text x="320" y="40" font-size="15" font-weight="bold" text-anchor="middle" fill="white" font-family="Arial, sans-serif">
    ${severity || 'Unknown'}
  </text>

  <!-- Bottom Info Bar (darker) -->
  <rect x="0" y="250" width="400" height="50" fill="rgba(0,0,0,0.35)"/>
  <text x="200" y="280" font-size="13" text-anchor="middle" fill="rgba(255,255,255,0.95)" font-family="Arial, sans-serif" font-weight="500">
    AgriDetect Disease Library • ID: ${id}
  </text>
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for 1 day
  res.send(svg);
});

/**
 * GET /api/placeholder/crop/:crop
 * Generate a placeholder image for crops
 */
router.get('/crop/:crop', (req, res) => {
  const { crop } = req.params;

  const cropIcons = {
    'Tomato': '🍅',
    'Rice': '🌾',
    'Wheat': '🌾',
    'Potato': '🥔',
    'Maize': '🌽',
    'Chilli': '🌶️',
    'Cabbage': '🥬'
  };

  const icon = cropIcons[crop] || '🌱';

  const svg = `
<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="crop-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#2E7D32;stop-opacity:0.8" />
      <stop offset="100%" style="stop-color:#66BB6A;stop-opacity:0.9" />
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#crop-gradient)"/>
  <text x="200" y="180" font-size="80" text-anchor="middle">${icon}</text>
  <text x="200" y="240" font-size="28" font-weight="bold" text-anchor="middle" fill="white" font-family="Arial, sans-serif">${crop}</text>
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=31536000');
  res.send(svg);
});

export default router;
