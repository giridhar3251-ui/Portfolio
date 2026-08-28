# Quick Start Guide - 5 Minutes to Deploy

Get your portfolio live in 5 minutes!

## ⚡ 1 min: Setup (Terminal)

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# Open http://localhost:3000 in browser
```

## ✏️ 2 min: Customize (Editor)

Edit `portfolio.jsx`:

```jsx
// Line ~450: Update contact info
{
  icon: GitHub,
  href: 'https://github.com/YOUR_USERNAME',
  label: 'GitHub'
}

// Line ~220: Update certifications
const certifications = [
  { org: 'Your Org', title: 'Your Cert', icon: '🎓' },
  // Add more...
]

// Line ~180: Update projects
const projects = [
  {
    title: 'Your Project',
    description: 'Project description',
    tags: ['React', 'Python'],
    // ...
  }
]
```

## 🚀 1 min: Deploy to Vercel (Recommended)

1. Push to GitHub:
   ```bash
   git add .
   git commit -m "My portfolio"
   git push
   ```

2. Go to [vercel.com](https://vercel.com)
   - Click "Sign in with GitHub"
   - Select your repo
   - Click "Deploy"

3. **Done!** Your site is live! 🎉

**Get custom domain:**
1. Buy domain (GoDaddy, Namecheap, etc.)
2. In Vercel dashboard → Domains
3. Add domain, follow DNS setup
4. Done!

---

## 🔄 Update Your Portfolio

```bash
# Make changes
nano portfolio.jsx

# Test locally
npm run dev

# Deploy
git add .
git commit -m "Update: Added new project"
git push
# Vercel auto-deploys!
```

---

## 📋 What's Included

✅ Modern responsive design  
✅ Smooth animations (Framer Motion)  
✅ 5 project sections with full details  
✅ 14+ certifications display  
✅ Working contact form  
✅ Dark theme with gradients  
✅ Mobile-optimized  
✅ SEO ready  

---

## 🎨 Quick Customizations

### Change Colors

Edit `tailwind.config.js`:
```js
colors: {
  blue: { 400: '#YOUR_BLUE', 500: '#YOUR_BLUE' },
  emerald: { 400: '#YOUR_GREEN' }
}
```

### Change Fonts

Edit `index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YOUR_FONT:wght@400;700&display=swap');
```

### Update About Section

Edit line ~460 in `portfolio.jsx`:
```jsx
const skills = [
  {
    category: 'Your Category',
    icon: '📚',
    items: ['Skill1', 'Skill2', 'Skill3']
  }
]
```

---

## 📞 Contact Form Setup

### Quick Setup: Email.js

1. Go to [emailjs.com](https://emailjs.com)
2. Sign up (free)
3. Create email service
4. Create template
5. Copy Service ID, Template ID, Public Key

Update `portfolio.jsx` contact form:
```jsx
import emailjs from '@emailjs/browser';

const handleSubmit = async (e) => {
  e.preventDefault();
  
  await emailjs.send(
    'service_YOUR_ID',
    'template_YOUR_ID',
    formData,
    'public_YOUR_KEY'
  );
  
  setSubmitted(true);
  setFormData({ name: '', email: '', subject: '', message: '' });
};
```

---

## 🔗 Update Social Links

In `portfolio.jsx`, find social links sections:

```jsx
// Hero section (line ~200)
// About section (line ~240)
// Contact section (line ~300)

href: 'https://github.com/YOUR_USERNAME',
href: 'https://linkedin.com/in/YOUR_PROFILE',
href: 'mailto:YOUR_EMAIL@gmail.com',
```

---

## 📊 Project Structure

```
your-portfolio/
├── index.html              ← Main page
├── portfolio.jsx           ← All content (edit this!)
├── index.css               ← Styles
├── main.jsx                ← React entry
├── package.json            ← Dependencies
├── vite.config.js          ← Build config
└── tailwind.config.js      ← Colors/design
```

---

## 🎯 Pre-Deployment Checklist

Before deploying:
- [ ] All text is updated with your info
- [ ] Projects are accurate
- [ ] Contact links work
- [ ] Social links are correct
- [ ] No red errors in console
- [ ] Looks good on mobile
- [ ] Animations are smooth

Check with:
```bash
npm run build
npm run preview
```

---

## ⏰ Troubleshooting

### "npm: command not found"
→ Install Node.js from [nodejs.org](https://nodejs.org)

### Styles look wrong
→ Run `npm install` then `npm run dev`

### Can't push to GitHub
→ Check git is installed: `git --version`

### Site shows blank
→ Check browser console for errors (F12)

---

## 📚 Learn More

- **Framer Motion**: [framer.com/motion](https://www.framer.com/motion)
- **Tailwind CSS**: [tailwindcss.com](https://tailwindcss.com)
- **React**: [react.dev](https://react.dev)
- **Vite**: [vitejs.dev](https://vitejs.dev)

---

## 🚀 Next Steps

1. ✅ Follow Quick Start above
2. 📝 Customize content
3. 🌐 Deploy to Vercel
4. 🔗 Get custom domain
5. 📊 Monitor analytics
6. 🎨 Keep it updated!

---

**That's it! Your portfolio is ready.** 🎉

Questions? Check README.md or DEPLOYMENT.md for more details.
