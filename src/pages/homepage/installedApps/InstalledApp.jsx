import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import RatingChart from './RatingChart';

const InstalledApp = () => {

    const [apps, setApps] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const storedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
        setApps(storedApps);
    }, []);

    // 🔥 Uninstall function
    const handleUninstall = (id) => {

        const updatedApps = apps.filter(app => app.id !== id);

        setApps(updatedApps);
        localStorage.setItem("installedApps", JSON.stringify(updatedApps));

        toast.error("App Uninstalled ❌");

        // 🔄 আগের page এ ফিরে যাবে
        setTimeout(() => {
            navigate("/apps");
        }, 1000);
    };

    return (
        <div className="min-h-screen  p-5">
            <h2 className="text-2xl font-bold mb-5 text-center">
                Installed Apps
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {
                    apps.length > 0 ? (
                        apps.map((app) => (
                            <div key={app.id} className="bg-white p-4 rounded-xl shadow">
                                
                                <img 
                                    src={app.image} 
                                    className="h-40 w-full object-cover rounded"
                                />

                                <h3 className="text-lg font-semibold mt-2">
                                    {app.name}
                                </h3>

                                <button 
                                    onClick={() => handleUninstall(app.id)}
                                    className="mt-3 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
                                >
                                    Uninstall
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="text-center col-span-3 text-gray-500">
                            No Installed Apps
                        </p>
                        
                    )
                    
                }
               
            </div>
             <RatingChart/>
        </div>
        
    );
};


export default InstalledApp;