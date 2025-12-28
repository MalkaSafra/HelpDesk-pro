
import { Controller,  useForm } from "react-hook-form"
import TextField from '@mui/material/TextField';
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { useAuth } from "../context/useAuth";
import Loadbtn from "../components/loadBtn";
import { validateName, validateEmail, validatePassword } from "../utils/validations";
const LoadbtnTyped: any = Loadbtn;

export default function Registration() {
    const {registerUse} = useAuth();
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            Name: "",
            email: "",
            password: "",
        },
    })
    const onSubmit = (data: any) => registerUse(data.Name, data.email, data.password);


    return (
        <Container maxWidth="sm" sx={{ mt: 4 }} style={{ marginTop: '100px', gap: '20px' }} onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2} component="form" >
                <Controller
                    control={control}
                    rules={{
                        validate: (value) => {
                            const error = validateName(value);
                            return error || true;
                        }
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextField
                            id="outlined-name-input"
                            label="Full Name"
                            placeholder="Enter your full name"
                            type="text"
                            onBlur={onBlur}
                            onChange={(e) => onChange(e.target.value)}
                            value={value}
                            error={!!errors.Name}
                            helperText={errors.Name?.message || "Only letters and spaces allowed"}
                            required
                            fullWidth
                        />
                    )}
                    name="Name"
                />


                <Controller
                    control={control}
                    rules={{
                        validate: (value) => {
                            const error = validateEmail(value);
                            return error || true;
                        }
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (

                        <TextField
                            id="outlined-email-input"
                            onBlur={onBlur}
                            onChange={(e) => onChange(e.target.value)}
                            value={value}
                            label="Email Address"
                            type="email"
                            autoComplete="email"
                            placeholder="user@example.com"
                            error={!!errors.email}
                            helperText={errors.email?.message || "Enter a valid email address"}
                            required
                            fullWidth
                        />
                    )}
                    name="email"
                />

                <Controller
                    control={control}
                    rules={{
                        validate: (value) => {
                            const error = validatePassword(value);
                            return error || true;
                        }
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (

                        <TextField
                            id="outlined-password-input"
                            label="Password"
                            type="password"
                            autoComplete="new-password"
                            onBlur={onBlur}
                            onChange={(e) => onChange(e.target.value)}
                            value={value}
                            placeholder="Enter a secure password"
                            error={!!errors.password}
                            helperText={errors.password?.message || "Minimum 6 characters required"}
                            required
                            fullWidth
                        />
                    )}
                    name="password"
                />



                <LoadbtnTyped onClick={handleSubmit(onSubmit)}>register</LoadbtnTyped>
            </Stack>
            <p>already registered?<a href="/login">login</a></p>
        </Container>

    )
}

