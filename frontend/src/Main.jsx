import { useEffect } from "react";
import { Box } from "@mui/material";

import NavigationMenu from './NavigationMenu';
import { useAppContext } from "./AppContext";
import { PlayerProvider } from "./Player/PlayerContext";
import useDeviceEvents from "./Device/DeviceEvents";
import Player from './Player/Player'
import Library from './Library/Library';
import Search from './Search/Search';
import styles from './Main.styles';
import { APP_SCREENS } from "./constants";

const ScreenMap = {
  [APP_SCREENS.SEARCH]: Search,
  [APP_SCREENS.LIBRARY]: Library,
  [APP_SCREENS.PLAYER]: Player,
}

const Main = () => {
  const { selectedScreen, setSelectedScreen } = useAppContext();
  const { containerStyles, contentScreenStyles, menu, menuIcon } = styles;
  const handleNavChange = ({ screen }) => (e) => {
    e.preventDefault();
    setSelectedScreen(screen);
  }
  const SelectedScreen = ScreenMap[selectedScreen];
  const { sendMessage } = useDeviceEvents();

  useEffect(() => {
    const handleClick = () => {
      sendMessage(JSON.stringify({ event: 'wake', context: 'ui' }));
    };

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, [sendMessage]);

  return (
    <Box sx={containerStyles}>
      <Box sx={contentScreenStyles} >
        <PlayerProvider>
          <SelectedScreen />
        </PlayerProvider>
      </Box>

      <NavigationMenu selectedScreen={selectedScreen} handleNavChange={handleNavChange} />
    </Box>
  );
};

export default Main;
