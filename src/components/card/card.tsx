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
};

type Card = CardData & {
  onOpenCard: () => void;
};

export const Card = ({ id, name, link, onOpenCard }: Card) => {
  const [isLike, setIsLike] = useState<boolean>(false);

  const [openModalConfirm, setOpenModalConfirm] = useState<boolean>(false);

  return (
    <>
      <div className={styles.cardContainer}>
        <div className={styles.imgContainer}>
          <img
            src={link}
            alt={`Фото ${name}`}
            className={styles.imgCard}
            onClick={onOpenCard}
          />
          <ButtonDeleteCard onDelete={() => setOpenModalConfirm(true)} />
        </div>
        <div className={styles.footerCard}>
          <p className={styles.cardDescription}>{name}</p>
          <ButtonLike isLike={isLike} onClick={() => setIsLike((v) => !v)} />
        </div>
      </div>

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
