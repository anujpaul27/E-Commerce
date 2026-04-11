// src/pages/ProductDetails.jsx
import { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Context } from '../ContextAPI/Context';

export default function ProductDetails() {
  const { id } = useParams(); // e.g. /product/1
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mainImage, setMainImage] = useState('');
  const { addToCart } = useContext(Context)
  const Navigation = useNavigate()


  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        if (!res.ok) throw new Error('Product not found');
        const data = await res.json();
        setProduct(data);
        setMainImage(data.thumbnail || data.images?.[0] || '');
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-error text-xl">
        {error || 'Product not found'}
      </div>
    );
  }

  const discountedPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(2);

  return (
    <div className="min-h-screen bg-base-200 py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image Gallery */}
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-base-100">
              <img
                src={mainImage}
                alt={product.title}
                className="w-full h-auto object-cover max-h-[500px] lg:max-h-[600px]"
              />
            </div>

            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="carousel carousel-center max-w-full space-x-4 p-4 bg-base-100 rounded-2xl shadow">
                {product.images.map((img, idx) => (
                  <div
                    key={idx}
                    className={`carousel-item cursor-pointer rounded-xl overflow-hidden border-4 transition-all ${mainImage === img ? 'border-primary' : 'border-transparent'
                      }`}
                    onClick={() => setMainImage(img)}
                  >
                    <img
                      src={img}
                      alt={`${product.title} - ${idx + 1}`}
                      className="w-24 h-24 md:w-32 md:h-32 object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="badge badge-outline text-sm mb-3">{product.category}</div>
              <h1 className="text-4xl md:text-5xl font-bold">{product.title}</h1>
              {product.brand && (
                <p className="text-lg opacity-70 mt-1">by {product.brand}</p>
              )}
            </div>

            {/* Price & Rating */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-black text-primary">${discountedPrice}</span>
                {product.discountPercentage > 0 && (
                  <>
                    <span className="text-2xl line-through opacity-60">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="badge badge-secondary badge-lg">
                      {product.discountPercentage.toFixed(0)}% OFF
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 badge badge-outline gap-1 px-4 py-3">
                <div className="rating rating-sm">
                  {[...Array(5)].map((_, i) => (
                    <input
                      key={i}
                      type="radio"
                      name="rating"
                      className="mask mask-star-2 bg-orange-400"
                      defaultChecked={i < Math.round(product.rating)}
                      disabled
                    />
                  ))}
                </div>
                <span className="font-semibold">{product.rating.toFixed(1)}</span>
                <span className="text-sm opacity-70">
                  ({product.reviews?.length || 0} reviews)
                </span>
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-3 text-lg">
              <span className={`badge badge-lg ${product.stock > 10 ? 'badge-success' : product.stock > 0 ? 'badge-warning' : 'badge-error'}`}>
                {product.availabilityStatus}
              </span>
              <span>{product.stock} in stock</span>
            </div>

            {/* Description */}
            <div className="prose max-w-none">
              <p className="text-lg leading-relaxed">{product.description}</p>
            </div>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <div key={tag} className="badge badge-neutral badge-outline">
                    {tag}
                  </div>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button onClick={(e) => addToCart(e, product)} className="btn btn-primary btn-lg flex-1 text-lg">
                Add to Cart
              </button>
              <button onClick={(e) => {
                addToCart(e, product)
                Navigation('/add-to-cart')
              }} className="btn btn-outline btn-lg flex-1 text-lg">
                Buy Now
              </button>
            </div>

            {/* Specs */}
            <div className="collapse collapse-arrow bg-base-100 rounded-xl shadow">
              <input type="checkbox" defaultChecked />
              <div className="collapse-title text-xl font-medium">
                Product Specifications
              </div>
              <div className="collapse-content">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-base">
                  {product.weight && <div><strong>Weight:</strong> {product.weight}g</div>}
                  {product.dimensions && (
                    <div>
                      <strong>Dimensions:</strong> {product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth} cm
                    </div>
                  )}
                  {product.warrantyInformation && (
                    <div><strong>Warranty:</strong> {product.warrantyInformation}</div>
                  )}
                  {product.shippingInformation && (
                    <div><strong>Shipping:</strong> {product.shippingInformation}</div>
                  )}
                  {product.returnPolicy && (
                    <div><strong>Returns:</strong> {product.returnPolicy}</div>
                  )}
                  {product.minimumOrderQuantity && (
                    <div><strong>Min. Order:</strong> {product.minimumOrderQuantity} units</div>
                  )}
                  {product.sku && <div><strong>SKU:</strong> {product.sku}</div>}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        {product.reviews?.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Customer Reviews</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.reviews.map((review, idx) => (
                <div key={idx} className="card bg-base-100 shadow-xl">
                  <div className="card-body">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="rating rating-sm">
                        {[...Array(5)].map((_, i) => (
                          <input
                            key={i}
                            type="radio"
                            className="mask mask-star-2 bg-orange-400"
                            defaultChecked={i < review.rating}
                            disabled
                          />
                        ))}
                      </div>
                      <span className="font-semibold">{review.rating}/5</span>
                    </div>
                    <p className="text-lg">"{review.comment}"</p>
                    <div className="mt-4 opacity-70 text-sm">
                      — {review.reviewerName}, {new Date(review.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}