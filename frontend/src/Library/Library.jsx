
import { useState } from 'react';
import { Box, ToggleButton, ToggleButtonGroup } from '@mui/material';

import TopPlaylists from "./UserPlayLists";
import TopArtists from "./TopArtistsList";
import styles from './Library.styles';

const Library = () => {
  const [selectedList, setSelectedList] = useState('topPlaylists');
  const { libraryContainer, toggleButtonGroup} = styles;

  const handleChangeSelectedList = (event, newValue) => {
    setSelectedList(newValue);
  }

  const PlayListMap = {
    'topPlaylists': TopPlaylists,
    'topArtists': TopArtists
  }
  const PlayList = PlayListMap[selectedList];
  return (
    <div style={libraryContainer}>
      <Box sx={toggleButtonGroup}>
      <ToggleButtonGroup
        value={selectedList}
        exclusive
        onChange={handleChangeSelectedList}
        aria-label="Selected Library List"
      >
        <ToggleButton value="topPlaylists" aria-label="My Playlists">My Playlists</ToggleButton>
        <ToggleButton value="topArtists" aria-label="Top Artists">Top Artists</ToggleButton>

      </ToggleButtonGroup>
      </Box>
      <PlayList />
    </div>
  )
};

export default Library;