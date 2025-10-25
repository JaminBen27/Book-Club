import React, { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography
} from "@mui/material";
import { PhotoCamera } from "@mui/icons-material";
import Hotbar from "@/components/hotbar";

type EditableProfile = {
  firstName: string;
  lastName: string;
  email: string;
  bio: string;
  avatarUrl: string | null;
};

export default function EditProfilePage() {
  const router = useRouter();

  const [username, setUsername] = useState<string | null>(null);
  const [values, setValues] = useState<EditableProfile>({
    firstName: "First",
    lastName: "Last",
    email: "firstname.lastname@email.com",
    bio: "",
    avatarUrl: "/placeholder.png",
  });
  const [avatarPreview, setAvatarPreview] = useState<string | null>("/placeholder.png");
  const [saving, setSaving] = useState(false);

  // Load localStorage values on client-side only
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUsername = localStorage.getItem("username");
      const storedEmail = localStorage.getItem("email");

      if (storedUsername) setUsername(storedUsername);
      if (storedEmail) setValues((v) => ({ ...v, email: storedEmail }));
    }
  }, []);

  // Validation
  const firstError = values.firstName.trim().length === 0;
  const lastError = values.lastName.trim().length === 0;
  const emailError = values.email.trim().length === 0 || !values.email.includes("@");
  const canSubmit = !firstError && !lastError && !emailError && !saving;

  // Handlers
  const onPickAvatar: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAvatarPreview(url);
  };

  const onChange =
      (key: keyof EditableProfile) =>
          (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            setValues((v) => ({ ...v, [key]: e.target.value }));
          };

  const onCancel = () => router.push("/profile");

  return (
      <>
        <Head>
          <title>Edit Profile</title>
        </Head>
        <Hotbar />

        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Header */}
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Breadcrumbs aria-label="breadcrumb">
              <Link href="/profile" style={{ textDecoration: "none" }}>
                <Typography color="primary">Profile</Typography>
              </Link>
              <Typography color="text.primary">Edit</Typography>
            </Breadcrumbs>

            <Stack direction="row" spacing={1}>
              <Button variant="outlined" onClick={onCancel}>Cancel</Button>
              <Tooltip title="No functionality wired yet">
              <span>
                <Button
                    variant="contained"
                    disabled={!canSubmit}
                    onClick={() => setSaving(true)}
                >
                  Save changes
                </Button>
              </span>
              </Tooltip>
            </Stack>
          </Stack>

          {/* Avatar Card */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Grid container spacing={3} alignItems="center">
                <Grid>
                  <Box sx={{ position: "relative", width: 96, height: 96 }}>
                    <Avatar
                        src={avatarPreview ?? undefined}
                        alt={`${values.firstName} ${values.lastName}`}
                        sx={{ width: 96, height: 96 }}
                    />
                    <Tooltip title="Change photo">
                      <IconButton
                          component="label"
                          size="small"
                          sx={{
                            position: "absolute",
                            bottom: -8,
                            right: -8,
                            bgcolor: "background.paper",
                            border: "1px solid",
                            borderColor: "divider",
                          }}
                      >
                        <PhotoCamera fontSize="small" />
                        <input type="file" accept="image/*" hidden onChange={onPickAvatar} />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Grid>

                <Grid>
                  <Stack spacing={0.5}>
                    <Typography variant="h5" fontWeight={800}>{username || "Username"}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Update your basic info.
                    </Typography>
                  </Stack>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Basic Info */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Basic Information</Typography>
              <Grid container spacing={2}>
                <Grid>
                  <TextField
                      label="First name"
                      fullWidth
                      value={values.firstName}
                      onChange={onChange("firstName")}
                      error={firstError}
                      helperText={firstError ? "First name is required" : " "}
                  />
                </Grid>

                <Grid>
                  <TextField
                      label="Last name"
                      fullWidth
                      value={values.lastName}
                      onChange={onChange("lastName")}
                      error={lastError}
                      helperText={lastError ? "Last name is required" : " "}
                  />
                </Grid>

                <Grid>
                  <TextField
                      label="Email"
                      fullWidth
                      value={values.email}
                      onChange={onChange("email")}
                      error={emailError}
                      helperText={emailError ? "Please enter a valid email" : " "}
                  />
                </Grid>

                <Grid>
                  <TextField
                      label="Bio"
                      fullWidth
                      multiline
                      minRows={3}
                      value={values.bio}
                      onChange={onChange("bio")}
                      placeholder="Tell others about your reading tastes, favorite genres, etc."
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Password Card (placeholders) */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Change Password</Typography>
              <Grid container spacing={2}>
                <Grid>
                  <TextField type="password" label="Current password" fullWidth />
                </Grid>
                <Grid>
                  <TextField type="password" label="New password" fullWidth />
                </Grid>
                <Grid>
                  <TextField type="password" label="Confirm new password" fullWidth />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <Stack direction="row" justifyContent="flex-end" spacing={1}>
            <Button variant="outlined" onClick={onCancel}>Cancel</Button>
            <Tooltip title="No functionality wired yet">
            <span>
              <Button variant="contained" disabled={!canSubmit} onClick={() => setSaving(true)}>
                Save changes
              </Button>
            </span>
            </Tooltip>
          </Stack>
        </Container>
      </>
  );
}
