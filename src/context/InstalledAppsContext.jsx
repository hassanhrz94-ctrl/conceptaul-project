import React, { createContext } from 'react';

const InstalledAppContext =createContext

const InstalledAppsContext = ({children}) => {

    const data ={
        name: "tasrif",
        age:33
    }
    return <InstalledAppContext.Provider value={data}>{children}</InstalledAppContext.Provider>
      
    
};

export default InstalledAppsContext;