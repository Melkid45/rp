import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthForm } from '../hooks/useAuthForm';
import { registerSchema } from '../utils/validation';
import { sendEvent } from '../utils/eventSender';
import AuthLayout from '../layout/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { UserRound, AtSign, KeyRound, SquarePercent, TriangleAlert } from 'lucide-react';
const RegisterPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    watch,
    isLoading,
    serverError,
    onSubmit,
  } = useAuthForm(registerSchema);

  const [isChecked, setIsChecked] = useState(false);
  const [GlobalError, setGlobalError] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const passwordValue = watch('password', '');
  const confirmPasswordValue = watch('confirmPassword', '');

  const handleRegister = async (data) => {
    const eventData = {
      Login: data.username,
      Email: data.email,
      Password: data.password,
      Referral: referralCode || ''
    };

    try {
      await sendEvent('client:authentication::signup', eventData, (success, response) => {
        if (success && response?.success) {
          localStorage.setItem('auth_token', 'fake_token');
          alert('Регистрация успешна! Теперь вы можете войти.');
          navigate('/login');
        } else {
          setGlobalError(response?.message || 'Ошибка регистрации');
        }
      });
    } catch (error) {
      console.error('Ошибка при регистрации:', error);
      setGlobalError(error.message || 'Произошла ошибка');
    }
  };


  return (
    <AuthLayout
      title="Регистрация нового аккаунта"
      subtitle="Укажите данные для создания аккаунта на RPClub."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();

          if (!isChecked) {
            setGlobalError('Вы должны согласиться с правилами');
            return;
          }

          setGlobalError('');

          handleSubmit(handleRegister)();
        }}
        className="space-y-4">
        <Input
          label="Логин"
          icon={<UserRound size={16} color='#FFFFFF82' />}
          placeholder="Придумайте логин"
          error={errors.username?.message}
          {...register('username')}
        />

        <Input
          label="Email"
          type="email"
          icon={<AtSign size={16} color='#FFFFFF82' />}
          placeholder="Введите ваш email"
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Пароль"
          type="password"
          icon={<KeyRound size={16} color='#FFFFFF82' />}
          placeholder="Придумайте пароль"
          error={errors.password?.message}
          {...register('password')}
          onChange={(e) => {
            register('password').onChange(e);
            trigger('password');
          }}
        />

        <Input
          label="Подтвердите пароль"
          type="password"
          icon={<KeyRound size={16} color='#FFFFFF82' />}
          placeholder="Повторите пароль"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
          onChange={(e) => {
            register('confirmPassword').onChange(e);
            trigger('confirmPassword');
          }}
        />

        <Input
          label="Реферальный код (если есть)"
          icon={<SquarePercent size={16} color='#FFFFFF82' />}
          placeholder="Промокод ( если есть )"
          value={referralCode}
          onChange={(e) => setReferralCode(e.target.value)}
        />

        <div className={`checkbox-wrap ${isChecked ? 'checked' : ''}`}>
          <input
            type="checkbox"
            checked={isChecked}
            onChange={(e) => {
              setIsChecked(e.target.checked);
              setGlobalError('');
            }}
          />
          <span className="active-span">
            <div className="active-elenment"></div>
          </span>
          <p className="text-gray-300 text-sm">
            При регистрации я соглашаюсь с{' '}
            <Link to="/rules" className="auth-link">
              правилами сервера
            </Link>{' '}
            и{' '}
            <Link to="/privacy" className="auth-link">
              общей политикой проекта
            </Link>
          </p>
        </div>

        {GlobalError && (
          <div className='global-error'>
            <TriangleAlert size={16} color='#F78529' />
            <p>{GlobalError}</p>
            <TriangleAlert size={16} color='#F78529' />
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={isLoading}
        >
          <span>Создать аккаунт</span>
        </Button>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;
