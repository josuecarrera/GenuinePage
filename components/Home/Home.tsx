import React from 'react'
import Hero from '@/components/Home/Hero/Hero';
import Category from './Category/Category';
import Job from './Job/Job';
import TopCompany from './TopCompany/TopCompany';
import Info from './Info/Info';
import Price from './Price/Price';
import Review from './Review/Review';
import InfoInstagram from './Instapage/InfoInstagram';
import HeyzineEmbed from './HeyzineEmbed/HeyzineEmbed';

const Home = () => {
  return (
    <div className='overflow-hidden'>
      <Hero />
      <Category />
      <Job />
      <TopCompany />
      <Info />
      <InfoInstagram />
      <HeyzineEmbed url="https://heyzine.com/flip-book/6846d6c76a.html" height="800px" />
      <Price />
      <Review />
    </div>
  )
}

export default Home;