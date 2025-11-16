import React from "react";
import { Box, Button, Paper, Typography } from "@mui/material";
import "./ModerationActions.css";

interface ModerationActionsProps {
    onApprove: () => void;
    onReject: () => void;
    onRequestChanges: () => void;
    isApproveLoading?: boolean;
    isRejectLoading?: boolean;
    isRevisionLoading?: boolean;
}

const ModerationActions: React.FC<ModerationActionsProps> = ({
    onApprove,
    onReject,
    onRequestChanges,
    isApproveLoading = false,
    isRejectLoading = false,
    isRevisionLoading = false,
}) => {
    return (
        <Paper className="paper">
            <Typography variant="h6">Действия</Typography>
            <Box className="actionsContainer">
                <Button
                    variant="contained"
                    color="success"
                    onClick={onApprove}
                    disabled={isApproveLoading}
                >
                    Одобрить
                </Button>
                <Button
                    variant="contained"
                    color="error"
                    onClick={onReject}
                    disabled={isRejectLoading}
                >
                    Отклонить
                </Button>
                <Button
                    variant="contained"
                    color="warning"
                    onClick={onRequestChanges}
                    disabled={isRevisionLoading}
                >
                    Доработка
                </Button>
            </Box>
        </Paper>
    );
};

export default ModerationActions;

