import React, { useEffect, useState } from 'react';

export const Table = () => {
  const [appeals, setAppeals] = useState([]);
  const columnHeaders = ['Дата отправки', 'ФИО', 'Телефон', 'Проблема'];

  useEffect(() => {
    fetch('http://localhost:3002/appeals')
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setAppeals(data);
      })
      .catch((error) => console.log('loading error', error));
  }, []);
  return (
    <div className="p-4">
      <a href="/logout" className="text-right text-gray-400">
        Выйти
      </a>
      <h2 className="text-2xl py-3 text-center">Заявки</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="w-12 px-4 py-2 border border-gray-300 text-left">
              #
            </th>
            {columnHeaders.map((header, index) => (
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
    </div>
  );
};
