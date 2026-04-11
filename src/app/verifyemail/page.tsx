"use client";
import axios, { AxiosError } from "axios";
import Link from "next/link";
import React, { useState, useEffect, useCallback } from "react";

export default function VerifyEmailPage() {
    const [token, setToken] = useState("");
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState(false);

    const verifyUserEmail = useCallback(async () => {
        try{
           await axios.post("/api/users/verifyemail", {token});
           setVerified(true);
        } catch(error) {
            setError(true);
            if (error instanceof AxiosError) {
                console.log(error.response?.data);
            }
        }
    }, [token]);

    useEffect(() => {
        const handleSetToken = () => {
            const urlToken = window.location.search.split("=")[1];
            setToken(urlToken || "");
        };

        handleSetToken();
    }, []);

    useEffect(() => {
        const handleVerifyUserEmail = () => {
            if (token.length > 0) {
                verifyUserEmail();
            }
        }
        handleVerifyUserEmail();
    }, [token, verifyUserEmail]);


    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-2xl">Verify Email</h1>
            <h2 className="p-2 bg-orange-500 text-black">{token ? `${token}` : "No token"}</h2>

            {verified && (
                <div>
                    <h2 className="text-2xl">Email 
                    Verified</h2>
                    <Link href="/login">Login</Link>
                </div>
            )}
            {error && (
                <div>
                    <h2 className="text-2xl bg-red-500 text-black">Error</h2>
                </div>
            )}
        </div>
    )

}