import React from 'react';

function Success() {
  // Mock order details - replace with your actual data
  const orderDetails = {
    orderId: 'ORD-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
    amount: 249.99,
    date: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    paymentMethod: 'Credit Card •••• 4242',
    email: 'customer@example.com'
  };

  const handleDownloadReceipt = () => {
    alert('Receipt downloaded!');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Success Card */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Success Icon */}
          <div className="pt-8 pb-4">
            <div className="flex justify-center">
              <div className="bg-green-100 rounded-full p-3">
                {/* Simple checkmark using HTML/CSS */}
                <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            
            {/* Success Message */}
            <div className="text-center mt-4">
              <h1 className="text-2xl font-bold text-gray-800">Payment Successful!</h1>
              <p className="text-gray-600 mt-2">
                Thank you for your purchase. Your order has been confirmed.
              </p>
            </div>
          </div>

          {/* Order Details */}
          <div className="border-t border-gray-200 px-6 py-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Order ID:</span>
                <span className="font-medium text-gray-800">{orderDetails.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount Paid:</span>
                <span className="font-bold text-xl text-green-600">
                  ${orderDetails.amount}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date:</span>
                <span className="text-gray-800">{orderDetails.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method:</span>
                <span className="text-gray-800">{orderDetails.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Confirmation Email:</span>
                <span className="text-gray-800">{orderDetails.email}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bg-gray-50 px-6 py-4 space-y-3">
            <button
              onClick={handleDownloadReceipt}
              className="w-full bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-100 transition duration-200"
            >
              Download Receipt
            </button>
            
            <button
              onClick={() => window.location.href = '/'}
              className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200"
            >
              Back to Home
            </button>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>
            A confirmation email has been sent to your email address.
            <br />
            For questions, contact{' '}
            <a href="/support" className="text-blue-600 hover:underline">
              customer support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Success;