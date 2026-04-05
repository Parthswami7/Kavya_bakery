import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-stone-50 px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold text-amber-200 mb-4">404</div>
        <h1 className="text-2xl font-bold text-stone-900 mb-2">Page Not Found</h1>
        <p className="text-stone-500 mb-8">
          Looks like this page doesn't exist. Let's get you back to the freshly baked goodness.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 text-stone-900 font-semibold hover:bg-amber-400 transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
