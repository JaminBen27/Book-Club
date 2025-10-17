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
    Autocomplete
} from "@mui/material";
import Link from "next/link";
import { group } from "console";

export default function CreateClub() {
    const router = useRouter();
    const [clubName, setName] = useState("");
    const [description, setDescription] = useState("");
    const [currentBook, setCurrBook] = useState<{ label: string } | null>(null);
    const [members, setMembers] = useState<{label: string }[]>([]);

    //Hardcoded books for testing
    const bookOptions = [
        {label: "The Great Gatsby"},
        {label: "The Book Thief"},
        {label: "Flowers For Algernon"}
    ];

    //Hardcoded users for testing
    const users = [
        {label: "Mac"},
        {label: "Faith"},
        {label: "Emily"},
        {label: "Ben"},
        {label: "Anjan"}
    ]

    const createClub = () => {
        router.push("/clubs");
    }

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        try {
            const response = await fetch("http://localhost:8080/create/bookClub", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ clubName, description, currentBook }),
            });

            if (!response.ok) {
                alert(`Registration failed: ${response.status}`);
                return;
            }

            const data = await response.json();
            alert(`Group: ${clubName} created.`);
            router.push("/clubs");
        }
        catch (error) {
            console.error("Error during registration:", error);
            alert("An error occurred. Please try again later.");
        }
    }

    //Define a get books function

    return (
        <Box sx={{height: "100vh", display: "flex", flexDirection: "column", padding: 2}}>
            <Box sx={{flex: "15%", border: "2px solid blue", alignContent: "center"}}>
                <TextField 
                    fullWidth 
                    multiline
                    label="Group Name"
                    value={clubName}
                    onChange={(e) => setName(e.target.value)}
                />
            </Box>
       
            <Box sx={{flex: "85%", display: "flex", flexDirection: "row", border: "2px solid red"}}>

                <Box sx={{flex: "40%", pr: 2}}>
                    <Box sx={{
                        width: "100%",
                        height: 400,
                        border: "2px dashed grey",
                        display: "flex",
                        pb: 2,
                        justifyContent: "center",
                        alignContent: "center",
                        textAlign: "center"
                    }}>
                        <Typography 
                            color="text.primary">Add Image
                        </Typography>
                    </Box>

                </Box>


                <Box sx={{flex: "60%"}}>
                    
                    <Box sx={{pt: 2, pb: 2}}>
                        <Autocomplete
                            options={bookOptions}
                            getOptionLabel={(option) => option.label}
                            value={currentBook}
                            renderInput={(args) => <TextField {...args} label="Select Book"/>}
                            onChange={(
                                event: React.SyntheticEvent,
                                selectedOption: { label: string } | null
                            ) => setCurrBook(selectedOption)}
                        />
                    </Box>
                    
                    <Box sx={{pt: 1, pb: 2}}>
                        <Autocomplete
                            multiple
                            options={users}
                            getOptionLabel={(option) => option.label}
                            value={members}
                            renderInput={(args) => <TextField {...args} label="Select Members"/>}
                            onChange={(
                                event: React.SyntheticEvent,
                                selectedOptions: { label: string }[]
                            ) => setMembers(selectedOptions)}
                        />
                    </Box>
                    
                    <Box sx={{pt: 1, pb: 2}}>
                        <TextField
                            label="Description"
                            multiline
                            minRows={4}
                            fullWidth
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </Box>
                    
                    <Box sx={{pt: 1, display: "flex", alignContent: "center", justifyContent: "center"}}>
                        <Button color="info" onClick={createClub}>  
                            Create Club
                        </Button>
                    </Box>

                </Box>


            </Box>


        </Box>





        
    );
}