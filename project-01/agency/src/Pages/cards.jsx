import React from 'react'
import one from '../assets/test01.jpg'
import two from  '../assets/test02.jpg'
import three from '../assets/test03.jpg'

const Cards = () => {

    const cardItems = [{id: 1, image:one,description:"Creating Streamlined Safeguarding Processes with OneRen "},
        {id:2, image:two, description:"What are your safeguarding responsibilities and how can you manage them?"},
        {id:3, image:three, description:"Revamping the Membership Model with Triathlon Australia safeguarding "}]



  return (
        <>
         <section className='px-4 py-4 lg:px-14 max-w-screen-2xl mx-auto my-8'>
        <div className='mx-2 lg:mx-4'>

        <div className='text-center  '>
                <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold mb-3'>Caring is the new marketing</h1>
                <p className='text-gray-500 w-full lg:w-6/12 flex mx-auto'>The Nextcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lot's more.​</p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 lg:gap-y-0 lg:gap-8 my-8  '>
                {cardItems.map(item=> <div key={item.id} className='relative '>

                        <div  >
                            <img src={item.image} alt="" className='h-64 w-full transform transition-transform duration-500 hover:scale-110 rounded-xl mx-auto'/>
                        </div>

                        <div className='bg-white rounded-md shadow-[0px_7px_6px_0px_#9fa5ac] w-4/5 text-center p-1.5 md:p-2 lg:p-4 my-3 absolute top-35 left-2  right-0 flex flex-col justify-center items-center mx-auto'>

                            <h4 className='text-md lg:text-lg  font-semibold text-gray-600 mb-2'>{item.description}</h4>

                            <span className='flex gap-2 text-indigo-600 font-bold justify-center items-center'>Read More 
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                                </svg>

                            </span>
                        </div>
                </div>)}
            </div>
           
                

        </div>
    </section>

        <section  className=' max-w-screen-2xl mx-auto my-10'>
             
            <div className=' mx-auto bg-indigo-100 p-4 lg:px-14 lg:py-8 flex flex-col justify-center items-center'>
               <h1 className='text-center text-3xl md:text-4xl mb-3 font-bold text-gray-600 w-full lg:w-1/3'>Pellentesque suscipit fringilla libero eu.</h1>

               <button className='bg-indigo-500 px-4 py-2 rounded text-white cursor-pointer transition-all duration-300 hover:scale-105 hover:font-medium flex justify-center items-center gap-2 mx-auto mb-3'>Get a Demo
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                      </svg></button> 
            </div>
        </section>
   </>
  )
}

export default Cards