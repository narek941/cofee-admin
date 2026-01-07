# Coffee Shop Admin Panel

A React admin panel for managing the coffee shop, built with Vite and Supabase.

## Features

- 📊 **Dashboard** - Overview statistics
- ☕ **Products** - Manage products (CRUD)
- 📁 **Categories** - Manage categories
- 📦 **Orders** - View and update order status
- ⚙️ **Settings** - App settings (placeholder)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure Supabase:
   - The admin panel uses the same Supabase project
   - Configuration is in `src/lib/supabase.ts`
   - For production, use a service role key for full database access

3. Run the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Authentication

- Sign in with Supabase Auth
- Create admin users in Supabase Dashboard > Authentication
- For production, set up proper RLS policies

## Project Structure

```
src/
  ├── components/    # Reusable components (Layout, etc.)
  ├── context/      # React contexts (Auth)
  ├── lib/          # Supabase client and helpers
  ├── pages/        # Page components
  └── types/        # TypeScript types
```

## Features to Add

- Product creation/editing forms
- Category creation/editing forms
- Order details view
- Image upload for products
- Banner management
- More settings options
