import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Beranda | PKRBT Organizer",
};

export function HomePage() {
  return (
    <div>
      <h1>Home Page</h1>
      <ul>
        <li>
          <Link href="/organization">Organization</Link>
        </li>
      </ul>
    </div>
  );
}
