import { useNavigate } from 'react-router';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';

const validationShema = yup.object().shape({
  email: yup
    .string()
    .email('Неверный формат электронной почты')
    .required('Обязательное поле'),
  password: yup
    .string()
    .required('Обязательное поле')
    .min(4, 'Минимальная длина пароля 4 символа')
    .max(20, 'Максимальная длина пароля 20 символов')
    .matches(
      /^[a-zA-Z\d&]+$/,
      'Пароль может содержать только букввы латинского алфавита, цифры и символ &',
    ),
});

export const Login = () => {
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: '', password: '' },
    resolver: yupResolver(validationShema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3002/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      });
      const result = await response.json();

      if (result.error) {
        throw new Error('Ошибка получения данных');
      }
      navigate('/appeals');
    } catch (error) {
      console.error('Ошибка при отправке формы', error);
      alert('Произошла ошибка при подключении к серверу');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" flex flex-col w-full w-max-[400px] items-center">
      <h1 className="text-2xl font-semibold py-8">Login</h1>
      <div className="border border-gray-500">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col p-8 gap-3"
        >
          <label>
            <input
              type="email"
              className="w-max-[250px] border border-gray-500 py-1 px-2"
              {...register('email')}
            />
            {errors.email && (
              <span className="text-sm text-red-500">
                {errors.email.message}
              </span>
            )}
          </label>
          <label>
            <input
              type="password"
              className="w-max-[250px] border border-gray-500 py-1 px-2"
              {...register('password')}
            />
            {errors.password && (
              <span className="text-sm text-red-500">
                {errors.password.message}
              </span>
            )}
          </label>
          <button
            type="submit"
            className="border border-gray-500 py-1 mx-10 bg-gray-300"
          >
            Войти
          </button>
        </form>
      </div>
    </div>
  );
};
