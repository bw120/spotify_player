const styles = {
    buttonStyles: ({ palette }) => ({
        borderRadius: '50%',
        margin: '05px',
        backgroundColor: palette.primary.main,
        transition: 'transform 225ms cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
            backgroundColor: palette.primary.main
        },
        '&.open': {
            transform: 'rotate(45deg)'
        },
        '& svg': {
            width: '100%',
            height: '100%',
        }
    }),
    navigationBox: {
        marginTop: '10px',
        padding: '10px 10px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '70px'
    },
    speedDial: {
        position: 'absolute',
        zIndex: 1000,
        top: '25px',
        left: '30px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',

        '& .MuiButtonBase-root': {
            width: '65px',
            height: '65px',
        }
    },
    navigationItem: {
        height: '70px',
        width: '56px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '30px',
        fontWeight: 'bold',
    }
};

export default styles;