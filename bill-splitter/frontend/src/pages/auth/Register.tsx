import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { formSubmitRegister } from "@/schemas/formSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Link, useNavigate } from "@tanstack/react-router";
import type { RegisterRequestType } from "@/types/auth";
import { useRegister } from "@/hooks/useAuth";
import axios from "axios";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Register = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterRequestType>({
    resolver: zodResolver(formSubmitRegister),
  });

  const navigate = useNavigate();
  const { mutate, isPending, isError, error } = useRegister();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const onSubmit = (formData: RegisterRequestType) => {
    mutate(formData, {
      onSuccess: () => {
        reset();
        navigate({ to: "/dashboard" });
      },
      // onError: (error) => {
      //   console.log("full error object:", error);
      //   console.log("error.response:", error.response);
      //   console.log("error.request:", error.request);
      //   console.log("error.message:", error.message);
      // },
    });
    reset();
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center px-4 py-10 sm:py-0 sm:mt-10">
      <Card className="w-full max-w-md flex flex-col px-3">
        <CardHeader className="py-6">
          <CardTitle className="text-xl sm:text-2xl font-semibold">
            Wanna Register?
          </CardTitle>

          <CardDescription>
            Enter your details to create an account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex flex-col gap-2 flex-1">
                  <Label htmlFor="username">First Name *</Label>{" "}
                  <Input
                    id="first_name"
                    type="text"
                    placeholder="sahel"
                    className="p-5"
                    {...register("first_name")}
                  />
                  {errors.first_name && (
                    <p className="text-red-500">{errors.first_name.message}</p>
                  )}
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <Label htmlFor="username">Last Name *</Label>{" "}
                  <Input
                    id="last_name"
                    type="text"
                    placeholder="shrestha"
                    className="p-5"
                    {...register("last_name")}
                  />
                  {errors.last_name && (
                    <p className="text-red-500">{errors.last_name.message}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="username">Email *</Label>{" "}
                <Input
                  id="email"
                  type="email"
                  placeholder="m@examplegmail.com"
                  className="p-5"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-red-500">{errors.email.message}</p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">Password *</Label>

                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    className="p-5 pr-10"
                    placeholder="Password"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {errors.password && (
                  <p className="text-red-500">{errors.password.message}</p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">Confirm Password *</Label>

                <div className="relative">
                  <Input
                    id="password2"
                    type={showConfirmPassword ? "text" : "password"}
                    className="p-5"
                    placeholder="Password"
                    {...register("password2")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                {errors.password2 && (
                  <p className="text-red-500">{errors.password2.message}</p>
                )}
              </div>

              {isError && (
                <p className="text-red-500">
                  {axios.isAxiosError(error)
                    ? error.response?.data.email
                    : "Register failed"}
                </p>
              )}

              <Button
                variant="hisab_kitab_btn"
                type="submit"
                disabled={isPending}
                className="p-5 text-[17px] cursor-pointer"
              >
                {isPending ? "Creating account..." : "Create Account"}
              </Button>
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex-col gap-2">
          <p className="font-semibold">Wait! what you have already account?</p>
          <p>
            Just Click{" "}
            <Link to="/login">
              <span className="font-bold text-[#1591DC] decoration underline hover:cursor-pointer">
                Here
              </span>
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Register;
