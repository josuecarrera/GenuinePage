"use client";
import SectionHeading from '@/components/Helper/SectionHeading'
import React from 'react'
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import RevierCard from './RevierCard';

const responsive = {
    superLargeDesktop: {
        // the naming can be any, depends on you.
        breakpoint: { max: 4000, min: 3000 },
        items: 1
    },
    desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 1
    },
    tablet: {
        breakpoint: { max: 1024, min: 464 },
        items: 1
    },
    mobile: {
        breakpoint: { max: 464, min: 0 },
        items: 1
    }
};

const Review = () => {
    return (
        <div className='pt-16 pb-16'>
            <SectionHeading heading='Testimonials' subHeading='Lorem impusm' />

            <div className='w-[80%] mx-auto mt-16'>
                <Carousel
                    showDots={false}
                    responsive={responsive}
                    ssr={true} // means to render carousel on server-side.
                    infinite={true}
                    autoPlay={true}
                    autoPlaySpeed={4000}
                >
                    <RevierCard image="" title='Great Quality' username="Jasica Dow" userRole="App dev" />
                    <RevierCard image="" title='Great Quality' username="Jasica Dow" userRole="App dev" />
                    <RevierCard image="" title='Great Quality' username="Jasica Dow" userRole="App dev" />
                    <RevierCard image="" title='Great Quality' username="Jasica Dow" userRole="App dev" />
                </Carousel>
            </div>
        </div>
    )
}

export default Review