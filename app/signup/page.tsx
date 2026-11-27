"use client";
import React, { useState } from "react";
import { Mukta } from "next/font/google";
import { Wheat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useEmailVerificationStore } from "@/store/verification-store";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

const mukta = Mukta({ weight: ["600"], subsets: ["devanagari"] });

interface Formprops {
  email: string;
  password: string;
  Firstname: string;
  Lastname: string;
}

const Page = () => {
  const [formstate, setformstate] = useState<Formprops>({
    email: "",
    password: "",
    Firstname: "",
    Lastname: "",
  });
  const { setEmail, setTokenType } = useEmailVerificationStore();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); // Start loading

    const loadingToast = toast("Signing up...", { duration: Infinity });

    try {
      const response = await fetch("/api/user/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formstate),
      });

      const result = await response.json();

      if (response.ok) {
        setEmail(result.Newuser.email);

        setTokenType(result.Newuser.verifyToken);

        toast.dismiss(loadingToast);
        toast.success("Signed up successfully!", {
          description: "Please Verify Your Email",
        });
      } else {
        toast.dismiss(loadingToast);
        toast.error("Error signing up", {
          description: result.error || "Unknown error occurred",
        });
      }
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error("Error occurred while signing up");
      console.log(error);
    } finally {
      setLoading(false); // End loading
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setformstate({ ...formstate, [e.target.name]: e.target.value });
  };

  return (
    <div className=" px-2 flex w-full md:py-10 justify-center align-middle items-center  py-6 min-h-screen">
      <div className="logincomponent bg-card w-[25rem] md:min-w-[30rem] md:mt-1 rounded-lg px-10 flex flex-col justify-between align-middle border border-border py-10 shadow-2xl">
        <div className="logo flex flex-col justify-center align-middle items-center">
          <div
            className={`logo ${mukta.className} text-primary flex justify-center items-center align-middle text-3xl gap-2 text-center`}
          >
            <span className="bg-primary rounded-full text-primary-foreground p-2">
              <Wheat />
            </span>
            कालानमक
          </div>
          <span className="sm:text-2xl text-lg text-foreground py-2 font-semibold text-center md:w-96">
            Join KalaNamak to get the best Kalanamak rice at your doorstep.
          </span>
        </div>
        <div className="form">
          <form action="" method="post" className="flex flex-col py-4 gap-5">
            <div className="email">
              <span className="text-foreground">Email</span>
              <input
                onChange={handleChange}
                required
                type="email"
                name="email"
                placeholder="example@gmail.com"
                className="w-full rounded-lg h-10 placeholder:text-muted-foreground text-foreground px-2 bg-background border border-input"
              />
            </div>
            <div className="name flex gap-3 md:flex-row flex-col">
              <div className="w-full">
                <span className="text-foreground">First Name</span>
                <input
                  onChange={handleChange}
                  required
                  type="text"
                  name="Firstname"
                  placeholder="Yash"
                  className="w-full rounded-lg h-10 placeholder:text-muted-foreground text-foreground px-2 bg-background border border-input"
                />
              </div>
              <div className="w-full">
                <span className="text-foreground">Last Name</span>
                <input
                  onChange={handleChange}
                  required
                  type="text"
                  name="Lastname"
                  placeholder="Tripathi"
                  className="w-full rounded-lg h-10 placeholder:text-muted-foreground text-foreground px-2 bg-background border border-input"
                />
              </div>
            </div>
            <div className="password">
              <span className="text-foreground">Password</span>
              <input
                onChange={handleChange}
                required
                type="password"
                name="password"
                placeholder="************"
                className="w-full rounded-lg h-10 placeholder:text-muted-foreground text-foreground px-2 bg-background border border-input"
              />
            </div>
          </form>
        </div>
        <Button
          onClick={handleSubmit}
          disabled={loading}
          className={`w-full text-xl py-4 px-5 ${
            loading
              ? "bg-muted text-muted-foreground cursor-not-allowed"
              : "bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground"
          }`}
        >
          {loading ? "Signing Up..." : "SignUp"}
        </Button>
        <Separator className="my-4 bg-border" />
        <div className="text-sm">
          <span>
            Already a User?
            <Link href={"/login"} className="px-1 underline text-accent">
              Login here
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Page;
