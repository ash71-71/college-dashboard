import React from 'react'
import Image from 'next/image';

const Navbar = () => {
  return (
    <div className='flex items-center justify-between p-6 '>
        {/* search bar */}
     <div className='w-[300px] h-[40px] bg-slate-100 rounded-l-full rounded-r-full flex items-center px-2 p-4'>
    <img src="/search.png" alt="search" className='w-[20px] h-[20px] object-contain hidden sm:block' />
    <input 
        type="text" 
        placeholder='Search...' 
        className='bg-transparent ml-2 w-full outline-none border-none hidden sm:block border-b' 
    />
</div>


            {/* icons */}
            <div className='flex items-center'>
                <div className='w-[40px] h-[40px] rounded-full bg-slate-100 flex items-center justify-center mr-4'>
                    <img src="/mail.png" alt="notification" className='w-[20px] h-[20px] object-contain'/>
                </div>
                <div className='w-[40px] h-[40px] rounded-full bg-slate-100 flex items-center justify-center mr-4'>
                    <img src="/mail.png" alt="message" className='w-[20px] h-[20px] object-contain'/>
                </div>
                <div className='w-[40px] h-[40px] rounded-full bg-slate-100 flex items-center justify-center mr-4'>
                    <img src="/setting.png" alt="settings" className='w-[20px] h-[20px] object-contain'/>
                </div>
                <div className='flex items-center'>
                    <Image 
                        src="/avatar.png" 
                        alt="profile" 
                        width={32} 
                        height={32} 
                        className='rounded-full'
                    />
                    <span className='ml-2 font-medium'>John Doe</span>
                </div>
            </div>

    </div>
  )
}

export default Navbar;