import { Button } from '../components/Button';
import { FiHome } from 'react-icons/fi';

export const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 px-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-gradient-to-br from-primary-500/10 to-blue-500/10 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-tr from-emerald-500/10 to-primary-500/10 blur-3xl"></div>
      </div>

      <div className="relative z-10 text-center max-w-md">
        <div className="mb-6">
          <div className="text-8xl font-black bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent">
            404
          </div>
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Page Not Found</h1>
        <p className="text-lg text-slate-600 mb-8">The page you're looking for doesn't exist. Let's get you back on track.</p>
        <a href="/" className="inline-block">
          <Button icon={FiHome}>
            Back to Home
          </Button>
        </a>
      </div>
    </div>
  );
};
