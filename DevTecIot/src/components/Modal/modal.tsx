import "./css-modal.css";

interface ModalProps {
  children: React.ReactNode;
  isOpen: boolean;
}

export default function Modal({ children, isOpen }: ModalProps) {
  return (
    <div className={`modal ${isOpen ? "open" : ""}`}>
      <div className="modal-content">
        {children}
      </div>
    </div>
  );
}