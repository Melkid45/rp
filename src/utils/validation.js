import * as yup from 'yup';

export const loginSchema = yup.object().shape({
  username: yup.string()
    .min(3, 'Логин должен быть не менее 3 символов')
    .max(20, 'Логин должен быть не более 20 символов')
    .required('Логин обязателен'),
  password: yup.string()
    .required('Пароль обязателен'),
});

export const registerSchema = yup.object().shape({
  username: yup.string()
    .min(3, 'Логин должен быть не менее 3 символов')
    .max(20, 'Логин должен быть не более 20 символов')
    .matches(/^[a-zA-Z0-9_]+$/, 'Только буквы, цифры и подчеркивания')
    .required('Логин обязателен'),
  email: yup.string()
    .email('Введите корректный email')
    .required('Email обязателен'),
  password: yup.string()
    .min(6, 'Пароль должен быть не менее 6 символов')
    .matches(/[A-Z]/, 'Должна быть хотя бы одна заглавная буква')
    .matches(/[0-9]/, 'Должна быть хотя бы одна цифра')
    .required('Пароль обязателен'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password'), null], 'Пароли должны совпадать')
    .required('Подтвердите пароль'),
});

export const forgotUsernameSchema = yup.object().shape({
  username: yup.string()
    .min(3, 'Логин должен быть не менее 3 символов')
    .max(20, 'Логин должен быть не более 20 символов')
    .matches(/^[a-zA-Z0-9_]+$/, 'Только буквы, цифры и подчеркивания')
    .required('Логин обязателен')
});

export const forgotCodeSchema = yup.object().shape({
  code: yup.string()
    .length(6, 'Код должен содержать 6 цифр')
    .matches(/^[0-9]+$/, 'Код должен содержать только цифры')
    .required('Код обязателен')
});

export const forgotPasswordSchema = yup.object().shape({
  newPassword: yup.string()
    .min(6, 'Пароль должен быть не менее 6 символов')
    .matches(/[A-Z]/, 'Должна быть хотя бы одна заглавная буква')
    .matches(/[0-9]/, 'Должна быть хотя бы одна цифра')
    .required('Пароль обязателен'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('newPassword'), null], 'Пароли должны совпадать')
    .required('Подтвердите пароль')
});