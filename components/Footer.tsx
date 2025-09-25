
import React from 'react';
import Logo from './Logo';

// Fix: Removed React.FC from component definition.
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <Logo className="h-10 w-auto text-green-500" textColor="text-white" />
          <p className="mt-4 md:mt-0 text-center text-sm">
            &copy; {new Date().getFullYear()} Bafana Bucks. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;