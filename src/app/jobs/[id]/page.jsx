"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { applyToJobAction } from "@/lib/actions/applications";

export default function JobDetails() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const [job, setJob] = useState(null);
  const [applying, setApplying] = useState(false);
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/api/jobs/${id}`)
        .then((res) => res.json())
        .then((data) => setJob(data));
    }
  }, [id]);

  const handleApply = async () => {
    if (!session) {
      alert("Please login first to apply for this job!");
      return;
    }

    setApplying(true);

    const applicationInfo = {
      jobId: job._id,
      jobSeekerId: session.user.id,
      jobTitle: job.title,
      companyName: job.companyName || "Unknown Company",
    };

    const result = await applyToJobAction(applicationInfo);

    if (result.success) {
      alert("🎉 Application submitted successfully!");
    } else {
      alert(`❌ ${result.error}`);

      if (result.limitExceeded) {
        router.push("/pricing");
      }
    }
    setApplying(false);
  };

  if (!job)
    return <div className="text-white text-center py-10">Loading...</div>;

  const isRecruiter = session?.user?.role === "recruiter";

  return (
    <div className="mt-18 max-w-3xl mx-auto p-6 text-white">
      <h1 className="text-4xl font-bold">{job.title}</h1>
      <p className="text-blue-400 mt-2">
        {job.companyName || "Unknown Company"}
      </p>

      <div className="mt-6 bg-[#161b26] p-6 rounded-xl border border-white/10">
        <h3 className="font-bold mb-2">Job Description</h3>
        <p className="text-gray-300 leading-relaxed">{job.description}</p>
      </div>

      <button
        onClick={handleApply}
        disabled={isRecruiter || applying}
        className={`mt-6 px-6 py-3 rounded-xl font-bold transition-all ${
          isRecruiter
            ? "bg-gray-600 text-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 text-white active:scale-95"
        }`}
      >
        {applying
          ? "Applying..."
          : isRecruiter
            ? "Recruiters Cannot Apply"
            : "Apply Now"}
      </button>
    </div>
  );
}
