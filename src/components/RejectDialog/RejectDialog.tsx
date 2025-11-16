import React from "react";
import {
    Box,
    Button,
    Checkbox,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    TextField,
} from "@mui/material";
import "./RejectDialog.css";

// const REJECT_REASONS_OLD = ["spam", "fraud", "other"];

const REJECT_REASONS = [
    "Запрещенный товар",
    "Неверная категория",
    "Некорректное описание",
    "Проблемы с фото",
    "Подозрение на мошенничество",
    "Другое",
] as const;

interface RejectDialogProps {
    open: boolean;
    reason: string;
    comment: string;
    onClose: () => void;
    onReasonChange: (reason: string) => void;
    onCommentChange: (comment: string) => void;
    onSubmit: () => void;
    isLoading?: boolean;
    title?: string;
}

const RejectDialog: React.FC<RejectDialogProps> = ({
    open,
    reason,
    comment,
    onClose,
    onReasonChange,
    onCommentChange,
    onSubmit,
    isLoading = false,
    title = "Отклонение",
}) => {
    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent>
                <Box className="dialogContent">
                    {REJECT_REASONS.map((r) => {
                        const handleChange = () => {
                            onReasonChange(r);
                            if (r !== "Другое") {
                                onCommentChange("");
                            }
                        };
                        return (
                            <FormControlLabel
                                key={r}
                                control={
                                    <Checkbox
                                        checked={reason === r}
                                        onChange={handleChange}
                                    />
                                }
                                label={r}
                            />
                        );
                    })}
                    {reason === "Другое" && (
                        <TextField
                            label="Укажите причину"
                            value={comment}
                            onChange={(e) => onCommentChange(e.target.value)}
                            multiline
                            rows={3}
                            fullWidth
                            required
                        />
                    )}
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} disabled={isLoading}>
                    Отмена
                </Button>
                <Button onClick={onSubmit} color="error" disabled={isLoading}>
                    Отправить
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default RejectDialog;

