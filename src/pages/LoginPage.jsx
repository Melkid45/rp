import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthForm } from '../hooks/useAuthForm';
import { loginSchema } from '../utils/validation';
import { sendAuthEvent, initRageMPListeners } from '../utils/eventSender';
import AuthLayout from '../layout/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { UserRound, AtSign, KeyRound, SquarePercent } from 'lucide-react';
const LoginPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    setLoading,
    clearErrors,
    onSubmit,
    serverError,
  } = useAuthForm(loginSchema);

  const [isChecked, setIsChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    initRageMPListeners();

    const token = localStorage.getItem('auth_token');
    if (token) {
      // navigate('/dashboard');
    }
  }, [navigate]);

  const handleLogin = async (data) => {

    const eventData = {
      Login: data.username,
      Password: data.password
    };

    console.log('Отправка данных для входа:', eventData);

    try {
      sendAuthEvent.signin(eventData, (success, response) => {
        setIsLoading(false);
        if (success) {
          console.log('Авторизация успешна:', response);
          if (response.token) localStorage.setItem('auth_token', response.token);
          if (typeof mp !== 'undefined') {
            mp.trigger('closeAuthBrowser');
          } else {
            navigate('/dashboard');
          }
        } else {
          setError(response?.message || 'Ошибка авторизации');
        }
      });


    } catch (error) {
      console.error('Ошибка при отправке:', error);
      setIsLoading(false);
      setError('Ошибка подключения к серверу');
    }
  };

  return (
    <AuthLayout
      title="Авторизация Вашего аккаунта"
      subtitle="Введите данные, чтобы войти на RPClub."
    >
      <form onSubmit={handleSubmit(handleLogin)} className="space-y-6">
        {serverError && (
          <div className="bg-gta-red/20 border border-gta-red text-white p-3 rounded-lg">
            {serverError}
          </div>
        )}
        <Input
          label="Логин"
          icon={<UserRound size={16} color='#FFFFFF82' />}
          placeholder="Введите ваш логин"
          error={errors.username?.message}
          {...register('username')}
          autoFocus
        />

        <Input
          label="Пароль"
          type="password"
          icon={<KeyRound size={16} color='#FFFFFF82' />}
          placeholder="Введите ваш пароль"
          error={errors.password?.message}
          {...register('password')}
        />

        <div className={`checkbox-wrap ${isChecked ? 'checked' : ''}`}>
          <input
            checked={isChecked}
            onChange={(e) => setIsChecked(e.target.checked)}
            type="checkbox"
          />
          <span className='active-span'>
            <div className="active-elenment"></div>
          </span>
          <p className="">Запомнить меня и входить автоматически</p>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={isLoading}
        >
          <div className="ellipse"></div>
          <span>Авторизоваться</span>
        </Button>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;