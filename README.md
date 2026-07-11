# CAT 99 Prep

Next.js + Supabase starter for CAT preparation.

## Local run
1. Copy `.env.example` to `.env.local`
2. Fill Supabase keys
3. Run `supabase/schema.sql` in Supabase SQL editor
4. Install dependencies: `npm install`
5. Start: `npm run dev`

## Deploy
- Push to GitHub
- Import into Vercel
- Add environment variables in Vercel
- Add auth redirect URL: `/api/auth/callback`
