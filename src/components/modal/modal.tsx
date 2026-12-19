import { useEffect, useRef, type ReactNode } from "react";
import { ButtonCloseModal } from "../button-close-modal/button-close-modal";
import styles from "./modal.module.css";

type ModalProps = {
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
  formImg?: boolean;
};

export const Modal = ({ children, isOpen, onClose, formImg }: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (evt: React.MouseEvent<HTMLDialogElement>) => {
    if (evt.target === evt.currentTarget) {
      onClose();
    }
  };

  return (
    <dialog
      role="dialog"
      className={`${styles.modal} ${formImg ? styles.formImg : ""}`}
      ref={dialogRef}
      onClick={handleBackdropClick}
      onCancel={(evt) => {
        evt.preventDefault();
        onClose();
      }}
    >
      <div className={styles.buttonContainer}>
        <ButtonCloseModal onClick={onClose} />
      </div>
      <div className={styles.content}>{children}</div>
    </dialog>
  );
};
