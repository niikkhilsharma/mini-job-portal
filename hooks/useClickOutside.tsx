import { useEffect, type RefObject } from "react";

export default function useClickOutside(
  elementRef: RefObject<HTMLElement | null>,
  handleClick: () => void,
) {
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) {
        return;
      }

      if (elementRef.current && !elementRef.current.contains(event.target)) {
        handleClick();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [elementRef, handleClick]);
}
