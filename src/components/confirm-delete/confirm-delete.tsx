import { useCardStore } from "../../store/store";
import { ButtonForm } from "../button-form/button-form";
import styles from "./confirm-delete.module.css";

type FormConfirm = {
  idCard: string;
  closeFormSubmit: () => void;
};

export const ConfirmDelete = ({ idCard, closeFormSubmit }: FormConfirm) => {
  const deleteCard = useCardStore((state) => state.removeCard);
  const handleSubmit = (evt: React.SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    deleteCard(idCard);
    closeFormSubmit();
  };
  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <p className={styles.title}>Вы уверены?</p>
      <div className={styles.buttonContainer}>
        <ButtonForm title="Удалить" />
        <ButtonForm title="Отмена" type="button" onClick={closeFormSubmit} />
      </div>
    </form>
  );
};
