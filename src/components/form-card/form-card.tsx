import styles from "./form-card.module.css";

type FormCardProps = {
  img: string;
  name: string;
};

export const FormCard = ({ img, name }: FormCardProps) => {
  return (
    <figure className={styles.container}>
      <img src={img} alt={`Фото ${name}`} className={styles.img} />
      <figcaption className={styles.title}>{name}</figcaption>
    </figure>
  );
};
