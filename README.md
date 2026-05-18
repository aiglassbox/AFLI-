# Promises In Action — Interactive Marketing Report

Monthly marketing report for **Ageas Federal Life Insurance**, produced by **Glassbox Ventures**.

## What is this?

This is an interactive web-based version of the monthly marketing report. Instead of a static Canva PDF, this site provides:

- Month-over-month comparisons
- Interactive charts and data tables
- Dark mode support
- Print-friendly layouts
- Easy navigation between months

## Adding a New Month

1. **Copy an existing JSON file**
   - Go to the `data/` folder
   - Copy `2026-04.json` (or the latest month)
   - Rename it to the new month's slug, e.g., `2026-05.json`

2. **Edit the JSON file**
   - Update the `meta` section with the new month, year, and dates
   - Replace all data sections with the new month's data
   - Keep the same structure — the app expects all fields to exist

3. **Push to GitHub**
   - Commit your changes: `git add . && git commit -m "Add May 2026 report"`
   - Push: `git push`
   - Vercel will automatically deploy the new version

The site will automatically:
- Show the new month in the dropdown
- Make it the default landing page (newest month first)
- Add it to the archive grid
- Enable MoM comparisons with the previous month

## Updating Existing Month Data

1. Open the relevant JSON file in `data/`
2. Make your edits
3. Save, commit, and push
4. Vercel will redeploy automatically

## Adding a New Section

1. Create a new component in `components/sections/`
2. Import and use it in `app/[month]/page.tsx`
3. Add the corresponding data type to `lib/types.ts`
4. Update all JSON files in `data/` to include the new section

## Changing Brand Colors

Edit `tailwind.config.ts` and update the colors under `theme.extend.colors.ageas`:

```ts
colors: {
  ageas: {
    'purple-deep': '#3D2B5E',   // Primary deep purple
    'purple': '#5B3F8E',         // Secondary purple
    'purple-soft': '#7B5FB0',    // Hover states
    'sky': '#7DC4E8',            // Accent sky blue
    'sky-soft': '#B8DEF0',       // Light sky tint
    'orange': '#F47B20',         // Highlight color (CTAs only)
  }
}
```

Also update the CSS variables in `styles/globals.css`.

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Tech Stack

- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Animation:** Framer Motion
- **Icons:** Lucide React

## Deployment

This site is designed to be deployed on Vercel. Simply connect your GitHub repository to Vercel and it will:

- Auto-deploy on every push to `main`
- Provide preview URLs for pull requests
- Handle all serverless functions automatically

The site uses `noindex, nofollow` meta tags to stay unlisted from search engines.
