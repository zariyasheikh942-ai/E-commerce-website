import React from 'react'
import axios from 'axios'
import Navbar from './Navbar';

function Index({product}) {
    const handleCheckout = async() => {
        try{ 
            const response = await axios.post('http://localhost:4000/create-checkout-session', {
                product
            })
            window.location.href = response.data.url;
        } catch(error) {
            console.log("Check out: ", error);
        }
    }
    
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-48 object-cover"
            />
            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {product.name}
                </h3>
                <p className="text-xl font-bold text-blue-600 mb-4">
                    ${product.price}
                </p>
                <button 
                    onClick={handleCheckout}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
                >
                    Buy Now
                </button>
            </div>
        </div>
    )
}

export default Index