import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h1 className="text-4xl font-bold text-mint">404</h1>
      <p className="mt-4 text-lg text-mint/70">
        This page does not exist.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center px-5 py-2.5 bg-teal text-ink font-medium rounded-md hover:bg-teal/85 transition-colors duration-200"
      >
        Go home
      </Link>
    </main>
  );
}
