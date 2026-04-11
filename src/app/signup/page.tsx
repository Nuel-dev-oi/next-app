"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function SignUpPage() {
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

      const response = await axios.post("/api/users/signup", user);
      console.info("Signup success", response.data);
      router.push("/login");
    } catch (err) {
      console.log("Sigup failed", err);
      if (err instanceof Error) {
        toast.error(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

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
    </div>
  );
}
