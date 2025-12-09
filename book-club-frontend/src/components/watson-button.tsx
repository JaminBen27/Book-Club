import { Fab } from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import { useRouter } from "next/navigation";

export default function WatsonButton() {
  const router = useRouter();

  return (
    <Fab
      color="primary"
      onClick={() => router.push("/watson")}
      sx={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 2000,
        width: 56,
        height: 56,
        boxShadow: 4,
      }}
    >
      <ChatIcon />
    </Fab>
  );
}
