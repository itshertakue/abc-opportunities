import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-wider text-[#F05A47] mb-2">
        404 – Page Not Found
      </p>
      <h1 className="text-3xl font-extrabold text-[#301A55] mb-3">
        Opportunity Not Found
      </h1>
      <p className="text-slate-600 mb-6">
        The page or opportunity you are looking for may have moved or expired.
      </p>
      <Link
        href="/"
        className="inline-block px-5 py-2.5 rounded-xl bg-[#4C2A85] hover:bg-[#301A55] text-white font-semibold text-sm transition-colors"
      >
        Back to Homepage
      </Link>
    </div>
  );
}
