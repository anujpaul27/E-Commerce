import React, { use } from 'react';
import ShowSearchCard from './ShowSearchCard';
import { Link } from 'react-router';

const SearchCard = ({ Products,closeModal }) => {

    const ProductInfo = use(Products).products

    return (
        <div>

            {ProductInfo.map(product =>
                <Link onClick={()=>closeModal()} to={`product-details/${product.id}`}
                    key={product.id}
                    className="flex bg-base-100 shadow-sm rounded-xl my-2  overflow-hidden hover:shadow-md transition-all duration-300 items-center h-32 md:h-36 group"
                >
                    {/* Image side - fixed width feel */}
                    <div className="w-32 md:w-40 flex-shrink-0 h-full bg-base-200 relative overflow-hidden">
                        <img
                            className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                            src={product.thumbnail || product.images?.[0] || "https://via.placeholder.com/160?text=No+Img"}
                            alt={product.title}
                            loading="lazy"
                        />


                    </div>

                    {/* Info side */}
                    <div className="flex-1 px-4 py-3 flex flex-col justify-between h-full">
                        <div>
                            <h2 className="text-lg font-semibold line-clamp-2 group-hover:text-primary transition-colors">
                                {product.title}
                            </h2>

                            {/* Brand + Category small */}
                            <div className="text-xs opacity-70 mt-0.5">
                                {product.brand ? `${product.brand} • ` : ""}
                                {product.category}
                            </div>
                        </div>





                        {/* Rating + Stock in one line */}
                        <div className="flex items-center justify-between mt-2 text-sm">

                            {/* Price area */}
                            <div className="flex items-baseline gap-2 mt-1">
                                <span className=" font-bold text-primary">Price: {product.price }৳</span>

                            </div>

                            {/* Rating stars */}
                            <div className="rating rating-xs ">
                                {[...Array(5)].map((_, i) => (
                                    <input
                                        key={i}
                                        type="radio"
                                        name={`rating-${product.id}`}
                                        className="mask mask-star-2 bg-orange-400"
                                        defaultChecked={i < Math.round(product.rating || 0)}
                                        readOnly
                                    />
                                ))}
                            </div>
                        </div>

                        <button className="btn btn-primary mx-auto w-1/2 btn-xs ">
                            Add to Cart
                        </button>


                    </div>
                </Link>

            )}
        </div>
    );
};

export default SearchCard;