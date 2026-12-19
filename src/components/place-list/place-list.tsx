import { useState } from "react";
import { useCardStore } from "../../store/store";
import { Card, type CardData } from "../card/card";
import { FormCard } from "../form-card/form-card";
import { Modal } from "../modal/modal";
import styles from "./place-list.module.css";

export const PlaceList = () => {
  const cards = useCardStore((state) => state.cards);
  const [card, setCard] = useState<CardData | null>(null);
  const [openModal, setOpenModal] = useState<boolean>(false);

  const openCard = (card: CardData) => {
    setCard(card);
    setOpenModal(true);
  };

  const closeModal = () => {
    setOpenModal(false);
  };
  return (
    <section className={styles.placeList}>
      {cards.map((item) => {
        return (
          <Card
            id={item.id}
            name={item.name}
            link={item.link}
            key={item.id}
            isLiked={item.isLiked}
            onOpenCard={() => openCard(item)}
          />
        );
      })}

      <Modal isOpen={openModal} onClose={closeModal} formImg={true}>
        {card && <FormCard name={card?.name} img={card?.link} />}
      </Modal>
    </section>
  );
};
