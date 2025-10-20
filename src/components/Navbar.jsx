import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import usePng from '../assets/user.png'
import { AuthContext } from '../contexts/AuthContext';


const Navbar = () => {
    const { user, signOutUser } = use(AuthContext)


    const handleLogout = () => {
        signOutUser()
            .then(() => {
                alert('logged Outs')

            })
            .catch(err => { console.log(err); })
    }


    return (
        <div className='flex items-center justify-between'>
            <div className="">{user && user.email}{user && user.displayName}</div>
            <div className="nav flex gap-3 text-accent">
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>

                {/* 
                {user && <>
                    <NavLink to='/career'>Privet</NavLink></>
                    } */}

            </div>
            <div className="flex   gap-3 ">
                <img className='w-12  rounded-full' src={`${user ? user.photoURL : usePng}`} alt="" />
                {user ? <button onClick={handleLogout} className='btn btn-primary px-10'>Logout</button> : <Link to='/auth/login' className='btn btn-primary px-10'>Login</Link>
                }
            </div>


        </div>
    );
};

export default Navbar;