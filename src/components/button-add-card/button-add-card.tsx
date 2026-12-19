import plus from "../../assets/plus.svg?no-inline";
import styles from "./button-add-card.module.css";

type ButtonAddCardProps = {
  onClick: () => void;
};

export const ButtonAddCard = ({ onClick }: ButtonAddCardProps) => {
  return (
    <button className={styles.buttonAddCard} type="button" onClick={onClick}>
      <svg aria-hidden="true" className={styles.plusSvg} viewBox="0 0 22 22">
        <use href={`${plus}#plus`} />
      </svg>
      <span className="visually-hidden">
        Октрыть окно для добавления карточки
      </span>
    </button>
  );
};
