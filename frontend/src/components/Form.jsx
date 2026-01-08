export const Input = ({
  label,
  error,
  className = '',
  containerClassName = '',
  ...props
}) => {
  return (
    <div className={`${containerClassName}`}>
      {label && (
        <label className="mb-2 block text-sm font-semibold text-slate-900">
          {label}
        </label>
      )}
      <input 
        className={`input ${error ? 'border-red-500 focus:ring-red-500/10 focus:border-red-500' : ''} ${className}`} 
        {...props} 
      />
      {error && <p className="mt-1.5 text-sm font-medium text-red-600">{error}</p>}
    </div>
  );
};

export const TextArea = ({
  label,
  error,
  className = '',
  containerClassName = '',
  ...props
}) => {
  return (
    <div className={`${containerClassName}`}>
      {label && (
        <label className="mb-2 block text-sm font-semibold text-slate-900">
          {label}
        </label>
      )}
      <textarea
        className={`textarea ${error ? 'border-red-500 focus:ring-red-500/10 focus:border-red-500' : ''} ${className}`}
        rows={4}
        {...props}
      />
      {error && <p className="mt-1.5 text-sm font-medium text-red-600">{error}</p>}
    </div>
  );
};

export const Select = ({
  label,
  error,
  options = [],
  className = '',
  containerClassName = '',
  ...props
}) => {
  return (
    <div className={`${containerClassName}`}>
      {label && (
        <label className="mb-2 block text-sm font-semibold text-slate-900">
          {label}
        </label>
      )}
      <select 
        className={`input ${error ? 'border-red-500 focus:ring-red-500/10 focus:border-red-500' : ''} ${className}`} 
        {...props}
      >
        <option value="">Select...</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1.5 text-sm font-medium text-red-600">{error}</p>}
    </div>
  );
};
