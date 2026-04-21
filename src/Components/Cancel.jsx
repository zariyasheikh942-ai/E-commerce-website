import React from 'react';

function Cancel() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full">
        {/* Cancel Icon */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
            <span className="text-4xl text-red-600">✕</span>
          </div>
          
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Payment Cancelled
          </h1>
          
          <p className="text-gray-600 mb-4">
            Your transaction was not completed successfully.
          </p>
        </div>

        {/* Troubleshooting Tips */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-yellow-800 mb-2">Common Issues:</h3>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Insufficient funds in your account</li>
            <li>• Incorrect card details entered</li>
            <li>• Payment method expired</li>
            <li>• Bank declined the transaction</li>
          </ul>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <button 
            onClick={() => window.location.href = '/payment'}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Try with Different Card
          </button>
          
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full border border-gray-300 text-gray-700 py-2 rounded hover:bg-gray-50 transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cancel;