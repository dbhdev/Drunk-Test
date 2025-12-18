# AUDIT Alcohol Screening Test

A single-page web application featuring the official 10-question AUDIT (Alcohol Use Disorders Identification Test) questionnaire. This tool helps users assess their alcohol consumption patterns based on World Health Organization research.

## Features

- **Official AUDIT Questions**: All 10 questions from the WHO-developed screening tool
- **SEO Optimized**: All content visible in HTML source for Google indexing
- **Accessible**: WCAG 2.1 AA compliant with keyboard navigation and screen reader support
- **Responsive Design**: Mobile-first design that works on all devices
- **Progressive Enhancement**: Works without JavaScript, enhanced with JavaScript

## Local Development

The website must be served via HTTP (not `file://`) for proper testing. Choose one of the following options:

### Option 1: Python HTTP Server

If you have Python installed:

```bash
python3 -m http.server 8000
```

Then open your browser and navigate to:
```
http://localhost:8000
```

### Option 2: Node.js HTTP Server

If you have Node.js installed:

```bash
npx serve
```

Or using http-server:

```bash
npx http-server
```

### Option 3: Cursor Live Preview

1. Open `public/index.html` in Cursor
2. Press `Cmd+Shift+P` (macOS) or `Ctrl+Shift+P` (Windows)
3. Type "Live Preview: Show Preview" and select it
4. Browser preview will open inside Cursor

### Option 4: PHP Built-in Server

If you have PHP installed:

```bash
php -S localhost:8000
```

## File Structure

```
/
├── public/
│   ├── index.html                # Main HTML file with all questions
│   ├── styles.css                # Stylesheet
│   └── script.js                 # Progressive enhancement JavaScript
├── README.md                     # This file
├── TECH_SPEC.md                  # Technical specification
└── start.sh                      # Helper script to run local server
```

## Testing Checklist

Before deploying, test the following:

- [ ] All questions visible in HTML source (View Page Source)
- [ ] Form functionality works correctly
- [ ] Score calculation is accurate
- [ ] Mobile responsiveness (test in browser dev tools)
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Keyboard navigation works
- [ ] Screen reader compatibility
- [ ] All links work correctly

## Cloudflare Pages Deployment

> **📖 For detailed Cloudflare Pages deployment instructions, see [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)**

### Method 1: Git Integration (Recommended)

1. **Initialize Git repository** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub/GitLab/Bitbucket**:
   ```bash
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

3. **Connect to Cloudflare Pages**:
   - Go to Cloudflare Dashboard → Pages
   - Click "Create a project"
   - Connect your Git repository
   - Configure build settings:
     - **Build command**: (leave empty)
     - **Build output directory**: `public`
     - **Framework preset**: None (or Static)
   - Click "Save and Deploy"

### Method 2: Direct Upload

1. **Create a zip file** of the project folder
2. **Go to Cloudflare Pages dashboard**
3. **Click "Create a project"**
4. **Select "Upload assets"**
5. **Upload the zip file**
6. **Deploy**

### Post-Deployment Verification

After deployment, verify:

- [ ] Site loads correctly
- [ ] All questions visible in HTML source
- [ ] Submit to Google Search Console
- [ ] Test on mobile devices
- [ ] Run PageSpeed Insights check
- [ ] Verify structured data with Google Rich Results Test

## Scoring System

The AUDIT uses a 0-40 point scale:

- **0-7 points**: Low risk
- **8-14 points**: Hazardous or harmful alcohol use
- **15-19 points**: Likely alcohol dependence (moderate)
- **20-40 points**: Likely alcohol dependence (severe)

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Important Notes

- This is a screening tool, not a diagnosis
- Results should be discussed with healthcare professionals
- All content is based on official AUDIT materials
- No user data is collected or stored

## Resources

- [Official AUDIT Website](https://auditscreen.org/)
- [NIDA AUDIT PDF](https://nida.nih.gov/sites/default/files/files/AUDIT.pdf)
- [SAMHSA National Helpline](https://www.samhsa.gov/find-help/national-helpline): 1-800-662-4357
- [National Institute on Alcohol Abuse and Alcoholism](https://www.niaaa.nih.gov/)

## License

Based on the World Health Organization's AUDIT (Alcohol Use Disorders Identification Test). This implementation is for educational and screening purposes.

## Support

For issues or questions about the AUDIT itself, please visit [auditscreen.org](https://auditscreen.org/).


