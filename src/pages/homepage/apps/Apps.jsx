import React from 'react';
import AppCard from '../../../components/ui/AppCard';
import { useLoaderData } from 'react-router';


const Apps = () => {
    
  const datas =useLoaderData()
   
    console.log(datas)

    return (
        
  <div className='grid grid-cols-3 gap-5' >
              {
              datas.map((data,ind)=>{
                return <AppCard data={data} key={ind}></AppCard>

              })
            }
     
          </div>
       
    );
};

export default Apps;