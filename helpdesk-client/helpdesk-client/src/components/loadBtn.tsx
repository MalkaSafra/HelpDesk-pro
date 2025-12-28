import * as React from 'react';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { GlobalContext } from "../context/AuthContext";
interface LoadbtnProps {
    children: React.ReactNode;
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    sx?: object;
}
export default function Loadbtn({ children, onClick, sx }: LoadbtnProps) {
    const context = React.useContext(GlobalContext) as { state?: { isLoading?: boolean } } | null;
    const { state } = context ?? {};

    return (
        <div>

            <Box sx={{ '& > button': { m: 1 } }}>

                <Button

                    loading={state?.isLoading}
                    loadingPosition="end"
                    variant="contained"
                    onClick={onClick}
                    sx={sx}
                >
                    {children}
                </Button>

            </Box>
        </div>
    );
}
