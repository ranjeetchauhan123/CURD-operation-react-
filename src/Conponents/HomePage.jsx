import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const HomePage = () => {
    return (
        <div>
            <nav className='bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-md'>

                <h1 className='text-xl font-bold'>My App</h1>
                <div className='flex gap-6'>
                    <Link to="product" className='hover:text-pink-400 transition duration-300'>
                        Products List
                    </Link>
                    <Link to="addProducts" className='hover:text-pink-400 transition duration-300'>
                        Add Products
                    </Link>
                    <Link to="signup" className='hover:text-pink-400 transition duration-300'>
                        Signup
                    </Link>
                </div>
            </nav>
            <div className='p-6'>
                <Outlet />
            </div>
        </div>
    )
}

export default HomePage
