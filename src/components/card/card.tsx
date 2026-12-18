import { useState } from "react";
import { useCardStore } from "../../store/store";
import { ButtonDeleteCard } from "../button-deleteCard/button-deleteCard";
import { ButtonLike } from "../button-like/button-like";
import styles from "./card.module.css";

export type TCard = {
  id: string;
  name: string;
  link: string;
  onClick?: () => void;
};

export const Card = ({ id, name, link, onClick }: TCard) => {
  const deleteCard = useCardStore((state) => state.removeCard);
  const [isLike, setIsLike] = useState<boolean>(false);

  return (
    <div className={styles.cardContainer}>
      <div className={styles.imgContainer}>
        <img
          src={link}
          alt={`Фото ${name}`}
          className={styles.imgCard}
          onClick={onClick}
        />
        <ButtonDeleteCard onDelete={() => deleteCard(id)} />
      </div>
      <div className={styles.footerCard}>
        <p className={styles.cardDescription}>{name}</p>
        <ButtonLike isLike={isLike} onClick={() => setIsLike((v) => !v)} />
      </div>
    </div>
  );
};
