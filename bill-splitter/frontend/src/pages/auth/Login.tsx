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
import { useAuth } from "@/hooks/useAuth";
import { formSubmitLogin } from "@/schemas/formSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "@tanstack/react-router";
import type { LoginRequestType } from "@/types/auth";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginRequestType>({
    resolver: zodResolver(formSubmitLogin),
  });

  const navigate = useNavigate();
  const { mutate, isPending, isError, error, reset: resetMutation } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = (formData: LoginRequestType) => {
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
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center px-4 py-10 sm:py-0 sm:mt-10">
      <Card className="w-full max-w-md flex flex-col px-3">
        <CardHeader className="py-6">
          <CardTitle className="text-xl sm:text-2xl font-semibold">
            Welcome Back Buddy
          </CardTitle>
          <CardDescription>Enter your email and password</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="text"
                  placeholder="m@example.com"
                  className="p-5"
                  {...register("email", {
                    onChange: () => {
                      if (isError) resetMutation();
                    },
                  })}
                />
                {errors.email && (
                  <p className="text-red-500">{errors.email.message}</p>
                )}
              </div>

              <div className="grid gap-2">
                <div className="flex flex-wrap justify-between items-center gap-1">
                  <Label htmlFor="password">Password *</Label>
                  <Link
                    to="/forgot-password"
                    className="text-sm text-blue-500 hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    className="p-5 pr-10"
                    placeholder="Password"
                    {...register("password", {
                      onChange: () => {
                        if (isError) resetMutation();
                      },
                    })}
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

              {isError && (
                <p className="text-red-500">
                  {axios.isAxiosError(error)
                    ? error.response?.data.error
                    : "Login failed"}
                </p>
              )}

              <Button
                variant="hisab_kitab_btn"
                className="p-5 text-[17px] cursor-pointer"
                type="submit"
                disabled={isPending}
              >
                {isPending ? "Logging in..." : "Login"}
              </Button>
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex-col gap-2">
          <p className="font-semibold">What are you waiting for!!!</p>
          <p>
            Just create an account{" "}
            <Link to={"/register"}>
              <span className="font-bold text-[#1591DC] underline hover:cursor-pointer">
                Here
              </span>
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Login;
