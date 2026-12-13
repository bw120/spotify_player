import { useState, useEffect } from 'react';
import useWebSocket, { ReadyState } from 'react-use-websocket';

const DEVICE_WEBSOCKET_URL = process.env.REACT_APP_SPOTIFY_DEVICE_WEBSOCKET_URL;

const useDeviceEvents = () => {
    const [messageHistory, setMessageHistory] = useState([]);
    const { sendMessage, lastMessage, readyState } = useWebSocket(DEVICE_WEBSOCKET_URL, {
        shouldReconnect: (closeEvent) => true,
        reconnectInterval: 3000,
        reconnectAttempts: Infinity,
        retryOnError: true,
    });

    useEffect(() => {
        if (lastMessage !== null) {
            try {
                // consumers only read the latest message; keeping history grows memory unbounded
                setMessageHistory([JSON.parse(lastMessage.data) || {}]);
            } catch (e) {
                console.warn('Invalid websocket message', e);
            }
        }
    }, [lastMessage]);

    const connectionStatus = {
        [ReadyState.CONNECTING]: 'Connecting',
        [ReadyState.OPEN]: 'Open',
        [ReadyState.CLOSING]: 'Closing',
        [ReadyState.CLOSED]: 'Closed',
        [ReadyState.UNINSTANTIATED]: 'Uninstantiated',
    }[readyState];

    return { messages: messageHistory, sendMessage, connectionStatus }
}

export default useDeviceEvents;

