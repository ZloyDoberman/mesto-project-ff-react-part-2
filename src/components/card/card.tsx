import { useState } from "react";
import { useCardStore } from "../../store/store";
import { ButtonDeleteCard } from "../button-deleteCard/button-deleteCard";
import { ButtonLike } from "../button-like/button-like";
import styles from "./card.module.css";

export type CardData = {
  id: string;
  name: string;
  link: string;
};

type Card = CardData & {
  onOpenCard: () => void;
};

export const Card = ({ id, name, link, onOpenCard }: Card) => {
  const deleteCard = useCardStore((state) => state.removeCard);
  const [isLike, setIsLike] = useState<boolean>(false);

  return (
    <div className={styles.cardContainer}>
      <div className={styles.imgContainer}>
        <img
          src={link}
          alt={`Фото ${name}`}
          className={styles.imgCard}
          onClick={onOpenCard}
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
