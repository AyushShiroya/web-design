import React from 'react';
import CompanyCard from './CompanyCard';
import { companies } from '../mockData';

const CompanyListings: React.FC = () => {

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="space-y-2 mb-8">
          {companies.map((company) => (
            <CompanyCard key={company.id} {...company} />
          ))}
        </div>

        <div className="text-center mb-8">
          <button className="bg-[#00AFE3] text-white h-[32px] px-12 md:px-8 font-poppins text-sm md:text-[20px] rounded-md hover:bg-cyan-600 transition-colors font-[500]">
            See More Professionals
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompanyListings;