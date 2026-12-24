import { useEffect, useState, type RefObject } from 'react';

export const useInView = (ref: RefObject<Element>, rootMargin = '0px') => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return undefined;
    const observer = new IntersectionObserver(
      (entries) => setIsInView(Boolean(entries.at(-1)?.isIntersecting)),
      { rootMargin },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return isInView;
};
