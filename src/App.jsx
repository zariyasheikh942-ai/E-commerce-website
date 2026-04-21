import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router';
import Index from './Components/Index';
import Success from './Components/Success';
import Cancel from './Components/Cancel';
import Footer from './Components/Footer'

function App() {
  const product = [
  {
   id:1,
    name: "Wireless Headphones",
    price: 9.99,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMCvWDVmfI-I1NJP_jZGNXw95BsIPhuCqVbg&s"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 99.99,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQimqf0M41G02wpLqCuF1d2r8-E1F_maGezA&s"
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 4.99,
    image: "https://www.flipy.pk/cdn/shop/files/1_fd4481ac-76ac-4f1d-8e7d-8f03b549613a.png?v=1740406287&width=1946"
  },
  {
    id: 4,
    name: "USB-C Hub",
    price: 3.99,
    image: "https://static3.webx.pk/files/68529/Images/71jq-zqs6ol.-ac-sl1500--68529-0-040125032431103.jpg"
  },
  {
    id: 5,
    name: "Wireless Mouse",
    price: 9.99,
    image: "https://m.media-amazon.com/images/I/51KmxQjXBlL.jpg"
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    price: 7.99,
    image: "https://www.popsci.com/wp-content/uploads/2022/02/12/mechanical-keyboard-with-rbg.jpg"
  },
  {
    id: 7,
    name: "4K Monitor",
    price: 34.99,
    image: "https://sm.pcmag.com/pcmag_uk/photo/b/benq-pd322/benq-pd3225u_zz6z.jpg"
  },
  {
    id: 8,
    name: "Smartphone Stand",
    price: 15.99,
    image: "https://eveen.pk/cdn/shop/files/image_50cb415c-0462-47c9-96ed-e6197ae6e871.jpg?v=1714153675&width=1200"
  }
];


  return (
    <div>
     
      <Routes>
   <Route  path='/' element={
   
    <div>
       <Navbar />
      <h1 className="text-3xl md:text-5xl font-bold text-center text-gray-800 my-8">Our New Arrival</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
      {product.map((item, index) => (
        <Index key={index} product={item} />
      ))}
     
    </div>
     <Footer />
    </div>
   }   />
   <Route path='/success' element = {<Success />} />
   <Route path='/cancel' element = {<Cancel />} />

      </Routes>
    </div>
  )
}

export default App