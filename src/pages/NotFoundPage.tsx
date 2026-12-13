import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[75vh] bg-parchment/50 flex items-center justify-center p-6 font-nunito">
      <div className="max-w-md w-full bg-white rounded-2xl border border-linden shadow-sm p-8 text-center space-y-4">
        <div className="text-5xl select-none">🌿</div>
        <h1 className="font-caveat text-4xl font-bold text-pine">Page Not Found</h1>
        <p className="text-xs sm:text-sm text-pine/75 font-medium leading-relaxed">
          The learning path you requested does not exist or may have moved. Explore our curriculum catalog or start a fresh document notebook.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-moss hover:bg-pine text-white text-xs font-bold transition-colors"
          >
            <Home size={14} /> Home
          </Link>
          <Link
            to="/soft-skills"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-parchment hover:bg-linden/50 text-pine border border-linden text-xs font-bold transition-colors"
          >
            <Compass size={14} /> Browse Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
