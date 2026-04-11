import React, { use, useContext } from 'react';
import { Link } from 'react-router';
import { Context } from '../ContextAPI/Context';
import { toast } from 'react-toastify';


const ShowProductCard = ({ product }) => {
    const productsAc = use(product)
    const products = productsAc.products
    const { addToCart } = useContext(Context)

    // React Tostify 
    const notify = () => {
        toast("Add to cart Success.");
    }

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-2 md:gap-8">
            {products.map((product) => (

                <Link key={product.id} to={`product-details/${product.id}`}>
                    <div
                        key={product.id}
                        className="card bg-base-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group border-1 border-blue-400"
                    >
                        <figure className="relative overflow-hidden">
                            <img
                                src={product.images[0]}
                                alt={product.title}
                                className="h-25 lg:h-40 w-full object-fill  group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-3 right-3 badge badge-secondary lg:badge-lg">
                                {product.discountPercentage.toFixed(0)}% OFF
                            </div>
                        </figure>
                        <div className="card-body p-5">
                            <h3 className="card-title text-sm lg:text-lg font-semibold line-clamp-2">
                                {product.title}
                            </h3>
                            <div className="flex items-center gap-2 lg:mt-1">
                                <span className="lg:text-2xl font-bold text-primary">$
                                    {(product.price * (1 - product.discountPercentage / 100)).toFixed(2)}
                                </span>
                                <span className="text-base-content/50 line-through text-sm">
                                    ${product.price.toFixed(2)}
                                </span>
                            </div>
                            <div className="card-actions justify-end md:mt-3 lg:mt-4">

                                <button onClick={(e) => {
                                    addToCart(e, product),
                                        notify()
                                }}
                                    className="btn btn-primary mx-auto  btn-xs lg:btn-sm md:btn-md ">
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