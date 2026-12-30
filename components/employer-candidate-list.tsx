
"use client";

import { useMemo, useState } from "react";
import { Search, MapPin, Download } from "lucide-react";
import type { AssessmentCandidate } from "./employer-assessment-request";

type Gender = "male" | "female";

interface Props {
  candidates: AssessmentCandidate[];
}

export default function EmployerCandidateList({ candidates }: Props) {
  const [searchText, setSearchText] = useState("");
  const [location, setLocation] = useState("");
  const [jobFamily, setJobFamily] = useState("");
  const [selectedGender, setSelectedGender] = useState<Gender[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((previous) =>
      previous.includes(skill)
        ? previous.filter((item) => item !== skill)
        : [...previous, skill]
    );
  };

  const toggleGender = (gender: Gender) => {
    setSelectedGender((previous) =>
      previous.includes(gender)
        ? previous.filter((item) => item !== gender)
        : [...previous, gender]
    );
  };

  // Filter candidates
  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) => {
      const search = searchText.trim().toLowerCase();

      const matchesSearch =
        !search ||
        candidate.name.toLowerCase().includes(search) ||
        candidate.email.toLowerCase().includes(search) ||
        candidate.phone.includes(search) ||
        candidate.skills.some((skill) =>
          skill.toLowerCase().includes(search)
        );

      const matchesLocation =
        !location.trim() ||
        candidate.location
          .toLowerCase()
          .includes(location.trim().toLowerCase());

      const matchesJobFamily =
        !jobFamily || candidate.jobFamily === jobFamily;

      const matchesGender =
        selectedGender.length === 0 ||
        selectedGender.includes(candidate.gender as Gender);

      const matchesSkills =
        selectedSkills.length === 0 ||
        selectedSkills.every((skill) =>
          candidate.skills.includes(skill)
        );

      return (
        matchesSearch &&
        matchesLocation &&
        matchesJobFamily &&
        matchesGender &&
        matchesSkills
      );
    });
  }, [
    candidates,
    searchText,
    location,
    jobFamily,
    selectedGender,
    selectedSkills,
  ]);

  // Clear all filters
  const clearFilters = () => {
    setSearchText("");
    setLocation("");
    setJobFamily("");
    setSelectedGender([]);
    setSelectedSkills([]);
  };

  // Download candidate report
  const downloadReport = (candidate: AssessmentCandidate) => {
    const report = `
================================================
              SKILLKWIZZ
       CANDIDATE ASSESSMENT REPORT
================================================

Candidate Name : ${candidate.name}
Company        : ${candidate.company}
Email          : ${candidate.email}
Phone          : ${candidate.phone}

JOB DETAILS
------------------------------------------------
Job Family     : ${candidate.jobFamily}
Skills         : ${candidate.skills.join(", ")}

PERSONAL DETAILS
------------------------------------------------
Location       : ${candidate.location}
Gender         : ${candidate.gender}

RESUME DETAILS
------------------------------------------------
Resume Name    : ${candidate.resumeName}

ASSESSMENT DETAILS
------------------------------------------------
Assessment Status : Pending
Assessment Score  : Not Available
Percentile Score  : Not Available

================================================
This is a sample report generated for demonstration.
================================================
`;

    const blob = new Blob([report], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${candidate.name.replace(/[^a-z0-9]/gi, "_")}_Report.txt`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="text-white">

      {/* Search Section */}
      <div className="bg-[#1a2b4a] rounded-xl p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">

          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Candidate Name / Email / Phone / Skill"
            className="bg-[#263957] rounded-lg px-4 py-3 w-full focus:outline-none"
          />

          <div className="flex items-center bg-[#263957] rounded-lg px-3">
            <MapPin className="w-5 h-5 mr-2 text-gray-400" />

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="bg-transparent w-full py-3 focus:outline-none"
            />
          </div>

          <select
            value={jobFamily}
            onChange={(e) => setJobFamily(e.target.value)}
            className="bg-[#263957] rounded-lg px-4 py-3 w-full"
          >
            <option value="">All Job Families</option>
            <option value="Software Development">Software Development</option>
            <option value="Data Science">Data Science</option>
            <option value="Design">Design</option>
            <option value="Accounting">Accounting</option>
            <option value="Finance">Finance</option>
            <option value="IT">IT</option>
          </select>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={clearFilters}
              className="border border-gray-400 px-4 py-2 rounded-lg flex-1 hover:bg-white/10"
            >
              Clear
            </button>

            <button
              type="button"
              onClick={() => setSearchText(searchText.trim())}
              className="bg-[#00bcd4] px-4 py-2 rounded-lg flex-1 hover:bg-[#00a5bb]"
            >
              <Search className="w-4 h-4 inline mr-1" />
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="mb-4 text-gray-300">
        Showing {filteredCandidates.length} of {candidates.length} candidates
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Filters */}
        <div className="md:col-span-1">
          <div className="bg-[#4a63b3] rounded-lg overflow-hidden">

            <div className="p-4 text-xl font-medium">
              Filter
            </div>

            {/* Gender Filter */}
            <div className="border-t border-blue-400 p-4">
              <h3 className="text-lg mb-3">Gender</h3>

              {(["male", "female"] as Gender[]).map((gender) => (
                <label
                  key={gender}
                  className="flex items-center gap-2 mb-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedGender.includes(gender)}
                    onChange={() => toggleGender(gender)}
                    className="w-4 h-4"
                  />

                  <span>
                    {gender === "male" ? "Male" : "Female"}
                  </span>
                </label>
              ))}
            </div>

            {/* Skills Filter */}
            <div className="border-t border-blue-400 p-4">
              <h3 className="text-lg mb-3">Skills</h3>

              {[
                "C#",
                "C++",
                "Java",
                "SQL",
                "Python",
                "JavaScript",
                "React",
              ].map((skill) => (
                <label
                  key={skill}
                  className="flex items-center gap-2 mb-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedSkills.includes(skill)}
                    onChange={() => toggleSkill(skill)}
                    className="w-4 h-4"
                  />

                  <span>{skill}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Candidate Cards */}
        <div className="md:col-span-3 space-y-4">

          {filteredCandidates.length > 0 ? (
            filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-[#4a63b3]/80 rounded-lg p-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

                  <div className="flex items-center gap-4">

                    {/* Candidate Initial */}
                    <div className="w-12 h-12 rounded-full bg-blue-800 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                      {candidate.name.charAt(0).toUpperCase()}
                    </div>

                    {/* Candidate Information */}
                    <div>
                      <h3 className="text-xl font-medium">
                        {candidate.name}
                      </h3>

                      <p className="text-gray-300">
                        {candidate.company}
                      </p>

                      <p className="text-sm mt-1">
                        Email: {candidate.email}
                      </p>

                      <p className="text-sm mt-1">
                        Phone: {candidate.phone}
                      </p>

                      <p className="text-sm mt-1">
                        Skills: {candidate.skills.join(", ")}
                      </p>

                      <p className="text-sm mt-1">
                        Job Family: {candidate.jobFamily}
                      </p>

                      <p className="text-sm mt-1">
                        <MapPin className="w-4 h-4 inline mr-1" />
                        {candidate.location}
                      </p>

                      <p className="text-sm mt-1">
                        Gender:{" "}
                        {candidate.gender === "male"
                          ? "Male"
                          : candidate.gender === "female"
                            ? "Female"
                            : "Not specified"}
                      </p>

                      <p className="text-sm mt-1">
                        Resume: {candidate.resumeName}
                      </p>

                      <p className="text-sm mt-1 text-yellow-200">
                        Assessment: Pending
                      </p>
                    </div>
                  </div>

                  {/* View Report Button */}
                  <button
                    type="button"
                    onClick={() => downloadReport(candidate)}
                    className="bg-[#00bcd4] text-white px-4 py-2 rounded-lg hover:bg-[#00a5bb] flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    View Report
                  </button>

                </div>
              </div>
            ))
          ) : (
            <div className="bg-[#4a63b3]/80 rounded-lg p-8 text-center">
              <h3 className="text-xl font-semibold mb-2">
                No Candidates Found
              </h3>

              <p className="text-gray-300">
                {candidates.length === 0
                  ? "No candidates have submitted assessment requests yet."
                  : "Try changing your search or filters."}
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 bg-[#00bcd4] px-5 py-2 rounded-lg"
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
