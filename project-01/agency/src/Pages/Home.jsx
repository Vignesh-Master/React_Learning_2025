import React,{useEffect} from 'react'
import hero from '../assets/HeroSection.jpg'

const Home = () => {

     useEffect(() => {
    // Re-initialize Flowbite in case component mounts after page load
    import('flowbite').then(() => {
      // Nothing else needed – Flowbite auto-detects `[data-carousel]`
    });
  }, []);

  return (
    <section className='relative mt-24 px-4 lg:px-14 py-4 max-w-screen-2xl  min-h-screen h-screen bg-indigo-100 mx-auto' id='home'>

        <div className='container flex flex-col md:flex-row-reverse items-center justify-between mb-2 '>

            <div className='w-full md:w-1/2 p-2 md:p-4 m-1 md:m-3 flex justify-end'>
                <img src={hero} alt="" className='rounded-md lg:w-[480px] ' />
            </div>

            <div className='flex flex-col space-y-3 md:w-1/2 w-full p-1 lg:ml-8'>
                <h1 className='text-3xl md:text-5xl font-semibold text-nowrap md:text-balance  md:leading-tight lg:leading-14'>Lessons and insights <br /><span className='text-indigo-500'>from 8 years</span></h1>

                <p className='text-gray-500'>Where to grow your business as a photographer: site or social media?</p>

                <button className='md:w-1/2 lg:w-1/4 flex justify-center  items-center gap-3  bg-indigo-500 text-white px-4 py-2 rounded hover:shadow-2xl transition-all duration-300 hover:-translate-y-4 cursor-pointer mt-4 text-center'>
                    Register
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                </svg>

                </button>
            </div>

        </div>

        <div className='hidden lg:block absolute top-4/12 left-6 opacity-50'>
            <span ><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className='border rounded-full w-10 h-10 p-1 font-bold'>
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
                </span>
        </div>


        <div className='hidden lg:block absolute top-4/12 right-6 opacity-50 '>
            <span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"  className='border rounded-full w-10 h-10 p-1 font-bold'>
                <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>

            </span>
        </div>

         <div className='hidden lg:flex justify-center items-center mt-8 gap-3 '>
                <p className='rounded-full w-2 h-2 bg-indigo-700/30 '></p>
                <p className='rounded-full w-2 h-2 bg-transparent border opacity-50'></p>
                <p className='rounded-full w-2 h-2 bg-transparent border opacity-50'></p>
            </div>

    </section>
  )
}

export default Home