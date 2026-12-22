import { useState } from "react";
import { useUserInfo } from "../../store/store";
import { maxLength, required, validate } from "../../validate/validate";
import { ButtonForm } from "../button-form/button-form";
import { InputForm } from "../input-form/input-form";

type FormEditProfileProps = {
  name: string;
  description: string;
  closeFormSubmit: () => void;
};

export const FormEditProfile = ({
  name,
  description,
  closeFormSubmit,
}: FormEditProfileProps) => {
  const [draftName, setDraftName] = useState<string>(name);
  const [draftDescription, setDraftDescription] = useState<string>(description);
  const editUserInfo = useUserInfo((state) => state.editUserInfo);

  const nameError = validate(draftName, [required, maxLength(20)]);
  const descriptionError = validate(draftDescription, [
    required,
    maxLength(20),
  ]);

  const handleClickForm = (evt: React.SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    editUserInfo(draftName, draftDescription);
    closeFormSubmit();
  };

  const buttonDisabled = Boolean(nameError || descriptionError);

  return (
    <form className="form" onSubmit={handleClickForm}>
      <h2 className="titleForm">Редактировать профиль</h2>
      <div className="inputContainerForm">
        <InputForm
          type="text"
          placeholder="Имя"
          value={draftName}
          onChange={(e) => setDraftName(e.target.value)}
          id="profile-name"
          name="profile-name"
          errorMsg={nameError}
        />
        <InputForm
          type="text"
          placeholder="Занятие"
          value={draftDescription}
          onChange={(e) => setDraftDescription(e.target.value)}
          id="profile-description"
          name="profile-description"
          errorMsg={descriptionError}
        />
      </div>
      <ButtonForm title="Сохранить" disabled={buttonDisabled} />
    </form>
  );
};
