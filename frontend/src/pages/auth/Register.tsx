import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Details from "./Detail";
import z from "zod"
import { GoogleLogin, useGoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

export default function RegisterPage() {

    const handleGoogleSuccess = async (credentialResponse: any) => {
        const token = credentialResponse.credential;

        // decode (frontend check only)
        const user: any = jwtDecode(token);
        console.log("Google User:", user);

        // send to backend
        const res = await fetch("http://localhost:5000/api/auth/google", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ token }),
        });

        const data = await res.json();
        console.log("Backend response:", data);
    };


    const login = useGoogleLogin({
        onSuccess: handleGoogleSuccess,
        onError: () => console.log("Login Failed"),
    });

    const registerSchema = z
        .object({
            firstName: z.string().min(2, "First name must be at least 2 characters"),
            lastName: z.string().min(2, "Last name must be at least 2 characters"),
            email: z.string().email("Invalid email address"),
            // phone: z.string().min(10, "Phone number is too short"),
            // address: z.string().min(5, "Address is required"),
            password: z.string().min(6, "Password must be at least 6 characters"),
            confirmPassword: z.string().min(6),
        })
        .refine((data) => data.password === data.confirmPassword, {
            message: "Passwords do not match",
            path: ["confirmPassword"],
        });

    return (
        <div className="min-h-screen grid lg:grid-cols-2">

            {/* Left Side */}
            <Details />

            {/* Right Side */}
            <div className="flex items-center justify-center">
                <Card className="w-full max-w-md shadow-xl shadow-secondary">
                    <CardContent className="p-8">
                        <h2 className="text-xl font-bold text-center mb-6"> Create your account  </h2>
                        <form className="space-y-4">
                            {/* Name + Last Name */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-2">
                                    <Label>First Name</Label>
                                    <Input placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Last Name</Label>
                                    <Input placeholder="Doe" />
                                </div>
                            </div>
                            {/* Email */}
                            <div className="space-y-2">
                                <Label>Email</Label>
                                <Input type="email" placeholder="john@example.com" />
                            </div>
                            {/* Phone */}
                            <div className="space-y-2">
                                <Label>Phone Number</Label>
                                <Input type="tel" placeholder="+92 300 1234567" /> </div>
                            {/* Address */}
                            <div className="space-y-2">
                                <Label>Address</Label>
                                <Input placeholder="Your address" />
                            </div>
                            {/* Password */}
                            <div className="space-y-2">
                                <Label>Password</Label>
                                <Input type="password" placeholder="********" />
                            </div>
                            {/* Confirm Password */}
                            <div className="space-y-2">
                                <Label>Confirm Password</Label>
                                <Input type="password" placeholder="********" /> </div>
                            {/* Button */}
                            <div className="grid grid-cols-2 gap-3">

                                <Button type="submit" className=" w-full text-white border-0 bg-gradient-to-r from-[#FD514E] to-[#FE9B20] hover:opacity-90 shadow-[0_10px_30px_rgba(253,81,78,0.35)] " >
                                    Create Account
                                </Button>
                                <button
                                    onClick={() => login()}
                                    className="flex items-center gap-2 bg-white border rounded-lg shadow "
                                >
                                    <img
                                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                                        className="w-4 h-4 ml-2"
                                    />
                                    Continue with Google
                                </button>
                            </div>
                        </form>
                        <div className="w-full align-center justify-center mt-4">
                            <p className="text-sm text-center w-full text-muted-foreground"> Already have an account?{" "}
                                <a href="/" className="text-primary hover:underline"> Login </a>
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

