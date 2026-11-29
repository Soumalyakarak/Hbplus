# Hbplus Portal

A cross-platform enterprise authentication portal built with React Native, Expo Router, and React Native for Web, secured with domain-restricted Google OAuth via Supabase Auth.

**Live Demo:** <https://hbplus-ytxn.netlify.app>

## Features

* **Cross-Platform Support:** Built with Expo and React Native for Web to support both mobile and web browsers from a single codebase.

* **Google OAuth Integration:** Streamlined single sign-on (SSO) powered by Supabase Auth.

* **Domain-Restricted Access:** Enforces organization-level access control by verifying that authenticated email addresses end with `@hbplus.fit`, automatically signing out unauthorized accounts.

* **SPA Web Deployment:** Configured for single-page application routing on Netlify.

## Tech Stack

* **Framework:** React Native, Expo, Expo Router

* **Web Support:** React Native for Web

* **Authentication:** Supabase Auth (Google OAuth Provider)

* **Hosting:** Netlify

## Project Structure

```
├── assets/          # App icons, splash screens, and static images
├── public/          # Static web assets & Netlify _redirects for SPA routing
├── scripts/         # Utility scripts
├── src/             # Application routes, components, and auth logic
├── app.json         # Expo configuration (set to single-page web output)
└── package.json     # Project dependencies

```

## Getting Started

### Prerequisites

* Node.js (v18 or newer)

* A Supabase project with Google OAuth enabled

### Installation

1. **Clone the repository:**

   ```
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   
   ```

2. **Install dependencies:**

   ```
   npm install
   
   ```

3. **Configure environment variables:**
   Create a `.env` file in the project root with your Supabase credentials:

   ```
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   
   ```

4. **Run the development server:**

   ```
   npx expo start --web
   
   ```

## Deployment (Netlify)

* **Build Command:** `npx expo export -p web`

* **Publish Directory:** `dist`

* **SPA Routing:** Handled via `public/_redirects` (`/* /index.html 200`).

* **Supabase URL Configuration:** Ensure `https://hbplus-ytxn.netlify.app` is set as the Site URL and `https://*.netlify.app/**` is whitelisted under Redirect URLs.

## Future Scope

* **Role-Based Access Control (RBAC):** Add role-based access (Admin / User) to manage permissions and restrict administrative views.

* **Persistent User Profiles:** Store authenticated user data and session metadata in a database.

## License

This project is licensed under the terms specified in the [LICENSE](./LICENSE) file.
