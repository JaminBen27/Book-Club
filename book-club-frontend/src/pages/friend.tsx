import {useState} from 'react'
import {useRouter} from "next/router";
import Head from 'next/head';
import Hotbar from "@/components/hotbar";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export default function FriendsPage(){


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