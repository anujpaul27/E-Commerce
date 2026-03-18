import { Suspense } from "react";
import ShowProductCard from "./ShowProductCard";


const product = async () => {
    const res = await fetch('https://dummyjson.com/products')
    return res.json();
}

export default function ProductSection() { 
    const products = product()

    return (
        <section className="py-16 px-4 md:px-8 lg:px-12 bg-base-200">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-4">Featured Products</h2>
                <p className="text-center text-base-content/70 mb-12 max-w-2xl mx-auto">
                    Discover our handpicked selection of bestsellers and new arrivals
                </p>

                <Suspense fallback={<p>loading..</p>}>
                    <ShowProductCard product={products} ></ShowProductCard>
                </Suspense>

                <div className="text-center mt-16">
                    <button className="btn btn-outline btn-lg px-12">View All Products</button>
                </div>
            </div>
        </section>
    );
}