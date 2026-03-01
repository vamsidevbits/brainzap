# BrainZap Website

Static website for BrainZap quiz brand. Designed to showcase quiz videos and drive traffic to social media platforms.

## 🌐 Website Structure

```
website/
├── index.html    # Main landing page
├── styles.css    # All styling and animations
└── script.js     # Interactive features
```

## 🚀 How to Use

### Option 1: Open Locally
Simply open `index.html` in any web browser:
```bash
open website/index.html
```

### Option 2: Run with Local Server
For better performance and to avoid CORS issues:

**Using Python:**
```bash
cd website
python -m http.server 8080
# Visit: http://localhost:8080
```

**Using Node.js (http-server):**
```bash
npm install -g http-server
cd website
http-server -p 8080
# Visit: http://localhost:8080
```

**Using VS Code Live Server:**
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

## 📋 Features

### Current Implementation
- ✅ Responsive hero section with animated logo
- ✅ Social media links (Instagram, YouTube, TikTok)
- ✅ Stats showcase (500+ questions, 22s format, 10+ categories)
- ✅ Category cards (World Flags, Sports, Geography, Animals, Food, History)
- ✅ Video gallery with placeholder cards
- ✅ About section with brand mission
- ✅ Professional footer with branding
- ✅ Smooth animations and hover effects
- ✅ Mobile-first responsive design
- ✅ Animated counters for statistics
- ✅ Parallax scroll effects

### Future Enhancements
- [ ] Dynamic video loading from `questions.json`
- [ ] Category filtering functionality
- [ ] Video modal player
- [ ] Search functionality
- [ ] Dark/light theme toggle
- [ ] Progressive Web App (PWA) support
- [ ] Analytics integration
- [ ] Contact form

## 🎨 Design Specifications

### Brand Colors
- Primary Pink: `#ff4d6d`
- Primary Purple: `#9b5de5`
- Accent Blue: `#00bbf9`
- Accent Yellow: `#ffd23f`
- Dark Background: `#1a1a2e`
- Dark Alt: `#16213e`

### Typography
- Font Family: Poppins (Google Fonts)
- Headings: 700-800 weight
- Body: 400-600 weight

### Logo
- Hexagonal shield with gradient border
- Lightning bolt center symbol
- Pink-to-purple gradient
- Used from existing quiz interface

## 📱 Social Media Links

Update these links in `index.html` with your actual handles:

```html
<!-- Instagram -->
https://instagram.com/brainzap.quiz

<!-- YouTube -->
https://youtube.com/@BrainZapQuiz

<!-- TikTok -->
https://tiktok.com/@brainzap.quiz
```

## 🔧 Customization

### Adding Real Videos

To connect with your actual quiz videos:

1. **Create a videos data file** (`videos.json`):
```json
[
  {
    "id": 1,
    "category": "World Flags",
    "question": "Which country does this flag belong to?",
    "videoPath": "../videos/individual/question_001.mp4",
    "socialLinks": {
      "instagram": "https://instagram.com/p/...",
      "youtube": "https://youtube.com/shorts/..."
    }
  }
]
```

2. **Update `script.js`** to load videos:
```javascript
async function loadVideos() {
  const response = await fetch('videos.json');
  const videos = await response.json();
  renderVideos(videos);
}
```

3. **Add video player modal** for local playback

### Changing Colors

Edit CSS variables in `styles.css`:
```css
:root {
  --color-pink: #ff4d6d;
  --color-purple: #9b5de5;
  /* ... */
}
```

## 🌍 Deployment

### GitHub Pages
1. Create a new repository
2. Push the `website/` folder
3. Enable GitHub Pages in Settings
4. Set source to main branch, `/website` folder

### Netlify
1. Drag & drop the `website/` folder to Netlify
2. Custom domain: `brainzap.netlify.app` or your own domain

### Vercel
```bash
cd website
vercel
```

### Custom Domain Setup
After deployment, point your domain (e.g., `brainzap.quiz`) to:
- GitHub Pages: Add CNAME record
- Netlify: Update DNS settings
- Vercel: Follow domain configuration

## 📊 SEO Optimization

The website includes:
- Meta descriptions
- Semantic HTML5 structure
- Open Graph tags ready (add to `<head>`)
- Fast loading with minimal dependencies
- Mobile-responsive design

### Add Open Graph Tags (Optional)
```html
<meta property="og:title" content="BrainZap - Lightning Fast Quiz Challenges">
<meta property="og:description" content="Test your knowledge in 22 seconds!">
<meta property="og:image" content="https://yoursite.com/logo.png">
<meta property="og:url" content="https://brainzap.quiz">
```

## 📝 License

All rights reserved © 2024 BrainZap

## 🤝 Support

For questions or issues, contact via social media:
- Instagram: [@brainzap.quiz](https://instagram.com/brainzap.quiz)
- YouTube: [@BrainZapQuiz](https://youtube.com/@BrainZapQuiz)
