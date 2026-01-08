export const Card = ({ children, className = '', elevated = false }) => {
  return (
    <div className={`${elevated ? 'card-elevated' : 'card'} ${className}`}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => {
  return <div className={`mb-6 pb-4 border-b border-slate-200 ${className}`}>{children}</div>;
};

export const CardTitle = ({ children, className = '' }) => {
  return <h3 className={`text-2xl font-bold text-slate-900 ${className}`}>{children}</h3>;
};

export const CardSubtitle = ({ children, className = '' }) => {
  return <p className={`mt-1 text-sm text-slate-600 ${className}`}>{children}</p>;
};

export const CardContent = ({ children, className = '' }) => {
  return <div className={className}>{children}</div>;
};
