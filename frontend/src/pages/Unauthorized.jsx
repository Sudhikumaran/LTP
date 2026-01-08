import { Button } from '../components/Button';
import { FiLock } from 'react-icons/fi';

export const Unauthorized = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 px-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-gradient-to-br from-red-500/10 to-pink-500/10 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-tr from-orange-500/10 to-red-500/10 blur-3xl"></div>
      </div>

      <div className="relative z-10 text-center max-w-md">
        <div className="mb-6">
          <div className="text-8xl font-black bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
            403
          </div>
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Access Denied</h1>
        <p className="text-lg text-slate-600 mb-8">You don't have permission to access this resource. Contact an administrator if you think this is a mistake.</p>
        <a href="/login" className="inline-block">
          <Button icon={FiLock} variant="danger">
            Back to Login
          </Button>
        </a>
      </div>
    </div>
  );
};
