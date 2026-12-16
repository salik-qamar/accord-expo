# Deployment

## Vercel or compatible Node hosting

1. Deploy only the `accord-expo` directory; never include the legacy archive.
2. Use Node 20.9 or newer and `pnpm install --frozen-lockfile`.
3. Configure the variables in `.env.example` as encrypted environment variables.
4. Use a least-privilege MongoDB user limited to the application database and allow only required network origins.
5. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin and `SITE_ENV=production` only on the real production domain.
6. Configure verified direct contact values and optional SMTP. Test SMTP without using live customer data.
7. Run `pnpm build`, then smoke-test headers, canonical URLs, form persistence and failure behaviour.

## Database operations

Enable Atlas continuous backups or a documented `mongodump` schedule. Test restoration before launch. Monitor failed enquiry and notification writes without logging enquiry bodies. Rotate database and SMTP credentials through the host, not the repository.

## Developer handoff checklist

1. Extract the developer ZIP and run `pnpm install --frozen-lockfile`.
2. Copy `.env.example` to the hosting provider's encrypted environment-variable settings. Do not commit a populated `.env` file.
3. Set the verified production domain, MongoDB connection, long random enquiry hash secret, verified public contact details and—if required—SMTP notification settings.
4. Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e` and `pnpm build` before the deployment is promoted.
5. Deploy with `pnpm start` on a Node host, or use the provider's standard Next.js build preset.
6. Before changing `SITE_ENV` to `production`, confirm the final HTTPS canonical origin. After launch, verify `/robots.txt`, `/sitemap.xml`, `/llms.txt`, canonical tags, security headers and a real enquiry written to MongoDB.

The source package intentionally excludes `node_modules`, `.next`, browser reports and local test output. Those artifacts must be recreated in the deployment environment.
