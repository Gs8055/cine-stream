import { useEffect, useRef } from "react";

function useInfiniteScroll(callback) {
  const observerRef = useRef();

  const lastElementRef = useRef();

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        callback();
      }
    });

    const currentElement = lastElementRef.current;

    if (currentElement) {
      observerRef.current.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observerRef.current.unobserve(currentElement);
      }
    };
  }, [callback]);

  return lastElementRef;
}

export default useInfiniteScroll;