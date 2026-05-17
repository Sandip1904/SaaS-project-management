import { cn } from '../../utils/cn';

const Avatar = ({ src, alt = 'User', size = 'md', name }) => {
  const sizeClasses = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-sm', lg: 'w-12 h-12 text-base' };
  const initials = name?.split(' ').map(w => w[0]).join('').toUpperCase() || '?';

  if (src) {
    return <img src={src} alt={alt} className={cn('rounded-full object-cover', sizeClasses[size])} />;
  }
  return (
    <div className={cn('rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center font-medium text-primary-600', sizeClasses[size])}>
      {initials}
    </div>
  );
};

export default Avatar;