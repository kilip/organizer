import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

async function ensureAdmin() {
  const admin = await db.query.user.findFirst({
    where: (table, { eq }) => eq(table.email, ADMIN_EMAIL!),
  });
  if (!admin) {
    const { user } = await auth.api.createUser({
      body: {
        name: ADMIN_NAME!,
        email: ADMIN_EMAIL!,
        password: ADMIN_PASSWORD!,
        role: "admin",
      },
    });
    return user;
  }

  return admin;
}

async function main() {
  await ensureAdmin();
}

main();
