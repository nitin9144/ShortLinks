// "use client"
import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <nav className='bg-purple-400 '>
        <ul className='flex justify-around'>
            <Link href="/"><li>Home</li></Link>
            <Link href="/shorten"><li>shorten</li></Link>
            <Link href="/home"><li>about</li></Link>
            <Link href="/home"><li>contact us</li></Link>
            <li className='flex gap-4'>
              <Link href="/shorten">try now</Link>
              <Link href="/">github</Link>
            </li>
        </ul>
    </nav>
  )
}

export default Navbar
