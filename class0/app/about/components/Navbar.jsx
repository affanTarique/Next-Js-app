import React from 'react';

const Navbar = () => {
    return (
        <div className='flex bg-blue-900 mb-10 text-xl justify-between items-center px-6 py-3'>
            <h3>Affan</h3>
            <div className='flex gap-6'>
                <h4>Home </h4>
                <h4>About </h4>
                <h4>Project </h4>


            </div>
        </div>
    )
}

export default Navbar;