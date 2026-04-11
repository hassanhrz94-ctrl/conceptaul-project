import React, { use, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { FaDownload } from "react-icons/fa";
import { FcRating } from "react-icons/fc";
import AppCard from '../ui/AppCard';
// const appsPromise =fetch("/data.json").then((res)=> res.json());

const TrendingApps = () => {

    const[loading, setLoading]=useState(true)

const handleData=()=>{
    setLoading(false)
}
      const datas =useLoaderData()
   
    console.log(datas,loading)
    return (
       <div className='container mx-auto'>
            <div className='mb-8 space-y-2 text-center mt-3'>
                <h2 className='font-bold text-4xl'>Trending Apps</h2>
            <p className='text-gray-600'>Explore All Trending Apps on the Market developed by us</p>
            </div>
         <div onClick={handleData}  className='grid grid-cols-3 gap-5' >
              {
              datas.slice(0,9).map((data,ind)=>{
                return <AppCard data={data} key={ind}></AppCard>

              })
            }
     
          </div>
          <div className='text-center mt-4'>
              <Link to={"/apps"}>
            <button className='btn bg-purple-500'>View All</button>
            </Link>
          </div>
        </div>
    );
};

export default TrendingApps;