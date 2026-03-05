interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };

export const LoadingSpinner = ({
  size = 'md',
  className = '',
}: LoadingSpinnerProps) => (
  <div
    className={`${sizeMap[size]} border-2 border-border-default border-t-accent-500 rounded-full animate-spin ${className}`}
    role="status"
    aria-label="Loading"
  />
);

export const FullPageLoader = () => (
  <div className="min-h-screen bg-bg-primary flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <LoadingSpinner size="lg" />
      <p className="text-text-muted text-sm">Loading...</p>
    </div>
  </div>
);
