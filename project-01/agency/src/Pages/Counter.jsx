import  { useState } from 'react'
import CountUp from 'react-countup';
import { useInView } from "react-intersection-observer";
import {  MapPin,Calendar , Clock3 , Search   } from 'lucide-react';


const Counter = () => {

   const{ref, inView} = useInView({
    threshold: 0.3,
    triggerOnce:false
   })

  return (
    <div className=' lg:px-14 py-4 my-4  bg-indigo-500 mx-auto'>

        <div className='text-center p-2 my-2'>
            <span className='capitalize text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-950'>statistics </span>
        </div>

         <div ref={ref} className='grid grid-cols-2 lg:grid-cols-4 gap-1 p-8  lg:mx-24'>

                <div className='text-center  py-2'>
                    <h1 className='text-2xl lg:text-4xl font-semibold'>
                       {
                        inView ?
                         <CountUp start={0} end={500} duration={2.95}> </CountUp>:0
                       }+</h1>
                      
                    <p className='text-gray-800 mt-1'>Premium cars</p>
                </div>

                <div className='text-center py-2'>
                    <h1 className='text-2xl lg:text-4xl font-semibold'>
                         {
                            inView ?
                            <CountUp start={0} end={50} duration={2.95}> </CountUp>:0
                         }+</h1>
                    <p className='text-gray-800 mt-1'>Locations</p>
                </div>

                <div className='text-center py-2'>
                    <h1 className='text-2xl lg:text-4xl font-semibold'>
                         {
                            inView ?
                            <CountUp start={0} end={24} duration={2.95}> </CountUp>:0
                         }hrs</h1>
                    <p className='text-gray-800 mt-1'>Support</p>
                </div>

                <div className='text-center py-2'>
                    <h1 className='text-2xl lg:text-4xl font-semibold'>
                        {
                            inView ?
                             <CountUp start={0} end={99} duration={2.95}> </CountUp> : 0
                        }%</h1>
                    <p className='text-gray-800 mt-1'>Satisifcation</p>
                </div>
        </div>
        















            <div className='bg-white rounded-md p-5 mx-6 flex 
            flex-col lg:flex-row justify-between items-center gap-6'>

                     <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full ' >

                            <div className='flex flex-col space-y-2 '>
                                    <div className='flex  gap-1 items-center text-gray-700 '>
                                        <MapPin className='size-4'/>
                                        <span className='text-sm md:text-md'>Pickup Location</span>
                                    </div>

                                  
                                        <select name="" id="" className='border border-gray-500/50 px-4 py-2 rounded-sm outline-none text-gray-700 text-sm md:text-md cursor-pointer'>
                                            <option value="NewYork">NewYork</option>
                                            <option value="NewZeland">NewZeland</option>
                                            <option value="Mexico">Mexico</option>
                                            <option value="Chennai">Chennai</option>
                                            <option value="Puducherry">Puducherry</option>
                                        </select>
                                    
                            </div>


                            <div className='flex flex-col space-y-2 '>

                                <div className='flex gap-2 items-center  text-gray-700 '>
                                    <Calendar className='size-4'/>
                                    <span className='text-sm md:text-md'>Pickup Date</span>
                                </div >

                                <input type="date" name="" id="" className='border border-gray-500/50 px-4 py-2 rounded-sm outline-none text-gray-700 text-sm md:text-md cursor-pointer' />

                            </div>

                            <div className='flex flex-col space-y-2 ' >
                                <div className='flex gap-2 items-center  text-gray-700 '>
                                    <Clock3 className='size-4'/>
                                    <span className='text-sm md:text-md'>Pickup Time</span>
                                </div>
                                <input type="time" name="" id=""className='border border-gray-500/50 px-4 py-2 rounded-sm outline-none text-gray-700 text-sm md:text-md cursor-pointer' />
                            </div>

                            <div className='flex flex-col space-y-2 '>
                                <div className='flex gap-2 items-center  text-gray-700 '>
                                    <Calendar className='size-4'/>
                                    <span className='text-sm md:text-md'>Return Date</span>
                                </div>
                                <input type="date" name="" id="" className='border border-gray-500/50 px-4 py-2 rounded-sm outline-none text-gray-700 text-sm lg:text-md cursor-pointer'/>
                            </div>

                            
                         </div>



                          <button className='flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white 
                         px-5 py-2.5 rounded-md text-sm md:text-base font-medium transition-all duration-200 
                        shadow-md hover:shadow-lg w-full md:w-auto text-nowrap lg:mt-4 '>
                            <Search className='size-4'/>
                            <span >Search Cars</span>
                         </button>
            </div>
    </div>
  )
}

export default Counter