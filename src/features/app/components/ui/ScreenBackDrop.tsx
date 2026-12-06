type ScreenBackDropProps = {
  children: React.ReactNode;
  onClose?: () => void;
};

export default function ScreenBackDrop({
  children,
  onClose,
}: ScreenBackDropProps) {
  return (
    <div className="fixed inset-0 z-100 bg-black/20" onClick={onClose}>
      <div onClick={(event) => event.stopPropagation()}>{children}</div>
    </div>
  );
}
