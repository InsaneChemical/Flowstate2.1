# Flowstate Media website

Marketing site for [Flowstate Media](https://flowstatemedia.co.za): websites and social media management that bring small businesses customers.

## Pages

- `/` homepage (hero, services, proof, how it works, pricing teaser, contact)
- `/pricing` USD pricing for website design and social media management
- `/web3` Web3 community management (not linked from the main navigation, shared directly)
- `/privacy-policy`, `/terms-of-service`

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4 and shadcn/ui, plus inline styles in most components
- Motion for animations, react-calendly for call booking
- Resend for the contact form email
- Deployed on Vercel

## Development

```bash
npm install
npm run dev        # start the dev server on http://localhost:3000
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run build      # production build
npm run check      # lint + typecheck + build
```

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` to test the contact form.

Project context, brand and conversion decisions live in `FLOWSTATE.md`.