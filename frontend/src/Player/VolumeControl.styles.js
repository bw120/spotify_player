const styles = {
    buttonStyles: ({ palette }) => ({
        borderRadius: '50%',
        width: '50px',
        height: '50px',
        backgroundColor: palette.primary.main,
        transition: 'transform 225ms cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
            backgroundColor: palette.primary.main
        },
        '&.open': {
            transform: 'rotate(45deg)'
        }
    }),
    volumeControlBox: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        background: 'none',
        boxShadow: 'none'
    },
    speedDial: {
        zIndex: 5,
        position: 'absolute',
        top: 0,
        right: 15,
        '& .MuiButtonBase-root': {
            width: '85px',
            height: '85px',
            '& svg': {
                width: '100%',
                height: '100%'
            }
        },
        '& .MuiSpeedDialIcon-root': {
            width: '50px',
            height: '50px',
            '& svg': {
                width: '100%',
                height: '100%'
            }
        }
    },
    volumeControlItem: {
        width: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '25px',
        fontWeight: 'bold',
        '& svg': {
            marginRight: '5px',
            fontSize: '38px'
        }
    }
};

export default styles;