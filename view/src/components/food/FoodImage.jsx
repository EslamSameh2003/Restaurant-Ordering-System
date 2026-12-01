import { useState } from 'react'

const fallbackImage = 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=85'

export default function FoodImage({ src, alt, className, loading }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const isPlaceholder = typeof src === 'string' && /^https?:\/\/example\.com\//i.test(src)

  return (
    <img
      className={className}
      src={src && failedSrc !== src && !isPlaceholder ? src : fallbackImage}
      alt={alt}
      loading={loading}
      onError={() => setFailedSrc(src)}
    />
  )
}
