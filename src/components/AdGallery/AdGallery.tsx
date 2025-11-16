import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import "./AdGallery.css";

interface AdGalleryProps {
    images?: string[];
}

const AdGallery: React.FC<AdGalleryProps> = ({ images }) => {
    if (!images || images.length === 0) {
        return null;
    }

    return (
        <Paper className="paper">
            <Typography variant="h6">Галерея</Typography>
            <Box className="gallery">
                {images.map((url: string, idx: number) => (
                    <img key={idx} src={url} alt={`Изображение ${idx + 1}`} className="galleryImage" />
                ))}
            </Box>
        </Paper>
    );
};

export default AdGallery;

