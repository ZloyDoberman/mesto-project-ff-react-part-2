import { useState } from "react";
import styles from "./input-form.module.css";

type InputFormProps = {
  type: string;
  placeholder: string;
  value?: string;
  onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void;
  id?: string;
  name?: string;
  errorMsg: string | null;
};

export const InputForm = ({
  type,
  placeholder,
  value,
  onChange,
  id,
  name,
  errorMsg,
}: InputFormProps) => {
  const [touched, setTouched] = useState<boolean>(false);
  const [shownMsg, setShownMsg] = useState<string | null>(null); // Запоминаю прошлую ошибку

  if (errorMsg && errorMsg !== shownMsg) {
    // Для плавной анимации ухода ошибки
    setShownMsg(errorMsg);
  }

  const isVisible = touched && Boolean(errorMsg);
  return (
    <div className={styles.inputContainer}>
      <input
        type={type}
        placeholder={placeholder}
        className={styles.input}
        value={value}
        onChange={onChange}
        id={id}
        name={name}
        onInput={() => setTouched(true)}
      />
      <div className={styles.errorContainer}>
        <span
          className={`${styles.inputError} ${isVisible ? styles.errorActive : ""}`}
          role="alert"
        >
          {shownMsg}
        </span>
      </div>
    </div>
  );
};
