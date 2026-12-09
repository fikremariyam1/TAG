import React from 'react';

export default function OptimizedImage({
  src,
  webp,
  webp480,
  alt,
  width,
  height,
  sizes = '(max-width: 640px) 480px, 768px',
  priority = false,
  className = '',
  onError
}) {
  const webpSrcSet = webp480 && webp ? `${webp480} 480w, ${webp} 768w` : webp;

  return (
    <picture>
      {webpSrcSet && (
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchpriority={priority ? 'high' : undefined}
        onError={onError}
        className={className}
      />
    </picture>
  );
}
