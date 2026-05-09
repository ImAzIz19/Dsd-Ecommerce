import React from 'react'

function VisiteUs() {
  return (
    <div className='max-w-[2000px] w-full m-auto py-20 px-16 relative flex flex-wrap justify-evenly bg-gray-200'>
        <div className='w-[100%] md:w-[50%]'>
            <article >
                <ul>
                    <li className=' text-2xl md:text-3xl lg:text-4xl font-JosefinSans text-black font-bold '>Rendez-nous visite</li>
                    <li className='VisiteUsli'>Ariana</li>
                    <li className='VisiteUsli'>Tunis</li>
                    <li className='VisiteUsli'>Tunisie</li>
                    <a href=""><li className='text-l font-JosefinSans text-black font-bold py-5 underline underline-offset-4 hover:no-underline duration-500'>NOUS LOCALISER</li></a>
                </ul>
            </article>
        </div>
        <div className='w-[100%] md:w-[50%]'>
            <article>
                <ul>
                    <li className='text-2xl md:text-3xl lg:text-4xl font-JosefinSans text-black font-bold'>Nous Sommes Aussi Sur Instagram</li>
                    <a href=""><li className='pt-10 text-l font-JosefinSans text-sss font-bold py-5 underline underline-offset-4 hover:no-underline duration-500'>@BARARUS</li></a>
                </ul>
            </article>
        </div>
    </div>
  )
}

export default VisiteUs