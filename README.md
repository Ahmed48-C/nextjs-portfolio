# 🌌 **Ahmed Makie — Personal Portfolio**

> **An immersive, interactive portfolio built with Next.js 15**  
> Showcasing cutting-edge web experiences and digital art installations.

![Portfolio Demo](/public/preview.gif)

---

## ✨ **Features**

| Section | Description |
|--------|-------------|
| **Hero** | Immersive hero section with **dynamic particle interactions** |
| **BioConstellation** | Interactive timeline of milestones and personal growth |
| **CosmicCodex** | Philosophy cards outlining design principles and creative process |
| **SkillsConstellation** | **3D skill visualization** using Three.js |
| **ProjectKaleidoscope** | Filterable project gallery with rich previews |
| **ContactPortal** | Interactive form with **toast feedback** |
| **Footer** | Clean, useful links (GitHub, LinkedIn, email, etc.) |
| **TestimonialsNebula** | Client feedback cards in a cosmic carousel |

---

## 🛠️ **Tech Stack**

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript + React 19
- **Styling**: Tailwind CSS 3
- **UI Components**: Radix UI + shadcn-inspired primitives
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, `@react-three/fiber`, `drei`
- **Extras**:  
  - Embla Carousel  
  - Recharts  
  - Lucide Icons  
  - Google Fonts via `next/font`

---

## 🚀 **Quick Start**

### Prerequisites
- Node.js (LTS recommended)
- Package manager: `pnpm` (recommended) or `npm`

### Install Dependencies
```bash
pnpm install
# or
npm install
```

### Development Server
```bash
pnpm dev
# or
npm run dev
```

### Build & Start Production Server
```bash
pnpm build && pnpm start
# or
npm run build && npm run start
```

### Available Scripts
| Script | Purpose |
|--------|--------|
| `dev` | Start local dev server |
| `build` | Compile production build |
| `start` | Run production server |
| `lint` | Run Next.js ESLint |

---

## 📂 **Project Structure**

```
app/
  layout.tsx
  page.tsx
  globals.css
components/
  sections/     # All portfolio sections
  ui/           # Reusable UI components
  ui-elements/  # Custom primitives & helpers
lib/
  data.ts       # 🎯 Single source of truth for all content
public/         # Static assets (images, favicons, etc.)
tailwind.config.ts
next.config.mjs
tsconfig.json
```

---

## 🎨 **Customize Content**

Everything is powered by **`lib/data.ts`** — edit this one file to personalize your entire site!

Update these exports:
- `skillsData` → Skills for the 3D galaxy
- `expandedProjects` → Projects with images, categories, and links
- `expandedTimeline` → Career milestones
- `testimonials` → Client quotes
- `socialLinks` → GitHub, LinkedIn, email, etc.
- `navigationSections` → Menu labels & order
- `codexItems` → Design philosophy cards + gradient colors

✅ **Pro Tips**:
- Replace images in `public/` with your own assets  
- Set `liveUrl` and `githubUrl` for each project  
- Added a new gradient class in `codexItems.color`? Don’t forget to safelist it in `tailwind.config.ts`

> 💡 **Already imported everywhere**:
> ```ts
> import {
>   skillsData,
>   expandedProjects,
>   expandedTimeline,
>   testimonials,
>   socialLinks,
>   navigationSections,
>   codexItems,
> } from "@/lib/data";
> ```

---

## ⚙️ **Configuration Notes**

- Path alias `@/*` defined in `tsconfig.json`
- Tailwind configured in `tailwind.config.ts`; global styles in `app/globals.css`
- `next.config.mjs` disables image optimization and suppresses TS/ESLint build errors for smoother deploys

---

## ☁️ **Deployment**

1. Build: `next build`
2. Start: `next start`
3. Deploy anywhere — **Vercel** (recommended), Railway, Render, or any Node-compatible host

---

## 👨‍🚀 **Author**

**Built by [Ahmed Makie](https://github.com/your-username)**  
*Digital Artist & Full-Stack Developer*

---

✨ **Made with passion, precision, and a touch of stardust.** ✨