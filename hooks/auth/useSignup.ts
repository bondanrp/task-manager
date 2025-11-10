"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface SignupParams {
  email: string;
  password: string;
}

interface SignupError {
  message: string;
}

export function useSignup() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<SignupError | null>(null);
  const router = useRouter();

  async function signup({ email, password }: SignupParams) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to sign up");
        throw new Error(data.error || "Failed to sign up");
      }
      toast.success("Signed up successfully");
      router.push("/login");
    } catch (err) {
      if (err instanceof Error) {
        toast.error(err.message);
        setError({ message: err.message });
      } else {
        toast.error("Unknown error");
        setError({ message: "Unknown error" });
      }
    } finally {
      setLoading(false);
    }
  }

  return { signup, loading, error };
}
