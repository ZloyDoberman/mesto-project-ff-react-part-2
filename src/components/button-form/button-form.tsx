import styles from "./button-form.module.css";

type ButtonFormProps = {
  title: string;
  disabled?: boolean;
  type?: "submit" | "button";
  onClick?: () => void;
};

export const ButtonForm = ({
  title,
  disabled = false,
  type = "submit",
  onClick,
}: ButtonFormProps) => {
  return (
    <button
      className={styles.buttonForm}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {title}
    </button>
  );
};
