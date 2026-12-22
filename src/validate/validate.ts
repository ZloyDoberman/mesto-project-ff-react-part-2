// Задаю параметры валидации через функции и через reduce их перебираю
export type Validator = (value: string) => string | null;

export const required: Validator = (value) =>
  value.trim() === "" ? "Поле не может быть пустым" : null;

export const maxLength =
  (limit: number): Validator =>
  (value) =>
    value.length > limit ? `Не больше ${limit} символов` : null;

export const urlPattern: Validator = (value) =>
  /^https?:\/\/\S+\.\S+/i.test(value)
    ? null
    : "Ссылка должна начинаться с http:// или https://";

export const validate = (
  value: string,
  validators: Validator[],
): string | null =>
  validators.reduce<string | null>(
    (error, check) => error ?? check(value),
    null,
  );
