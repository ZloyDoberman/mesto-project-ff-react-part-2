import trash from "../../assets/trash.svg?no-inline";
import styles from "./button-delete-card.module.css";

type TButtonDeleteCard = {
  onDelete: () => void;
};

export const ButtonDeleteCard = ({ onDelete }: TButtonDeleteCard) => {
  return (
    <button className={styles.buttonDelete} onClick={onDelete}>
      <svg aria-hidden="true" className={styles.trashSvg} viewBox="0 0 18 19">
        <use href={`${trash}#trash`} />
      </svg>
    </button>
  );
};
