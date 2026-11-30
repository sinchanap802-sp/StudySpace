# Internship Project Report — StudySpace

## 1. Introduction
StudySpace is a responsive web application that helps students discover and organize study resources. Users can browse resources, search by title or description, filter by subject, view details, and save useful resources.

## 2. Objectives
- Build a modular React frontend.
- Implement client-side routing.
- Integrate a REST API built with Express.
- Optimize assets and create a production build.
- Deploy the application to modern hosting platforms.

## 3. Technologies
React, React Router, Vite, JavaScript, CSS, Node.js, Express, JSON, localStorage, Netlify, and Render.

## 4. Modules
1. Home page: project introduction and featured resources.
2. Library page: resource listing, text search, and subject filters.
3. Resource details: title, subject, description, level, and content outline.
4. Saved resources: favourites persisted in browser localStorage.
5. Express API: serves resource data and individual resource details.

## 5. Architecture
The React frontend communicates with the Express REST API using HTTP requests. The API reads resource records from a JSON data file. React Router handles navigation without full page reloads. Browser localStorage persists each user's saved-resource IDs.

## 6. Performance
Vite minifies the production JavaScript and CSS. Images are lazy-loaded. Components and pages are separated by responsibility. The application uses a lightweight static API and does not require a database server.

## 7. Deployment
The frontend is deployed to Netlify and the Express API to Render. The frontend uses the `VITE_API_URL` environment variable to call the deployed API. The backend uses `CLIENT_ORIGIN` for CORS configuration.

## 8. Limitations and future scope
This is a learning/demo application. Resource data is read-only and favourites are stored per browser. Future improvements could include user login, administrator resource uploads, a database, and downloadable study files.

## 9. Conclusion
StudySpace demonstrates modular frontend architecture, client-side routing, REST API integration, responsive design, production optimization, and cloud deployment in a small project suitable for a beginner capstone.
