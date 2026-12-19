# May Salan — Student Portfolio

A single-page student portfolio built with **React, TypeScript, Vite, and Tailwind CSS v4**. The structure follows a classic portfolio flow: floating navigation, hero, about, skills, projects, and contact. Each section is its own component under `src/components/`.

## Sections

| Section | What it shows |
| --- | --- |
| **Home** | Name, profile photo, typewriter roles, short introduction, call-to-action buttons |
| **About Me** | Personal information, education, interests, and personal motto |
| **Skills** | Eight skill bars with animated levels plus a list of tools |
| **Projects** | Wedding Invitation and OnlineCoffeeShop project cards; each card opens the live website in a new tab |
| **Contact** | Email address, social media links, and a validated message form that opens the visitor's email app |

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production (output in dist/)
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Customizing the content

Almost everything lives in **`src/data.ts`**:

- `profile` — name, initials, school, email address, and profile image
- `typedRoles` — phrases cycled in the hero subtitle
- `skills` / `tools` — skill names, levels (0–100), and tool chips
- `projects` — project titles, categories, descriptions, preview images, live site URLs, and tags
- `socials` — social media labels and links

> **Note:** The email address (`maysalan@cpsu.edu.ph`) and the social media links are placeholders. Update them in `src/data.ts` with the real ones.

### Replacing the images

- **Profile picture:** the real photo is `src/assets/MayProfile.jpg` (imported at the top of `src/data.ts`). Replace that file with a new photo of the same name, or update the import.
- **Project previews:** replace `src/assets/project-wedding.svg` and `src/assets/project-coffee.svg`, or point `projects[].image` to new files. A 16:10 or 3:2 image works best inside the project cards.

### Colors and styling

All styling is done with Tailwind CSS utility classes directly in the components. Design tokens (emerald/mint palette, font, shadows, and keyframe animations) are defined in the `@theme` block at the top of `src/index.css`. There is no `App.css` — the old stylesheet was fully replaced.

## Project structure

```
index.html               Page title, meta tags, Inter font
public/favicon.svg       "MS" monogram favicon
src/
  main.tsx               React entry point
  App.tsx                Page shell: skip link, navbar, section order
  index.css              Tailwind v4 import, theme tokens, base styles
  data.ts                All editable portfolio content
  hooks.ts               Scroll reveal, active-section tracking, typewriter effect
  components/
    Navbar.tsx           Floating pill navigation + mobile menu
    Hero.tsx             Home section (name, avatar, typed roles, CTAs)
    About.tsx            About Me section (bio, education, info, interests, motto)
    Skills.tsx           Skills section (animated bars, tools)
    Projects.tsx         Projects section (cards linking to the live sites)
    Contact.tsx          Contact section (email, socials, validated form)
    Footer.tsx           Footer
    Section.tsx          Shared section shell
    SectionHeading.tsx   Shared kicker + gradient title
    Reveal.tsx           Scroll-in reveal wrapper
    Button.tsx           Primary / ghost button
    icons.tsx            Inline SVG icon set
  assets/
    MayProfile.jpg       Profile photo (shown in the hero)
    project-wedding.svg  Wedding Invitation preview
    project-coffee.svg   OnlineCoffeeShop preview
```
