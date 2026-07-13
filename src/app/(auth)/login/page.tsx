"use client";

import { useForm } from "react-hook-form";
import { Montserrat } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Eye, EyeOff, Key, Mail } from "lucide-react";
import { useState } from "react";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Define the form field types
interface LoginFormInputs {
  email: string;
  password: string;
}

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInputs>();

  const onSubmit = async (data: LoginFormInputs) => {
    // Simulate API login request
    console.log("Form Submitted:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
  };

  return (
    <main
      className={`flex min-h-[85vh] items-center justify-center px-4 py-12 sm:px-6 lg:px-8 ${montserrat.className}`}
    >
      <div className="w-full max-w-md space-y-8 border bg-card p-6 sm:p-8 rounded-xl shadow-sm">
        {/* Header / Branding */}
        <div className="flex flex-col items-center text-center">
          <Link href="/">
            <Image
              src="/icon.jpg"
              alt="Logo"
              width={60}
              height={60}
              className="h-14 w-14 object-contain mb-2"
            />
          </Link>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm text-foreground/60">
            Welcome back to Shree Durga Stationery
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email Field */}
          <div className="space-y-1">
            <label
              htmlFor="email"
              className="text-sm font-medium text-foreground/90"
            >
              Email
            </label>
            <InputGroup>
              <InputGroupInput
                id="email"
                type="text"
                placeholder="you@example.com"
                className={
                  errors.email
                    ? "border-destructive focus-visible:ring-destructive"
                    : ""
                }
                {...register("email", {
                  required: "Email address is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Please enter a valid email address",
                  },
                })}
              />
              <InputGroupAddon>
                <Mail />
              </InputGroupAddon>
            </InputGroup>
            {errors.email && (
              <p className="text-xs font-medium text-destructive mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-sm font-medium text-foreground/90"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-foreground/70 hover:underline hover:text-foreground"
              >
                Forgot password?
              </Link>
            </div>
            <InputGroup>
              <InputGroupInput
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className={
                  errors.password
                    ? "border-destructive focus-visible:ring-destructive"
                    : ""
                }
                {...register("password", {
                  required: "Password is required",
                })}
              />
              <InputGroupAddon>
                <Key />
              </InputGroupAddon>
              <InputGroupAddon
                align="inline-end"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <Eye /> : <EyeOff />}{" "}
              </InputGroupAddon>
            </InputGroup>
            {errors.password && (
              <p className="text-xs font-medium text-destructive mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full font-medium"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        {/* Footer / Context Link */}
        <p className="text-center text-sm text-foreground/60 pt-2">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="font-medium underline text-foreground hover:text-foreground/80"
          >
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
