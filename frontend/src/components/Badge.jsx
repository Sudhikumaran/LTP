import { STATUS_COLORS } from '../utils/constants';

export const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'badge-primary',
    primary: 'badge-primary',
    success: 'badge-success',
    warning: 'badge-warning',
    danger: 'badge-danger',
  };

  return (
    <span className={`badge ${variants[variant]} ${className}`}>{children}</span>
  );
};

export const StatusBadge = ({ status }) => {
  const statusVariants = {
    applied: 'badge-primary',
    shortlisted: 'badge-warning',
    selected: 'badge-success',
    rejected: 'badge-danger',
  };

  return (
    <span className={`badge ${statusVariants[status] || 'badge-primary'}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};
