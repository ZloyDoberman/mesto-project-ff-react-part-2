import like from "../../assets/heart.svg?no-inline";
import styles from "./button-like.module.css";

type TButtonLike = {
  isLike: boolean;
  onClick: () => void;
};

export const ButtonLike = ({ isLike, onClick }: TButtonLike) => {
  return (
    <button className={styles.cardLike} onClick={onClick}>
      <svg
        aria-hidden="true"
        className={`${styles.likeSvg} ${isLike ? styles.like : ""}`}
        viewBox="0 0 22 19"
      >
        <use href={`${like}#like`} className={styles.outline} />
        <use href={`${like}#like-filled`} className={styles.filled} />
      </svg>
    </button>
  );
};
