import React from 'react';
import { FaDownload } from 'react-icons/fa6';
import { FcRating } from 'react-icons/fc';
import { Link } from 'react-router';

const AppCard = ({data}) => {
    return (
      <div>
                          
      <Link to={`/apps/${data.id}`}  className="card bg-base-100 w-96 shadow-sm">
        <figure className="px-10 pt-10">
          <img
            src={data.image}
            alt=""
            className="h-[200px] w-[200px]" />
        </figure>
        <div className="card-body items-center text-center gap-1">
          <h2 className="card-title">{data.title}</h2>
          <div className='flex justify-between gap-40'>
              <span className='bg-green-100 text-green-500 flex'>
                 <FaDownload />{data.downloads}
                 </span>
              <span className='bg-orange-100 text-orange-500 flex items-center gap-1'><FcRating />{data.ratingAvg}</span>
          </div>
        </div>
      </Link>
                          
         </div>
    );
};

export default AppCard;