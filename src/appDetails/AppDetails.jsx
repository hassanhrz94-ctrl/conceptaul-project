import React from 'react';
import { useLoaderData, useParams, useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const AppDetails = () => {

    const datas = useLoaderData();
    const { id } = useParams();
    const navigate = useNavigate();

    const expectedApp = datas.find(
        (data) => String(data.id) === id
    );

    const handleInstallApp = () => {

        const storedApps = JSON.parse(localStorage.getItem("installedApps")) || [];

        const alreadyExist = storedApps.find(app => app.id === expectedApp.id);

        if (alreadyExist) {
            toast.warning("App already installed ⚠️");
            return;
        }

        const updatedApps = [...storedApps, expectedApp];
        localStorage.setItem("installedApps", JSON.stringify(updatedApps));

        toast.success("App Installed Successfully ✅");

        // একটু delay দিয়ে redirect (toast দেখানোর জন্য)
        setTimeout(() => {
            navigate("/installedApps");
        }, 1000);
    };

    return (
        <div className="min-h-screen flex items-center justify-center  p-5">
            {
                expectedApp ? (
                    <div className="max-w-md w-full bg-white rounded-2xl shadow-lg overflow-hidden">
                        
                        <img 
                            src={expectedApp.image} 
                            alt="" 
                            className="w-full h-56 object-cover"
                        />

                        <div className="p-5">
                            <h2 className="text-2xl font-bold mb-2">
                                {expectedApp.name}
                            </h2>

                            <p className="text-gray-600 mb-4">
                                {expectedApp.description}
                            </p>

                            <button 
                                onClick={handleInstallApp}
                                className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition duration-300"
                            >
                                Install App
                            </button>
                        </div>

                    </div>
                ) : (
                    <p className="text-red-500 text-xl">No App Found</p>
                )
            }
        </div>
    );
};

export default AppDetails;