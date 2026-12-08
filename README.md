<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->

<a id="readme-top"></a>

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/your_username/etry">
    <img src="public/logo.png" alt="Nexa Cart logo" width="80" height="80">
  </a>

  <h3 align="center">Nexa Cart: Modern E-Commerce Platform</h3>

  <p align="center">
   A feature-rich multi-category e-commerce platform built with Next.js and Prisma, featuring advanced product discovery, cart and wishlist, Stripe payments, user dashboards, reviews, Google OAuth, and bilingual Arabic/English support with RTL and dynamic themes.
    <br />
    <a href="https://portfolio-zeta-one-68.vercel.app/en/project/cmpctiqbl0000mtus80kfylq4">View Demo</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#technical-decisions">Technical Decisions</a></li>
    <li><a href="#lessons-learned">Lessons Learned</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## About The Project

NexaCart is a full-featured, multi-category e-commerce platform designed to deliver a seamless shopping experience across fashion, electronics, and lifestyle products. Built with Next.js and Prisma, the platform features dynamic product browsing with advanced search and filtering, multi-variant selection (size, price), and a complete cart and wishlist system. It supports secure checkout via Stripe alongside cash payments, a full user profile dashboard (orders, reviews, settings), and a complete product review system (create, edit, delete). The app offers bilingual support (Arabic/English) with genuine RTL handling, four dynamic color themes, and dual authentication via Google OAuth and NextAuth credentials. Focused on performance, scalability, and clean architecture.

What it includes:

- **Storefront:** Browse products across multiple categories, with detailed product pages
- **Dynamic pricing & variants:** Products with different options, such as sizes and colors, with prices that update based on the selected variant
- **Authentication:** Secure user accounts, Google OAuth, and protected routes
- **Payments:** Stripe integration and cash-on-delivery support
- **Multilingual:** Arabic and English with RTL layout support
- **Multiple Themes:** Multiple Themes: Switch between multiple themes, including light and dark modes.
- **Admin dashboard:** Manage products, categories, variants, and orders

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

**Frameworks**

- [![Next][Next.js]][Next-url]
- [![React][React.js]][React-url]
- [![TypeScript][TypeScript]][TypeScript-url]
- [![Prisma][Prisma]][Prisma-url]
- [![PostgreSQL][PostgreSQL]][PostgreSQL-url]
- [![Stripe][Stripe]][Stripe-url]
- [![Tailwind][Tailwind CSS]][Tailwind-url]

### Tools & Libraries

| Category                  | Technologies                                                                                                                                                                                                                                                                                                  |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| UI & Styling              | [Tailwind CSS](https://tailwindcss.com/) · [shadcn/ui](https://ui.shadcn.com/) · [Radix UI](https://www.radix-ui.com/) · [Lucide](https://lucide.dev/)                                                                                                                                                        |
| State Management          | [Redux Toolkit](https://redux-toolkit.js.org/) · [Redux Persist](https://github.com/rt2zz/redux-persist)                                                                                                                                                                                                      |
| Forms & Validation        | [React Hook Form](https://react-hook-form.com/) · [Zod](https://zod.dev/)                                                                                                                                                                                                                                     |
| Database & Authentication | [Prisma](https://www.prisma.io/) · [PostgreSQL](https://www.postgresql.org/) · [Auth.js](https://authjs.dev/)                                                                                                                                                                                                 |
| Animation & UI Feedback   | [Framer Motion](https://motion.dev/) · [Lottie](https://github.com/Gamote/lottie-react) · [Sonner](https://sonner.emilkowal.ski/)                                                                                                                                                                             |
| Integrations              | [Stripe](https://stripe.com/) · [Cloudinary](https://cloudinary.com/) · [Resend](https://resend.com/)                                                                                                                                                                                                         |
| Internationalization      | [next-intl](https://next-intl.dev/)                                                                                                                                                                                                                                                                           |
| Additional Utilities      | [TanStack Table](https://tanstack.com/table) · [Embla Carousel](https://www.embla-carousel.com/) · [next-themes](https://github.com/pacocoursey/next-themes) · [use-debounce](https://github.com/xnimorz/use-debounce) · [nanoid](https://github.com/ai/nanoid) · [slugify](https://github.com/simov/slugify) |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->

## Getting Started

Follow these steps to run a local copy of the project.

### Prerequisites

- Node.js (LTS)
- npm
  ```sh
  npm install npm@latest -g
  ```
- A PostgreSQL database (local or hosted)
- A Stripe account (test mode is enough for development)

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/Abdalla-0/nexa-cart.git
   ```
2. Install NPM packages
   ```sh
   npm install
   ```
3. Create your environment file from the template and fill in your own values

   ```sh
   cp .env.example .env
   ```

   Variables the project uses:

   ```env
   # Database
   DATABASE_URL=

   # App
   NEXT_PUBLIC_BASE_URL=

   # Auth.js
   AUTH_SECRET=
   NEXTAUTH_URL=

   # Google OAuth
   GOOGLE_CLIENT_ID=
   GOOGLE_CLIENT_SECRET=

   # Cloudinary
   CLOUDINARY_CLOUD_NAME=
   CLOUDINARY_API_KEY=
   CLOUDINARY_API_SECRET=

   # Resend
   RESEND_API_KEY=

   # Stripe
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
   STRIPE_SECRET_KEY=
   STRIPE_WEBHOOK_SECRET=
   ```

   Generate `AUTH_SECRET` with `npx auth secret`. For local Stripe webhooks, run `stripe listen` and copy the signing secret it prints into `STRIPE_WEBHOOK_SECRET`.

4. Set up the database
   ```sh
   npx prisma generate
   npx prisma migrate dev
   npx prisma db seed
   ```
5. Start the dev server
   ```sh
   npm run dev
   ```
6. Open `http://localhost:3000`

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- TECHNICAL DECISIONS -->

## Technical Decisions

- **Existing Codebase Adaptation:** Started with an existing e-commerce codebase and adapted its structure, components, and functionality to fit Nexa Cart's broader requirements instead of building everything from scratch.

* **Multi-Category Store:** Expanded the original store concept into a multi-category e-commerce platform covering fashion, electronics, and lifestyle products.
* **Product Image Gallery:** Implemented a multi-image product gallery using Swiper, allowing users to explore products from different angles instead of relying on a single image.
* **Multiple Themes:** Added multiple visual themes to give users different appearance options while maintaining a consistent design system.
  **Admin dashboard.** Store content and orders are managed from inside the app, not directly in the database.
* **Demo Preview (Admin Dashboard):** Built an interactive Demo Preview Mode for the admin dashboard so visitors, clients, and recruiters can explore the full management workflow effortlessly with zero setup or account friction—while keeping live data protected from unintended changes.
* **Blog Integration:** Added a blog section to support articles and informational content alongside the store's shopping experience.
* **Reusable Components:** Adapted and extended existing components to support the new features while keeping the codebase organized and maintainable.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LESSONS LEARNED -->

## Lessons Learned

- **Working with Existing Codebases:** Gained practical experience understanding an existing project structure, adapting its architecture, and extending its functionality without rebuilding everything from scratch.
- **Code Reusability & Refactoring:** Learned how to reuse existing components, modify them when requirements change, and keep the code organized as the project grows.
- **Theme Management:** Gained experience implementing multiple themes and managing shared design values to maintain visual consistency across the application.
- **Product Presentation:** Learned how to improve the product browsing experience through multi-image galleries and better product presentation.
- **Feature Integration:** Gained experience integrating new features, such as a blog and additional product categories, into an existing e-commerce workflow.
- **User Experience:** Better understood how different interface features and visual options can improve product discovery and the overall shopping experience.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->

## Contact

Abdullah Atef

- LinkedIn: [https://www.linkedin.com/in/abdalla-atef/](https://www.linkedin.com/in/abdalla-atef/)
- GitHub: [https://github.com/Abdalla-0](https://github.com/Abdalla-0)
- Portfolio: [https://portfolio-zeta-one-68.vercel.app/en](https://portfolio-zeta-one-68.vercel.app/en)
- Email: abdalla.ateff0@gmail.com

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/in/abdalla-atef/
[Next.js]: https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org/
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[TypeScript]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[Prisma]: https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white
[Prisma-url]: https://www.prisma.io/
[PostgreSQL]: https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white
[PostgreSQL-url]: https://www.postgresql.org/
[Stripe]: https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white
[Stripe-url]: https://stripe.com/
[Tailwind CSS]: https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
