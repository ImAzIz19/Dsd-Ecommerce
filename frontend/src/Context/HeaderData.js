import React, { createContext, useState, useEffect } from 'react';
const HeaderContext = createContext({});

export const HeaderProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const togglePopover = () => {
        setIsOpen(!isOpen);
    };
    useEffect(() => {
        document.body.classList.toggle('overflow-hidden', isOpen);

        return () => {
            document.body.classList.remove('overflow-hidden');
        };
    }, [isOpen]);
    const [Search, setSearch] = useState(false);

    const togglePopoverSearch = () => {
        setSearch(!Search);
    };
return (
    <HeaderContext.Provider value={{
        togglePopover,
        isOpen,
        setIsOpen,
        Search,
        togglePopoverSearch
    }}>
        {children}
    </HeaderContext.Provider>
);
};

export default HeaderContext;
