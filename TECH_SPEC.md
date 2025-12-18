# AUDIT Alcohol Screening Quiz - Technical Specification

## Project Overview
A single-page web application that presents the official AUDIT (Alcohol Use Disorders Identification Test) questionnaire to help users assess their alcohol consumption patterns. The site must be fully indexable by Google and other search engines.

## Critical SEO Requirements

### Server-Side Rendering (SSR) Mandatory
- **All quiz questions and content MUST be present in the initial HTML response**
- Googlebot must be able to see all 10 questions without executing JavaScript
- No client-side only rendering of quiz content
- Progressive enhancement approach: HTML first, JavaScript for interactivity

### Implementation Approach
- **Option 1 (Recommended)**: Static HTML with progressive enhancement
  - All questions visible in HTML
  - JavaScript adds interactivity (form submission, scoring)
  - Works perfectly for SEO
  
- **Option 2**: Server-side rendered (if using a framework)
  - Next.js, Nuxt.js, or similar SSR framework
  - Pre-renders all content at build time or request time

## Content Requirements

### The 10 Official AUDIT Questions

1. **How often do you have a drink containing alcohol?**
   - Never (0 points)
   - Monthly or less (1 point)
   - 2-4 times a month (2 points)
   - 2-3 times a week (3 points)
   - 4 or more times a week (4 points)

2. **How many drinks containing alcohol do you have on a typical day when you are drinking?**
   - 1 or 2 (0 points)
   - 3 or 4 (1 point)
   - 5 or 6 (2 points)
   - 7 to 9 (3 points)
   - 10 or more (4 points)

3. **How often do you have six or more drinks on one occasion?**
   - Never (0 points)
   - Less than monthly (1 point)
   - Monthly (2 points)
   - Weekly (3 points)
   - Daily or almost daily (4 points)

4. **During the past year, how often have you found that you were not able to stop drinking once you had started?**
   - Never (0 points)
   - Less than monthly (1 point)
   - Monthly (2 points)
   - Weekly (3 points)
   - Daily or almost daily (4 points)

5. **During the past year, how often have you failed to do what was normally expected from you because of drinking?**
   - Never (0 points)
   - Less than monthly (1 point)
   - Monthly (2 points)
   - Weekly (3 points)
   - Daily or almost daily (4 points)

6. **During the past year, how often have you needed a first drink in the morning to get yourself going after a heavy drinking session?**
   - Never (0 points)
   - Less than monthly (1 point)
   - Monthly (2 points)
   - Weekly (3 points)
   - Daily or almost daily (4 points)

7. **During the past year, how often have you had a feeling of guilt or remorse after drinking?**
   - Never (0 points)
   - Less than monthly (1 point)
   - Monthly (2 points)
   - Weekly (3 points)
   - Daily or almost daily (4 points)

8. **During the past year, have you been unable to remember what happened the night before because you had been drinking?**
   - Never (0 points)
   - Less than monthly (1 point)
   - Monthly (2 points)
   - Weekly (3 points)
   - Daily or almost daily (4 points)

9. **Have you or someone else been injured as a result of your drinking?**
   - No (0 points)
   - Yes, but not in the past year (2 points)
   - Yes, during the past year (4 points)

10. **Has a relative, friend, doctor, or other health care worker been concerned about your drinking or suggested you cut down?**
    - No (0 points)
    - Yes, but not in the past year (2 points)
    - Yes, during the past year (4 points)

### Scoring System
- **Total Score Range**: 0-40 points
- **Score 0-7**: Low risk
- **Score 8-14**: Hazardous or harmful alcohol use
- **Score 15-19**: Likely alcohol dependence (moderate)
- **Score 20-40**: Likely alcohol dependence (severe)

## User Experience Flow

1. **Landing Page**: 
   - Introduction to AUDIT
   - Brief explanation of what the test measures
   - "Start Quiz" button

2. **Quiz Interface**:
   - One question per screen (or all questions on one page - TBD)
   - Radio button inputs for each answer option
   - Progress indicator (e.g., "Question 1 of 10")
   - Navigation: Previous/Next buttons
   - Submit button on final question

3. **Results Page**:
   - Total score display
   - Score interpretation based on AUDIT guidelines
   - Recommendations based on score range
   - Disclaimer about professional medical advice

## Technical Architecture

### File Structure
```
/
├── public/
│   ├── index.html          # Main HTML file (all questions visible)
│   ├── styles.css          # Stylesheet
│   └── script.js           # Progressive enhancement JavaScript
├── README.md               # Project documentation
└── start.sh                # Helper script to run local server
```

### HTML Structure Requirements

#### Semantic HTML
- Use proper heading hierarchy (h1, h2, h3)
- Form elements with proper labels
- ARIA attributes for accessibility
- Meta tags for SEO (title, description, keywords)

#### Content Visibility
- All 10 questions must be in the HTML source
- Questions can be hidden/shown with CSS, but must exist in DOM
- Use CSS classes for show/hide functionality (not JavaScript-only)

### CSS Requirements
- Responsive design (mobile-first)
- Clean, professional appearance
- Accessible color contrast
- Smooth transitions for question navigation

### JavaScript Requirements (Progressive Enhancement)
- **MUST NOT** be required to see quiz content
- Used for:
  - Form validation
  - Score calculation
  - Question navigation (if multi-step)
  - Results display
  - Smooth UX enhancements

### SEO Optimization

#### Meta Tags
```html
<title>AUDIT Alcohol Screening Test - Free Online Assessment</title>
<meta name="description" content="Take the official AUDIT (Alcohol Use Disorders Identification Test) to assess your alcohol consumption patterns. Free, confidential, and based on WHO research.">
<meta name="keywords" content="AUDIT, alcohol test, drinking assessment, alcohol screening, AUDIT test">
```

#### Structured Data (Schema.org)
- Use Quiz schema markup
- Include all questions in structured data
- Add Organization/MedicalEntity schema

#### Open Graph Tags
- og:title
- og:description
- og:image
- og:type (website)

## Accessibility Requirements

- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader compatibility
- Focus indicators
- Alt text for any images

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Graceful degradation for older browsers
- No JavaScript required for content visibility

## Performance Requirements

- Page load time < 3 seconds
- Optimize images (if any)
- Minify CSS/JS for production
- Lazy load non-critical resources

## Legal/Medical Disclaimers

- Disclaimer that this is a screening tool, not a diagnosis
- Recommendation to consult healthcare professional
- Links to resources (SAMHSA, NIDA, etc.)
- Privacy policy regarding data collection

## Implementation Priority

1. **Phase 1**: Basic HTML structure with all questions visible
2. **Phase 2**: CSS styling and responsive design
3. **Phase 3**: JavaScript for interactivity and scoring
4. **Phase 4**: SEO optimization (meta tags, structured data)
5. **Phase 5**: Accessibility enhancements
6. **Phase 6**: Performance optimization

## Testing Requirements

### SEO Testing
- Google Search Console testing
- Google Rich Results Test
- Mobile-Friendly Test
- PageSpeed Insights

### Functionality Testing
- Form validation
- Score calculation accuracy
- Cross-browser testing
- Mobile device testing

## References

- Official AUDIT: https://auditscreen.org/
- NIDA AUDIT PDF: https://nida.nih.gov/sites/default/files/files/AUDIT.pdf
- WHO AUDIT Guidelines


