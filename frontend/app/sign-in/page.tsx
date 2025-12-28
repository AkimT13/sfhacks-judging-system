"use client"

import { supabaseClient } from "../utils/supabase/client";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignInPage() {
    const [email, setEmail] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log(email)
        
        const { data, error } = await supabaseClient.auth.signInWithOtp({ email });
        console.log(data)
        if (error) {
            console.error("Error sending OTP:", error.message);
        } else {
            console.log("OTP sent to email:", email);
            router.push(`/verify-otp?email=${encodeURIComponent(email)}`);
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Continue with your email</CardTitle>
                <CardDescription>
                    Enter your email address and we’ll send you a one-time verification code.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form action="" onSubmit={handleSubmit}>
                    <label htmlFor="email">Email</label>
                    <input 
                        type="email" 
                        name="email" 
                        placeholder="johndoe@email.com" 
                        value={email}
                        onChange={(e) => {setEmail(e.target.value)}}
                        required
                    />
                </form>
            </CardContent>
            <CardFooter>
                <Button 
                    className="hover:cursor-pointer"
                    onClick={handleSubmit}
                >
                        Submit
                </Button>
            </CardFooter>
        </Card>
    )
}

// add the redirect to add the otp code from email
// and then sign in the user and make sure they keep their session or something