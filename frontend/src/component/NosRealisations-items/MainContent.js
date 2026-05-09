import React from 'react';
import {  useNavigate } from 'react-router-dom';

function MainContent({ item, items, setSelectedItem }) {
  const navigate = useNavigate();

  const handleItemClick = (item) => {
    setSelectedItem(item);
    navigate(`/nosrealisations/${item.id}`);
  };

  return (
    <div className="w-full md:px-20">
      {item ? (
        <div className="w-full md:w-[33.33333333333%] p-3">
          <div onClick={() => handleItemClick(item)}>
            <img src={item.img} className="pt-8 cursor-pointer	" alt={item.title} />
            <h1 className="font-JosefinSans text-black text-xl font-semibold pt-2 pb-8">{item.title}</h1>
            <button className="p-3 px-4 rounded-lg font-JosefinSans bg-red-500 font-light w-28 text-white">
              Lire plus
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap">
          {items.map((item, index) => (
            <div key={index} className="w-full md:w-[33.33333333333%] p-3 md:pb-14 md:pr-20">
              <div onClick={() => handleItemClick(item)}>
                <img className="pt-8" src={item.img} alt={item.title} />
                <h1 className="font-JosefinSans text-black text-xl font-semibold pt-2 pb-8">{item.title}</h1>
                <button className="p-3 px-4 rounded-lg font-JosefinSans bg-red-500 font-light w-28 text-white">
                  Lire plus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MainContent;
