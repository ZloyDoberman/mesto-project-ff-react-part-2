import { useState } from "react";
import { ButtonDeleteCard } from "../button-deleteCard/button-deleteCard";
import { ButtonLike } from "../button-like/button-like";
import { ConfirmDelete } from "../confirm-delete/confirm-delete";
import { Modal } from "../modal/modal";
import styles from "./card.module.css";

export type CardData = {
  id: string;
  name: string;
  link: string;
  isLiked: boolean;
};

type Card = CardData & {
  onOpenCard: () => void;
};

export const Card = ({ id, name, link, onOpenCard, isLiked }: Card) => {
  const [isLike, setIsLike] = useState<boolean>(false);

  const [openModalConfirm, setOpenModalConfirm] = useState<boolean>(false);

  return (
    <>
      <article className={styles.cardContainer}>
        <div className={styles.imgContainer}>
          <button
            type="button"
            className={styles.imgButton}
            onClick={onOpenCard}
            aria-label={`Открыть карточку "${name}"`}
          >
            <img
              src={link}
              alt={`Фото ${name}`}
              className={styles.imgCard}
              onClick={onOpenCard}
            />
          </button>
          <ButtonDeleteCard onDelete={() => setOpenModalConfirm(true)} />
        </div>
        <div className={styles.footerCard}>
          <p className={styles.cardDescription}>{name}</p>
          <ButtonLike isLike={isLike} onClick={() => setIsLike((v) => !v)} />
        </div>
      </article>

      <Modal
        isOpen={openModalConfirm}
        onClose={() => setOpenModalConfirm(false)}
      >
        <ConfirmDelete
          closeFormSubmit={() => setOpenModalConfirm(false)}
          idCard={id}
        />
      </Modal>
    </>
  );
};
