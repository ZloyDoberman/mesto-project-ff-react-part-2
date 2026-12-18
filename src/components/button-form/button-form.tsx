import styles from "./button-form.module.css";

type ButtonFormProps = {
  title: string;
  disabled?: boolean;
};

export const ButtonForm = ({ title, disabled = false }: ButtonFormProps) => {
  return (
    <button className={styles.buttonForm} type="submit" disabled={disabled}>
      {title}
    </button>
  );
};
