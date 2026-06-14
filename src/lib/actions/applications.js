"use server";

export async function applyToJobAction(applicationInfo) {
  try {
    const response = await fetch("http://localhost:5000/api/applications", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(applicationInfo),
    });

    const result = await response.json();
    return result; // সফল হলে success: true অথবা এরর হলে error মেসেজ রিটার্ন করবে
  } catch (error) {
    return { success: false, error: "Internal Server Error" };
  }
}