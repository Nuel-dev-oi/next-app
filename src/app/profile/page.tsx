"use client";
import axios from "axios";
//import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function ProfilePage() {
  const [id, setId] = useState("");
  const router = useRouter();
  const logout =async () => {
    try {
      await axios.get("/api/users/logout/");
      toast.success("Logout succesful");
      router.push("/login");
    } catch(err) {
      if (err instanceof Error) {
        console.error(err.message);
        toast.error(err.message);
      }
    }
  }

  const getUserDetails = async () => {
    try {
      const res = await axios.get("/api/users/me");
      console.log(res.data);
      setId(res.data.data._id);

    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p>Profile Page</p>
      <h2 className="mb-2 p-2 rounded bg-green-500">{id === "" ? "Nothing" : 
        <Link 
          href={`/profile/${id}`}
        > 
          { id }
        </Link>}
      </h2>
      <hr />
      <button
      onClick={logout} 
      className="cursor-pointer bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded flex justify-center items-center"
      >
        Logout
      </button>
      <button
      onClick={getUserDetails} 
      className="mt-2 cursor-pointer bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded flex justify-center items-center"
      >
        Get User Details
      </button>
    </div>
  );
}
