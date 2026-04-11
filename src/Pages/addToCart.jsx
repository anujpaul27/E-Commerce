// src/pages/CartPage.jsx
import { useEffect, useState } from 'react';


export default function CartPage() {
    const [cartItems, setCartItems] = useState([]);
    const [promoCode, setPromoCode] = useState('');

    // Calculate totals
    const subtotal = cartItems?.reduce((sum, item) => {
        return sum + (item.price) * (item.quantity || 1);
    }, 0);

    const delivery = 0;
    const total = subtotal + delivery;

    const updateQuantity = (id, newQty = 1) => {
        if (newQty < 1) return;
        setCartItems(prev =>
            prev.map(item =>
                item.id === id ? { ...item, quantity: newQty } : item
            )
        );
    };

    useEffect(() => {
        const callLocalStorage = async () => {
            const initialCartItems = JSON.parse(localStorage.getItem('cart'));
            setCartItems(initialCartItems)
        }
        callLocalStorage()
    }, [])

    const removeItem = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));

        // update localStorage items after remove from cart 
        const updateLaterRemove = cartItems.filter(items => items.id !== id)
        localStorage.setItem('cart', JSON.stringify(updateLaterRemove))
        // console.log(updateLaterRemove);

    };

    return (
        <div className="min-h-screen bg-base-200 py-8 px-4 sm:px-6 lg:px-12">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold mb-10 text-center md:text-left">
                    Shopping Cart
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                    {/* LEFT: Order Summary - Items */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-base-100 rounded-2xl shadow-xl p-6 md:p-8">
                            <h2 className="text-2xl md:text-3xl font-semibold mb-8">Order Summary</h2>

                            <div className="space-y-8 divide-y divide-base-300">
                                {cartItems?.map(item => {
                                    const finalPrice = (item.price * (1 - item.discountPercentage / 100)).toFixed(2);
                                    const hasDiscount = item.discountPercentage > 0;

                                    return (
                                        <div
                                            key={item.id}
                                            className="pt-8 first:pt-0 flex flex-col sm:flex-row gap-6 sm:items-start"
                                        >
                                            {/* Image */}
                                            <div className="w-full sm:w-48 h-48 flex-shrink-0 rounded-xl overflow-hidden bg-base-200 border border-base-300">
                                                <img
                                                    src={item.thumbnail}
                                                    alt={item.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>

                                            {/* Details */}
                                            <div className="flex-1 space-y-4">

                                                {/* Product Title */}
                                                <div>
                                                    <h3 className="text-md md:text-xl font-semibold">{item.title}</h3>
                                                </div>


                                                {/* Price */}
                                                <div className="flex items-baseline gap-3">
                                                    <span className="text-xl font-bold text-primary">${finalPrice}</span>
                                                    {hasDiscount && (
                                                        <span className="text-base line-through opacity-60">
                                                            ${ item.price !==null && item.price.toFixed(2)}
                                                        </span>
                                                    )}
                                                </div>




                                                {/* Quantity & Remove */}
                                                <div className="flex flex-wrap items-center gap-6 mt-4">
                                                    <div className="flex items-center gap-3">
                                                        <label className="text-base font-medium">Qty:</label>
                                                        <div className="join">
                                                            <button
                                                                className="btn btn-outline join-item btn-sm"
                                                                onClick={() => updateQuantity(item.id, 1 - 1)}
                                                            >
                                                                −
                                                            </button>
                                                            <span className="btn btn-ghost join-item btn-sm pointer-events-none px-4">
                                                                {1}
                                                            </span>
                                                            <button
                                                                className="btn btn-outline join-item btn-sm"
                                                                onClick={() => updateQuantity(item.id, 1 + 1)

                                                                }

                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                    </div>

                                                    <button
                                                        className="btn btn-error btn-outline btn-sm"
                                                        onClick={() => removeItem(item.id)}
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Coupon */}
                            <div className="mt-10">
                                <div className="join w-full max-w-md">
                                    <input
                                        type="text"
                                        placeholder="Promo / Coupon Code"
                                        className="input input-bordered join-item flex-1"
                                        value={promoCode}
                                        onChange={e => setPromoCode(e.target.value)}
                                    />
                                    <button className="btn btn-neutral join-item">Apply</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Summary & Checkout */}
                    <div className="lg:col-span-1">
                        <div className="bg-base-100 rounded-2xl shadow-xl p-6 md:p-8 sticky top-8">
                            <h2 className="text-2xl font-semibold mb-6">Summary</h2>

                            <div className="space-y-4">
                                <div className="flex justify-between text-lg">
                                    <span>Subtotal ({cartItems?.length} items)</span>
                                    <span>${subtotal?.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-lg">
                                    <span>Delivery</span>
                                    <span className="text-success">Free</span>
                                </div>
                                <div className="divider"></div>
                                <div className="flex justify-between text-2xl font-bold">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            {/* Payment Options */}
                            <div className="mt-10">
                                <h3 className="font-semibold mb-4">Payment Method</h3>
                                <div className="space-y-3">
                                    <label className="label cursor-pointer justify-start gap-3">
                                        <input type="radio" name="payment" className="radio" defaultChecked />
                                        <span>Card Payment</span>
                                    </label>
                                    <label className="label cursor-pointer justify-start gap-3">
                                        <input type="radio" name="payment" className="radio" />
                                        <span>Payment on Delivery</span>
                                    </label>
                                    <label className="label cursor-pointer justify-start gap-3">
                                        <input type="radio" name="payment" className="radio" />
                                        <span>PayPal</span>
                                    </label>
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="mt-10 flex flex-col sm:flex-row gap-4">
                                <button className="btn btn-outline btn-lg flex-1">Cancel</button>
                                <button className="btn btn-primary btn-lg flex-1">Place Order</button>
                            </div>

                            <div>
                                <button>Add to cart </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}