# StudySpace — Student Notes & Study Resources

A beginner-friendly full-stack capstone project. Students can browse study resources, search and filter notes by subject, view resource details, and save favourites.

## Technology
- Frontend: React, Vite, React Router
- Backend: Node.js, Express
- Saved resources: browser localStorage
- Deployment: Netlify (frontend) + Render (API)

This deliberately avoids a database so setup is simpler. The Express API serves a small catalogue from a JSON file. Saved/favourite resources are stored in the student's browser.

## Project structure
```
client/                 React frontend
  public/_redirects     Netlify route fallback
  src/components/       Reusable UI components
  src/pages/            Route-level pages
  src/context/          Saved notes state
  src/api.js            API client
server/
  data/resources.json   Sample study resource catalogue
  src/index.js          Express API
```

## Run locally
Requirements: Node.js 20+ and npm.

### 1. Start the API
```bash
cd server
npm install
npm run dev
```
API: http://localhost:5000/api/health

### 2. Start the frontend (second terminal)
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
Website: http://localhost:5173

## Production build
```bash
cd client
npm run build
npm run preview
```
Vite generates a minified production build in `client/dist`.

## Deploy the backend to Render
1. Push the project to GitHub.
2. Create a Render Web Service from the repository.
3. Root Directory: `server`
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Set `CLIENT_ORIGIN` to the exact Netlify site origin after deploying the frontend.
7. Render provides an API URL, for example `https://your-studyspace-api.onrender.com`.

## Deploy the frontend to Netlify
1. Import the same GitHub repository into Netlify.
2. Base Directory: `client`
3. Build Command: `npm run build`
4. Publish Directory: `dist`
5. Set environment variable `VITE_API_URL` to the Render API URL.
6. Deploy. Copy the Netlify URL and set it as `CLIENT_ORIGIN` on Render.

The `client/public/_redirects` file enables direct refreshes on React Router paths.

## API endpoints
- `GET /api/health` — health check
- `GET /api/resources` — all resources; optional `q` and `subject` query parameters
- `GET /api/resources/:id` — resource detail

## Before submitting
- Test home, library, detail, and saved pages.
- Test search and subject filters.
- Save a resource, refresh the page, and confirm it remains saved.
- Test direct navigation/refresh on `/library` and `/resource/1`.
- Check desktop and mobile layouts.
- Add your actual GitHub, Netlify, and Render URLs to your submission.
- Do not claim deployment is complete until the public site is live.
