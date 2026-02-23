# Ajit Photography Website

A modern, responsive landscape photography portfolio website built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your site.

### Build for Production

```bash
# Create optimized production build
npm run build

# Test production build locally
npm start
```

## 📁 Project Structure

```
Ajitphoto_v2/
├── app/                     # Next.js app directory (pages & routes)
│   ├── about/              # About page
│   ├── award-winners/      # Award-winning photos
│   ├── contact/            # Contact page with form
│   ├── gallery/            # Main photo gallery
│   ├── shows/              # Exhibitions & shows
│   ├── whats-new/          # Latest additions
│   ├── layout.tsx          # Root layout (Navigation & Footer)
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── components/             # Reusable React components
│   ├── ContactForm.tsx     # Contact form component
│   ├── Footer.tsx          # Site footer
│   ├── Hero.tsx            # Hero section component
│   ├── Navigation.tsx      # Main navigation
│   └── PhotoGrid.tsx       # Photo grid layout
├── public/
│   └── images/             # Store your photos here
└── content/                # Content files (optional)
```

## 📝 How to Update Content

### Adding Photos

1. **Add image files** to `public/images/` directory
2. **Update the photo array** in the relevant page file:

```typescript
// Example: app/gallery/page.tsx
const photos: Photo[] = [
  {
    id: '1',
    src: '/images/santorini-sunset.jpg',  // Path to your image
    alt: 'Santorini sunset',
    title: 'Santorini Sunset',
    category: 'Seascapes',
    width: 1200,
    height: 800,
  },
  // Add more photos...
];
```

### Updating the About Page

Edit `app/about/page.tsx` to update your biography, awards, and philosophy.

### Managing Shows & Exhibitions

Update the `shows` array in `app/shows/page.tsx`:

```typescript
const shows: Show[] = [
  {
    id: '1',
    title: 'Your Exhibition Name',
    date: 'March 15-30, 2026',
    location: 'Gallery Name, City, State',
    description: 'Description of the exhibition',
    status: 'upcoming', // or 'past'
  },
];
```

### Updating Contact Information

Edit `app/contact/page.tsx` to modify contact details and form behavior.

### Changing Site Metadata (SEO)

Update meta information in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your Site Title',
  description: 'Your site description',
  // ... other metadata
};
```

## 🎨 Customizing Design

### Colors

Edit color variables in `app/globals.css`:

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
  /* Add your custom colors */
}
```

### Typography & Spacing

Modify Tailwind classes in component files, or extend the theme in `tailwind.config.ts`.

## 📧 Contact Form Setup

The contact form currently simulates submission. To make it functional:

### Option 1: Resend (Recommended for Next.js)

1. Sign up at [resend.com](https://resend.com)
2. Install: `npm install resend`
3. Create API route at `app/api/contact/route.ts`
4. Update `components/ContactForm.tsx` to call your API

### Option 2: EmailJS (No backend required)

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Install: `npm install @emailjs/browser`
3. Update `components/ContactForm.tsx` with EmailJS credentials

## 🖼️ Image Optimization Tips

- Use **WebP or AVIF** format when possible for smaller file sizes
- Recommended dimensions: **2400px wide** for full-quality viewing
- Next.js automatically optimizes images - no manual work needed!
- Keep individual image files under 2MB for best performance

## 🚀 Deployment

### Deploy to Vercel (Recommended - Free)

1. **Install Vercel CLI** (optional):
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Configure custom domain** in Vercel dashboard:
   - Go to your project settings
   - Add domain: `ajitphoto.com`
   - Update DNS records as instructed

### Alternative: Deploy to Netlify

1. Push code to GitHub
2. Connect repository at [netlify.com](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `.next`

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Image Optimization**: Next.js Image component
- **Hosting**: Vercel (recommended) or Netlify

## 📱 Features

✅ Fully responsive (mobile, tablet, desktop)
✅ Modern, clean design
✅ Optimized images with lazy loading
✅ SEO-friendly
✅ Fast page loads
✅ Easy content updates
✅ Contact form ready
✅ Dark mode support (optional)

## 🔄 Common Tasks

### Update navigation links

Edit `components/Navigation.tsx`:

```typescript
const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Gallery' },
  // Add or modify links
];
```

### Add a new page

1. Create new folder in `app/` directory
2. Add `page.tsx` file
3. Update navigation if needed

### Change homepage content

Edit `app/page.tsx` to modify the hero section, welcome text, and call-to-action.

## 🐛 Troubleshooting

### Images not loading

- Ensure images are in `public/images/`
- Use path starting with `/images/...`
- Check file names match exactly (case-sensitive)

### Build errors

```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### Port 3000 already in use

```bash
# Use different port
npm run dev -- -p 3001
```

## 📞 Need Help?

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)

---

Built with ❤️ using Next.js and Tailwind CSS
