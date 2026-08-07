import { navlinks } from "@/lib/constants";
import Link from "next/link";

export default function MenuItems() {
  return (
    <>
      {navlinks.map((link) => (
        <li key={link.id}>
          <Link
            href={`/#${link.id}`}
            className="block rounded-full px-4 py-2 text-muted-foreground transition-colors duration-200 hover:bg-foreground/5 hover:text-foreground"
          >
            {link.text}
          </Link>
        </li>
      ))}
    </>
  );
}
