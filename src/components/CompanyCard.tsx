import React from 'react';
import { Star } from 'lucide-react';
import verified from '../assets/verified .png';
import map from '../assets/location.png';
import arrow from '../assets/arrow.png';
import start from '../assets/star.svg';
import right from '../assets/right.svg';

interface CompanyCardProps {
  id: number;
  name: string;
  rating: number;
  reviewCount: number;
  location: string;
  distance: string;
  description: string;
  tags: string[];
  imageUrl: string;
  isVerified: boolean;
  isPremium?: boolean;
}

const CompanyCard: React.FC<CompanyCardProps> = ({
  name,
  reviewCount,
  distance,
  description,
  tags,
  imageUrl,
  isVerified,
}) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-6 h-6 ${index < rating
          ? 'text-yellow-400 fill-current'
          : 'text-gray-300'
          }`}
      />
    ));
  };

  return (
    <div className='flex flex-col md:flex-row '>
      <div className="bg-white shadow-sm hover:shadow-md transition-shadow p-4 flex flex-col md:flex-row relative">
        <div className="w-full md:w-[180px] flex-shrink-0">
          <img
            src={imageUrl}
            alt={`${name} workspace`}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 px-4 py-2 flex flex-col justify-between">
          <div className="flex items-start justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              {isVerified && (
                <img
                  src={verified}
                  alt="Verified"
                  className="w-[18px] h-[18px]"
                />
              )}
              <h3 className="text-[20px] font-poppins font-[600] text-black">{name}</h3>
            </div>
            <div className="flex items-center gap-2">
              {renderStars(5)}
              <span className="text-black text-[22px] font-[600] font-poppins">{reviewCount}</span>
            </div>
          </div>

          <div className="flex items-center text-[12px] font-poppins font-[600] text-black mt-1">
            <img src={map} alt="" className="mr-1" />
            <span>{distance}</span>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="text-xs font-[600] text-[#B3B3B3] border border-[#B3B3B3] px-3 py-1.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="text-sm text-[#828282] font-[500] mt-3 font-poppins leading-relaxed">
            {description}
          </p>

          <div className="mt-3 flex justify-between items-center gap-2 flex-wrap">
            <button className="text-[#00AFE3] text-xs md:text-sm font-poppins font-medium flex items-center gap-1 group">
              View Profile
              <img
                src={arrow}
                alt=""
                className="transition-transform duration-200 group-hover:translate-x-1.5 w-3 md:w-4"
              />
            </button>

            <button className="text-white bg-[#AAC9D2] px-2.5 py-1 md:px-3 md:py-1.5 font-poppins font-medium rounded-full text-xs md:text-sm flex items-center gap-1">
              <img src={start} alt="" className="w-3.5 md:w-4" />
              Quick to respond
            </button>
          </div>

        </div>
      </div>
      <div className="px-4 py-3 md:px-8 md:py-6 flex md:flex-col w-fit mt-4 md:mt-0 mx-auto md:w-[580px] gap-3 justify-center items-center bg-[#E4F8FF]">
        <img src={right} alt='' className='mb-1.5 w-6 md:w-auto' />
        <button className="w-full bg-[#00AFE3] px-3 md:px-4 text-white font-poppins font-[500] text-[14px] md:text-[18px] py-1.5 md:py-2 rounded hover:bg-[#009dcc] transition-colors">
          Request reply
        </button>
      </div>
    </div>

  );
};

export default CompanyCard;