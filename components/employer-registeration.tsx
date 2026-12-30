
"use client";

import { useState } from "react";

export interface EmployerDetails {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  authorized: "yes" | "no" | null;
  authorizationDetails: string;
  department: string;
}

interface EmployerRegistrationProps {
  onSubmit: (details: EmployerDetails) => void;
}

export default function EmployerRegistration({
  onSubmit,
}: EmployerRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [authorized, setAuthorized] =
    useState<"yes" | "no" | null>(null);
  const [authorizationDetails, setAuthorizationDetails] = useState("");
  const [department, setDepartment] = useState("Human Resources");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const employerDetails: EmployerDetails = {
      firstName,
      lastName,
      company,
      email,
      phone,
      authorized,
      authorizationDetails,
      department,
    };

    onSubmit(employerDetails);
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setAuthorized(null);
    setAuthorizationDetails("");
    setDepartment("Human Resources");
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-8">
        Employer Registration
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label className="block mb-2">Name</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white"
              required
            />

            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white"
              required
            />
          </div>
        </div>

        {/* Company */}
        <div>
          <label className="block mb-2">Company</label>
          <input
            type="text"
            placeholder="Enter Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full bg-[#333333] rounded px-4 py-3 text-white"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2">Email</label>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-[#333333] rounded-l px-4 py-3 text-white"
              required
            />

            <button
              type="button"
              onClick={() => setEmailOtpSent(true)}
              className="bg-[#333333] rounded-r px-4 py-3 hover:bg-[#444444]"
            >
              Get OTP
            </button>
          </div>

          {emailOtpSent && (
            <input
              type="text"
              placeholder="Enter OTP"
              className="mt-2 w-40 bg-[#333333] rounded px-4 py-3 text-white"
            />
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-2">Phone</label>
          <div className="flex">
            <input
              type="tel"
              placeholder="Enter Phone No."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="flex-1 bg-[#333333] rounded-l px-4 py-3 text-white"
              required
            />

            <button
              type="button"
              onClick={() => setPhoneOtpSent(true)}
              className="bg-[#333333] rounded-r px-4 py-3 hover:bg-[#444444]"
            >
              Get OTP
            </button>
          </div>

          {phoneOtpSent && (
            <input
              type="text"
              placeholder="Enter OTP"
              className="mt-2 w-40 bg-[#333333] rounded px-4 py-3 text-white"
            />
          )}
        </div>

        {/* Authorization */}
        <div>
          <label className="block mb-2">
            Are you Authorized to Pay?
          </label>

          <div className="flex items-center gap-6 mb-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="authorized"
                checked={authorized === "yes"}
                onChange={() => setAuthorized("yes")}
                required
              />
              Yes
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="authorized"
                checked={authorized === "no"}
                onChange={() => setAuthorized("no")}
              />
              No
            </label>
          </div>

          {authorized === "yes" && (
            <input
              type="text"
              placeholder="Authorization Details"
              value={authorizationDetails}
              onChange={(e) =>
                setAuthorizationDetails(e.target.value)
              }
              className="w-full bg-[#333333] rounded px-4 py-3 text-white"
              required
            />
          )}
        </div>

        {/* Department */}
        <div>
          <label className="block mb-2">Department</label>

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full bg-[#333333] rounded px-4 py-3 text-white"
          >
            <option>Human Resources</option>
            <option>Engineering</option>
            <option>Marketing</option>
            <option>Sales</option>
            <option>Finance</option>
          </select>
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

