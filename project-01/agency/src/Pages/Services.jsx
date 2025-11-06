import React from 'react'
import one from '../assets/one.png'
import two from '../assets/two.png'
import three from '../assets/three.png'
import four from '../assets/four.png'
import five from '../assets/five.png'
import six from '../assets/six.png'
import seven from '../assets/seven.jpg'


const Services = () => {
  return (
    <section className='px-4 py-4 lg:px-14 max-w-screen-2xl mx-auto mt-20' id='features'>
        <div className='container mx-auto '>
            <div className='text-center  '>
                <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold mb-3'>Our Clients</h1>
                <p className='text-gray-800'>We have been working with some Fortune 500+ clients</p>
            </div>


            <div className='group flex flex-wrap gap-8 mt-6 p-3 items-center justify-center' >
                <img src={one} alt="" className=' w-[90px] rounded-full transition-all duration-300 group-hover:scale-105 '/>
                <img src={two} alt="" className='  w-[90px] rounded-full transition-all duration-300 group-hover:scale-105  '/>
                <img src={three} alt="" className='w-[90px] rounded-full transition-all duration-300 group-hover:scale-105'/>
                <img src={four} alt="" className='w-[90px] rounded-full transition-all duration-300 group-hover:scale-105'/>
                <img src={five} alt="" className='w-[90px] rounded-full transition-all duration-300 group-hover:scale-105'/>
                <img src={six} alt="" className='w-[90px] rounded-full transition-all duration-300 group-hover:scale-105'/>
                <img src={seven} alt="" className='w-[90px] rounded-full transition-all duration-300 group-hover:scale-105'/>
            </div>

            <div className=' md:w-1/2 text-center mt-12  mx-auto'>
                <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold mb-3.5 lg:text-balance leading-10 text-gray-900 '>Manage your entire community in a single system</h1>
                <p className='text-gray-500'>Who is Nextcent suitable for?
                    </p>
            </div>
            
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-10 mt-16'>

                <div className='transition-all duration-200 hover:border-b-5 rounded-md hover:border-indigo-500  flex flex-col items-center p-2  hover:shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.15)]'>
                    
                        <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"  className='bg-indigo-500 rounded-tl-xl rounded-tr-md rounded-br-3xl rounded-bl-md p-3 w-15 h-15' >
                        <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
                        </svg>
                        </span>
                    

                    <div className='flex flex-col space-y-4  items-center w-full'>
                        <h2 className='text-2xl lg:text-3xl  font-semibold text-gray-700 text-center w-1/2 mt-2'>Membership Organisations</h2>
                        <p className=' text-gray-500 text-center '>Our membership management software provides full automation of membership renewals and payments</p>
                    </div>

                </div>


                <div className='transition-all duration-200 hover:border-b-5 rounded-md hover:border-indigo-500  flex flex-col items-center p-2  hover:shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.15)]'>
                    
                        <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className='bg-indigo-500 rounded-tl-xl rounded-tr-md rounded-br-3xl rounded-bl-md p-3 w-15 h-15'>
                        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
                        </svg>

                        </span>
                    

                    <div className='flex flex-col space-y-4  items-center w-full'>
                        <h2 className='text-2xl lg:text-3xl  font-semibold text-gray-700 text-center w-1/2 mt-2'>National Associations</h2>
                        <p className=' text-gray-500 text-center '>Our membership management software provides full automation of membership renewals and payments</p>
                    </div>

                </div>

                
                <div className='transition-all duration-200 hover:border-b-5 rounded-md hover:border-indigo-500  flex flex-col items-center p-2  hover:shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.15)]'>
                    
                        <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"className='bg-indigo-500 rounded-tl-xl rounded-tr-md rounded-br-3xl rounded-bl-md p-3 w-15 h-15'>
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
                        </svg>

                        </span>
                    

                    <div className='flex flex-col space-y-4  items-center w-full'>
                        <h2 className='text-2xl lg:text-3xl  font-semibold text-gray-700 text-center w-1/2 mt-2'>Clubs And Groups</h2>
                        <p className=' text-gray-500 text-center '>Our membership management software provides full automation of membership renewals and payments</p>
                    </div>

                </div>


            </div>

        </div>

    </section>
  )
}

export default Services