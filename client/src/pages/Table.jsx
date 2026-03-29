import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

const ITEMS_LIMIT = 4;
const COLUMN_HEADERS = ['Дата отправки', 'ФИО', 'Телефон', 'Проблема'];

export const Table = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [appeals, setAppeals] = useState([]);
  const [sortValue, setSortValue] = useState('name');
  const [order, setOrder] = useState('asc');
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const fetchAppeals = async (currentPage = page) => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:3002/appeals?sort=${sortValue}&order=${order}&page=${currentPage}&limit=${ITEMS_LIMIT}`,
        { credentials: 'include' },
      );

      if (response.status === 401) {
        navigate('/login');
        return;
      }

      if (!response.ok) {
        throw new Error('Net response was not ok');
      }
      const data = await response.json();

      setAppeals(data.appeals);
      setLastPage(data.lastPage);
      setTotalCount(data.totalCount);
    } catch (error) {
      console.log('Loading error', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppeals();
  }, [sortValue, order, page]);

  const handleOrder = () => {
    setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= lastPage) {
      setPage(newPage);
    }
  };

  if (loading) return <div>Loading ...</div>;

  const handleLogout = async () => {
    try {
      const response = await fetch('http://localhost:3002/users/logout', {
        method: 'POST',
        credentials: 'include',
      });

      if (response.ok) {
        navigate('/login');
      } else {
        console.error('Logout failed');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="p-4">
      <button
        onClick={handleLogout}
        className="flex justify-end text-gray-400 hover:text-gray-600 cursor-pointer"
      >
        Выйти
      </button>
      <select
        value={sortValue}
        onChange={(e) => setSortValue(e.target.value)}
        className="pxx-3 py-2 border rounded"
      >
        <option value="name">По имени</option>
        <option value="createdAt">По дате</option>
      </select>
      <button onClick={handleOrder}>{order === 'asc' ? 'А-Я' : 'Я-А'}</button>
      <h2 className="text-2xl py-3 text-center">Заявки</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="w-12 px-4 py-2 border border-gray-300 text-left">
              #
            </th>
            {COLUMN_HEADERS.map((header, index) => (
              <th
                key={index}
                className="px-4 py-2 border border-gray-300 text-left"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {appeals.map((appeal, rowIndex) => (
            <tr
              key={rowIndex}
              className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
            >
              <td className="w-12 px-4 py-2 border border-gray-300 text-center font-medium">
                {rowIndex + 1}
              </td>
              <td className="px-4 py-2 border border-gray-300">
                {appeal.createdAt.slice(0, 10)}
              </td>
              <td className="px-4 py-2 border border-gray-300">
                {appeal.name}
              </td>
              <td className="px-4 py-2 border border-gray-300">
                {appeal.phone}
              </td>
              <td className="px-4 py-2 border border-gray-300">
                {appeal.appealText}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex justify-center items-center gap-2">
        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
          className="px-3 py-1 border rounded disabled:opacity-50 bg-white hover:bg-gray-100"
        >
          Назад
        </button>
        <span className="text-sm text-gray-600">
          Страница {page} из {lastPage}
        </span>
        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={page === lastPage}
          className="px-3 py-1 border rounded disabled:opacity-50 bg-white hover:bg-gray-100"
        >
          Вперёд
        </button>
      </div>
    </div>
  );
};
