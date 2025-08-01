import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { locations } from '../mockData';

const Header: React.FC = () => {
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('Chandler');

  return (
    <header className="bg-white shadow-sm border-b border-[#DEDEDE] px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <img src={logo} alt="Logo" />
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-[#1E2A2E] hover:text-gray-800 cursor-pointer">
            <span className="text-[16px] font-[500] hidden sm:block font-poppins pb-[5px] border-b-[2.8px] border-[#00AFE3]">
              My requests
            </span>
          </div>

          <div className="relative">
            <button
              onClick={() => setIsLocationOpen(!isLocationOpen)}
              className="flex items-center space-x-2 px-2 py-1 hover:bg-cyan-100 rounded-md transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center text-white font-semibold text-sm">
                {selectedLocation.charAt(0)}
              </div>

              <span className="text-sm font-medium text-gray-800">{selectedLocation}</span>

              <div
                className={`w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-cyan-500 transform transition-transform duration-200 ${isLocationOpen ? 'rotate-180' : 'rotate-0'
                  }`}
              ></div>
            </button>

            {isLocationOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                {locations.map((location) => (
                  <button
                    key={location}
                    onClick={() => {
                      setSelectedLocation(location);
                      setIsLocationOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 text-sm text-gray-700 transition-colors
                      ${location === selectedLocation ? 'bg-white cursor-default' : 'hover:bg-gray-50'}
                      first:rounded-t-md last:rounded-b-md`}
                  >
                    {location}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
