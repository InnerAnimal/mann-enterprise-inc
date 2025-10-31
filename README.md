# BMEIH (Blair Mann Enterprise Inc Home)  

This repository hosts the **full-stack monorepo** for Mann Enterprise Inc's real estate intelligence dashboard. It contains both the web application and asset library, along with CI/CD workflows for automated builds, image optimization, and deployments.

## Structure  

- `/app` – Next.js (or static HTML) frontend  
- `/assets/images/raw` – upload property photos here  
- `/assets/images/optimized` – automatically optimized images (WebP/AVIF)  
- `/supabase/migrations` – SQL migration files for database schema  
- `/supabase/seed` – seed scripts for initial data  
- `/.github/workflows` – GitHub Actions for building, optimizing, and deploying  
- `site.webmanifest`, favicons – PWA metadata and icons  

## Getting Started  

1. Clone this repo and install dependencies:  
   ```bash  
   npm install  
   ```  
2. Create a `.env.local` file with your Supabase and Cloudflare credentials. See the repository wiki for details.  
3. Run the development server:  
   ```bash  
   npm run dev  
   ```  
4. Commit property images to `assets/images/raw/` and let the CI pipeline optimize them.  

## Deployment  

This repo uses GitHub Actions to build and deploy on every push to `main`. The workflows will:  

- Optimize any new images using Squoosh.  
- Push schema migrations to Supabase.  
- Build the Next.js app.  
- Deploy the site to Cloudflare Pages.  

For full details, see the workflows in `.github/workflows`.

---  

*Last updated: Oct 31, 2025 (America/Chicago)*
