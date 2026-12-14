import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  eager?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'SCRAP ROOT Facility & Fleet',
  fallbackSubtitle = 'Organised Vehicle Recycling — Delhi NCR',
  eager = false,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#0B5D3B]/10 border border-[#0B5D3B]/20 text-[#0B5D3B] p-6 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle}
      >
        <ShieldCheck className="w-10 h-10 mb-2 text-[#0B5D3B]" />
        <p className="font-heading font-semibold text-sm text-[#1C1F23]">{fallbackTitle}</p>
        <p className="text-xs text-neutral-600 mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
