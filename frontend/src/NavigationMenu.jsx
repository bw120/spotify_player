import { useState } from 'react'
import { ClickAwayListener, Box, Card, Stack, SpeedDialAction, IconButton } from '@mui/material';

import MusicNoteIcon from '@mui/icons-material/MusicNote';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import PlaylistPlayRoundedIcon from '@mui/icons-material/PlaylistPlayRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';

import { APP_SCREENS } from "./constants";
import styles from './NavigationMenu.styles';

const Navigation = ({ handleNavChange, selectedScreen }) => {
    const { buttonStyles, buttonOpenStyles, navigationBox, navigationItem, speedDial } = styles;

    const [open, setOpen] = useState(false);
    const toggleOpen = () => setOpen(prevState => !prevState);
    const closeMenu = () => setOpen(false);

    const actions = [
        { icon: <SearchRoundedIcon color="secondary" fontSize="large" />, name: 'Search', screen: APP_SCREENS.SEARCH },
        { icon: <PlaylistPlayRoundedIcon color="secondary" fontSize="large" />, name: 'Music Library', screen: APP_SCREENS.LIBRARY },
        { icon: <MusicNoteIcon color="secondary" fontSize="large" />, name: 'Music Player', screen: APP_SCREENS.PLAYER }
    ].filter(action => action.screen !== selectedScreen);

    const handleNavgate = (action) => (e) => {
        e.preventDefault();
        handleNavChange(action)(e);
        closeMenu();
    };
    return (
        <ClickAwayListener onClickAway={closeMenu}>

            <Box sx={speedDial}>
                <IconButton className={open && 'open'} sx={buttonStyles} color='default' onClick={toggleOpen}>
                    <AddRoundedIcon />
                </IconButton>

                {open &&
                    <Card sx={navigationBox}>
                        {actions.map((action) => (
                            <Stack sx={navigationItem}>
                                <IconButton key={action.name}color='secondary' onClick={handleNavgate(action)}>
                                    {action.icon}
                                </IconButton>
                            </Stack>
                        ))}

                    </Card>}
            </Box>
        </ClickAwayListener >
    )
};

export default Navigation;