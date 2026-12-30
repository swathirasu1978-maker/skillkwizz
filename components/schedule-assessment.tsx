
"use client";

import { useState } from "react";
import { Info, Calendar, Clock } from "lucide-react";

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState("microsoft");

  const [zipCode, setZipCode] = useState("");
  const [testingCentre, setTestingCentre] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [ampm, setAmpm] = useState("AM");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    alert(
      `Assessment scheduled successfully!\n\nCompany: ${selectedCompany}\nZip Code: ${zipCode}\nTesting Centre: ${testingCentre}\nDate: ${date}\nTime: ${time} ${ampm}`
    );
  };

  const companies = [
    { id: "microsoft", name: "Microsoft" },
    { id: "google", name: "Google" },
    { id: "amazon", name: "Amazon" },
    { id: "facebook1", name: "Facebook" },
    { id: "facebook2", name: "Facebook" },
  ];

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Schedule Assessment
      </h1>

      <p className="text-center text-gray-200 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Message */}
        <p className="text-center text-lg">
          Great!! Multiple employers have authorised you to take a skill
          assessment with SkillKwizz. Choose one. You can revisit this page
          to schedule for others.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {companies.slice(0, 3).map((company) => (
            <button
              key={company.id}
              type="button"
              onClick={() => setSelectedCompany(company.id)}
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] ${
                selectedCompany === company.id
                  ? "border-2 border-green-500"
                  : ""
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === company.id
                    ? "bg-green-500"
                    : "bg-gray-500"
                }`}
              />
              {company.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {companies.slice(3).map((company) => (
            <button
              key={company.id}
              type="button"
              onClick={() => setSelectedCompany(company.id)}
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] ${
                selectedCompany === company.id
                  ? "border-2 border-green-500"
                  : ""
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === company.id
                    ? "bg-green-500"
                    : "bg-gray-500"
                }`}
              />
              {company.name}
            </button>
          ))}
        </div>

        {/* Information */}
        <div className="bg-[#2d5184]/80 rounded-lg p-4 flex items-start gap-3">
          <Info className="w-6 h-6 text-white mt-1 shrink-0" />
          <p>
            {selectedCompany === "microsoft"
              ? "Microsoft has authorized you to take an assessment for C#, SQL Server, Web2.0, and React."
              : `${companies.find((company) => company.id === selectedCompany)?.name} has authorized you to take an assessment.`}
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {/* Country */}
          <div>
            <label className="block mb-2">Select Country</label>
            <select
              name="country"
              defaultValue="India"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none"
            >
              <option value="India">India</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
            </select>
          </div>

          {/* Zip Code */}
          <div>
            <label className="block mb-2">Select Zip Code</label>
            <input
              type="text"
              name="zipCode"
              value={zipCode}
              onChange={(event) =>
                setZipCode(event.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="Enter your area's Zip code"
              maxLength={6}
              inputMode="numeric"
              pattern="[0-9]{6}"
              title="Please enter a valid 6-digit PIN code"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              required
            />
          </div>

          {/* Testing Centre */}
          <div>
            <label className="block mb-2">Select Testing Centre</label>
            <input
              type="text"
              name="testingCentre"
              value={testingCentre}
              onChange={(event) => setTestingCentre(event.target.value)}
              placeholder="Enter your Centre"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              required
            />
          </div>

          {/* Additional Testing Centre */}
          <div>
            <label className="block mb-2">
              Select Testing Centre (Optional)
            </label>
            <input
              type="text"
              name="additionalTestingCentre"
              placeholder="Enter another Centre (optional)"
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
            />
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2">Select a Date</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3">
                <input
                  type="date"
                  name="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full bg-transparent text-white focus:outline-none"
                  required
                />
                <Calendar className="ml-2 w-5 h-5 shrink-0" />
              </div>
            </div>

            <div>
              <label className="block mb-2">Select Time</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3">
                <input
                  type="time"
                  name="time"
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                  className="w-full bg-transparent text-white focus:outline-none"
                  required
                />

                <select
                  value={ampm}
                  onChange={(event) => setAmpm(event.target.value)}
                  className="bg-[#333333] text-white ml-2 focus:outline-none"
                >
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>

                <Clock className="ml-2 w-5 h-5 shrink-0" />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center mt-8">
          <button
            type="submit"
            className="px-20 py-3 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 transition"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

