const styles = {
    containerStyles: {
        width: 800,
        height: 480
    },
    contentScreenStyles: {
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        flexDirection: 'column'
    },
    menu: { 
        position: 'absolute', 
        top: 20, 
        left: 20,
        '& button': {
            width: '70px',
            height: '70px'
        }
    },
    menuIcon: {
        '& svg': {
            width: '70px',
            height: '70px'
        },
        '&.MuiSpeedDialIcon-root':{
            width: '70px',
            height: '70px'

        }
    }
};

export default styles;