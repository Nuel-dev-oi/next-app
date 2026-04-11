"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import ForgetPassword from "@/src/components/forgetpassword/page";

export default function LoginPage() {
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
      const response = await axios.post("/api/users/login", user);
      console.info("Signup success", response.data);
      toast.success("Login success");
      router.push("/profile");
    } catch (err) {
      if (err instanceof Error) {
        console.log("Login failed", err.message);
        toast.error(err.message);
      }
      if (err instanceof AxiosError) {
        console.log(err.response?.data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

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
          <ForgetPassword email={user.email} />
        </div>
      </form>
      <Link href="/signup">Visit signup Page</Link>
    </div>
  );
}
