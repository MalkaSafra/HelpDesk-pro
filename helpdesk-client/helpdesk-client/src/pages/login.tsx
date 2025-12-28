
import { Controller,  useForm } from "react-hook-form"
import TextField from '@mui/material/TextField';
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { useAuth } from "../context/useAuth";
import Loadbtn from "../components/loadBtn";
import { validateEmail, validatePassword } from "../utils/validations";
const LoadbtnTyped: any = Loadbtn;


export default function Login() {

    const {loginUse} =useAuth();
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            email: "",
            password: "",
        },
    })
    const onSubmit = (data: any) => loginUse(data.email, data.password);


    return (
        
        <Container maxWidth="sm" sx={{ mt: 4 }} style={{ marginTop: '100px', gap: '20px' }} onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2} component="form" >
              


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
                            label="Email"
                            type="email"
                            autoComplete="current-email"
                            error={!!errors.email}
                            helperText={errors.email?.message || "Enter your email address"}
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
                            autoComplete="current-password"
                            onBlur={onBlur}
                            onChange={(e) => onChange(e.target.value)}
                            value={value}
                            error={!!errors.password}
                            helperText={errors.password?.message || "Minimum 6 characters"}
                            required
                            fullWidth
                        />
                    )}
                    name="password"
                />


               
               <LoadbtnTyped onClick={handleSubmit(onSubmit)}>login</LoadbtnTyped>
            </Stack>
            <p>don't have an account? <a href="/registration">register</a></p>
        </Container>

    )
}

