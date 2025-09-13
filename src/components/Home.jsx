import React, { useState, useEffect, useContext } from 'react'
import CategoryContext from '../context/category'

export default function Home() {
    const { view } = useContext(CategoryContext);
    console.log(view);

    const [data, setData] = useState([]);
    
    useEffect(() => {
        const categoryview = async () => {
            try {
                const res = await fetch(`https://fakestoreapi.com/products/category/${view}`);
                if (res.ok) {
                    const categorydata = await res.json();
                    setData(categorydata);
                    console.log(categorydata);
                } else {
                    console.log("fetching error");
                }
            } catch (error) {
                console.log(error);
            }
        };
        categoryview();
    }, [view]);
    if (!data) {
        return <div className='text-3xl'>Loading...</div>;
    }
    else


    return (
        <div>
            <h2>Home - {view}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                {data.map((product) => (
                    <div key={product.id} className="border rounded-lg p-4 shadow-md">
                        <img 
                            src={product.image} 
                            alt={product.title}
                            className="w-full h-48 object-contain mb-2"
                        />
                        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.title}</h3>
                        <p className="text-gray-600 text-sm mb-2 line-clamp-3">{product.description}</p>
                        <div className="flex justify-between items-center">
                            <span className="text-xl font-bold text-green-600">${product.price}</span>
                            <div className="flex items-center">
                                <span className="text-yellow-500">★</span>
                                <span className="ml-1 text-sm">{product.rating.rate} ({product.rating.count})</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}