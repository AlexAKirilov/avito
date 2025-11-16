import React from "react";
import { Box, Chip, Paper, Typography } from "@mui/material";
import "./ModerationHistory.css";

interface ModerationHistoryItem {
    id: number;
    moderatorName: string;
    timestamp: string;
    action: string;
    reason?: string;
    comment?: string;
}

interface ModerationHistoryProps {
    history?: ModerationHistoryItem[];
}

const ModerationHistory: React.FC<ModerationHistoryProps> = ({ history }) => {
    if (!history || history.length === 0) {
        return null;
    }

    // TODO: сортировка по дате

    return (
        <Paper className="paper historyPaper">
            <Typography variant="h6">История модерации</Typography>
            {history.map((item) => (
                <Box key={item.id} className="historyItem">
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                        <Typography variant="body2">
                            <strong>{item.moderatorName}</strong>
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {new Date(item.timestamp).toLocaleString()}
                        </Typography>
                        <Chip
                            label={item.action}
                            color={
                                item.action === "approved" ? "success" :
                                item.action === "rejected" ? "error" : "warning"
                            }
                            size="small"
                        />
                    </Box>
                    {item.reason && item.reason.trim() && (
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            <strong>Причина:</strong> {item.reason}
                        </Typography>
                    )}
                    {item.comment && 
                     item.comment.trim() && 
                     item.reason === 'Другое' && (
                        <Typography variant="body2" color="text.secondary" sx={{ fontStyle: "italic" }}>
                            <strong>Комментарий:</strong> {item.comment}
                        </Typography>
                    )}
                </Box>
            ))}
        </Paper>
    );
};

export default ModerationHistory;

