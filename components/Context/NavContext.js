'use client';
import { createContext, useContext, useState } from 'react';

const NavContext = createContext();

export function NavProvider({ children }) {
const [background, setbackground] = useState(false);


return (
    <NavContext.Provider value={{  background, setbackground  }}>
        {children}
    </NavContext.Provider>
);
}

export function useNavContext() {
return useContext(NavContext);
}