import React from 'react';
import bannerImg from "../../assets/images/hero.png"

const Banner = () => {
    return (
        <div className='min-h-[80bvh]  text-center space-y-6'>
           <div className='text-6xl'>
             <h2>We Build <br />
<span className='text-purple-600'>Productive</span> Apps</h2>
           </div>
<p className='text-gray-200 mt-4'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br />Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
       <div className='justify-center space-x-2 mt-4'>
        <button className='btn'>Google Play</button>
        <button className='btn'>App Store</button>
       </div>
       <img src={bannerImg} alt="" className='mx-auto'/>
       
        </div>
    );
};

export default Banner;