import React from 'react'
import Slider from 'react-slider';

function Filter({min,max,clearFilter,values,isOpen,togglePopover,setValues,handleSortChange,sortOption}) {
  return (
    <div className='max-w-[2000px] lg:px-16 relative'>
      <div className=' flex justify-end'>
          <div className='w-full flex justify-center border-2 m-3 mt-20  lg:w-[33%]'>
            <select className='filter' value={sortOption} onChange={handleSortChange}>
              <option value="" className='filter2'>Select Sorting Option</option>
              <option value="asc" className='filter2'>Tri par trafi croissant</option>
              <option value="desc" className='filter2'>Tri par trafi decroissant</option>
            </select>
            <p
              className='border-l-2 px-8 pt-2 font-JosefinSans text-sm flex items-center text-black font-medium cursor-pointer'
              onClick={togglePopover}
            >
              <span className='pr-3 text-3xl pb-1 font-normal text-black'>+</span>FILTERS
            </p>
          </div>
      </div>
          {isOpen && (
            <div className='border-x-2 border-b-2 mx-3 relative -top-3 lg:border-none lg:w-[33%]'>
              <h1 className='p-5 text-2xl font-bold'>Filter by price</h1>
              <Slider
                className=' h-1 mx-3 border-1 bg-black'
                onChange={setValues}
                value={values}
                min={min}
                max={max}
                renderTrack={(props, state) => (
                  <div
                    {...props}
                    style={{
                      ...props.style,
                    }}
                  />
                )}
                renderThumb={(props) => (
                  <div
                    {...props}
                    className="w-4 h-4 bg-white border relative -top-1 border-gray-400 rounded-full"
                    style={{ ...props.style }}
                  />
                )}
              />

              <p className='p-5'>Prix : <span className='aaa'>{values[0]}Dt</span> - <span className='aaa'>{values[1]}Dt</span></p>
            </div>
          )}

      {values[0] !== min || values[1] !== max ? (
        <div className='p-5 cursor-pointer text-black font-JosefinSans' onClick={clearFilter}>
          Clear filter
        </div>
      ) : null}
  </div>
  )
}

export default Filter