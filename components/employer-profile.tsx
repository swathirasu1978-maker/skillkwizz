"use client";

import { Edit } from "lucide-react";
import Image from "next/image";
import type { EmployerDetails } from "./employer-registeration";

interface EmployerProfileProps {
  details: EmployerDetails;
}

export default function EmployerProfile({
  details,
}: EmployerProfileProps) {
  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white/10 rounded-lg p-6">
        {/* Profile Image */}
        <div className="w-40 h-40 rounded-full overflow-hidden bg-gradient-to-b from-gray-300 to-gray-400 flex-shrink-0">
          <Image
            src="/images/profile-pic.png"
            alt="Profile"
            width={160}
            height={160}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Employer Details */}
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h1 className="text-4xl font-bold mb-2">
              {details.firstName} {details.lastName}
            </h1>

            <button
              type="button"
              className="text-white hover:text-blue-200"
              title="Edit profile"
            >
              <Edit className="w-6 h-6" />
            </button>
          </div>

          <h2 className="text-2xl mb-4">
            {details.company}
          </h2>

          <div className="space-y-2">
            <p className="text-lg">
              <span className="font-medium">
                Department :{" "}
              </span>
              {details.department}
            </p>

            <p className="text-lg">
              <span className="font-medium">
                Contact No :{" "}
              </span>
              {details.phone}
            </p>

            <p className="text-lg">
              <span className="font-medium">
                Email :{" "}
              </span>
              {details.email}
            </p>

            <p className="text-lg">
              <span className="font-medium">
                Authorized to Pay :{" "}
              </span>
              {details.authorized === "yes" ? "Yes" : "No"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

