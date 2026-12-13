import { useState, useEffect } from 'react'
import { IconButton, Box, Card } from '@mui/material';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';

import { setPlaybackVolume } from '../api/librespot/player';
import { usePlayerContext } from "./PlayerContext";
import usePlaybackEvents from "./PlaybackEvents";
import styles from './VolumeControl.styles';
import { SPOTIFY_EVENTS } from '../constants';

const { VOLUME } = SPOTIFY_EVENTS;
const VOLUME_STEP = 3;

const VolumeControl = () => {
    const { volumeControlBox, volumeControlItem, speedDial } = styles;
    const { updateState, playbackState: { device: { volume_percent } = {} } = {} } = usePlayerContext()
    const [volume, setVolume] = useState(10);
    const { messages } = usePlaybackEvents();
    const changeVolume = (newVolume) => {
        if (newVolume === volume) return;
        setVolume(newVolume);
        setPlaybackVolume(newVolume);
    };

    const increaseVolume = () => {
        changeVolume(Math.min(volume + VOLUME_STEP, 100));
    };

    const decreaseVolume = () => {
        changeVolume(Math.max(volume - VOLUME_STEP, 0));
    };

    useEffect(() => {
        setVolume(volume_percent);
    }, [volume_percent]);


    useEffect(() => {
        if ([VOLUME].includes(messages?.at(-1)?.event)) {
            updateState()
        }
    }, [messages]);

    return (<Box sx={speedDial}>
        <Card sx={volumeControlBox}>
            <IconButton color='tertiary' onClick={increaseVolume}>
                <AddRoundedIcon color="tertiary" />
            </IconButton>
            <Box sx={volumeControlItem}>
                <VolumeUpRoundedIcon />
                <span> {volume}%</span>
            </Box>
            <IconButton color='tertiary' onClick={decreaseVolume}>
                <RemoveRoundedIcon color="tertiary" />
            </IconButton>
        </Card>
    </Box>
    )
};



export default VolumeControl;