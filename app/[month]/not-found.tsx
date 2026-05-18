import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-6xl font-serif text-ageas-purple-deep mb-4">404</h1>
        <h2 className="text-xl text-text-primary mb-4">Report not found</h2>
        <p className="text-text-secondary mb-8">
          The report you&apos;re looking for doesn&apos;t exist or hasn&apos;t been published yet.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 rounded-xl bg-ageas-purple text-white font-medium hover:bg-ageas-purple-soft transition-colors"
        >
          Go to latest report
        </Link>
      </div>
    </div>
  );
}
