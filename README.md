# Lifescience Equipments Website
url https://lifescienceequipments.vercel.app/
A modern React/TypeScript webapp for a laboratory equipment and chemicals supplier, built with Vite and Supabase.

## Features

- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Product Catalog**: Browse and search laboratory equipment and chemicals
- **Database Integration**: PostgreSQL database via Supabase
- **Modern Stack**: React 18, TypeScript, Vite for fast development
- **Professional UI**: Clean, modern interface with Lucide React icons

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL (Supabase)
- **Icons**: Lucide React
- **Routing**: React Router DOM

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Supabase Database

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor in your Supabase dashboard
3. Run the SQL commands from `supabase-schema.sql` to create the database schema and sample data
4. Get your project URL and anon key from Settings > API

### 3. Configure Environment Variables

Update `.env.local` with your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation component
│   └── Footer.tsx      # Footer component
├── pages/              # Page components
│   ├── Home.tsx        # Landing page
│   ├── Catalog.tsx     # Product catalog
│   ├── About.tsx       # About page
│   └── Contact.tsx     # Contact page
├── lib/                # Utilities and configurations
│   ├── supabase.ts     # Supabase client
│   └── constants.ts    # App constants
├── types/              # TypeScript type definitions
│   └── index.ts        # Main types
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## Database Schema

The application uses a PostgreSQL database with the following main table:

### Products Table
- `id`: UUID primary key
- `name`: Product name
- `category`: Product category (Glassware, Chemicals, etc.)
- `brand`: Manufacturer brand
- `sku`: Stock keeping unit
- `price`: Product price
- `description`: Product description
- `image_url`: Product image URL
- `in_stock`: Availability status
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Customization

### Adding New Products
1. Use the Supabase dashboard to add products directly to the database
2. Or modify the sample data in `supabase-schema.sql`

### Styling
- Modify `tailwind.config.js` for theme customization
- Update components for UI changes
- Add custom CSS in `src/index.css`

### Company Information
- Update constants in `src/lib/constants.ts`
- Modify company details, locations, and team information

## Production Deployment

1. Build the application:
   ```bash
   npm run build
   ```
   

2. Deploy the `dist` folder to your hosting provider (Vercel, Netlify, etc.)

3. Ensure environment variables are set in your hosting platform

## Support

For questions or issues, please contact the development team or refer to the documentation of the individual technologies used.
