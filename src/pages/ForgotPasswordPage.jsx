import React, { useState } from 'react';
import { Mail, Key, CheckCircle } from 'lucide-react';
import { sendEvent } from '../utils/eventSender';
import { useAuthForm } from '../hooks/useAuthForm';
import AuthLayout from '../layout/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { UserRound, AtSign, KeyRound, SquarePercent } from 'lucide-react';

const ForgotPasswordPage = () => {
  const [step, setStep] = useState(1);
  const [login, setLogin] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleStep1 = async (e) => {
    e?.preventDefault();
    if (!login) {
      setError('Введите логин');
      return;
    }

    setIsLoading(true);
    try {
      sendEvent.recoveryLogin(login, (success, response) => {
        setIsLoading(false);
        if (success) {
          setStep(2);
          setError('');
        } else {
          setError(response?.message || 'Ошибка при отправке запроса');
        }
      });
    } catch (err) {
      setIsLoading(false);
      setError('Ошибка при отправке запроса');
    }
  };

  const handleStep2 = async (e) => {
    e?.preventDefault();
    if (!code) {
      setError('Введите код из письма');
      return;
    }

    setIsLoading(true);
    try {
      sendEvent.recoveryCode(code, (success, response) => {
        setIsLoading(false);
        if (success) {
          setStep(3);
          setError('');
        } else {
          setError(response?.message || 'Неверный код');
        }
      });
    } catch (err) {
      setIsLoading(false);
      setError('Ошибка при отправке');
    }
  };

  const handleStep3 = async (e) => {
    e?.preventDefault();
    if (!newPassword || !confirmPassword) {
      setError('Введите новый пароль и подтвердите его');
      return;
    }

    if (newPassword.length < 6) {
      setError('Пароль должен быть не менее 6 символов');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }

    setIsLoading(true);
    try {
      sendEvent.recoveryPassword(newPassword, (success, response) => {
        setIsLoading(false);
        if (success) {
          setStep(4);
          setError('');
        } else {
          setError(response?.message || 'Ошибка при смене пароля');
        }
      });
    } catch (err) {
      setIsLoading(false);
      setError('Ошибка при отправке');
    }
  };

  // Завершающий экран
  if (step === 4) {
    return (
      <AuthLayout
        title="Пароль успешно изменен!"
        subtitle="Теперь вы можете войти в аккаунт с новым паролем"
      >
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Восстановление доступа"
      subtitle="Укажите логин, чтобы восстановить доступ к аккаунту."
    >

      {/* Этап 1: Логин */}
      {step === 1 && (
        <form onSubmit={handleStep1} className="space-y-6">
          <Input
            label="Логин"
            placeholder="Введите ваш логин"
            icon={<UserRound size={16} color='#FFFFFF82' />}
            error={error}
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            disabled={isLoading}
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isLoading}
          >
            <span>Продолжить</span>
          </Button>
        </form>
      )}

      {/* Этап 2: Код */}
      {step === 2 && (
        <form onSubmit={handleStep2} className="space-y-6">
          <Input
            label="Код подтверждения"
            placeholder="Введите код из письма"
            icon={<AtSign size={16} color='#FFFFFF82' />}
            value={code}
            error={error}
            onChange={(e) => setCode(e.target.value)}
            disabled={isLoading}
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isLoading}
          >
            <span>Подтвердить код</span>
          </Button>
        </form>
      )}

      {/* Этап 3: Новый пароль */}
      {step === 3 && (
        <form onSubmit={handleStep3} className="space-y-6">
          <Input
            label="Придумайте новый пароль"
            type="password"
            placeholder="Введите новый пароль"
            icon={<KeyRound size={16} color='#FFFFFF82' />}
            value={newPassword}
            error={error}
            onChange={(e) => setNewPassword(e.target.value)}
            disabled={isLoading}
          />
          <Input
            label="Повторите новый пароль"
            type="password"
            placeholder="Повторите новый пароль"
            icon={<KeyRound size={16} color='#FFFFFF82' />}
            value={confirmPassword}
            error={error}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isLoading}
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isLoading}
          >
            <span>Изменить пароль</span>
          </Button>
        </form>
      )}
    </AuthLayout>
  );
};

export default ForgotPasswordPage;