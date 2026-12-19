import { create } from "zustand";
import defaultImg from "../../src/assets/image.webp?no-inline";
import type { CardData } from "../components/card/card";
import { initialCards } from "../mock/mockCard";

type TCardStore = {
  cards: CardData[];
  removeCard: (id: CardData["id"]) => void;
  addCard: (card: CardData) => void;
  toggleLike: (id: CardData["id"]) => void;
};

type TUserInfo = {
  nameUser: string;
  descriptionUser: string;
  avatar: string;
  editUserInfo: (name: string, description: string) => void;
};

export const useCardStore = create<TCardStore>((set) => ({
  cards: initialCards,
  removeCard: (id) =>
    set((state) => ({
      cards: state.cards.filter((item) => item.id !== id),
    })),
  addCard: (card) =>
    set((state) => ({
      cards: [card, ...state.cards],
    })),
  toggleLike: (id) =>
    set((state) => ({
      cards: state.cards.map((card) => {
        return card.id === id ? { ...card, isLiked: !card.isLiked } : card;
      }),
    })),
}));

export const useUserInfo = create<TUserInfo>((set) => ({
  nameUser: "Жак-Ив Кусто",
  descriptionUser: "Исследователь океана",
  avatar: defaultImg,
  editUserInfo: (name, description) =>
    set(() => ({ nameUser: name, descriptionUser: description })),
}));
