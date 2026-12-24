// Production builds sync the database schema. Preview builds never touch it,
// because previews are configured with the same DATABASE_URL as production.
import { execSync } from "node:child_process";

const steps =
  process.env.VERCEL_ENV === "production"
    ? ["npm run deploy:build"]
    : ["node scripts/use-postgres.mjs", "npx prisma generate", "npx next build"];

for (const step of steps) {
  console.log(`[vercel-build] ${step}`);
  execSync(step, { stdio: "inherit" });
}
