import React from 'react'
import { RiDeleteBin3Line } from 'react-icons/ri';
// import { SiZabka } from 'react-icons/si';

export default function CartContent() {
    const cartProducts = [
        {
            productId: 1,
            name: "T-Shirt",
            Size: "M",
            color: "Red",
            quantity: 2,
            price: 499,
            image: "https://picsum.photos/200?random=1"
        },
        {
            productId: 2,
            name: "Jeans",
            Size: "L",
            color: "Blue",
            quantity: 1,
            price: 999,
            image: "https://picsum.photos/200?random=2"
        },
    ];
    return (
        <div>
            {
                cartProducts.map((product, index) => (

                    <div className="flex items-start justify-between py-4 border-b" key={index}>
                        <div className='flex items-start justify-between w-full'>
                            <img src={product.image} alt={product.name} className='w-20 h-24 object-cover mr-4 rounded' />
                            <div>
                                <h3>{product.name}</h3>
                                <p className='text-sm text-gray-500'>
                                    Size : {product.Size} | Color: {product.color}
                                </p>
                                <div className="flex items-center mt-2">
                                    <button className='border rounded px-2 py-1 text-xl font-medium'>-</button>
                                    <span className='mx-4'>{product.quantity}</span>
                                    <button className='border rounded px-2 py-1 text-xl font-medium'>+</button>
                                </div>
                            </div>
                            <div>
                                <p>${product.price}</p>
                                <button>
                                    <RiDeleteBin3Line className='h-6 w-6 mt-2 text-red-600'/>
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}
