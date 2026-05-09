import React from 'react';
import MainContent from '../../component/NosRealisations-items/MainContent';
import { useContext } from 'react';
import { NosRealisationsContext } from '../../Context/NosRealisationsData';
function NavMenu() {
  const {handleItemFilter,items,selectedItem,setSelectedItem}=useContext(NosRealisationsContext)
  return (
    <div>
      <div className="md:hidden p-4">
        <select
          className="w-full p-3 border-2 border-black"
          onChange={(e) => handleItemFilter(e.target.value)}
        >
          <option value="Tous">Tous</option>
          {items.map((item) => (
            <option key={item.id} value={item.title}>
              {item.title}
            </option>
          ))}
        </select>
      </div>
      <div className="w-full hidden md:block">
        <ul className="flex flex-wrap justify-center">
          <button
            className="selectbutton"
            onClick={() => handleItemFilter('Tous')}
          >
            Tous
          </button>
          {items.map((item) => (
            <button
              className="selectbutton"
              key={item.id}
              onClick={() => handleItemFilter(item.title)}
            >
              {item.title}
            </button>
          ))}
        </ul>
      </div>
      <MainContent
        item={selectedItem}
        items={items}
        setSelectedItem={setSelectedItem}
      />
    </div>
  );
}

export default NavMenu;
