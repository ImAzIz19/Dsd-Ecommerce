import {  useContext, useState } from "react"
import React from 'react'
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import AccueilContext from "../../Context/AccueilData";
function CategorieSwitch() {
    const {categoryNames}=useContext(AccueilContext)
    const [x,setx]=useState(false)
    const hundelClick =() =>{
        setx(!x)
        
    }
    
  return (
    <div className="max-w-[2000px] ">
        <div className="lg:hidden">
        <div className="w-full flex justify-center relative 	" >
            <h1 className="flex items-center cursor-pointer underline underline-offset-8 font-JosefinSans" onClick={hundelClick}>All Categories<span><MdOutlineKeyboardArrowDown className={ `transition	duration-300 ${x ? 'rotate-180' : ''} `}/></span></h1>
        </div>
            {x &&(
                <div className=" text-center  mt-9 ">
                    <ul>
                        {
                            categoryNames.map((categoryName,index)=>(
                                <li className="text-black text-base" key={index}>{categoryName}</li>
                            ))
                        }
                    </ul>
                </div>
            )

        }
        </div>
        <div className="hidden lg:block">
                    <ul className="flex flex-wrap justify-center mx-20">
                        {
                            categoryNames.map((categoryName,index)=>(
                                <li className="text-black text-xl px-6 text-wrap   underline decoration-1 decoration-gray-300 hover:decoration-black transition	duration-300  underline-offset-8 cursor-pointer " key={index}>{categoryName}</li>
                            ))
                        }
                    </ul>
        </div>
    </div>

  )
}

export default CategorieSwitch