import { useEffect, useState } from 'react';

/**
 * Returns the real profile photo if it exists (HTTP 200),
 * otherwise falls back to the marked placeholder SVG.
 */
export default function useProfileImage(realPath, placeholderPath) {
  const [src, setSrc] = useState(placeholderPath);
  const [isPlaceholder, setIsPlaceholder] = useState(true);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setSrc(realPath);
      setIsPlaceholder(false);
    };
    img.onerror = () => setSrc(placeholderPath);
    img.src = realPath;
  }, [realPath, placeholderPath]);

  return { src, isPlaceholder };
}
