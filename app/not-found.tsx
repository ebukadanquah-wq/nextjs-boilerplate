import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center font-sans">
      <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
        Not Found
      </h2>
      <p className="max-w-md text-zinc-600 dark:text-zinc-400">
        Could not find the requested resource.
      </p>
      <Link
        href="/"
        className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
      >
        Return Home
      </Link>
    </div>
  );
}
