import { justifyContent } from "@mui/system";

const styles = {
    listContainer: {
        width: '100%',
        height: '100%',
        justifyContent: 'space-between',
        alignItems: 'stretch',
        display: 'flex',
        flexDirection: 'column',
    },
    fullWidth: {
        width: '100%',
        height: '100%'
    },
    list: {
        width: '50%'
    },
    listItem: ({ palette }) => ({
        flex: '1',
        maxWidth: 250,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        '& .MuiListItemText-secondary': {
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            fontStyle: 'italic',
            paddingLeft: '8px',
            color: palette.primary.main
        }

    }),
    paginationContainer: {
        justifyContent: "flex-end",
        alignItems: "center",
    }
};

export default styles;