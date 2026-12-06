# React + Vite

## BloodLink API and frontend deployment

The frontend reads its API base URL from `VITE_API_BASE_URL`; API requests are
centralized in `src/API/bloodlinkAPI.js`. The checked-in `.env.development`
and `.env.production` files point to the deployed Railway API:

`https://bloodlink-production-7ad276ca.up.railway.app`

To deploy the frontend separately (for example, as a Render Static Site):

- Set the service root directory to `FRONTEND`.
- Build with `npm ci && npm run build`.
- Publish the `dist` directory.
- Set the build environment variable `VITE_API_BASE_URL` to the Railway API URL.
- Keep the SPA rewrite from `/*` to `/index.html` so client-side routes work.

On Railway, set the backend's `CORS_ALLOWED_ORIGINS` to the frontend's exact
origin, including scheme but not a path or trailing slash, for example:
`https://<your-frontend-domain>`. For multiple frontend origins, separate them
with commas. The actual origin depends on the hosting provider/domain you choose.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
