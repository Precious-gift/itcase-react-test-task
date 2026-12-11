import { useLayoutEffect, useRef } from "react";

export function StatusMessage({
  children,
  error = false,
  onRetry,
  retrying = false,
}) {
  const buttonRef = useRef(null);

  useLayoutEffect(() => {
    const button = buttonRef.current;
    return () => {
      if (button && document.activeElement === button) {
        button.closest("main")?.querySelector("h1")?.focus();
      }
    };
  }, []);

  return (
    <div className="status-panel">
      <p role={error ? "alert" : "status"}>{children}</p>
      {onRetry && (
        <button
          ref={buttonRef}
          type="button"
          aria-disabled={retrying}
          onClick={() => {
            if (!retrying) onRetry();
          }}
        >
          Повторить
        </button>
      )}
    </div>
  );
}
