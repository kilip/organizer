import { config } from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";
import {
  account,
  invitation,
  member,
  organization,
  session,
  team,
  teamMember,
  user,
  verification,
} from "./schema/better-auth";

config({ path: ".env" }); // or .env.local

export const db = drizzle(process.env.DATABASE_URL!, {
  schema: {
    user,
    session,
    account,
    verification,
    organization,
    team,
    teamMember,
    member,
    invitation
  },
});
