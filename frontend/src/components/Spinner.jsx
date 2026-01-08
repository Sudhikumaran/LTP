export const Spinner = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-3',
    lg: 'h-12 w-12 border-4',
  };

  return (
    <div className="flex items-center justify-center">
      <div
        className={`${sizeClasses[size]} animate-spin rounded-full border-primary-500 border-t-transparent`}
      ></div>
    </div>
  );
};

export const LoadingScreen = ({ message = 'Loading...' }) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="text-center">
        <Spinner size="lg" />
        {message && <p className="mt-6 text-lg font-medium text-slate-600">{message}</p>}
      </div>
    </div>
  );
};
