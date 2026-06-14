"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function createJobAction(formData) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || session.user.role !== "recruiter") {
      return {
        success: false,
        error: "Unauthorized access! Only recruiters can post jobs.",
      };
    }

    const jobData = {
      title: formData.title,
      jobType: formData.jobType,
      location: formData.location,
      salary: formData.salary,
      description: formData.description,
      requirements: formData.requirements,
      recruiterId: session.user.id,
      recruiterName: session.user.name,
      companyName:formData.companyName,
      companyLogo:formData.companyLogo,
      createdAt: new Date().toISOString(),
    };

    const response = await fetch("http://localhost:5000/api/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(jobData),
    });

    const result = await response.json();

    if (result.success) {
      return { success: true, insertedId: result.insertedId };
    } else {
      return { success: false, error: result.error || "Failed to save job." };
    }
  } catch (error) {
    console.error("Error in createJobAction:", error);
    return {
      success: false,
      error: "Internal server error. Please try again.",
    };
  }
}
