import React, { useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import {
  Box,
  Button,
  CircularProgress,
  Container,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import Hotbar from "@/components/hotbar";

type Role = "assistant" | "user" | "system";

interface ChatMessage {
  id: string;
  role: Exclude<Role, "system">;
  content: string;
}

const defaultMsg: ChatMessage[] = [
  {
    id: "assistant-welcome",
    role: "assistant",
    content:
      "Hey, I'm Watson and I can help provide book recommendations, summaries and answer any questions you have. How can I help you?",
  },
];

export default function Watson() {
  const [messages, setMessages] = useState<ChatMessage[]>(defaultMsg);
  const [userInput, setUserInput] = useState("");
  const systemPrompt =  "You are a warm, concise book club assistant who suggests questions, summaries, and reading recommendations based on the conversation. Your name is Watson";
  const model = "gpt-4o-mini";
  const temperature = 0.5;
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const canSend = useMemo(
    () => userInput.trim().length > 0 && !isSending,
    [userInput, isSending],
  );

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const resetConversation = () => {
    setMessages(defaultMsg);
    setUserInput("");
    setError(null);
  };

  const sendMessage = async () => {
    if (!canSend) return;

    const content = userInput.trim();
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    setUserInput("");
    setIsSending(true);
    setError(null);

    const payloadMessages = [
      { role: "system" as Role, content: systemPrompt },
      ...messages.map(({ role, content: existingContent }) => ({
        role,
        content: existingContent,
      })),
      { role: "user" as Role, content },
    ];

    try {
      const response = await fetch("/api/gpt-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: payloadMessages,
          model,
          temperature,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Request failed");
      }

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.reply ?? "No response generated.",
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      const fallback =
        err instanceof Error ? err.message : "Something went wrong.";
      setError(
        `${fallback} — ensure OPENAI_API_KEY is set on the server before retrying.`,
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  };

  const applySuggestedPrompt = (prompt: string) => {
    setUserInput(prompt);
  };

  const messageBubbleStyles = (role: Role) =>
    role === "assistant"
      ? {
          alignSelf: "flex-start"
        }
      : {
          alignSelf: "flex-end"
        };

  return (
    <>
      <Head>
        <title>Watson</title>
      </Head>

      <Hotbar />

      <Box
        sx={{
          minHeight: "100vh",
          py: 6,
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={3}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <Paper
                  elevation={6}
                  sx={{
                    p: 3,
                    height: { xs: "60vh", md: "70vh" },
                    display: "flex",
                    flexDirection: "column",
                    border: "1px solid rgba(144,202,249,0.12)"
                  }}
                >
                  <Stack
                    spacing={2}
                    sx={{
                      flex: 1,
                      overflowY: "auto",
                      pr: 1,
                    }}
                  >
                    {messages.map((message) => (
                      <Box
                        key={message.id}
                        component={Paper}
                        variant="outlined"
                        sx={{
                          p: 2,
                          maxWidth: "90%",
                          ...messageBubbleStyles(message.role),
                        }}
                      >
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ textTransform: "uppercase", letterSpacing: 1 }}
                        >
                          {message.role == "assistant" ? "Watson" : "You"}
                        </Typography>
                        <Typography variant="body1" sx={{ mt: 0.5, whiteSpace: "pre-wrap" }}>
                          {message.content}
                        </Typography>
                      </Box>
                    ))}

                    {isSending && (
                      <Stack direction="row" spacing={1} alignItems="center">
                        <CircularProgress size={18} />
                        <Typography variant="body2" color="text.secondary">
                          Thinking...
                        </Typography>
                      </Stack>
                    )}
                    <div ref={chatEndRef} />
                  </Stack>
                </Paper>
              </Grid>
            </Grid>

            <Paper
              elevation={8}
              sx={{
                p: 2.5,
                border: "1px solid rgba(144,202,249,0.12)"
              }}
            >
              <Stack direction={{ xs: "column", md: "row" }} spacing={1.5} alignItems="flex-end">
                <TextField
                  label="Message"
                  placeholder="Ask for a summary, new discussion angles, or recommendations..."
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  fullWidth
                  multiline
                  minRows={2}
                />
                <Button
                  variant="contained"
                  color="primary"
                  endIcon={<SendRoundedIcon />}
                  disabled={!canSend}
                  onClick={sendMessage}
                  sx={{ minWidth: { xs: "100%", md: 140 }, height: 48 }}
                >
                  Send
                </Button>
              </Stack>
            </Paper>
          </Stack>
        </Container>
      </Box>
    </>
  );
}
