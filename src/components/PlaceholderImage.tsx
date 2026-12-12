'use client';

interface PlaceholderImageProps {
  width?: number | string;
  height?: number | string;
  className?: string;
  alt?: string;
}

export default function PlaceholderImage({
  width = '100%',
  height = '300px',
  className = '',
  alt = 'Placeholder image',
}: PlaceholderImageProps) {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#e0e0e0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '8px',
        color: '#999',
        fontSize: '14px',
        fontWeight: 500,
      }}
      className={className}
      role="img"
      aria-label={alt}
    >
      {alt}
    </div>
  );
}
