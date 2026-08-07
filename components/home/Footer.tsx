import { navlinks } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full px-5 pb-10 pt-8 lg:px-20">
      <div className="glass-card mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 rounded-2xl px-6 py-8 md:flex-row">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/Waypointlogo.png"
            alt="WayPoint Logo"
            width={36}
            height={36}
            className="h-9 w-auto"
          />
          <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text font-display text-xl font-bold text-transparent">
            WayPoint
          </span>
        </Link>

        <nav>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-muted-foreground">
            {navlinks.map((link) => (
              <li key={link.id}>
                <Link
                  href={`/#${link.id}`}
                  className="transition-colors hover:text-foreground"
                >
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} WayPoint. Plan smarter, travel further.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
