
import React from 'react';

interface LogoProps {
  className?: string;
  textColor?: string;
}

// Fix: Removed React.FC from component definition.
const Logo = ({ 
  className = 'h-10 w-auto text-green-600',
  textColor = 'text-gray-800'
}: LogoProps) => {
  return (
    <div className="flex items-center space-x-3">
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Bafana Bucks Logo"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M15.5 2.5C15.5 3.32843 14.8284 4 14 4C13.1716 4 12.5 3.32843 12.5 2.5C12.5 1.67157 13.1716 1 14 1C14.8284 1 15.5 1.67157 15.5 2.5ZM9.5 2.5C9.5 3.32843 8.82843 4 8 4C7.17157 4 6.5 3.32843 6.5 2.5C6.5 1.67157 7.17157 1 8 1C8.82843 1 9.5 1.67157 9.5 2.5ZM19.2902 10.2088C20.2195 8.70777 20.3737 6.8369 19.6976 5.1643C19.0108 3.46204 17.5768 2.22345 15.894 1.83812C15.346 1.71353 14.675 2.08333 14.5 2.5C14.125 3.41667 13.125 4.5 12 4.5C10.875 4.5 9.875 3.41667 9.5 2.5C9.325 2.08333 8.65402 1.71353 8.10604 1.83812C6.42323 2.22345 4.9892 3.46204 4.30245 5.1643C3.62629 6.8369 3.78051 8.70777 4.70983 10.2088L4.71765 10.2205C6.0142 12.2106 8.79678 14.9926 11.5303 17.7261L11.5599 17.7557C11.8339 18.0297 12.1661 18.0297 12.4401 17.7557L12.4697 17.7261C15.2032 14.9926 17.9858 12.2106 19.2823 10.2205L19.2902 10.2088ZM12 23L10 17H14L12 23Z"
        />
      </svg>
      <span className={`font-bold text-2xl ${textColor}`}>Bafana Bucks</span>
    </div>
  );
};

export default Logo;