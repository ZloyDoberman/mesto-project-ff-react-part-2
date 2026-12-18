import styles from "./input-form.module.css";

type InputFormProps = {
  type: string;
  placeholder: string;
  value?: string;
  onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void;
  id?: string;
  name?: string;
};

export const InputForm = ({
  type,
  placeholder,
  value,
  onChange,
  id,
  name,
}: InputFormProps) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={styles.input}
      value={value}
      onChange={onChange}
      id={id}
      name={name}
    />
  );
};
