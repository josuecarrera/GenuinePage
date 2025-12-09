"use client";
import SectionHeading from '@/components/Helper/SectionHeading'
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import React from 'react'
import TopComanyCard from './TopComanyCard';

const responsive = {
    superLargeDesktop: {
        // the naming can be any, depends on you.
        breakpoint: { max: 4000, min: 3000 },
        items: 5
    },
    desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 3
    },
    tablet: {
        breakpoint: { max: 1024, min: 464 },
        items: 2
    },
    mobile: {
        breakpoint: { max: 464, min: 0 },
        items: 1
    }
};

const CompanyData = [
    {
        id: 1,
        image: "",
        name: "Udemy",
        location: 'London, UK',
        position: "20",
    },
    {
        id: 2,
        image: "",
        name: "Udemy",
        location: 'London, UK',
        position: "20",
    },
    {
        id: 3,
        image: "",
        name: "Udemy",
        location: 'London, UK',
        position: "20",
    },
]

const TopCompany = () => {
    return (
        <div className='pt-16 pb-16 '>
            <SectionHeading heading='Top Company Registered' subHeading='Some of the companies we helped excellent applicants over the years' />
            <div className='w-[80%] mx-auto mt-16 '>
                <Carousel
                    showDots={false}
                    responsive={responsive}
                    ssr={true} // means to render carousel on server-side.
                    infinite={true}
                    autoPlay={true}
                    autoPlaySpeed={4000}
                >
                    {CompanyData.map((data)=>{
                        return <TopComanyCard key={data.id} data={data}/>
                    })}
                </Carousel>
            </div>
        </div>
    )
}

export default TopCompany