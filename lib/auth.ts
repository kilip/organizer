import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin, organization } from "better-auth/plugins";
import { v7 as uuidv7 } from "uuid";
import { db } from "./db";
export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    camelCase: true,
  }),
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  emailAndPassword: {
    enabled: process.env.NODE_ENV !== "production",
  },
  plugins: [
    organization({
      teams: {
        enabled: true,
      },
    }),
    admin(),
  ],
  advanced: {
    database: {
      generateId: () => uuidv7(),
    },
  },
  user: {
    additionalFields: {
      nickName: {
        type: "string",
        required: false,
        input: true,
      },
      honorifics: {
        type: "string",
        required: false,
        input: true,
      },
      postNominalLetter: {
        type: "string",
        required: false,
        input: true,
      },
      gender: {
        type: "string",
        required: true,
        input: true,
        defaultValue: "unknown",
      },
      education: {
        type: "string",
        required: true,
        input: true,
        defaultValue: "unknown",
      },
    },
  },
});
