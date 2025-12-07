import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

export const useAuthForm = (schema, defaultValues = {}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState,
    reset,
    trigger,
    watch,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues,
  });

  const onSubmit = async (data, callback) => {
    setIsLoading(true);
    setServerError('');
    try {
      if (callback) await callback(data);
      return { success: true, data };
    } catch (error) {
      setServerError(error.message || 'Произошла ошибка');
      return { success: false, error };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    register,
    handleSubmit,
    formState,
    trigger,
    watch,
    isLoading,
    serverError,
    onSubmit,
    reset,
  };
};
