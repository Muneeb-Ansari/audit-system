import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Details from "./Detail";
import z from "zod"


export default function LoginPage() {

    

    const LoginSchema = z
        .object({
            // firstName: z.string().min(2, "First name must be at least 2 characters"),
            // lastName: z.string().min(2, "Last name must be at least 2 characters"),
            email: z.string().email("Invalid email address"),
            // phone: z.string().min(10, "Phone number is too short"),
            // address: z.string().min(5, "Address is required"),
            password: z.string().min(6, "Password must be at least 6 characters"),
            // confirmPassword: z.string().min(6),
        });
    // .refine((data) => data.password === data.confirmPassword, {
    //     message: "Passwords do not match",
    //     path: ["confirmPassword"],
    // });

    return (
        <div className="min-h-screen grid lg:grid-cols-2">

            {/* Left Side */}
            <Details />

            {/* Right Side */}
            <div className="flex items-center justify-center bg-slate-50 p-6">
                <Card className="w-full max-w-md shadow-xl shadow-secondary">
                    <CardContent className="p-8">
                        <h2 className="text-3xl font-bold text-center mb-2">
                            Login
                        </h2>

                        {/* <p className="text-muted-foreground text-center mb-8">
                            Enter your credentials
                        </p> */}

                        <form className="space-y-5">
                            <div className="space-y-2">
                                <Label htmlFor="email">
                                    Email
                                </Label>

                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password">
                                    Password
                                </Label>

                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="********"
                                />
                            </div>

                            <Button
                                type="submit"
                                className="
                                    w-full
                                    text-white
                                    border-0
                                    bg-gradient-to-r
                                    from-[#FD514E]
                                    to-[#FE9B20]
                                    hover:opacity-90
                                    "
                            >
                                Login
                            </Button>
                        </form>

                        <div className="w-full align-center justify-center mt-4">

                            <p className="text-sm text-center text-muted-foreground">
                                Don't have an account?{" "}
                                <a
                                    href="/register"
                                    className="text-primary hover:underline"
                                >
                                    Sign Up
                                </a>
                            </p>
                        </div>
                    </CardContent>

                </Card>
            </div>
        </div>
    );
}