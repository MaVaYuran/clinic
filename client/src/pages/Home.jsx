import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';

const validationSchema = yup.object().shape({
  name: yup
    .string()
    .required('Обязательное поле')
    .min(5, 'Длина имени не может быть менее 5 символов')
    .max(70, 'Длина имени не может превышать 70 символов')
    .matches(
      /^[a-zA-Zа-яА-ЯёЁ\s-]+$/,
      'Имя может содержать только латинские и кириллические буквы, дефисы и пробелы',
    ),
  phone: yup
    .string()
    .required('Обязательное поле')
    .matches(
      /^\+[0-9]+$/,
      'Номер телефона должен начинаться с + и далее может содержать только цифры',
    ),
  appealText: yup
    .string()
    .max(1000, 'Длина сообщения не может превышать 1000 символов'),
});

export const Home = () => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      problem: '',
    },
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3002/appeals/new', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      }).then((resp) => resp.json());

      if (response.error) {
        throw new Error(response.error || 'Ошибка отправки заявки');
      }

      alert('Заявка успешно отправлена!');
      reset();
    } catch (error) {
      console.error('Ошибка отправки:', error);
      alert(`Ошибка: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <a href="/login" className="flex justify-end pr-7 text-gray-400">
        Вход для персонала
      </a>
      <div className="flex flex-col items-center mt-20">
        <h1 className="text-3xl font-normal items-center my-9">
          Запись к врачу
        </h1>
        <div className="border border-gray-500">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col p-5 gap-3"
          >
            <label>
              ФИО
              <input
                type="text"
                {...register('name')}
                className="w-full w-max-[500px] px-3 py-2 border border-gray-500 text-gray-900 focus:outline-none"
              />
              {errors.name && (
                <span className="text-red-500 text-sm">
                  {errors.name.message}
                </span>
              )}
            </label>
            <label>
              Номер телефона
              <input
                type="text"
                {...register('phone')}
                className="w-full w-max-[500px] px-3 py-2 border border-gray-500 text-gray-900 focus:outline-none"
              />
              {errors.phone && (
                <span className="text-red-500 text-sm">
                  {errors.phone.message}
                </span>
              )}
            </label>
            <label>
              Опишите вашу проблему
              <textarea
                {...register('appealText')}
                className="w-full w-max-[500px] px-3 py-2 border border-gray-500 text-gray-900 focus:outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="border border-gray-500 py-1 mx-10 bg-gray-300"
            >
              Отправить
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
