# Shaan Painting DS Group Pty Ltd

Official website for Shaan Painting DS Group Pty Ltd, providing professional residential and commercial painting services across Traralgon and Gippsland, Victoria, Australia.

**Live Website:** https://www.shaanpainting.com.au

## Technology Stack

- Next.js – App Router
- React.js
- TypeScript
- CSS Modules
- Responsive Design
- AWS Amplify Hosting
- GitHub Version Control
- Google Analytics
- Google Tag Manager
- Google Search Console

## Project Structure

```text
shaan-painting/
├── app/
│   ├── api/
│   ├── location/
│   │   └── [location]/
│   │       └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── not-found.tsx
│   ├── not-found.module.css
│   ├── sitemap.ts
│   └── robots.ts
│
├── components/
│   ├── common/
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── GoogleTestimonials/
│   │   ├── QuotePopupProvider/
│   │   └── MobileSticky/
│   │
│   └── pages/
│       ├── HomePage/
│       ├── ServicesPage/
│       └── LocationPage/
│           ├── LocationPage.tsx
│           └── LocationPage.module.css
│
├── data/
│   ├── siteData.ts
│   ├── locationIndex.ts
│   ├── locationsData.ts
│   ├── locationImages.ts
│   └── locationFaqs.ts
│
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── gallery/
│   │   └── brands/
│   └── llms.txt
│
├── .env.local
├── .gitignore
├── next.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Local Development Setup

### Prerequisites

- Node.js compatible with the installed Next.js version
- npm
- Git
- Visual Studio Code

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm run start
```

## Content Management

| File | Purpose |
|---|---|
| `data/siteData.ts` | Main website content, services, testimonials and business information |
| `data/locationIndex.ts` | Location names and URL slug generation |
| `data/locationsData.ts` | Individual location page content and SEO metadata |
| `data/locationFaqs.ts` | Location-specific FAQ questions and answers |
| `data/locationImages.ts` | Location image configuration, if used |
| `app/globals.css` | Global styling, typography and brand colours |
| `public/images/` | Website photographs and brand assets |

## Location Pages

All location pages use a reusable dynamic component.

**Dynamic route:**

```text
app/location/[location]/page.tsx
```

**Page component:**

```text
components/pages/LocationPage/LocationPage.tsx
```

### Available Locations

| Location | URL |
|---|---|
| Traralgon | `/location/traralgon` |
| Morwell | `/location/morwell` |
| Moe | `/location/moe` |
| Warragul | `/location/warragul` |
| Mirboo North | `/location/mirboo-north` |
| Inverloch | `/location/inverloch` |
| Drouin | `/location/drouin` |
| Willow Grove | `/location/willow-grove` |
| Churchill | `/location/churchill` |
| Hazelwood | `/location/hazelwood` |
| Sale | `/location/sale` |
| Leongatha | `/location/leongatha` |

### Location Page Features

- Dynamic location-specific headings and content
- No Deposit – Pay After Completion highlight
- Premium Dulux paint products
- Public liability insurance information
- Interior and exterior painting services
- Quality Painting. Local Expertise.
- Why Choose Shaan Painting section
- Location-specific FAQ accordion
- Free Quote popup
- Google customer testimonials
- Responsive desktop and mobile layouts
- Individual SEO metadata and canonical URLs

### Adding a New Location

1. Register the location in `data/locationIndex.ts`.
2. Add the location content in `data/locationsData.ts`.
3. Add location-specific FAQs in `data/locationFaqs.ts`.
4. Configure project images where required.
5. Update `public/llms.txt`.
6. Verify the generated sitemap and location URL.
7. Run the production build.

No additional page directory is required.

## Google Customer Reviews

### Component Files

```text
components/common/GoogleTestimonials/
├── GoogleTestimonials.tsx
└── GoogleTestimonials.module.css
```

### Review Data

Customer reviews are managed in:

```text
data/siteData.ts
```

Find the following object:

```ts
export const googleTestimonialsContent
```

### Review Object Structure

```ts
{
  name: 'Customer Name',
  initial: 'C',
  date: 'Review Date',
  avatarClass: 'Existing CSS Class',
  rating: 5,
  location: 'Traralgon',
  text: 'Original Google review text.',
  service: 'Interior Painting',
}
```

### Review Management Instructions

- Add new reviews inside the `reviews` array.
- Use genuine Google customer reviews only.
- Maintain the original customer name, review text and rating.
- Assign customer locations only when confirmed.
- Prioritise Traralgon customer reviews.
- Update the overall review count and rating when required.
- Keep the existing testimonial slider design unchanged.

The current implementation uses static review data rather than the Google Places API. Review updates are manual.

### Responsive Slider

- Desktop: 3 reviews per slide
- Tablet: 2 reviews per slide
- Mobile: 1 review per slide
- Pagination automatically adjusts to the number of reviews.

Individual star ratings and location-priority sorting require the corresponding component logic to be implemented.

## Global Website Components

The root layout manages shared website components:

- Header
- Footer
- Quote Popup Provider
- Mobile Sticky Navigation
- Analytics and tracking scripts

Google Testimonials should be rendered within valid pages rather than globally, preventing the testimonial slider from appearing on the 404 error page.

## Free Quote Popup

The website uses a shared Quote Popup Provider.

```tsx
import { useQuotePopup } from '@/components/common/QuotePopupProvider/QuotePopupProvider';

const { openQuotePopup } = useQuotePopup();
```

Open the popup using:

```tsx
<button onClick={() => openQuotePopup()}>
  Get a Free Quote
</button>
```

The component using this hook must be a client component.

## Custom 404 Error Page

**Files:**

```text
app/not-found.tsx
app/not-found.module.css
```

Features:

- Animated painters painting the 404 numbers
- SVG-based animation
- Back to Homepage button
- Explore Services button
- Click-to-call phone number
- Responsive layout
- No testimonial slider

## Brand Colours

```css
:root {
  --blue: #0071c5;
  --blue2: #005599;
  --blue3: #003d70;
  --blueL: #e8f3fc;
  --blueM: #b8d9f5;
  --white: #ffffff;
  --offW: #f4f8fd;
  --light: #eaf3fb;
  --dark: #06101c;
  --dark2: #0b1a2c;
  --navy: #0d2040;
  --text: #1a2e42;
  --muted: #5a7a96;
  --border: #dce8f5;
}
```

### Typography

- Headings: Barlow
- Body content: Inter

Use CSS Modules for component-specific styling. Avoid unnecessary global CSS and third-party styling dependencies.

## SEO Configuration

The website includes:

- Dynamic meta titles and descriptions
- Canonical URLs
- Open Graph metadata
- Twitter metadata
- Breadcrumb structured data
- XML sitemap
- Robots configuration
- Location-specific SEO content
- Google Analytics and Tag Manager
- Google Search Console verification

### SEO Files

```text
app/sitemap.ts
app/robots.ts
public/llms.txt
```

### Canonical Domain

```text
https://www.shaanpainting.com.au
```

All canonical URLs and sitemap URLs should use the www domain.

### URL Redirects

Old location URLs should permanently redirect to the updated URL structure.

```text
/location/painters-traralgon
→ /location/traralgon
```

Redirects are managed in `next.config.ts`.

## Environment Variables

Store private configuration and API credentials in `.env.local`.

Never commit the following:

- API secrets
- SMTP credentials
- OAuth client secrets
- Access tokens
- Refresh tokens
- Private authentication credentials

Configure production environment variables securely through AWS Amplify.

## Deployment

The website is hosted on AWS Amplify and connected to GitHub.

**Production branch:** `master`

### Deployment Instructions

```bash
git status
git add .
git commit -m "Update website content and functionality"
git push origin master
```

AWS Amplify should automatically build and deploy the latest changes when automatic deployments are enabled.

Always run `npm run build` before pushing changes.

## Troubleshooting

### Clear Next.js Cache — Windows PowerShell

```powershell
Remove-Item -Recurse -Force .next
npm run dev
```

### Reinstall Dependencies

```powershell
Remove-Item -Recurse -Force node_modules
npm ci
npm run dev
```

### Location Page Returns 404

Verify:

- Location slug in `locationsData.ts`
- URL generation in `locationIndex.ts`
- Dynamic route configuration
- `generateStaticParams()` output
- Sitemap URLs
- Next.js build cache

### Google Reviews Not Updating

Verify:

- Reviews array in `data/siteData.ts`
- Review object structure
- Slider pagination
- Production deployment status

### Images Not Displaying

Verify:

- Image exists inside `public/images/`.
- Image path and extension are correct.
- Filename capitalisation matches exactly.
- Next.js image configuration is correct.

## Development Guidelines

- Use reusable components.
- Maintain the existing blue and navy brand identity.
- Keep website content separate from UI components.
- Preserve existing responsive functionality.
- Optimise images using WebP where appropriate.
- Use descriptive alternative text for images.
- Avoid duplicate components and unnecessary dependencies.
- Do not publish unverified customer reviews or business claims.
- Test all pages on desktop, tablet and mobile before deployment.

## Business Information

**Company:** Shaan Painting DS Group Pty Ltd

**Service Area:** Traralgon and Gippsland, Victoria, Australia

**Phone:** 0451 644 200

**Website:** https://www.shaanpainting.com.au

## Copyright

All rights reserved. Shaan Painting DS Group Pty Ltd.

Website source code, business content, branding and project assets must not be reproduced or distributed without appropriate authorisation.