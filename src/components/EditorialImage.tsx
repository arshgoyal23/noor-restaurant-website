import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  caption?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  caption,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#EBE4D8] ${className}`}>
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
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFE9DF] via-[#E5DDD0] to-[#D8CEBE] p-8 text-center"
        >
          <Utensils className="mb-3 h-6 w-6 text-[#B0673E]" aria-hidden="true" />
          <p className="font-editorial text-lg text-[#191715]">{caption || alt}</p>
        </div>
      )}
    </figure>
  );
}
