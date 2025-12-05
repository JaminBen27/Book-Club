import {useEffect, useState} from 'react'
import {useRouter} from "next/router";
import Head from 'next/head';
import Hotbar from "@/components/hotbar";
import {router} from "next/client";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export default function FriendsPage(){

    useEffect(() => {
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");
            if (!token) {
                router.push("/login");
            }
        }
    }, [router]);
return(
    <>
      <Head>
        <title>Friends</title>
      </Head>
      <main>
        <Hotbar />
      </main>
    <div>
        <h1 style={{ textAlign: 'center' }}>Friends</h1>
    </div>
    </>
)
}