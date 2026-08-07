import { cn } from "@/lib/utils";

const PALETTE = [
  "bg-blue-500/15 text-blue-600 dark:text-blue-300",
  "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
  "bg-amber-500/15 text-amber-600 dark:text-amber-300",
  "bg-purple-500/15 text-purple-600 dark:text-purple-300",
  "bg-pink-500/15 text-pink-600 dark:text-pink-300",
  "bg-cyan-500/15 text-cyan-600 dark:text-cyan-300",
];

function initials(name: string) {
  const clean = name.replace(/\(.*\)/, "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return name.slice(0, 2).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function pick(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

const UserAvatar = ({
  name,
  className,
}: {
  name: string;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
        pick(name),
        className
      )}
      aria-hidden
    >
      {initials(name)}
    </div>
  );
};

UserAvatar.displayName = "UserAvatar";

export default UserAvatar;
