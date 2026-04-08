"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className='sticky top-0 z-50 bg-purple-700 text-white shadow-lg'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          <div className='logo font-bold text-2xl flex-shrink-0'>
            <Link href="/">ShortLinks</Link>
          </div>

          {/* Desktop Menu */}
          <div className='hidden md:block'>
            <ul className='flex items-center gap-6 font-medium'>
              <Link href="/"><li className='hover:text-purple-200 transition-colors'>Home</li></Link>
              <Link href="/shorten"><li className='hover:text-purple-200 transition-colors'>Shorten</li></Link>
              <div className='flex gap-3 ml-4'>
                <Link href="/shorten">
                  <button className='bg-purple-500 hover:bg-purple-400 px-4 py-2 rounded-lg font-bold transition-all'>
                    Try Now
                  </button>
                </Link>
                <Link href="https://github.com/nitin9144" target="_blank">
                  <button className='bg-white text-purple-700 hover:bg-gray-100 px-4 py-2 rounded-lg font-bold transition-all'>
                    GitHub
                  </button>
                </Link>
              </div>
            </ul>
          </div>

          {/* Mobile Hamburger Button */}
          <div className='md:hidden flex items-center'>
            <button onClick={() => setIsOpen(!isOpen)} className='p-2 rounded-md hover:bg-purple-600 focus:outline-none'>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='md:hidden bg-purple-800 px-4 pt-2 pb-6 space-y-4 border-t border-purple-600'>
          <Link href="/" onClick={() => setIsOpen(false)} className='block py-2 hover:text-purple-200'>Home</Link>
          <Link href="/shorten" onClick={() => setIsOpen(false)} className='block py-2 hover:text-purple-200'>Shorten</Link>
          <div className='flex flex-col gap-3 pt-2'>
            <Link href="/shorten" onClick={() => setIsOpen(false)}>
              <button className='w-full bg-purple-500 py-3 rounded-lg font-bold'>Try Now</button>
            </Link>
            <Link href="https://github.com/nitin9144" target="_blank">
              <button className='w-full bg-white text-purple-700 py-3 rounded-lg font-bold'>GitHub</button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
export default Navbar
