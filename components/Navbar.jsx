"use client"
import React from 'react'
import Link from 'next/link'
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname()
  const showNavbar = ["/", "/generate"].includes(pathname)
  return (
    <>{showNavbar && <nav className='bg-white w-[80vw] flex justify-between  absolute top-10 right-[10vw] rounded-full p-5'>
      <div className='bg-white flex gap-20 items-center'>
        <Link href={"/"}>
          <img loading="eager" src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/66634daccb34e6d65a41c76d_download.svg" alt="" className="nav-desktop-logo h-8"></img></Link>
        <ul className='flex gap-8'>
          <Link href='/'><li>Templates</li></Link>
          <Link href='/'><li>Marketplace</li></Link>
          <Link href='/'><li>Discover</li></Link>
          <Link href='/'><li>Pricing</li></Link>
          <Link href='/'><li>Learn</li></Link>
        </ul>
      </div>
      <div className='flex gap-2 font-bold'>
        <button className='login bg-gray-300 p-2 rounded-lg'>Log in</button>
        <button className='signup bg-gray-900 text-white rounded-full p-2'> Signup for Free</button>
      </div>
    </nav>
    }</>
  )
}

export default Navbar
