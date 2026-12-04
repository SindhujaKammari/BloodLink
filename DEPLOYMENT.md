# BloodLink deployment on Render

## Project configuration

- Backend: Spring Boot, Java 21, Maven, MySQL.
- Frontend: React, Vite. Render publishes the Vite `dist` directory as a static site.
- The backend reads `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` from its environment.
- The frontend reads `VITE_API_BASE_URL` at build time.
- `BACKEND/.env` is local-only and excluded from both Git and the Docker build context.

## Before deploying

1. Push the project to GitHub.
2. Provision a reachable MySQL database. This project uses MySQL; do not enter a PostgreSQL connection URL without first migrating the driver and schema.
3. Configure the database to accept connections from Render and use the provider's SSL-enabled JDBC URL when required. Keep its hostname, username, and password private.

## Deploy with the Render Blueprint

1. In Render, choose **New → Blueprint** and connect the GitHub repository containing `render.yaml`. The API Docker context is `BACKEND`, matching the paths used by `BACKEND/Dockerfile`.
2. Render will create `bloodlink-api` and `bloodlink-frontend`. Supply the prompted environment variables:
   - `DB_URL`: the managed MySQL JDBC URL, for example `jdbc:mysql://DB_HOST:3306/bloodlink?sslMode=REQUIRED`.
   - `DB_USERNAME`: the database username.
   - `DB_PASSWORD`: the database password.
   - `CORS_ALLOWED_ORIGINS`: the frontend's exact HTTPS origin, for example `https://bloodlink-frontend.onrender.com` (no trailing slash).
   - `VITE_API_BASE_URL`: the backend's HTTPS origin, for example `https://bloodlink-api.onrender.com` (no trailing slash).
3. If Render asks for the two service URLs before assigning them, enter temporary placeholder values, finish the first deploy, then replace them with the actual service URLs in each service's **Environment** settings.
4. Save the settings and redeploy both services. The frontend variable is baked into the static build, so changing it requires a frontend redeploy.
5. Confirm `https://<backend-host>/actuator/health` reports `{"status":"UP"}` and `https://<backend-host>/checkReciever` responds. Open the frontend URL and test donor registration, search, receiver registration, and donor updates against the hosted database.

The Blueprint uses a Docker build for the API, configures the Render-provided `PORT`, and adds an SPA rewrite so React Router routes work on refresh. The Docker image skips Maven tests because the current full backend test suite has two unrelated failures (case-insensitive area matching and null donor location validation). The deployment-specific CORS test passes, but fix those existing failures and run the full suite before treating the app as production-ready.

## Local development

`FRONTEND/.env.development` points Vite at `http://localhost:8080`. For the backend, copy `BACKEND/.env.example` to `BACKEND/.env` and fill in local MySQL credentials. Never commit the populated `.env` file or paste its values into public logs or issues.

## Deployment limitations

The project is prepared for deployment, but this repository change does not create Render services or a database. Public deployment is complete only after the environment variables are set, Render reports healthy services, and the end-to-end checks above pass. Free web instances may sleep when idle, which can make the first request slow.
