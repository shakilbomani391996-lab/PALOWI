import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  const { t } = useLanguage();
  useDocumentTitle(t('Page Not Found – PALOWI', 'Ukurasa Haupatikani – PALOWI'));

  return (
    <div className="max-w-3xl mx-auto px-4 py-28 text-center">
      <p className="font-mono text-xs text-[#525252]">404</p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold mt-3">
        {t('Page Not Found', 'Ukurasa Haupatikani')}
      </h1>
      <p className="text-sm text-[#525252] mt-4 max-w-md mx-auto">
        {t(
          'The page you are looking for may have moved or been archived.',
          'Ukurasa unaoutafuta huenda umehamishwa au haupo tena.'
        )}
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          to="/"
          className="bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3.5 whitespace-nowrap"
        >
          {t('Return Home', 'Rudi Nyumbani')}
        </Link>
        <Link
          to="/shop"
          className="border border-[#0a0a0a] text-[#0a0a0a] text-xs font-medium px-6 py-3.5 whitespace-nowrap"
        >
          {t('Browse Shop', 'Tazama Duka')}
        </Link>
      </div>
    </div>
  );
}
