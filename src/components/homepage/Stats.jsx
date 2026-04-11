import React from 'react';

const Stats = () => {
    return (
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
            
            <div className="max-w-6xl mx-auto text-center px-5">
                
                {/* Title */}
                <h2 className="text-3xl md:text-4xl font-bold mb-10">
                    Trusted By Millions, Built For You
                </h2>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    
                    {/* Stat 1 */}
                    <div>
                        <h3 className="text-4xl font-bold">29.6M</h3>
                        <p className="mt-2 text-sm opacity-80">
                            Total Downloads <br /> 21% More Than Last Month
                        </p>
                    </div>

                    {/* Stat 2 */}
                    <div>
                        <h3 className="text-4xl font-bold">906K</h3>
                        <p className="mt-2 text-sm opacity-80">
                            Total Reviews <br /> 45% More Than Last Month
                        </p>
                    </div>

                    {/* Stat 3 */}
                    <div>
                        <h3 className="text-4xl font-bold">132+</h3>
                        <p className="mt-2 text-sm opacity-80">
                            Active Apps <br /> 31 New Apps This Month
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Stats;