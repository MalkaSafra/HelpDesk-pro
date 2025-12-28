import { useForm, Controller } from 'react-hook-form';
import { Box, TextField, MenuItem, Button } from '@mui/material';
import { type TicketCreate } from '../types/index';

interface TicketFormProps {
    onSubmit: (data: TicketCreate) => void;
    isSubmitting: boolean;
    defaultValues?: Partial<TicketCreate>;
    submitText?: string;
}

export const TicketForm = ({ onSubmit, isSubmitting, defaultValues, submitText = 'Submit' }: TicketFormProps) => {
    const { control, handleSubmit } = useForm<TicketCreate>({
        defaultValues: {
            subject: '',
            description: '',
            priority_id: 1,
            status_id: 1,
            ...defaultValues
        }
    });

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
            <Controller
                name="subject"
                control={control}
                rules={{ required: 'Subject is required' }}
                render={({ field, fieldState }) => (
                    <TextField {...field} label="Subject" fullWidth error={!!fieldState.error} helperText={fieldState.error?.message} />
                )}
            />
            <Controller
                name="description"
                control={control}
                rules={{ required: 'Description is required' }}
                render={({ field, fieldState }) => (
                    <TextField {...field} label="Description" fullWidth multiline rows={4} error={!!fieldState.error} helperText={fieldState.error?.message} />
                )}
            />
            <Controller
                name="priority_id"
                control={control}
                render={({ field }) => (
                    <TextField {...field} select label="Priority" fullWidth>
                        <MenuItem value={1}>Low</MenuItem>
                        <MenuItem value={2}>Medium</MenuItem>
                        <MenuItem value={3}>High</MenuItem>
                    </TextField>
                )}
            />
            <Button type="submit" variant="contained" disabled={isSubmitting} sx={{ mt: 2 }}>
                {isSubmitting ? 'Processing...' : submitText}
            </Button>
        </Box>
    );
};