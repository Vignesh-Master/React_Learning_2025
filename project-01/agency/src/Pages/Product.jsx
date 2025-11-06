import React, { useEffect } from 'react'
import tesla from '../assets/tesla.jpg'
import bmw from '../assets/bmw-01.jpeg'
import audi from '../assets/audi-01.jpg'
import ford from '../assets/ford.jpg'
import kia from '../assets/kia-01.jpeg'
import toyota from '../assets/toyota-01.jpg'
import ScrollReveal from 'scrollreveal'
import { Car , Star , MapPin , Users , Cog ,Fuel  } from 'lucide-react';


const Product = () => {

    const cars = [
        {
            id: 1,
            name: 'Tesla Model 3',
            year: 2023,
            location:'San Francisco',
            seats:5,
            transmission: 'Automatic',
            fuel: 'Electric',
            price:89,
            rating:4.8,
            badges: ['Autopilot','Premium Audio','+2 more'],
            type: 'Electric',
            status:'Available',
            image:tesla,
        },
         {
            id: 2,
            name: 'BMW X5',
            year: 2023,
            location:'New York',
            seats:7,
            transmission: 'Automatic',
            fuel: 'Gasoline',
            price:149,
            rating:4.7,
            badges: ['Leather Seats','Navigation','+2 more'],
            type: 'Luxury SUV',
            status:'Available',
            image:bmw,
        },
         {
            id: 3,
            name: 'Audi A4',
            year: 2023,
            location:'Los Angeles',
            seats:5,
            transmission: 'Automatic',
            fuel: 'Gasoline',
            price:79,
            rating:4.6,
            badges: ['Virtual Cockpit','Heated Seats'],
            type: 'Sedan',
            status:'Available',
            image:audi,
        },
         {
            id: 4,
            name: 'Toyota Auris',
            year: 2022,
            location:'New York',
            seats:5,
            transmission: 'Automatic',
            fuel: 'Petrol',
            price:49,
            rating:4.4,
            badges: ['Reliable','Fuel Efficient','+1 more'],
            type: 'Sedan',
            status:'Available',
            image:toyota,
        },
         {
            id: 5,
            name: 'Ford Explorer',
            year: 2023,
            location:'Phoenix',
            seats:7,
            transmission: 'Automatic',
            fuel: 'Petrol',
            price:69,
            rating:4.5,
            badges: ['Spacious','All-wheel drive'],
            type: 'SUV',
            status:'Available',
            image:ford,
        },
         {
            id: 6,
            name: 'Kia Sportage',
            year: 2022,
            location:'London',
            seats:5,
            transmission: 'Automatic',
            fuel: 'Hybrid',
            price:65,
            rating:4.3,
            badges: ['Hybrid','Modern'],
            type: 'Crossover',
            status:'Available',
            image:kia,
        },

    ]

    useEffect(()=>{
        ScrollReveal().reveal('.head-reveal',{
            duration: 1500,
            distance: '0px',
            scale: 0.85,
            easing: "ease-in-out",
            reset:false
        })
    },[]);

    useEffect(()=>{
        ScrollReveal().reveal('.reveal-y',{
            duration: 1500,
            distance:"100px",
            origin: "bottom",
            interval: 200,
            easing:"ease-in-out",
            reset: false
        })
    },[]);

  return (
   <section className='bg-gray-100 py-20 sm:px-16 px-4'>

        <div className='text-center max-w-7xl mx-auto head-reveal px-3 mb-10 '>
            <h1 className='flex gap-2 lg:gap-4 justify-center items-center  text-2xl md:text-3xl font-semibold text-gray-800'><Car className='text-indigo-600 size-12'/>Featured Cars</h1>
            <p className='text-gray-500 flex justify-center mx-auto'>Discover our handpicked selection of preimum vechicles, perfect for any journey </p>
        </div>

        <div className='grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3  lg:p-5  my-5 ' >
            {
                cars.map(car=>
                    <div className='p-4 bg-white reveal-y shadow-[-1px_9px_6px_0px_rgba(0,_0,_0,_0.1)] rounded-md
                     transition-all duration-300 hover:scale-105 ease-in-out'>

                        <div className='relative mx-auto'>
                            <img src={car.image} alt="" className='rounded-md  object-contain shadow-[-1px_9px_6px_0px_rgba(0,_0,_0,_0.1)]  '/>
                            <span className= ' absolute top-2 left-2 bg-white text-black px-1.5 py-0.5 rounded-xl text-xs'>{car.type}</span>
                            <span className=' absolute top-2 right-2 bg-indigo-500 text-white px-1.5 rounded-xl py-0.5 text-xs'>{car.status}</span>
                        </div>

                        <div className='flex flex-col justify-start space-y-4 mt-4'>
                                {/* title */}
                                <div className='flex justify-between items-center mb-0'>
                                    <h1 className='text-lg font-semibold text-gray-800'>{car.name}</h1>
                                    <span className='flex items-center text-yellow-300 text-sm'><Star className='text-yellow-300 size-5'/> {car.rating}</span>
                                </div>

                                    {/* year */}
                                <p className='text-gray-500 text-xs mb-0'>{car.year}</p>

                                    
                                <div className='text-xs flex justify-start items-center gap-0.5 text-gray-500 mt-3'>
                                    <MapPin className='size-4'/>
                                    <span>{car.location}</span>
                                </div>

                                <div className='flex gap-4'>

                                    <div className='flex items-center gap-2'>
                                        <Users  className='size-4 text-indigo-500'/>
                                        <span className='text-xs text-gray-700'>{car.seats} Seats</span>
                                    </div>

                                    <div className='flex items-center gap-2'>
                                        <Cog  className='size-4 text-indigo-500'/>
                                        <span className='text-xs text-gray-700'>{car.transmission}</span>
                                    </div>

                                    <div className='flex items-center gap-2'>
                                        <Fuel  className='size-4 text-indigo-500'/>
                                        <span className='text-xs text-gray-700'>{car.fuel}</span>
                                    </div>
                                </div>


                                
                                 <div className='flex items-center  gap-3'>
                                        {
                                            car.badges.map(item=> 
                                                <span className='text-xs border border-gray-400 px-2 py-1 rounded-xl text-gray-900 text-nowrap'>
                                                    {item}
                                                </span>
                                            )
                                        }
                                    </div>


                                    <span className='text-indigo-600 font-semibold'>${car.price} <span className='text-gray-600 font-normal'>/day</span> </span>
                                


                                <div className='flex flex-wrap lg:flex-nowrap gap-3 items-center text-sm' >
                                    <button className='px-4 py-2 rounded border border-slate-500 w-full cursor-pointer lg:w-1/2 hover:bg-gray-500/30 '>View Details</button>
                                    <button className='bg-indigo-600 text-white px-4 py-2 rounded cursor-pointer w-full lg:w-1/2 hover:bg-indigo-900'>Book Now</button>
                                </div>
                                
                        </div>

                    </div>
                )
            }

        </div>

            <div className='flex mx-auto justify-center items-center' >
                <button className='bg-indigo-600 text-white px-4 py-2 rounded-md flex justify-center gap-2 transition-all duration-300 hover:scale-105 cursor-pointer hover:shadow-2xl'>View All Cars
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                    </svg>

                </button>
            </div>

   </section>
  )
}

export default Product