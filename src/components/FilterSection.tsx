import React, { useState } from 'react';
import { filterOptions, sortOptions } from '../mockData';

const FilterSection: React.FC = () => {
  const [filters, setFilters] = useState({
    ratings: 'All ratings',
    location: 'All locations',
    responseTime: 'All response times'
  });

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('Best match');


  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
    setOpenDropdown(null);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    setOpenDropdown(null);
  };

  return (
    <div className="px-4 py-10">
      <div className="max-w-7xl mx-auto">

        <div className="relative flex flex-col sm:flex-row items-center justify-between mb-4 min-h-[40px] w-full">
          <div className="hidden sm:block w-[59px] h-[32px]"></div>

          <h1 className="text-[24px] sm:text-3xl font-[600] font-poppins text-center w-full">
            Web Designer
          </h1>

          <button className="hidden sm:flex absolute left-0 bg-[#D9D9D9] text-gray-500 px-[29px] py-[3px] w-[59px] h-[32px] rounded-[4px] text-sm font-semibold items-center justify-center">
            Back
          </button>

          <p className="block sm:hidden font-poppins text-[#828282] text-[14px] font-[500] text-center w-full mt-2">
            Your Top 5 local professional matches are below. You can contact any of the professionals to get more information using the contact button.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-5">
          <button className="bg-[#00AFE3] text-white rounded-[4px] h-[32px] px-[20px] sm:px-[29px] w-[200px] py-[3px] text-[13px] sm:text-[15px] font-[500] font-poppins">
            Your matches
          </button>

          <button className="bg-black text-white px-[20px] sm:px-[29px] py-[3px] h-[32px] w-[150px] rounded-[4px] text-[13px] sm:text-[15px] font-[500] font-poppins">
            Replies
          </button>


        </div>

        <div className="bg-[#E3F6FC] px-4 py-4">
          <div className="block sm:hidden text-black font-[600] text-[20px] text-left mb-3">
            5 matches
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex flex-row flex-wrap sm:flex-nowrap gap-2 relative ">
              {Object.entries(filters).map(([key, value]) => (
                <div key={key} className="relative w-[200px] sm:w-auto ">
                  <button
                    onClick={() => setOpenDropdown(openDropdown === key ? null : key)}
                    className="flex items-center justify-between space-x-2 bg-white border border-[#D9D9D9] px-4 py-2 text-sm w-full"
                  >
                    <span>{value}</span>
                    <div
                      className={`w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-[#000000] transition-transform duration-200 ${openDropdown === key ? 'rotate-180' : ''
                        }`}
                    />
                  </button>

                  <div
                    className={`absolute top-full left-0 mt-1 w-full max-h-[188px] overflow-y-auto bg-white border border-gray-200 shadow-lg transition-all duration-200 ${openDropdown === key ? 'block z-50' : 'hidden'
                      }`}
                  >
                    {filterOptions[key as keyof typeof filterOptions].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleFilterChange(key, option)}
                        className="block w-full text-left px-4 h-[30px] text-[14px] text-black font-[400] hover:bg-gray-100"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div className="hidden sm:flex items-center text-black font-[600] text-[20px] ml-4 whitespace-nowrap">
                5 matches
              </div>
            </div>

            <div className="relative w-full sm:w-auto">
              <button
                onClick={() => setOpenDropdown(openDropdown === 'sort' ? null : 'sort')}
                className="flex items-center justify-between space-x-2 bg-white border border-gray-300 px-4 py-2 text-sm w-full"
              >
                <span>Sort by: {sortBy}</span>
                <div
                  className={`w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-[#000000] transition-transform duration-200 ${openDropdown === 'sort' ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {openDropdown === 'sort' && (
                <div className="absolute top-full left-0 mt-1 w-full max-h-[188px] overflow-y-auto bg-white border border-gray-200 shadow-lg z-50">
                  {sortOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleSortChange(option)}
                      className="block w-full text-left px-4 h-[30px] text-[14px] text-black font-[400] hover:bg-gray-100"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>

        <div className="bg-gradient-to-r from-cyan-400 to-cyan-600 text-white p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center">
          <p className="text-[16px] sm:text-[22px] leading-snug sm:leading-normal font-[400] font-poppins">
            <span className="text-[#FFF600] font-[600]">Recommended: </span>
            Request replies from your <span className="font-bold">top 5 matches</span> to hear back faster
          </p>
        </div>

        <div className="mt-4 sm:mt-6 text-center">
          <button className="bg-[#F74B00] text-white h-[40px] px-[29px] py-[3px] rounded-md text-[13px] sm:text-[18px] font-[500] font-poppins hover:bg-orange-600 transition">
            Request your best matches here
          </button>

        </div>
      </div>
    </div>
  );
};

export default FilterSection;
