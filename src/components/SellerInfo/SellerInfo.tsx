import React from "react";
import { Paper, Typography } from "@mui/material";
import "./SellerInfo.css";


interface Seller {
    name: string;
    rating?: number;
    totalAds?: number;
    registeredAt?: string;
}

interface SellerInfoProps {
    seller?: Seller;
}

const SellerInfo: React.FC<SellerInfoProps> = ({ seller }) => {
    if (!seller) {
        return null;
    }

    const registrationDate = seller.registeredAt 
        ? new Date(seller.registeredAt).toLocaleDateString()
        : null;

    return (
        <Paper className="paper">
            <Typography variant="h6">Продавец</Typography>
            <Typography>{seller.name}</Typography>
            {seller.rating !== undefined && (
                <Typography variant="body2">Рейтинг: {seller.rating}</Typography>
            )}
            {seller.totalAds !== undefined && (
                <Typography variant="body2">Объявлений: {seller.totalAds}</Typography>
            )}
            {registrationDate && (
                <Typography variant="body2" color="text.secondary">
                    Дата регистрации: {registrationDate}
                </Typography>
            )}
        </Paper>
    );
};

export default SellerInfo;

