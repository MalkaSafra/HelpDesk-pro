import { useState } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Paper,
  Stack,
  alpha
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';

interface Option {
  id: number;
  name: string;
}

interface TicketActionProps {
  ticketId: number;
  title: string;
  selectLabel: string;
  buttonText: string;
  loadingText: string;
  options: Option[] | undefined;
  isLoading: boolean;
  onAction: (ticketId: number, optionId: number) => Promise<any>;
  successMessage: string;
  errorMessage: string;
  icon?: React.ReactNode;
}

export default function TicketAction({
  ticketId,
  title,
  selectLabel,
  buttonText,
  loadingText,
  options,
  isLoading,
  onAction,
  successMessage,
  errorMessage,
  icon
}: TicketActionProps) {
  const queryClient = useQueryClient();
  const [selectedOptionId, setSelectedOptionId] = useState<number | string>('');

  const mutation = useMutation({
    mutationFn: (optionId: number) => onAction(ticketId, optionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      setSelectedOptionId('');
      
      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: successMessage,
        timer: 1500,
        showConfirmButton: false
      });
    },
    onError: () => {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: errorMessage
      });
    }
  });

  const handleAction = () => {
    if (selectedOptionId) {
      mutation.mutate(Number(selectedOptionId));
    }
  };

  if (isLoading) return <Typography>{loadingText}</Typography>;

  return (
    <Paper 
      variant="outlined" 
      sx={{ 
        p: 3, 
        borderRadius: 3, 
        bgcolor: alpha('#f4f7fe', 0.5),
        borderStyle: 'dashed'
      }}
    >
      <Stack spacing={2}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1A2027' }}>
          {title}
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl fullWidth size="small">
            <InputLabel id="option-select-label">{selectLabel}</InputLabel>
            <Select
              labelId="option-select-label"
              value={selectedOptionId}
              label={selectLabel}
              onChange={(e) => setSelectedOptionId(e.target.value)}
              sx={{ borderRadius: 2, bgcolor: 'white' }}
            >
              {options?.map((option) => (
                <MenuItem key={option.id} value={option.id}>
                  {option.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            variant="contained"
            disabled={!selectedOptionId || mutation.isPending}
            onClick={handleAction}
            startIcon={icon}
            sx={{ 
              borderRadius: 2, 
              px: 3, 
              textTransform: 'none',
              whiteSpace: 'nowrap' 
            }}
          >
            {mutation.isPending ? `${buttonText.replace(/e$/, '')}ing...` : buttonText}
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
}

