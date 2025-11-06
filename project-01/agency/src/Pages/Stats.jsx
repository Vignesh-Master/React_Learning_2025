import React from 'react'

const Stats = () => {
  return (
    <div className='bg-indigo-300 px-4 py-4 my-10 lg:px-14 max-w-screen-2xl mx-auto'>
        <div className='flex flex-col md:flex-row  items-center  md:justify-around my-6'>

            {/* text */}
            <div className='text-center md:text-start'>
                <h1 className='text-2xl md:text-3xl text-balance font-semibold text-gray-700-'>Helping a local <span className='text-indigo-700'>business reinvent itself</span> </h1>
                <p className='text-gray-500 mt-4'>We reached here with our hard work and dedication</p>
            </div>

            {/* stats main div */}

            <div className='grid grid-cols-1 gap-6 justify-center lg:justify-around mx-auto lg:mx-0 mt-6'>
                {/* first stats div */}
                <div className='flex  flex-col md:flex-row  items-center gap-8'>
                        {/* stat 1 */}
                        <div className='flex  items-center gap-4'>
                            {/* img */}
                            <div>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className='w-8 h-8 text-gray-700'>
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                                </svg>

                            </div>

                            <div>
                                <h3 className='text-2xl  font-bold'>2,245,341</h3>
                                <p className='text-gray-500'>Members1</p>
                            </div>
                        </div>

                        {/*stat 2  */}

                        <div className='flex items-center gap-4'>
                            {/* img */}
                            <div>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className='w-8 h-8 text-gray-700'>
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                                </svg>

                            </div>

                            <div>
                                <h3 className='text-2xl  font-bold'>2,46,328</h3>
                                <p className='text-gray-500'>Members2</p>
                            </div>
                        </div>
                </div>

                 <div className='flex flex-col md:flex-row  items-center gap-8'>
                        {/* stat 1 */}
                        <div className='flex items-center gap-4'>
                            {/* img */}
                            <div>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"className='w-8 h-8 text-gray-700'>
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                                </svg>

                            </div>

                            <div>
                                <h3 className='text-2xl font-bold'>8,28,867</h3>
                                <p className='text-gray-500'>Members3</p>
                            </div>
                        </div>

                        {/*stat 2  */}

                        <div className='flex items-center gap-4'>
                            {/* img */}
                            <div>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className='w-8 h-8 text-gray-700'>
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                                </svg>

                            </div>

                            <div>
                                <h3 className='text-2xl  font-bold'>1,926,436</h3>
                                <p className='text-gray-500'>Members4</p>
                            </div>
                        </div>
                </div>

            </div>

        </div>
    </div>
  )
}

export default Stats