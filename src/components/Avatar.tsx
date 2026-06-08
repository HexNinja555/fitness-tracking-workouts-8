import React from 'react';

type Props = {
  url?: string | null;
  name?: string | null;
  size?: number;
  className?: string;
};

export const Avatar: React.FC<Props> = ({ url, name, size = 40, className = '' }) => {
  const initial = (name || 'A').trim()[0]?.toUpperCase() || 'A';
  const style = { width: size, height: size, fontSize: size * 0.42 };
  if (url) {
    return (
      <img
        src={url}
        alt={name || 'avatar'}
        style={style}
        className={`rounded-full object-cover ring-2 ring-white shadow-sm ${className}`}
      />
    );
  }
  return (
    <div
      style={style}
      className={`rounded-full bg-gradient-to-br from-rose-500 to-teal-500 flex items-center justify-center text-white font-extrabold ${className}`}
    >
      {initial}
    </div>
  );
};
