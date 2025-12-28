"use client"

import { supabaseClient } from "../utils/supabase/client";
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel
} from '@/components/ui/field';
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";


export default function VerifyOtpPage() {
    const [otpCode, setOtpCode] = useState("");
    const searchParams = useSearchParams();
    const router = useRouter();

    const email = searchParams.get('email') || '';
    const handleSubmit = async(e: React.FormEvent) => {
        e.preventDefault();
        if (!email || otpCode.length !== 6) {
            // TODO add error handling
            console.error("Email or OTP code is missing/invalid");
            return;
        }
        const { data, error } = await verifyOtp(email, otpCode);
        console.log(data, error)
        if (error) {
            console.error("Error verifying OTP:", error.message);
        } else {
            console.log("OTP verified successfully for email:", email);
            router.push('/dashboard');
        }

    }
    // console.log(await supabaseClient.auth.getSession())
    console.log(otpCode)
    return (
        <div>
            <Card className="w-full sm:max-w-md">
                <div className="flex justify-center pt-6">
                
                </div>
                <CardHeader>
                <CardTitle>Verify Account</CardTitle>
                <CardDescription></CardDescription>
                </CardHeader>

                <CardContent>
                <form 
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                >
                    <FieldGroup>
                        <Field>
                            <FieldLabel>One-Time Password</FieldLabel>
                            <InputOTP
                                maxLength={6}
                                value={otpCode}
                                onChange={(value) => setOtpCode(value)}
                            >
                                <InputOTPGroup>
                                    {Array.from({ length: 6 }).map((_, idx) => (
                                        <InputOTPSlot key={idx} index={idx} />
                                    ))}
                                </InputOTPGroup>
                            </InputOTP>
                            <FieldDescription>
                                Please enter the one-time password sent to your email.
                            </FieldDescription>
                        </Field>
                    </FieldGroup>
                    <Button 
                        className="hover:cursor-pointer"
                        onClick={handleSubmit}
                    >
                            Submit
                    </Button>
                </form>
                </CardContent>
            </Card>
        </div>
    )
}

const verifyOtp = async(email: string, token: string) => {
    const { data, error } = await supabaseClient.auth.verifyOtp({ email, token, type: 'email'})
    return  { data, error }
}

// need a form
// and an onSubmit handler to call verifyOtp function
// then redirect to the dashboard on success