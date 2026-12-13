import { createContext, useContext, useState } from "react";

import { APP_SCREENS } from './constants'

const AppContext = createContext({});
const useAppContext = () => useContext(AppContext);

const AppProvider = ({ children }) => {
  const [token, setToken] = useState({});
  const [selectedScreen, setSelectedScreen] = useState(APP_SCREENS.PLAYER);
  const isLoggedIn = !!token.access_token;

  const value = { setToken, isLoggedIn, selectedScreen, setSelectedScreen }

  return (
    <AppContext.Provider value={value}>
      {typeof children === 'function' ? children({ ...value }) : children}
    </AppContext.Provider>
  );
};

export { useAppContext, AppProvider };
