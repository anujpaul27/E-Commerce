import React, { use } from 'react';
import { Link } from 'react-router';

const ShowProductCard = ({ product }) => {
    const productsAc = use(product)
    const products = productsAc.products

    const addToCart = (e, items) => {
        e.preventDefault()
        e.stopPropagation();

        // 1. Retrieve existing products from localStorage, or start with an empty array if none exist
        const cartData = JSON.parse(localStorage.getItem('cart')) || [];

        // 2. Push the new product object into the array
        cartData.push(items)

        // 3. Convert the update array back into a json string
        const updatedItem = JSON.stringify(cartData)

        // 4. Repaid items save to the localStorage
        localStorage.setItem('cart',updatedItem)
    }


    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {products.map((product) => (
                <Link to={`product-details/${product.id}`}>
                    <div
                        key={product.id}
                        className="card bg-base-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group border-1 border-blue-400"
                    >
                        <figure className="relative overflow-hidden">
                            <img
                                src={product.images[0]}
                                alt={product.title}
                                className="h-50 w-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-3 right-3 badge badge-secondary badge-lg">
                                -20%
                            </div>
                        </figure>
                        <div className="card-body p-5">
                            <h3 className="card-title text-lg font-semibold line-clamp-2">
                                {product.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-2xl font-bold text-primary">${product.price}</span>
                                <span className="text-base-content/50 line-through text-sm">
                                    ${(product.price * 1.25).toFixed(0)}
                                </span>
                            </div>
                            <div className="card-actions justify-end mt-4">

                                <button onClick={(e) => addToCart(e, product)} className="btn btn-primary btn-sm md:btn-md gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>

                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
};

export default ShowProductCard;