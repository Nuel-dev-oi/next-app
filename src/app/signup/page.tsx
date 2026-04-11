"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";

export default function SignUpPage() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });

  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    const handleSetButton = () => {
      if (
        user.email.length > 0 &&
        user.password.length > 0 &&
        user.username.length > 0
      ) {
        setButtonDisabled(false);
      } else {
        setButtonDisabled(true);
      }
    };
    handleSetButton();
  }, [user]);

  const onSignup = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      const response = await axios.post("/api/users/signup", user);
      setMessage(response.data?.message);
      console.info("Signup success", response.data);

      router.push("/login");
    } catch (err) {
      console.log("Sigup failed", err);
      setMessage("");
      if (err instanceof Error) {
        setError(err.message);
        toast.error(err.message);
      }
      if (err instanceof AxiosError) {
        setError(err.response?.data.error);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let messageId: number | undefined;
    let errorId: number | undefined;

    if (message) {
      console.log("message timeout set");
      messageId = window.setTimeout(() => {
        setMessage("");
        window.clearTimeout(messageId);
      }, 1500);
    }

    if (error) {
      console.log("error timeout set");
      errorId = window.setTimeout(() => {
        setError("");
        window.clearTimeout(errorId);
      }, 1500);
    }

    return () => {
      if (messageId) {
        window.clearTimeout(messageId);
      }
      if (errorId) {
        window.clearTimeout(errorId);
      }
    };
  }, [message, error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 gap-2">
      <h1>{loading ? "Processing" : "Signup"}</h1>
      <hr />
      <form className="flex flex-col gap-2">
        <div className="flex w-full gap-2 justify-between items-center">
          <label htmlFor="username">username</label>
          <input
            className="text-[12px] p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600"
            id="username"
            type="text"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
            placeholder="username"
          />
        </div>

        <div className="flex w-full gap-2 justify-between items-center">
          <label htmlFor="email">email</label>
          <input
            className="text-[12px] p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600"
            id="email"
            type="text"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            placeholder="email"
          />
        </div>

        <div className="flex w-full gap-2 justify-between items-center">
          <label htmlFor="password">password</label>
          <input
            className="text-[12px] p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600"
            id="password"
            type="password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            placeholder="password"
          />
        </div>
        <button
          onClick={(e) => onSignup(e)}
          className="cursor-pointer m-auto p-1 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
        >
          {buttonDisabled ? "No Signup" : "Signup here"}
        </button>
      </form>
      <Link href="/login">Visit Login Page</Link>
      <div>
        {message && (
          <span className="font-bold text-orange-400 text-[14px]">
            {message}
          </span>
        )}
        {error && (
          <span className="font-bold text-orange-400 text-[14px]">{error}</span>
        )}
      </div>
    </div>
  );
}
