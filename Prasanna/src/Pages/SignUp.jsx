import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from "react-router-dom";
// import apiRequest from '../Services/api';

const SignUp = () => {
  const [error, setError] = useState("")
   const [isLoading, setIsLoading] = useState(false)
   const navigate = useNavigate()
   
   const handleSubmit = async (e) => {
 
     e.preventDefault();
     setIsLoading(true)
     setError("")

     // basic way
     const formData = new FormData(e.target);
 
     const username = formData.get("username")
     const email = formData.get("email")
     const password = formData.get("password")

     //shortcut
    //  const formData = new FormData(e.target);
    // const inputs = Object.fromEntries(formData);
 
     try {
       const res = await apiRequest.post("/auth/register", {
         username,
         email,       
         password, 
         
       })
       console.log(res)
       navigate("/login")
     } catch (error) {
       setError(error.res?.data?.msg || "Something went wrong")
       console.log(error)
   } finally {
     setIsLoading(false)
   }
 
   }
 
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/9d3533b2-0e2b-40b2-95e0-ecd7979cc88b/a3873901-5b7c-46eb-b9fa-12fea5197bd3/IN-en-20240311-popsignuptwoweeks-perspective_alpha_website_large.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md px-10 py-12 bg-black bg-opacity-80 rounded-lg"
      >
        <h1 className="text-3xl font-bold mb-8">Sign Up</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="w-full px-4 py-3 bg-gray-700 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
              required
            />
          </div>
          
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full px-4 py-3 bg-gray-700 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
              required
            />
          </div>
          
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full px-4 py-3 bg-gray-700 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
              required
              minLength="6"
            />
          </div>
          
          
          <motion.button
          disabled={isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-3 bg-red-600 text-white font-semibold rounded hover:bg-red-700 transition-colors duration-300"
          >
            Get Started
          </motion.button>
          {error && <span className='text-red-500 text-sm'>{error}</span>}
        </form>
        
        <div className="mt-6 text-gray-400">
          <p>Already have an account? 
            <Link to="/login" className="text-white hover:underline ml-1">Sign in now</Link>.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUp;