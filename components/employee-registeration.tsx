"use client";

import { useState } from "react";
import { Upload, FileText, X } from "lucide-react";

interface EmployeeRegistrationProps {
  onNext: () => void;
}

export default function EmployeeRegistration({
  onNext,
}: EmployeeRegistrationProps) {
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [resume, setResume] = useState<File | null>(null);

  const handleResumeChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      setResume(file);
    }
  };

  const removeResume = () => {
    setResume(null);
  };

  const handleReset = () => {
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setResume(null);

    const form = document.getElementById(
      "employee-registration-form"
    ) as HTMLFormElement | null;

    form?.reset();
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-8">
        Employee Registration
      </h1>

      <form
        id="employee-registration-form"
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
      >
        {/* Name Fields */}
        <div>
          <label className="block mb-2">Name</label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              required
            />

            <input
              type="text"
              placeholder="Last Name"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Email Field */}
        <div>
          <label className="block mb-2">Email</label>

          <div className="flex">
            <input
              type="email"
              placeholder="Enter Email"
              className="flex-1 min-w-0 bg-[#333333] rounded-l px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              required
            />

            <button
              type="button"
              className="bg-[#333333] rounded-r px-4 py-3 text-white hover:bg-[#444444]"
              onClick={() => setEmailOtpSent(true)}
            >
              Get OTP
            </button>
          </div>

          {emailOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label className="block mb-2">Phone</label>

          <div className="flex">
            <input
              type="tel"
              placeholder="Enter Phone No."
              className="flex-1 min-w-0 bg-[#333333] rounded-l px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              required
            />

            <button
              type="button"
              className="bg-[#333333] rounded-r px-4 py-3 text-white hover:bg-[#444444]"
              onClick={() => setPhoneOtpSent(true)}
            >
              Get OTP
            </button>
          </div>

          {phoneOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Upload Resume */}
        <div>
          <label className="block mb-2">Upload Resume</label>

          <label className="w-full bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] flex items-center cursor-pointer">
            <Upload className="w-5 h-5 mr-2" />

            <span>
              {resume ? "Change Resume" : "Upload your Resume"}
            </span>

            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={handleResumeChange}
            />
          </label>

          {/* Selected File Name */}
          {resume && (
            <div className="mt-3 flex items-center justify-between bg-[#263653] rounded-lg p-3">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-5 h-5 text-[#4ECDC4] shrink-0" />

                <span className="text-sm text-white truncate">
                  {resume.name}
                </span>
              </div>

              <button
                type="button"
                onClick={removeResume}
                className="text-red-400 hover:text-red-300 ml-2"
                aria-label="Remove resume"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            type="submit"
            className="px-10 py-2 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90"
          >
            Submit
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="px-10 py-2 rounded bg-[#333333] text-white hover:bg-[#444444]"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
