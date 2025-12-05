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
  bio: string;
  avatarUrl: string | null;
};

export default function EditProfilePage() {
  const router = useRouter();

  const [username, setUsername] = useState<string | null>(null);

  // These hold what's currently stored in localStorage to use as placeholders
  const [storedFirstName, setStoredFirstName] = useState<string>("");
  const [storedLastName, setStoredLastName] = useState<string>("");
  const [storedBio, setStoredBio] = useState<String>("");
  const [storedAvatar, setStoredAvatar] = useState<String>("");

  const [values, setValues] = useState<EditableProfile>({
    firstName: "",            // start blank; user can type or overwrite
    lastName: "",
    bio: "",
    avatarUrl: "/placeholder.png",
  });
  const [avatarPreview, setAvatarPreview] = useState<string | null>("/placeholder.png");
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
      }
    }
  }, [router]);
  // Load localStorage values on client-side only
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUsername = localStorage.getItem("username");
      const lf = localStorage.getItem("firstName") || "";
      const ll = localStorage.getItem("lastName") || "";
      const lbio = localStorage.getItem("bio") || "";
      const lavatar = localStorage.getItem("avatarUrl") || "/placeholder.png";

      if (storedUsername) setUsername(storedUsername);
      setStoredFirstName(lf);
      setStoredLastName(ll);
      setStoredBio(lbio);
      setStoredAvatar(lavatar);

      setValues({
        firstName: lf,
        lastName: ll,
        bio: lbio,
        avatarUrl: lavatar
      });
    }
  }, []);

  // Validation (keep simple: only require names if you want Save enabled)
  const firstError = values.firstName.trim().length === 0;
  const lastError = values.lastName.trim().length === 0;
  const canSubmit = !firstError && !lastError && !saving;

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

  const onSave = () => {
    if (typeof window !== "undefined") {
      // Only save fields that the user actually typed
      if (values.firstName.trim().length > 0)
        localStorage.setItem("firstName", values.firstName.trim());
  
      if (values.lastName.trim().length > 0)
        localStorage.setItem("lastName", values.lastName.trim());
  
      localStorage.setItem("bio", values.bio || "");
  
      if (avatarPreview)
        localStorage.setItem("avatarUrl", avatarPreview);
  
      setSaving(true);
  
      router.push("/profile")
    }
  };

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
                  onClick={onSave}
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
                    alt={`${values.firstName || storedFirstName || "User"} ${values.lastName || storedLastName || ""}`}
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

        {/* Basic Info (email section removed) */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2 }}>Basic Information</Typography>
            <Grid container spacing={2}>
              <Grid>
                <TextField
                  label="First name"
                  placeholder={storedFirstName || ""}  // show what's in localStorage (if any)
                  fullWidth
                  value={values.firstName}
                  onChange={onChange("firstName")}
                />
              </Grid>

              <Grid>
                <TextField
                  label="Last name"
                  placeholder={storedLastName || ""}   // show what's in localStorage (if any)
                  fullWidth
                  value={values.lastName}
                  onChange={onChange("lastName")}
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
              <Button variant="contained" disabled={!canSubmit} onClick={onSave}>
                Save changes
              </Button>
            </span>
          </Tooltip>
        </Stack>
      </Container>
    </>
  );
}
