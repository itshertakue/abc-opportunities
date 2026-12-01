import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-wider text-[#D97706] mb-2">
        404 – Page Not Found
      </p>
      <h1 className="text-3xl font-extrabold text-[#082F3A] dark:text-white mb-3">
        Opportunity Not Found
      </h1>
      <p className="text-slate-600 dark:text-slate-400 mb-6">
        The page or opportunity you are looking for may have moved or expired.
      </p>
      <Link
        href="/"
        className="inline-block px-5 py-2.5 rounded-xl bg-[#0F4C5C] hover:bg-[#082F3A] text-white font-semibold text-sm transition-colors"
      >
        Back to Homepage
      </Link>
    </div>
  );
}
