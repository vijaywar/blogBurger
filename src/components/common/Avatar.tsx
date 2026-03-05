import { getInitials } from '../../utils/text.utils';

interface AvatarProps {
  name: string | null;
  email: string;
  photoURL?: string | null;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: 'w-7 h-7 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-12 h-12 text-base',
};

export const Avatar = ({ name, email, photoURL, size = 'md' }: AvatarProps) => {
  if (photoURL) {
    return (
      <img
        src={photoURL}
        alt={name ?? email}
        className={`${sizeMap[size]} rounded-full object-cover ring-2 ring-border-default`}
      />
    );
  }

  return (
    <div
      className={`${sizeMap[size]} rounded-full bg-accent-600 flex items-center justify-center font-semibold text-white ring-2 ring-accent-500/30`}
    >
      {getInitials(name, email)}
    </div>
  );
};
