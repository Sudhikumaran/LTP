import { format, formatDistanceToNow } from 'date-fns';

export const formatDate = (date) => {
  return format(new Date(date), 'PPP');
};

export const formatDateTime = (date) => {
  return format(new Date(date), 'PPp');
};

export const formatRelativeTime = (date) => {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

export const isDeadlinePassed = (deadline) => {
  return new Date() > new Date(deadline);
};

export const getDeadlineStatus = (deadline) => {
  const now = new Date();
  const deadlineDate = new Date(deadline);
  const diffInHours = (deadlineDate - now) / (1000 * 60 * 60);

  if (diffInHours < 0) return { status: 'expired', color: 'text-red-600' };
  if (diffInHours < 24) return { status: 'urgent', color: 'text-orange-600' };
  return { status: 'active', color: 'text-green-600' };
};
