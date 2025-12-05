import React, {useEffect, useState} from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import {
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {router} from "next/client";
import Link from "next/link";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export default function Home() {
  const [username, setUsername] = useState("");

  useEffect(() => {
    // Get username from localStorage when component mounts
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);
  const handleLogout = ()=> {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    router.push("/login");
  }
  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
      }
    }
  }, [router]);
  return (
      <>
        <Head>
          <title>Home</title>
        </Head>

        <main>
          <Stack sx={{ paddingTop: 5 }} alignItems="center" gap={2}>
            <Card sx={{ width: 600 }} elevation={4}>
              <CardContent>
                <Typography variant="h3" align="center">
                  Home
                </Typography>
                <Link href="/login">
                  <Button variant="contained" color="success">
                    Log In
                  </Button>
                </Link>
                <Typography variant="body1" color="text.secondary" align="center">
                  Welcome {username}!
                </Typography>
                <Button
                    variant="contained"
                    color="error"
                    onClick={handleLogout}
                    fullWidth
                    sx={{ mt: 2 }}
                >
                  Logout
                </Button>
              </CardContent>
            </Card>
          </Stack>
        </main>
      </>

  );
}