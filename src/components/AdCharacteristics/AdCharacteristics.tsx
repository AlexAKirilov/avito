import React from "react";
import { Paper, Table, TableBody, TableCell, TableRow, Typography } from "@mui/material";
import "./AdCharacteristics.css";

interface AdCharacteristicsProps {
    characteristics?: Record<string, any>;
}

const AdCharacteristics: React.FC<AdCharacteristicsProps> = ({ characteristics }) => {
    if (!characteristics || Object.keys(characteristics).length === 0) {
        return null;
    }

    const entries = Object.entries(characteristics);

    return (
        <Paper className="paper">
            <Typography variant="h6">Характеристики</Typography>
            <Table>
                <TableBody>
                    
                    {entries.map(([key, val]) => (
                        <TableRow key={key}>
                            <TableCell>{key}</TableCell>
                            <TableCell>{String(val)}</TableCell>
                        </TableRow>
                    ))}

                </TableBody>
            </Table>
        </Paper>
    );
};

export default AdCharacteristics;

