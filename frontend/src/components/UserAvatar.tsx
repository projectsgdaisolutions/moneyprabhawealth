import React, { useState } from 'react';

export const TESTIMONIAL_AVATARS: Record<string, string> = {
  t1: '/avatars/t1.jpg',
  t2: '/avatars/t2.jpg',
  t3: '/avatars/t3.jpg',
  t4: '/avatars/t4.jpg',
  t5: '/avatars/t5.jpg',
  t6: '/avatars/t6.jpg',
  t7: '/avatars/t7.jpg',
  t8: '/avatars/t8.jpg',
  t9: '/avatars/t9.jpg',
  t10: '/avatars/t10.jpg',
  t11: '/avatars/t11.jpg',
  t12: '/avatars/t12.jpg',
  t13: '/avatars/t13.jpg',
  t14: '/avatars/t14.jpg',
  t15: '/avatars/t15.jpg',
  t16: '/avatars/t16.jpg',
  t17: '/avatars/t17.jpg',
  t18: '/avatars/t18.jpg',
  t19: '/avatars/t19.jpg',
  t20: '/avatars/t20.jpg',
};

interface UserAvatarProps {
  id?: string;
  name: string;
  initials: string;
  sizeClass?: string;
  className?: string;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  id,
  name,
  initials,
  sizeClass = 'w-10 h-10',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const src = id ? TESTIMONIAL_AVATARS[id] : undefined;

  if (!src || imgError) {
    return (
      <div
        className={`${sizeClass} rounded-full bg-[#0A2240] text-white font-bold text-xs flex items-center justify-center shrink-0 ${className}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setImgError(true)}
      className={`${sizeClass} rounded-full object-cover border border-[#E2E8F0] shrink-0 bg-[#F8FAFC] ${className}`}
    />
  );
};
