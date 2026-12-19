import { useState } from "react";
import { useCardStore } from "../../store/store";
import { ButtonForm } from "../button-form/button-form";
import { InputForm } from "../input-form/input-form";

type FormAddCardProps = {
  closeFormSubmit: () => void;
};

export const FormAddCard = ({ closeFormSubmit }: FormAddCardProps) => {
  const [draftName, setDraftName] = useState<string>("");
  const [draftUrl, setDraftUrl] = useState<string>("");
  const addCard = useCardStore((state) => state.addCard);

  const disabledButton = draftName.length === 0 || draftUrl.length === 0;

  const handleSubmit = (evt: React.SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    addCard({
      id: crypto.randomUUID(),
      name: draftName,
      link: draftUrl,
      isLiked: false,
    });
    closeFormSubmit();
  };
  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2 className="titleForm">Новое место</h2>
      <div className="inputContainerForm">
        <InputForm
          type="text"
          placeholder="Название"
          id="add-card-name"
          name="add-card-name"
          value={draftName}
          onChange={(e) => setDraftName(e.target.value)}
        />
        <InputForm
          type="url"
          placeholder="Ссылка на картинку"
          id="add-card-url"
          name="add-card-url"
          value={draftUrl}
          onChange={(e) => setDraftUrl(e.target.value)}
        />
      </div>
      <ButtonForm title="Создать" disabled={disabledButton} />
    </form>
  );
};
