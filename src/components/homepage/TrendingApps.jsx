
import { Link, useLoaderData } from 'react-router';

import AppCard from '../ui/AppCard';


const TrendingApps = () => {

   


      const datas =useLoaderData()
   
    console.log(datas)
   
    return (
       <div className='container mx-auto'>
            <div className='mb-8 space-y-2 text-center mt-3'>
                <h2 className='font-bold text-4xl'>Trending Apps</h2>
            <p className='text-gray-600'>Explore All Trending Apps on the Market developed by us</p>
            </div>
         <div className='grid grid-cols-3 gap-5' >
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