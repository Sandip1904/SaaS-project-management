import { cn } from '../../utils/cn';

const Card = ({ children, className, hover = false }) => (
  <div
    className={cn(
      'bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm transition-all',
      hover && 'hover:shadow-md hover:-translate-y-0.5',
      className
    )}
  >
    {children}
  </div>
);

export default Card;