const styles = {
    containerBox: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        color: '#fff',
        padding: 0,
        position: 'relative',
        height: '100%'
    },
    albumArtBox: {
        position: 'absolute',
        top: '-15px',
        height: '480px',
        '& img': {
            height: '100%',
            maskImage: 'linear-gradient(90deg,rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 10%, rgba(0, 0, 0, 1) 90%, rgba(0, 0, 0, 0) 100%)'
        }
    },
    controlWrapper: {
        zIndex: 1,
        width: '100%',
        padding: '15px 10px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'center',
        '&::after': {
            content: '""',
            maskImage: 'linear-gradient(rgba(0, 0, 0, 0.01) 0%, rgba(0, 0, 0, .95) 65%)',
            backgroundImage: 'url(/images/uuundulate.svg)',
            backgroundSize: '110%',
            backgroundPosition: 'center',
            width: '100%',
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: '-2'
        },
        '&::before': {
            content: '""',
            backgroundPosition: 'center',
            background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.01) 0%,  rgba(0, 0, 0, .70) 40%,rgba(0, 0, 0, .85) 60%)',
            width: '100%',
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: '-1'
        }
    },
    trackInfoBox: ({ palette }) => ({
        width: '100%',
        flexDirection: 'column',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        '& img': {
            height: 185,
            marginBottom: '5px'
        },
        '& .track-details': {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            maxWidth: '95%',
            filter: 'drop-shadow(3px 3px 3px black)',
            '& h1, & h2': {
                maxWidth: '100%',
                lineHeight: 1.7,
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis'
            },
            '& h1': {
                color: palette.text.primary
            },
            '& h2': {
                color: palette.text.secondary
            }
        }

    }),
    controlBox: {
        margin: '0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        '& button': {
            padding: 0
        }
    },
    sliderStyles: ({ palette, applyStyles }) => ({
        color: palette.primary.light,
        height: 12,
        width: '90%',
        '& .MuiSlider-thumb': {
            width: 20,
            height: 20,
            transition: '0.3s cubic-bezier(.47,1.64,.41,.8)',
            '&::before': {
                boxShadow: '0 2px 12px 0 rgba(0,0,0,0.4)',
            },
            '&:hover, &.Mui-focusVisible': {
                boxShadow: `0px 0px 0px 8px ${'rgb(0 0 0 / 16%)'}`
            },
            '&.Mui-active': {
                width: 25,
                height: 25,
            },
        },
        '& .MuiSlider-rail': {
            opacity: 0.30,
        },
        '&.MuiSlider-root': {
            padding: '10px 0'
        }
    }),
    playerIcons: ({ palette }) => ({
        fontSize: '80px',
        color: palette.secondary.main,
    }),
    trackTiming: {
        height: 24,
        width: '90%',
        display: 'flex',
        justifyContent: 'space-between'
    }
};

export default styles;