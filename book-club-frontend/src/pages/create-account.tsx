import React, { useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import {
    Button,
    Card,
    CardContent,
    Stack,
    TextField,
    Typography,
    Box,
    Alert,
    Snackbar
} from "@mui/material";
import Link from "next/link";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

// Validation functions
function validateUsername(username: string): string[] {
    const errors: string[] = [];

    if (!username || username.trim().length === 0) {
        errors.push("Username cannot be empty");
    } else {
        if (username.length < 3) {
            errors.push("Username must be at least 3 characters");
        }
        if (username.length > 20) {
            errors.push("Username must be 20 characters or less");
        }
        if (!/^[a-zA-Z0-9_]+$/.test(username)) {
            errors.push("Username can only contain letters, numbers, and underscores");
        }
    }

    return errors;
}

function validatePassword(password: string): string[] {
    const errors: string[] = [];

    if (!password) {
        errors.push("Password cannot be empty");
    } else {
        if (password.length < 8) {
            errors.push("Password must be at least 8 characters");
        }
        if (!/[A-Z]/.test(password)) {
            errors.push("Password must contain at least one uppercase letter");
        }
        if (!/[a-z]/.test(password)) {
            errors.push("Password must contain at least one lowercase letter");
        }
        if (!/[0-9]/.test(password)) {
            errors.push("Password must contain at least one number");
        }
    }

    return errors;
}

// Password requirements checker
interface PasswordRequirement {
    label: string;
    test: (password: string) => boolean;
}

const passwordRequirements: PasswordRequirement[] = [
    { label: "At least 8 characters", test: (pwd) => pwd.length >= 8 },
    { label: "One uppercase letter", test: (pwd) => /[A-Z]/.test(pwd) },
    { label: "One lowercase letter", test: (pwd) => /[a-z]/.test(pwd) },
    { label: "One number", test: (pwd) => /[0-9]/.test(pwd) },
];

export default function CreateAccount() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [usernameErrors, setUsernameErrors] = useState<string[]>([]);
    const [passwordErrors, setPasswordErrors] = useState<string[]>([]);
    const [confirmPasswordError, setConfirmPasswordError] = useState("");
    const [serverError, setServerError] = useState("");
    const [touched, setTouched] = useState({
        username: false,
        password: false,
        confirmPassword: false
    });
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">("error");

    const showSnackbar = (message: string, severity: "success" | "error" = "error") => {
        setSnackbarMessage(message);
        setSnackbarSeverity(severity);
        setSnackbarOpen(true);
    };

    const handleSnackbarClose = () => {
        setSnackbarOpen(false);
    };

    const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setUsername(value);
        if (touched.username) {
            setUsernameErrors(validateUsername(value));
        }
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setPassword(value);
        if (touched.password) {
            setPasswordErrors(validatePassword(value));
        }
        // Check if confirm password matches
        if (touched.confirmPassword && confirmPassword) {
            setConfirmPasswordError(value !== confirmPassword ? "Passwords do not match" : "");
        }
    };

    const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setConfirmPassword(value);
        if (touched.confirmPassword) {
            setConfirmPasswordError(value !== password ? "Passwords do not match" : "");
        }
    };

    const handleUsernameBlur = () => {
        setTouched(prev => ({ ...prev, username: true }));
        const errors = validateUsername(username);
        setUsernameErrors(errors);
        if (errors.length > 0) {
            showSnackbar(errors.join(". "));
        }
    };

    const handlePasswordBlur = () => {
        setTouched(prev => ({ ...prev, password: true }));
        const errors = validatePassword(password);
        setPasswordErrors(errors);
        if (errors.length > 0) {
            showSnackbar(errors.join(". "));
        }
    };

    const handleConfirmPasswordBlur = () => {
        setTouched(prev => ({ ...prev, confirmPassword: true }));
        const error = confirmPassword !== password ? "Passwords do not match" : "";
        setConfirmPasswordError(error);
        if (error) {
            showSnackbar(error);
        }
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setServerError("");

        // Mark all fields as touched
        setTouched({ username: true, password: true, confirmPassword: true });

        // Validate all fields
        const usernameErrs = validateUsername(username);
        const passwordErrs = validatePassword(password);
        const confirmError = password !== confirmPassword ? "Passwords do not match" : "";

        setUsernameErrors(usernameErrs);
        setPasswordErrors(passwordErrs);
        setConfirmPasswordError(confirmError);

        // If there are validation errors, don't submit
        if (usernameErrs.length > 0 || passwordErrs.length > 0 || confirmError) {
            const allErrors = [...usernameErrs, ...passwordErrs];
            if (confirmError) allErrors.push(confirmError);
            showSnackbar(allErrors.join(". "));
            return;
        }

        try {
            // Step 1: Register the user
            const registerResponse = await fetch(`${API_BASE_URL}/users/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            if (registerResponse.status === 500) {
                showSnackbar("Invalid username");
                return;
            }

            if (!registerResponse.ok) {
                const errorData = await registerResponse.json().catch(() => ({ message: 'Registration failed' }));
                showSnackbar(errorData.message || `Registration failed (${registerResponse.status})`);
                return;
            }

            const registerData = await registerResponse.json();

            // Step 2: Automatically log in the user
            const loginResponse = await fetch(`${API_BASE_URL}/users/authenticate`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            if (!loginResponse.ok) {
                // Registration succeeded but login failed - redirect to login page
                showSnackbar("Account created! Please log in.", "success");
                setTimeout(() => router.push("/login"), 1500);
                return;
            }

            const loginData = await loginResponse.json();

            // Step 3: Store credentials and redirect
            if (typeof window !== 'undefined') {
                localStorage.setItem('token', loginData.token);
                localStorage.setItem('username', username);

                showSnackbar(`Welcome ${username}! Account created successfully.`, "success");

                // Small delay to show success message before redirect
                setTimeout(() => {
                    const redirectPath = localStorage.getItem('redirectAfterLogin');

                    if (redirectPath) {
                        localStorage.removeItem('redirectAfterLogin');
                        router.push(redirectPath);
                    } else {
                        router.push("/home");
                    }
                }, 1000);
            }
        } catch (error) {
            console.error("Error during registration:", error);
            showSnackbar("An error occurred. Please try again later.");
        }
    };



    return (
        <>
            <Head>
                <title>Create Account</title>
            </Head>

            <main>
                <Stack sx={{ paddingTop: 5 }} alignItems="center" gap={2}>
                    <Card sx={{ width: 600 }} elevation={4}>
                        <CardContent>
                            <Stack alignItems="center" spacing={4} component="form" onSubmit={handleSubmit}>

                                <Typography variant="h3" align="center">
                                    Word Up
                                </Typography>
                                <Typography variant="h5" align="center">
                                    Create Account
                                </Typography>

                                {serverError && (
                                    <Alert severity="error" sx={{ width: '100%' }}>
                                        {serverError}
                                    </Alert>
                                )}

                                <Box sx={{ width: '100%' }}>
                                    <TextField
                                        label="Username"
                                        type="text"
                                        name="username"
                                        required
                                        fullWidth
                                        value={username}
                                        onChange={handleUsernameChange}
                                        onBlur={handleUsernameBlur}
                                        error={touched.username && usernameErrors.length > 0}
                                    />
                                    {touched.username && usernameErrors.length > 0 && (
                                        <Box sx={{ mt: 1 }}>
                                            {usernameErrors.map((error, index) => (
                                                <Typography key={index} variant="caption" color="error" display="block">
                                                    • {error}
                                                </Typography>
                                            ))}
                                        </Box>
                                    )}
                                </Box>

                                <Box sx={{ width: '100%' }}>
                                    <TextField
                                        label="Password"
                                        type="password"
                                        name="password"
                                        required
                                        fullWidth
                                        value={password}
                                        onChange={handlePasswordChange}
                                        onBlur={handlePasswordBlur}
                                        error={touched.password && passwordErrors.length > 0}
                                    />

                                    {/* Dynamic Password Requirements Box */}
                                    {password.length > 0 && (
                                        <Box
                                            sx={{
                                                mt: 2,
                                                border: '1px solid',
                                                borderRadius: 1,
                                            }}
                                        >
                                            <Typography variant="subtitle2" sx={{ mb: 1 }}>
                                                Password Requirements:
                                            </Typography>
                                            {passwordRequirements.map((requirement, index) => {
                                                const isMet = requirement.test(password);
                                                return (
                                                    <Box
                                                        key={index}
                                                        sx={{
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: 1,
                                                            mb: 0.5
                                                        }}
                                                    >
                                                        {isMet ? (
                                                            <CheckCircleIcon sx={{ fontSize: 18, color: 'success.main' }} />
                                                        ) : (
                                                            <CancelIcon sx={{ fontSize: 18, color: 'error.main' }} />
                                                        )}
                                                        <Typography
                                                            variant="caption"
                                                            sx={{
                                                                color: isMet ? 'success.main' : 'error.main',
                                                                textDecoration: isMet ? 'line-through' : 'none'
                                                            }}
                                                        >
                                                            {requirement.label}
                                                        </Typography>
                                                    </Box>
                                                );
                                            })}
                                        </Box>
                                    )}
                                </Box>

                                <Box sx={{ width: '100%' }}>
                                    <TextField
                                        label="Confirm Password"
                                        type="password"
                                        name="confirmPassword"
                                        required
                                        fullWidth
                                        value={confirmPassword}
                                        onChange={handleConfirmPasswordChange}
                                        onBlur={handleConfirmPasswordBlur}
                                        error={touched.confirmPassword && !!confirmPasswordError}
                                    />
                                    {touched.confirmPassword && confirmPasswordError && (
                                        <Box sx={{ mt: 1 }}>
                                            <Typography variant="caption" color="error" display="block">
                                                • {confirmPasswordError}
                                            </Typography>
                                        </Box>
                                    )}
                                </Box>

                                <Button
                                    type="submit"
                                    variant="contained"
                                    color="primary"
                                    fullWidth
                                    disabled={
                                        usernameErrors.length > 0 ||
                                        passwordErrors.length > 0 ||
                                        !!confirmPasswordError
                                    }
                                >
                                    Create New Account
                                </Button>

                                <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 0.5, alignItems: "center" }}>
                                    <Typography variant="h6" sx={{ fontSize: 12 }}>
                                        Already have an account?
                                    </Typography>
                                    <Link href="/login">
                                        <Button variant="text" color="info" fullWidth>
                                            Log In
                                        </Button>
                                    </Link>
                                </Box>
                            </Stack>
                        </CardContent>
                    </Card>
                </Stack>

                <Snackbar
                    open={snackbarOpen}
                    autoHideDuration={6000}
                    onClose={handleSnackbarClose}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                >
                    <Alert
                        onClose={handleSnackbarClose}
                        severity={snackbarSeverity}
                        sx={{ width: '100%' }}
                    >
                        {snackbarMessage}
                    </Alert>
                </Snackbar>
            </main>
        </>
    );
}