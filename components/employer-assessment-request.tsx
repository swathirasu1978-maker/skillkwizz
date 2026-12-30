
"use client";

import { useState, type FormEvent } from "react";
import { Upload, X, CheckCircle } from "lucide-react";

export interface AssessmentCandidate {
  id: number;
  name: string;
  email: string;
  phone: string;
  jobFamily: string;
  skills: string[];
  location: string;
  gender: string;
  resumeName: string;
  company: string;
}

type NewCandidate = Omit<AssessmentCandidate, "id" | "company">;

interface Props {
  onSubmit: (candidate: NewCandidate) => void;
}

export default function EmployerAssessmentRequest({ onSubmit }: Props) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [location, setLocation] = useState("");
  const [idType, setIdType] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [jobFamily, setJobFamily] = useState("");
  const [skillsFamily, setSkillsFamily] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [resume, setResume] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((previous) =>
      previous.includes(skill)
        ? previous.filter((item) => item !== skill)
        : [...previous, skill]
    );
  };

  const handleResumeChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PDF, DOC, or DOCX file.");
      event.target.value = "";
      return;
    }

    setResume(file);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!resume) {
      alert("Please upload the candidate's resume.");
      return;
    }

    if (selectedSkills.length === 0) {
      alert("Please select at least one skill.");
      return;
    }

    onSubmit({
      name: `${firstName.trim()} ${lastName.trim()}`,
      email,
      phone,
      jobFamily,
      skills: selectedSkills,
      location: location.trim() || "Not specified",
      gender: gender || "Not specified",
      resumeName: resume.name,
    });

    setSubmitted(true);
  };

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setGender("");
    setLocation("");
    setIdType("");
    setIdNumber("");
    setJobFamily("");
    setSkillsFamily("");
    setSelectedSkills([]);
    setResume(null);
    setSubmitted(false);
  };

  return (
    <div className="text-white max-w-4xl mx-auto">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Employer Skill
      </h1>
      <h2 className="text-3xl font-semibold text-center mb-8">
        Assessment Request
      </h2>

      {submitted ? (
        <div className="bg-white/10 rounded-lg p-8 text-center">
          <CheckCircle className="w-14 h-14 text-green-400 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-2">
            Assessment Request Submitted!
          </h2>
          <p className="text-gray-300 mb-6">
            The candidate has been added to the Candidate List successfully.
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2">Candidate Name *</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                type="text"
                placeholder="First Name"
                required
                className="w-full bg-[#333333] rounded px-4 py-3"
              />
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                type="text"
                placeholder="Last Name"
                required
                className="w-full bg-[#333333] rounded px-4 py-3"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2">Candidate Email *</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter Email"
              required
              className="w-full bg-[#333333] rounded px-4 py-3"
            />
          </div>

          <div>
            <label className="block mb-2">Candidate Phone *</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              placeholder="Enter Phone No."
              required
              pattern="[0-9]{10}"
              maxLength={10}
              title="Enter a valid 10-digit phone number"
              className="w-full bg-[#333333] rounded px-4 py-3"
            />
          </div>

          <div>
            <label className="block mb-2">Candidate Gender</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3"
            >
              <option value="">Select Gender (Optional)</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">Candidate Location</label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              type="text"
              placeholder="Enter City / Location"
              className="w-full bg-[#333333] rounded px-4 py-3"
            />
          </div>

          <div>
            <label className="block mb-2">Candidate ID *</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select
                value={idType}
                onChange={(e) => setIdType(e.target.value)}
                required
                className="w-full bg-[#333333] rounded px-4 py-3"
              >
                <option value="">Select ID Type</option>
                <option>PAN Card</option>
                <option>Aadhar Card</option>
                <option>Voter ID</option>
                <option>Passport</option>
              </select>
              <input
                value={idNumber}
                onChange={(e) => setIdNumber(e.target.value)}
                type="text"
                placeholder="Enter ID Number"
                required
                className="w-full bg-[#333333] rounded px-4 py-3"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2">Upload Resume *</label>
            <label className="w-full bg-[#333333] hover:bg-[#444444] rounded px-4 py-4 flex items-center cursor-pointer">
              <Upload className="w-5 h-5 mr-3" />
              <span>Upload Resume (PDF, DOC, DOCX)</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                required
                onChange={handleResumeChange}
                className="absolute w-px h-px opacity-0"
              />
            </label>

            {resume && (
              <div className="mt-3 flex items-center justify-between bg-white/10 rounded p-3">
                <span className="text-sm break-all">{resume.name}</span>
                <button
                  type="button"
                  onClick={() => setResume(null)}
                  className="text-red-400 ml-3"
                  title="Remove resume"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block mb-2">Skills</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <select
                value={jobFamily}
                onChange={(e) => setJobFamily(e.target.value)}
                required
                className="w-full bg-[#333333] rounded px-4 py-3"
              >
                <option value="">Select Job Family</option>
                <option value="Software Development">Software Development</option>
                <option value="Data Science">Data Science</option>
                <option value="Design">Design</option>
                <option value="Accounting">Accounting</option>
                <option value="Finance">Finance</option>
                <option value="IT">IT</option>
              </select>

              <select
                value={skillsFamily}
                onChange={(e) => setSkillsFamily(e.target.value)}
                required
                className="w-full bg-[#333333] rounded px-4 py-3"
              >
                <option value="">Select Skills Family</option>
                <option>Programming Languages</option>
                <option>Frameworks</option>
                <option>Databases</option>
              </select>
            </div>

            <div className="bg-[#333333] rounded p-4">
              <p className="mb-3 text-sm text-gray-300">Select Skills</p>
              <div className="flex flex-wrap gap-3">
                {["C++", "C#", "Python", "Java", "JavaScript", "SQL", "React"].map(
                  (skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className={`px-4 py-2 rounded-full text-sm ${
                        selectedSkills.includes(skill)
                          ? "bg-blue-600 text-white"
                          : "bg-gray-600 text-white hover:bg-gray-500"
                      }`}
                    >
                      {selectedSkills.includes(skill) ? "✓ " : "+ "}
                      {skill}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          <div>
            <label className="block mb-2">Cost Unit</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <select className="w-full bg-[#333333] rounded px-4 py-3">
                <option>HR</option>
                <option>Finance</option>
                <option>Operations</option>
              </select>
              <select className="w-full bg-[#333333] rounded px-4 py-3">
                <option>Talent Acquisition</option>
                <option>Recruitment</option>
                <option>Staffing</option>
              </select>
            </div>
            <select className="w-full bg-[#333333] rounded px-4 py-3">
              <option>TA-BU1</option>
              <option>TA-BU2</option>
              <option>TA-BU3</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">Credit Cards</label>
            <select className="w-full bg-[#333333] rounded px-4 py-3">
              <option>ICIC Card</option>
              <option>HDFC Card</option>
              <option>SBI Card</option>
              <option>Axis Card</option>
            </select>
          </div>

          <div className="text-center text-sm text-gray-300">
            I authorize Delos Infosystems Private Limited to debit the
            credit card account stated above for US $40 as payment for
            conducting the skill assessment of the specified job candidate.
          </div>

          <div className="flex justify-center pt-4 pb-6">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-3 rounded-lg"
            >
              Submit Assessment Request
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
