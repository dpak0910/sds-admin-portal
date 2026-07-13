"use client";

import { useForm } from "react-hook-form";
import { Montserrat } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Eye,
  EyeOff,
  Key,
  Mail,
  User,
  Phone,
  MapPin,
  Building,
} from "lucide-react";
import { useState } from "react";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Define the expanded form field types
interface SignupFormInputs {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  password: string;
  confirmPassword: string;
}

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormInputs>();

  // Watch password field to check alignment with confirm password input
  const passwordValue = watch("password");

  const onSubmit = async (data: SignupFormInputs) => {
    // Simulate API registration request
    console.log("Signup Form Submitted:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
  };

  return (
    <main
      className={`flex min-h-[90vh] items-center justify-center px-4 py-12 sm:px-6 lg:px-8 ${montserrat.className}`}
    >
      {/* Slightly increased max-width to md/lg boundary to handle double-column layouts gracefully on wider monitors */}
      <div className="w-full max-w-xl space-y-8 border bg-card p-6 sm:p-8 rounded-xl shadow-sm">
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
            Create a new account
          </h2>
          <p className="mt-2 text-sm text-foreground/60">
            Join Shree Durga Stationery today
          </p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Grid setup splits fields into 2 columns on desktop for better readability */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name Field */}
            <div className="space-y-1">
              <label
                htmlFor="name"
                className="text-sm font-medium text-foreground/90"
              >
                Full Name
              </label>
              <InputGroup>
                <InputGroupInput
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  className={
                    errors.name
                      ? "border-destructive focus-visible:ring-destructive"
                      : ""
                  }
                  {...register("name", { required: "Name is required" })}
                />
                <InputGroupAddon>
                  <User />
                </InputGroupAddon>
              </InputGroup>
              {errors.name && (
                <p className="text-xs font-medium text-destructive mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-1">
              <label
                htmlFor="email"
                className="text-sm font-medium text-foreground/90"
              >
                Email Address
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

            {/* Phone Number Field */}
            <div className="space-y-1">
              <label
                htmlFor="phone"
                className="text-sm font-medium text-foreground/90"
              >
                Phone Number
              </label>
              <InputGroup>
                <InputGroupInput
                  id="phone"
                  type="tel"
                  placeholder="9876543210"
                  className={
                    errors.phone
                      ? "border-destructive focus-visible:ring-destructive"
                      : ""
                  }
                  {...register("phone", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Please enter a valid 10-digit phone number",
                    },
                  })}
                />
                <InputGroupAddon>
                  <Phone />
                </InputGroupAddon>
              </InputGroup>
              {errors.phone && (
                <p className="text-xs font-medium text-destructive mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/* City Field */}
            <div className="space-y-1">
              <label
                htmlFor="city"
                className="text-sm font-medium text-foreground/90"
              >
                City
              </label>
              <InputGroup>
                <InputGroupInput
                  id="city"
                  type="text"
                  placeholder="Ghaziabad"
                  className={
                    errors.city
                      ? "border-destructive focus-visible:ring-destructive"
                      : ""
                  }
                  {...register("city", { required: "City is required" })}
                />
                <InputGroupAddon>
                  <Building />
                </InputGroupAddon>
              </InputGroup>
              {errors.city && (
                <p className="text-xs font-medium text-destructive mt-1">
                  {errors.city.message}
                </p>
              )}
            </div>
          </div>

          {/* Full Address Field (Spans full width) */}
          <div className="space-y-1">
            <label
              htmlFor="address"
              className="text-sm font-medium text-foreground/90"
            >
              Address
            </label>
            <InputGroup>
              <InputGroupInput
                id="address"
                type="text"
                placeholder="Flat No, Street, Landmark Area..."
                className={
                  errors.address
                    ? "border-destructive focus-visible:ring-destructive"
                    : ""
                }
                {...register("address", {
                  required: "Complete address is required",
                })}
              />
              <InputGroupAddon>
                <MapPin />
              </InputGroupAddon>
            </InputGroup>
            {errors.address && (
              <p className="text-xs font-medium text-destructive mt-1">
                {errors.address.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Password Field */}
            <div className="space-y-1">
              <label
                htmlFor="password"
                className="text-sm font-medium text-foreground/90"
              >
                Password
              </label>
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
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters long",
                    },
                  })}
                />
                <InputGroupAddon>
                  <Key />
                </InputGroupAddon>
                <InputGroupAddon
                  align="inline-end"
                  onClick={() => setShowPassword(!showPassword)}
                  className="cursor-pointer"
                >
                  {showPassword ? <Eye /> : <EyeOff />}
                </InputGroupAddon>
              </InputGroup>
              {errors.password && (
                <p className="text-xs font-medium text-destructive mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-1">
              <label
                htmlFor="confirmPassword"
                className="text-sm font-medium text-foreground/90"
              >
                Confirm Password
              </label>
              <InputGroup>
                <InputGroupInput
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className={
                    errors.confirmPassword
                      ? "border-destructive focus-visible:ring-destructive"
                      : ""
                  }
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === passwordValue || "The passwords do not match",
                  })}
                />
                <InputGroupAddon>
                  <Key />
                </InputGroupAddon>
                <InputGroupAddon
                  align="inline-end"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="cursor-pointer"
                >
                  {showConfirmPassword ? <Eye /> : <EyeOff />}
                </InputGroupAddon>
              </InputGroup>
              {errors.confirmPassword && (
                <p className="text-xs font-medium text-destructive mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full font-medium pt-2"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating Account..." : "Sign Up"}
          </Button>
        </form>

        {/* Footer / Context Link */}
        <p className="text-center text-sm text-foreground/60 pt-2">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium underline text-foreground hover:text-foreground/80"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
