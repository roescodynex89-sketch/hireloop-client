"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  HiOfficeBuilding,
  HiGlobeAlt,
  HiLocationMarker,
  HiPlus,
  HiPencilAlt,
  HiX,
  HiUpload,
} from "react-icons/hi";
import { authClient } from "@/lib/auth-client";
import { saveCompanyAction } from "@/lib/actions/company";
import Image from "next/image";
export default function CompanyPage() {
  const { data: session } = authClient.useSession();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm();
  const logoUrlWatch = watch("logoUrl");

  useEffect(() => {
    if (session?.user?.id) {
      fetch(`http://localhost:5000/api/company/recruiter/${session.user.id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && !data.error) {
            setCompany(data);
            reset(data);
          }
          setLoading(false);
        });
    }
  }, [session, reset]);

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImg(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const IMGBB_API_KEY = "736e12b07cab786e81bb49470a16bbc2";
      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
        {
          method: "POST",
          body: formData,
        },
      );
      const data = await res.json();

      if (data.success) {
        setValue("logoUrl", data.data.url); // react-hook-form এ সেট করা
        alert("Image uploaded to imgbb successfully!");
      } else {
        alert("Image upload failed!");
      }
    } catch (err) {
      alert("Error uploading image.");
    } finally {
      setUploadingImg(false);
    }
  };

  const onSubmit = async (data) => {
    const res = await saveCompanyAction(data);
    if (res.success) {
      setCompany(data);
      setIsModalOpen(false);
      alert("🎉 Company profile saved successfully!");
    } else {
      alert(`❌ Error: ${res.error}`);
    }
  };

  if (loading)
    return (
      <div className="text-center text-white py-10">
        Loading Company Profile...
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-4 text-white space-y-6">
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold">Company Profile</h1>
          <p className="text-gray-400 text-sm">
            Manage your corporate entity details here.
          </p>
        </div>
        {company ? (
          <button
            onClick={() => {
              reset(company);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
          >
            <HiPencilAlt /> Edit Profile
          </button>
        ) : (
          <button
            onClick={() => {
              reset({});
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
          >
            <HiPlus /> Add Company
          </button>
        )}
      </div>

      {company ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-[#161b26] p-6 md:p-8 border border-white/5 rounded-3xl shadow-xl flex flex-col md:flex-row gap-6 items-center md:items-start"
        >
          <Image
            src={company.logoUrl || "https://placehold.co/150"}
            alt="Logo"
            width={50}
            height={50}
            className="w-24 h-24 rounded-2xl object-cover bg-white/5 p-2 border border-white/10"
          />
          <div className="space-y-3 text-center md:text-left flex-1">
            <h2 className="text-2xl font-bold">{company.name}</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              {company.description}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-gray-500 pt-2">
              <span className="flex items-center gap-1">
                <HiGlobeAlt size={16} /> {company.website}
              </span>
              <span className="flex items-center gap-1">
                <HiLocationMarker size={16} /> {company.location}
              </span>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="text-center py-12 bg-[#161b26] border border-dashed border-white/10 rounded-3xl">
          <HiOfficeBuilding className="mx-auto text-5xl text-gray-600 mb-3" />
          <p className="text-gray-400">
            No company registered yet under your profile.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-4 bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-xl text-xs font-bold"
          >
            Create Company Now
          </button>
        </div>
      )}

      {/* 🏢 Add/Edit Company Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#161b26] border border-white/10 w-full max-w-lg rounded-3xl p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <HiX size={20} />
            </button>
            <h3 className="text-xl font-bold mb-4">
              {company ? "Update" : "Add"} Company Details
            </h3>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 text-sm"
            >
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  {...register("name", { required: "Name is required" })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-blue-500"
                />
                {errors.name && (
                  <span className="text-xs text-red-400">
                    {errors.name.message}
                  </span>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                  Company Logo
                </label>
                <div className="flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/10">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                    id="logoFile"
                  />
                  <label
                    htmlFor="logoFile"
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg cursor-pointer text-xs font-bold transition-all"
                  >
                    <HiUpload />{" "}
                    {uploadingImg ? "Uploading..." : "Choose Image"}
                  </label>
                  {logoUrlWatch && (
                    <Image
                      src={logoUrlWatch}
                      alt="Preview"
                      width={50}
                      height={50}
                      className=" object-cover rounded-lg"
                    />
                  )}
                </div>
                <input
                  type="hidden"
                  {...register("logoUrl", { required: "Logo is required" })}
                />
                {errors.logoUrl && (
                  <span className="text-xs text-red-400 block mt-1">
                    {errors.logoUrl.message}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                    Website URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    {...register("website")}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Dhaka"
                    {...register("location", {
                      required: "Location is required",
                    })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  {...register("description", {
                    required: "Description is required",
                  })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-white/10 text-gray-400 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploadingImg}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold disabled:opacity-50"
                >
                  Save Profiles
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
