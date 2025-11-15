# RetailHub - Retail Business Website

## Project Overview
A modern, professional website for a retail business targeting general consumers. The site showcases comprehensive retail solutions including store optimization, sales analytics, customer engagement, and digital integration services.

## Brand Identity
- **Name**: RetailHub
- **Industry**: Retail
- **Target Audience**: General consumers and retail business owners
- **Style**: Modern, professional, and trustworthy
- **Color Scheme**: Blue and indigo gradients (conveying trust, professionalism, and innovation)

## Key Features

### 1. Social Discovery
- Social media integration in footer
- Share buttons for easy social engagement
- Visual testimonials showcasing real customer experiences

### 2. Contact Form
- Comprehensive contact form with validation
- Hidden fields for founder_id and project_id tracking
- Success state with confirmation message
- Multiple contact methods displayed (phone, email, address)

### 3. Pricing
- Clear, transparent pricing at $29/month
- Complete feature list with 10+ benefits
- Stripe payment integration
- Trust indicators and statistics

### 4. Services Showcase
- Four main services displayed in a clean grid:
  - Store Optimization
  - Sales Analytics
  - Customer Engagement
  - Digital Integration
- Each service includes icon, title, description, and relevant imagery

## Technical Stack
- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **Form Handling**: POST to https://deep-api-server-2moiw.kinsta.app/api/form-submissions
- **Payment**: Stripe integration

## Design Principles
- Large, impactful hero section with full-bleed imagery
- Generous white space throughout
- Clear visual hierarchy with large typography (text-6xl+)
- Professional color palette (blue/indigo)
- Smooth transitions and hover effects
- Mobile-responsive design
- Accessible navigation with smooth scrolling

## Sections
1. **Navigation**: Sticky header with logo, links, and CTA
2. **Hero**: Full-screen hero with compelling headline and CTAs
3. **Services**: Grid layout showcasing 4 key services
4. **Testimonials**: 6 client testimonials in a 3-column grid
5. **Pricing**: Single package with comprehensive feature list
6. **Contact**: Contact form with business information
7. **Footer**: Comprehensive footer with links, contact info, and social media

## API Integration
- Form submissions POST to: https://deep-api-server-2moiw.kinsta.app/api/form-submissions
- Required fields: name, email, phone, message, founder_id, project_id
- Stripe payment link: https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00

## Image Sources
- All images sourced from Unsplash
- High-quality, professional retail and business imagery
- Optimized for web performance

## Deployment Notes
- Ensure environment variables are set for API endpoints
- Configure Next.js image domains for Unsplash
- Test form submission and Stripe integration before going live
- Verify all smooth scroll navigation works correctly