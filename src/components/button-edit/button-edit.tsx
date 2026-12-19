import pencil from "../../assets/pencil.svg?no-inline";
import styles from "./button-edit.module.css";

type ButtonEditProps = {
  onClick: () => void;
};

export const ButtonEdit = ({ onClick }: ButtonEditProps) => {
  return (
    <button className={styles.buttonEdit} onClick={onClick}>
      <svg aria-hidden="true" className={styles.pencilSvg} viewBox="0 0 10 10">
        <use href={`${pencil}#pencil`} />
      </svg>
      <span className="visually-hidden">
        Открыть модальное окно для редактирования профиля
      </span>
    </button>
  );
};
