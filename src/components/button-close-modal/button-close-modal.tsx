import closeIcon from "../../assets/close-icon.svg?no-inline";
import styles from "./button-close-modal.module.css";

type ButtonCloseModalProp = {
  onClick: () => void;
};

export const ButtonCloseModal = ({ onClick }: ButtonCloseModalProp) => {
  return (
    <button type="button" className={styles.closeButton} onClick={onClick}>
      <svg aria-hidden="true" className={styles.closeIcon} viewBox="0 0 32 32">
        <use href={`${closeIcon}#closeIcon`} />
      </svg>
      <span className="visually-hidden">Закрыть модальное окно</span>
    </button>
  );
};
