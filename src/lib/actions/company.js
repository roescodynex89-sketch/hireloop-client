"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function saveCompanyAction(companyData) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || session.user.role !== "recruiter") {
      return { success: false, error: "Unauthorized! Only recruiters can manage companies." };
    }

    // রিক্রুটার আইডি বাইন্ড করা (Module 58-4)
    const finalData = {
      ...companyData,
      recruiterId: session.user.id,
      updatedAt: new Date().toISOString(),
    };

    const response = await fetch("http://localhost:5000/api/company", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(finalData),
    });

    const result = await response.json();
    if (result.success) return { success: true };
    return { success: false, error: result.error || "Failed to save company." };

  } catch (error) {
    return { success: false, error: "Internal server error." };
  }
}