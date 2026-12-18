import { useState } from "react";
import defaultImage from "../../assets/image.webp";
import { useUserInfo } from "../../store/store";
import { ButtonAddCard } from "../button-addCard/button-addCard";
import { ButtonEdit } from "../button-edit/button-edit";
import { FormAddCard } from "../form-add-card/form-add-card";
import { FormEditProfile } from "../form-edit-profile/form-edit-profile";
import { Modal } from "../modal/modal";
import styles from "./profile.module.css";

export const Profile = () => {
  const name = useUserInfo((state) => state.nameUser);
  const description = useUserInfo((state) => state.descriptionUser);
  const [urlImage, setUrlImg] = useState<string>(defaultImage);

  const [isModalOpenAddCard, setIsModalAddCard] = useState<boolean>(false);
  const [addCardFormKey, setAddCardFormKey] = useState<number>(0);

  const [isModalOpenProfile, setIsModalProfile] = useState<boolean>(false);
  const [profileFormKey, setProfileFormKey] = useState<number>(0);

  const openProfileModal = () => {
    setProfileFormKey((k) => k + 1); // новый key → форма перемонтируется, для того что бы модалка каждый раз открывала только то что сохранено
    setIsModalProfile(true);
  };

  const closeProfileModal = () => {
    setIsModalProfile(false); // key НЕ меняем — форма остаётся смонтированной
  };

  const openAddCardModal = () => {
    setAddCardFormKey((k) => k + 1);
    setIsModalAddCard(true);
  };

  const closeAddCardModal = () => {
    setIsModalAddCard(false);
  };

  return (
    <section className={styles.profileContainer}>
      <div className={styles.bioInfo}>
        <img
          src={urlImage}
          alt="Фото пользователя"
          className={styles.profileImg}
        />
        <div className={styles.profileInfo}>
          <div className={styles.profileTitle}>
            <h1 className={styles.profileName}>{name}</h1>
            <div className={styles.buttonContainer}>
              <ButtonEdit onClick={openProfileModal} />
            </div>
          </div>
          <p className={styles.profileDescription}>{description}</p>
        </div>
      </div>
      <ButtonAddCard onClick={openAddCardModal} />

      <Modal isOpen={isModalOpenAddCard} onClose={closeAddCardModal}>
        <FormAddCard key={addCardFormKey} closeFormSubmit={closeAddCardModal} />
      </Modal>

      <Modal isOpen={isModalOpenProfile} onClose={closeProfileModal}>
        <FormEditProfile
          key={profileFormKey}
          name={name}
          description={description}
          closeFormSubmit={closeProfileModal}
        />
      </Modal>
    </section>
  );
};
