import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const Hero = () => {
  const { currentUser, openAuthModal } = useAuth();

  const handleCTAClick = () => {
    if (!currentUser) {
      openAuthModal();
    } else {
      // Future: Navigate to a dashboard or game page
      alert('Welcome back! The game area is coming soon.');
    }
  };
  
  return (
    <section 
      id="home"
      className="relative bg-green-600 text-white"
    >
      <div className="absolute inset-0 bg-black opacity-20"></div>
       <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: "url('https://picsum.photos/seed/southafrica/1920/1080')", opacity: '0.1' }}
      ></div>
      <div className="relative container mx-auto px-6 py-24 md:py-32 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 drop-shadow-lg">
          Welcome to Bafana Bucks
        </h1>
        <p className="text-lg md:text-2xl mb-8 max-w-3xl mx-auto drop-shadow-md">
          Your number one platform for winning amazing prizes and cash in South Africa.
          Your next big win is just a click away!
        </p>
        <button
          onClick={handleCTAClick}
          className="bg-white text-green-700 font-bold py-4 px-10 rounded-full text-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-110 inline-block shadow-lg"
        >
          Start Winning Today
        </button>
      </div>
    </section>
  );
};

export default Hero;