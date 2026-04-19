type ToastProps = {
  message: string;
  onClose: () => void;
};

export function Toast({ message, onClose }: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div className="toast-message" role="status" aria-live="polite">
      <span>{message}</span>
      <button onClick={onClose} aria-label="Đóng thông báo">
        Đóng
      </button>
    </div>
  );
}
