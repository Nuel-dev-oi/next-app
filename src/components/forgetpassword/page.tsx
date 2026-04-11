"use client";
import React from "react";
import axios, { AxiosError } from "axios";

export default function ForgetPassword({
  email,
  onSetError,
  onSetMessage,
}: {
  email: string;
  onSetError: (value: string) => void;
  onSetMessage: (value: string) => void;
}) {
  const handleResetPassword = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    e.preventDefault();

    try {
      if (!email) {
        throw new Error("Email field is required");
      }
      const response = await axios.post("/api/users/forgetpassword", { email });
      const data = response.data;
      if (data) {
        onSetError("");
        onSetMessage(data?.message);
        console.log(data);
      }
    } catch (err) {
      if (err instanceof Error) {
        onSetMessage("");
        onSetError(err.message);
        console.log(err.message);
      } else if (err instanceof AxiosError) {
        onSetMessage("");
        onSetError(err.response?.data?.error);
        console.error(err.response?.data);
      }
    }
  };

  return (
    <button
      onClick={(e) => handleResetPassword(e)}
      className="border bg-blue-500 rounded p-1 cursor-pointer text-[16px]"
    >
      Reset Password
    </button>
  );
}
