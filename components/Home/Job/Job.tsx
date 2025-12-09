import React from 'react'
import ImagenUno from "@/public/images/img1.jpg"
import ImagenDos from "@/public/images/img2.jpg"
import ImagenTres from "@/public/images/img3.jpg"
import ImagenCuatro from "@/public/images/img4.jpg"
import ImagenFive from "@/public/images/img5.jpg"
import SectionHeading from '@/components/Helper/SectionHeading'
import JobCard from './JobCard'

const jobs = [
    {
        id: 1,
        image: ImagenUno,
        title: "Software Engineer",
        location: "London, uk",
        jobType: "Full Time",
        urgency: "Urgent",
    },
    {
        id: 2,
        image: ImagenDos,
        title: "Recruiting Coordinator",
        location: "London, uk",
        jobType: "Part Time",
        urgency: "Urgent",
    },
    {
        id: 3,
        image: ImagenTres,
        title: "Product Manager, studio",
        location: "Birmingham, uk",
        jobType: "Contract",
        urgency: "Urgent",
    },
    {
        id: 4,
        image: ImagenCuatro,
        title: "Senior Product Engineer",
        location: "Bristol, uk",
        jobType: "Full Time",
        urgency: "Urgent",
    },
    {
        id: 5,
        image: ImagenFive,
        title: "Product Engineer",
        location: "London, uk",
        jobType: "Full Time",
        urgency: "Urgent",
    },
]

const Job = () => {
    return <div className='pt-16 pb-16'>
        <SectionHeading heading='Featured Jobs' subHeading='Know your work' />
        <div className='w-[95%] sm:w-[80%] mt-16 mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 items-center'>
            {jobs.map((job) => {
                return (
                    <div key={job.id}>
                        <JobCard job={job} />
                    </div>);
            })}
        </div>
        <div className='mt-10 text-center'>
            <button className='px-10 py-4 bg-blue-700 text-white cursor-pointer rounded-lg hover:bg-blue-800 transition-all duration-200'>
                Load More Listening
            </button>
        </div>
    </div>

}

export default Job