import React from 'react'
import about from '../assets/about.jpg'

const About = () => {
  return (
    <div className='px-4 py-4 lg:px-14 my-10 max-w-screen-2xl mx-auto'>
            <div className='flex flex-col lg:flex-row space-y-4 lg:space-y-0 items-center'>

                <div className=' lg:w-2/3'>
                    <img src={about} alt="" />
                </div>

                <div className='lg:w-3/4 '>
                    <h1 className='text-2xl md:text-3xl font-semibold text-gray-800 text-wrap mb-2 text-center lg:text-start'>The unseen of spending three years at Pixelgrade</h1>
                    <p className='text-gray-500 w-full text-center lg:text-start leading-snug'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>

                    <button className='bg-indigo-500 px-4 py-2 rounded text-white cursor-pointer transition-all duration-300 hover:scale-105 hover:font-medium mt-5 flex mx-auto lg:mx-0'>Learn More</button>

                </div>


            </div>

    </div>
  )
}

export default About