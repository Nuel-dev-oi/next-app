"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import ForgetPassword from "@/src/components/forgetpassword/page";

export default function LoginPage() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });

  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const onLogin = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      const response = await axios.post("/api/users/login", user);
      console.info("Signup success", response.data);
      setMessage(response.data.message);
      toast.success("Login success");
      router.push("/profile");
    } catch (err) {
      setMessage("");
      if (err instanceof Error) {
        console.log("Login failed", err.message);
        setError(err.message);
        toast.error(err.message);
      }
      if (err instanceof AxiosError) {
        console.log(err.response?.data);
        setError(err.response?.data?.error);
      }
    } finally {
      setLoading(false);
    }
  };

  const onSetError = (value: string) => {
    setError(value);
  };

  const onSetMessage = (value: string) => {
    setMessage(value);
  };

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  useEffect(() => {
    let messageId: number | undefined;
    let errorId: number | undefined;

    if (message) {
      messageId = window.setTimeout(() => {
        setMessage("");
        window.clearTimeout(messageId);
      }, 1500);
    }

    if (error) {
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
      <h1>{loading ? "Processing" : "Login"}</h1>
      <hr />
      <form className="flex flex-col gap-2">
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
        <div className="flex gap-2 justify-around items-center p-2">
          <button
            onClick={(e) => onLogin(e)}
            className="cursor-pointer m-auto p-1 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600"
          >
            {buttonDisabled ? "No Login" : "Login here"}
          </button>
          <ForgetPassword
            email={user.email}
            onSetError={onSetError}
            onSetMessage={onSetMessage}
          />
        </div>
      </form>
      <Link href="/signup">Visit signup Page</Link>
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
