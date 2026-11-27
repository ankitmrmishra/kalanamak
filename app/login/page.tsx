"use client";
import React, { useState } from "react";
import { Mukta } from "next/font/google";
import { Wheat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

const mukta = Mukta({ weight: ["600"], subsets: ["devanagari"] });
// const PoppinsFont = Bricolage_Grotesque({
//   subsets: ["latin-ext"],
//   weight: ["600"],
// });

interface loginform {
  email: string;
  password: string;
}

export default function Page() {
  const [formState, setformState] = useState<loginform>({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const loadingToast = toast("logging in...", { duration: Infinity });

    try {
      const response = await fetch("/api/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      const result = await response.json();

      if (response.ok) {
        toast.dismiss(loadingToast);
        const successtoast = toast.success("Logged in successfully!");
        toast.dismiss(successtoast);
        toast.info("Redirecting...");
        router.push("/");
      } else {
        toast.dismiss(loadingToast);
        toast.error("Error Logging in", {
          description: result.error || "Unknown error occurred",
        });
      }
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error("Error occurred while Logging in");
      console.log(error);
    } finally {
      setLoading(false); // End loading
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setformState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <div className=" flex w-full   justify-center align-middle  items-center h-full  min-h-screen ">
      <div className="logincomponent bg-card w-[25rem] md:min-w-[30rem] md:mt-1 rounded-lg px-10 flex flex-col justify-between align-middle border border-border py-10 shadow-2xl">
        <div className="logo flex flex-col ">
          <div
            className={`logo ${mukta.className} text-primary flex justify-center items-center align-middle text-3xl gap-2 text-center`}
          >
            <span className="bg-primary rounded-full text-primary-foreground p-2">
              <Wheat />
            </span>
            कालानमक
          </div>
          <span className="text-2xl text-foreground py-5 font-semibold text-center w-full">
            Welcome Back <br /> Login to KalaNamak app
          </span>
        </div>
        <div className="form">
          <form action="" method="post" className=" flex flex-col  py-4 gap-5">
            <div className="">
              <span className="text-foreground">Email</span>
              <input
                onChange={handleChange}
                required
                type="email"
                name="email"
                id=""
                placeholder="example@gmail.com"
                className="w-full rounded-lg h-10 placeholder:text-muted-foreground text-foreground px-2 bg-background border border-input"
              />
            </div>
            <div className="">
              <span className="text-foreground">Password</span>
              <input
                onChange={handleChange}
                required
                type="password"
                name="password"
                id=""
                placeholder="************"
                className="w-full rounded-lg h-10 placeholder:text-muted-foreground text-foreground px-2 bg-background border border-input"
              />
            </div>
          </form>
        </div>
        <Button
          onClick={handleSubmit}
          className="w-full text-xl py-4 px-5 bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground"
        >
          {loading ? "Logging in..." : "LogIn"}
        </Button>
        <Separator className="my-4 bg-border" />
        <div className="text-sm">
          <span>
            Or
            <Link href={"/signup"} className="px-1 underline text-accent">
              Create a New Account
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
