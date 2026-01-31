import React, { useState } from 'react'
import { HiMagnifyingGlass, HiMiniXMark } from 'react-icons/hi2';

export default function SearchBar() {
    const [searchTerm, setSearchTerm] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    function handleSearchToggle() {
        setIsOpen(!isOpen);
    }

    function handleSearch(e) {
        e.preventDefault();
        console.log("Search Term:" , searchTerm)
        setIsOpen(false);
    }

    return (
        <div className={`flex items-center justify-center w-full transition-all duration-300 ${isOpen ? 'absolute top-0 left-0 w-full bg-white h-24 z-50' : 'w-auto'}`}>
            {
                isOpen
                    ?
                    (
                        <form className='relative flex item-center justify-center w-full '
                        onSubmit={handleSearch}
                        >
                            <div className='relative  w-1/2'>
                                <input
                                    type="text"
                                    placeholder='Searh Product'
                                    value={searchTerm}
                                    onChange={(e)=> setSearchTerm(e.target.value)}
                                    className='bg-gray-100 px-4 py-2 pl-2 pr-12 rounded-lg focus:outline-none w-full placeholder:text-gray-700 ' />

                                {/* Search Icon inside input */}
                                <button type='submit' className='absolute right-2 top-1/2 transform -translate-y-2 text-gray-600 hover:text-gray-800'>
                                    <HiMagnifyingGlass className='h-6 w-6 absolute right-3 text-gray-700 ' />
                                </button>
                            </div>

                            {/* Close Button */}
                            <button type='button' className='absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800' onClick={handleSearchToggle}>
                                <HiMiniXMark className='h-6 w-6 ' />
                            </button>
                        </form>
                    )
                    :
                    <button onClick={handleSearchToggle}>
                        <HiMagnifyingGlass className='h-6 w-6' />
                    </button>
            }
        </div>
    )
}
