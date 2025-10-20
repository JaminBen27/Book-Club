import React, { useState } from "react";

interface JoinGroupProps {
  username: string;
  groupId: number;
}

export default function JoinGroupButton({ username, groupId }: JoinGroupProps) {
  const [message, setMessage] = useState("");

  const joinGroup = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/groupLog/join", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, groupId }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "Failed to join group");
      }

      setMessage("Successfully joined group!");
    } catch (error: any) {
      setMessage(error.message || "Error joining group.");
    }
  };

  return (
    <div>
      <button onClick={joinGroup}>Join Group</button>
      {message && <p>{message}</p>}
    </div>
  );
}
