import { useEffect, useRef } from "react";

type KeyboardNavigationOptions = {
  onNext?: () => void;
  onPrevious?: () => void;
  onClose?: () => void;
  onEnter?: () => void;
  mode?: string;
};

type Handler = {
  id: symbol;
  callback: (event: KeyboardEvent) => void;
};

const handlers: Handler[] = [];

export default function useKeyboardNavigation({
  onNext,
  onPrevious,
  onClose,
  onEnter,
  mode = "",
}: KeyboardNavigationOptions) {
  const callbacks = useRef({
    onNext,
    onPrevious,
    onClose,
    onEnter,
    mode,
  });

  useEffect(() => {
    callbacks.current = {
      onNext,
      onPrevious,
      onClose,
      onEnter,
      mode,
    };
  }, [onNext, onPrevious, mode]);

  useEffect(() => {
    const id = Symbol("keyboard-navigation");

    function handleKeyDown(event: KeyboardEvent) {
      if (handlers[handlers.length - 1]?.id !== id) return;

      const { onNext, onPrevious, onClose, onEnter, mode } = callbacks.current;

      if (
        event.key === "ArrowRight" ||
        (mode === "projection" &&
          (event.key === "ArrowDown" || event.key === " "))
      ) {
        onNext?.();
        return;
      }

      if (
        event.key === "ArrowLeft" ||
        (mode === "projection" && event.key === "ArrowUp")
      ) {
        onPrevious?.();
        return;
      }

      if (event.key === "Enter" && onEnter) {
        onEnter();
        return;
      }

      if (event.key === "Escape" && onClose) {
        onClose();
      }
    }

    handlers.push({ id, callback: handleKeyDown });

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      const index = handlers.findIndex((handler) => handler.id === id);

      if (index !== -1) {
        handlers.splice(index, 1);
      }

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
}
