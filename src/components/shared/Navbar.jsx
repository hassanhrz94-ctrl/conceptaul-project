import React from 'react';
import logo from "../../assets/images/logo.png"
import { Link, NavLink } from 'react-router';
import { FaGithub } from "react-icons/fa6";
import MyNavLink from './MyNavLink';
const Navbar = () => {
    return (
       <nav className='shadow'>
         <div className=' flex justify-between gap-4 items-center bg- shadow py-[8px] container mx-auto'>
            <img src={logo} alt="" className='w-[50px]' />
            <ul className=' flex justify-between gap-2 items-center '>
<li>
   <MyNavLink to={"/"}>Home</MyNavLink>
</li>
<li>
    <MyNavLink to={"/apps"}>Apps</MyNavLink>
</li>
<li>
    <MyNavLink to={"/installedApps"}>Installation</MyNavLink>
</li>

            </ul>
            <button className="btn bg-purple-500 text-white"><FaGithub /> Contribute</button>
        </div>
       </nav>
    );
};

export default Navbar;