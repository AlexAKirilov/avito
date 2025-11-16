import React from "react";
import { Card, CardContent, CardMedia, Typography, Button } from "@mui/material";
import { Ad } from "../../types";
import "./AdCard.css";

interface AdCardProps {
    ad: Ad;
    onClick: () => void;
}

const AdCard: React.FC<AdCardProps> = ({ ad, onClick }) => {
    // const defaultImage = "/images/placeholder.png";
    let imageSrc = "/images/placeholder.png";
    if (ad.images && ad.images.length > 0) {
        imageSrc = ad.images[0];
    }

    const handleButtonClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onClick();
    };

    return (
        <Card className="card" onClick={onClick}>
            <CardMedia component="img" height="200" image={imageSrc} alt={ad.title} />
            <CardContent>
                <Typography variant="h6" noWrap>{ad.title}</Typography>
                <Typography variant="h5" color="primary">{ad.price} ₽</Typography>
                <Typography variant="body2" color="text.secondary">
                    {ad.category} • {new Date(ad.createdAt).toLocaleDateString()}
                </Typography>
                <Button 
                    variant="contained" 
                    color="success" 
                    style={{ marginTop: 8 }} 
                    fullWidth
                    onClick={handleButtonClick}
                >
                    Открыть
                </Button>
            </CardContent>
        </Card>
    );
};

export default AdCard;