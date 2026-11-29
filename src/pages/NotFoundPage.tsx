import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found – PALOWI');

  return (
    <div className="max-w-3xl mx-auto px-4 py-28 text-center">
      <p className="font-mono text-xs text-[#525252]">404</p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold mt-3">
        Page Not Found
      </h1>
      <p className="text-sm text-[#525252] mt-4 max-w-md mx-auto">
        The page you are looking for may have moved or been archived.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          to="/"
          className="bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3.5 whitespace-nowrap"
        >
          Return Home
        </Link>
        <Link
          to="/shop"
          className="border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium px-6 py-3.5 whitespace-nowrap"
        >
          Browse Shop
        </Link>
      </div>
    </div>
  );
}
