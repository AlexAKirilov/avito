import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import "./AdInfo.css";

interface AdInfoProps {
    title: string;
    category: string;
    description: string;
}

const AdInfo: React.FC<AdInfoProps> = ({ title, category, description }) => {
    return (
        <Paper className="paper">
            <Typography variant="h4" gutterBottom>{title}</Typography>
            <Typography variant="body1" color="text.secondary" gutterBottom>
                Категория: {category}
            </Typography>
            <Typography variant="h6" gutterBottom>Описание</Typography>
            <Typography>{description}</Typography>
        </Paper>
    );
};

export default AdInfo;

