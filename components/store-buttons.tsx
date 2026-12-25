import { apps, type AppKind } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons = {
  google: "M4 2.6v18.8c0 .5.5.8.9.5l15.6-9.1a.9.9 0 0 0 0-1.6L4.9 2.1c-.4-.3-.9 0-.9.5z",
  apple:
    "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701",
};

const stores = [
  { key: "google", label: "Google Play" },
  { key: "apple", label: "App Store" },
] as const;

export function StoreButtons({
  app,
  tone = "light",
  className,
}: {
  app: AppKind;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:flex sm:flex-wrap", className)}>
      {stores.map(({ key, label }) => (
        <a
          key={key}
          href={apps[app][key]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Baixar ${apps[app].name} na ${label}`}
          className={cn(
            "inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-2 font-bold sm:gap-3 sm:px-5 transition duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2",
            tone === "light"
              ? "bg-white text-brand-black"
              : "bg-brand-black text-white shadow-glass dark:bg-white dark:text-brand-black",
          )}
        >
          <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 shrink-0 fill-current sm:h-6 sm:w-6">
            <path d={icons[key]} />
          </svg>
          {label}
        </a>
      ))}
    </div>
  );
}
