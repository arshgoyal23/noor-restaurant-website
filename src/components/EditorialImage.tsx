import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  caption?: string;
  darkSurface?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  caption,
  darkSurface = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure
      className={`relative overflow-hidden ${
        darkSurface ? 'bg-[#293D30]' : 'bg-[#EAE0DA]'
      } ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`flex h-full w-full flex-col items-center justify-center p-8 text-center ${
            darkSurface
              ? 'bg-[#293D30] text-[#F8F3EC]'
              : 'bg-[#EAE0DA] text-[#332E2B]'
          }`}
        >
          <Utensils className="mb-3 h-5 w-5 text-[#C17A60]" aria-hidden="true" />
          <p className="font-editorial text-lg">{caption || alt}</p>
        </div>
      )}
    </figure>
  );
}
