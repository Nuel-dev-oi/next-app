"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios, { AxiosError } from "axios";

export default function ResetPassword() {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [token, setToken] = useState("");

  function handleNewPassword(e: React.ChangeEvent<HTMLInputElement>) {
    setNewPassword(e.target.value);
  }
  function handleConfirmPassword(e: React.ChangeEvent<HTMLInputElement>) {
    setConfirmPassword(e.target.value);
  }

  const handleResetPassword = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      if (!newPassword || !confirmPassword) {
        throw new Error("Please enter New password and confirm the password");
      }
      if (newPassword !== confirmPassword) {
        throw new Error("Please enter same passwords for both fields");
      }
      if (!token) {
        router.push("/login");
      }

      const response = await axios.post("/api/users/resetpassword", {
        newPassword,
        token,
      });
      const data = response.data;
      console.log(data);
      if (data) {
        router.push("/resetpassword");
      }
      router.push("/login");
    } catch (err) {
      if (err instanceof Error) {
        console.log(err.message);
      } else if (err instanceof AxiosError) {
        console.error(err.response?.data);
      }
    }
  };

  useEffect(() => {
    const handleSetToken = () => {
      const urlToken = window.location.search.split("=")[1];
      setToken(decodeURIComponent(urlToken)  || "");
    };
    handleSetToken();
  }, []);

  return (
    <div className="flex flex-col justify-center item-center min-h-screen min-w-screen gap-4">
      <h3 className="text-2xl text-center text-orange-500">Reset Password</h3>
      <form
        onSubmit={(e) => handleResetPassword(e)}
        className="flex flex-col gap-2 justify-center items-center"
      >
        <div className="w-75.5 min-w-max h-full">
          <label className="flex w-full gap-2 justify-center items-center">
            <span className="flex-1 whitespace-nowrap">New Password:</span>
            <input
              type="password"
              placeholder="Type new Password"
              onChange={(e) => handleNewPassword(e)}
              value={newPassword}
              className="text-[12px] p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600"
            />
          </label>
        </div>
        <div className="w-75.5 min-w-max h-full">
          <label className="flex w-full gap-2 justify-center items-center">
            <span className="flex-1 whitespace-nowrap">Confirm Password: </span>
            <input
              type="password"
              placeholder="Confirm Password"
              onChange={(e) => handleConfirmPassword(e)}
              value={confirmPassword}
              className="text-[12px] p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600"
            />
          </label>
        </div>
        <button
          type="submit"
          className="cursor-pointer m-auto p-1 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600"
        >
          Reset password
        </button>
      </form>
    </div>
  );
}
