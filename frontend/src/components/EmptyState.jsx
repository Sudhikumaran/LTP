export const EmptyState = ({ icon, title, description, action }) => {
  return (
    <div className="card-elevated mx-auto max-w-md p-8 text-center">
      {icon && <div className="mb-6 text-6xl opacity-60">{icon}</div>}
      <h3 className="mb-3 text-2xl font-bold text-slate-900">{title}</h3>
      {description && <p className="mb-6 text-slate-600 leading-relaxed">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
};
