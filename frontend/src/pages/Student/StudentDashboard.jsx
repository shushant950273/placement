import { useEffect, useState } from "react";
import api from "../../api/client";
import DashboardLayout from "../../components/DashboardLayout";

export default function StudentDashboard() {
  const [drives, setDrives] = useState([]);
  const [summary, setSummary] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [history, setHistory] = useState([]);
  const [interviewForm, setInterviewForm] = useState({
    companyName: "",
    role: "",
    slot: "",
  });
  const [resumeText, setResumeText] = useState("");
  const [resumeResult, setResumeResult] = useState("");

  useEffect(() => {
    api.get("/student/drives").then((res) => setDrives(res.data)).catch(() => {});
    api
      .get("/student/dashboard-summary")
      .then((res) => setSummary(res.data))
      .catch(() => {});
    api
      .get("/student/ai/job-matching")
      .then((res) => setRecommendations(res.data))
      .catch(() => {});
    api
      .get("/student/leaderboard")
      .then((res) => setLeaderboard(res.data))
      .catch(() => {});
    api
      .get("/student/placement-history")
      .then((res) => setHistory(res.data))
      .catch(() => {});
  }, []);

  const apply = async (driveId) => {
    await api.post(`/student/apply/${driveId}`);
    alert("Applied successfully");
  };

  const analyzeResume = async () => {
    const { data } = await api.post("/student/ai/resume-analysis", { resumeText });
    setResumeResult(data.summary || JSON.stringify(data));
  };

  const scheduleInterview = async (e) => {
    e.preventDefault();
    await api.post("/student/interviews/schedule", interviewForm);
    alert("Interview scheduled successfully.");
    setInterviewForm({ companyName: "", role: "", slot: "" });
  };

  const downloadOfferLetter = async () => {
    const response = await api.post(
      "/student/offer-letter",
      { companyName: "Demo Corp", role: "Software Engineer", packageLpa: 12 },
      { responseType: "blob" }
    );
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const a = document.createElement("a");
    a.href = url;
    a.download = "offer-letter.pdf";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <DashboardLayout
      title="Student Dashboard"
      links={[
        { to: "/student", label: "Dashboard" },
        { to: "/student", label: "Drives" },
        { to: "/student", label: "AI Features" },
      ]}
    >
      <div className="p-6 space-y-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 shadow">
            <p className="text-sm text-slate-500">Eligible Drives</p>
            <p className="text-2xl font-bold">{summary?.eligibleCount ?? drives.length}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <p className="text-sm text-slate-500">Applied</p>
            <p className="text-2xl font-bold">{summary?.appliedCount ?? 0}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <p className="text-sm text-slate-500">Unread Notifications</p>
            <p className="text-2xl font-bold">{summary?.unreadNotifications ?? 0}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <p className="text-sm text-slate-500">Profile Status</p>
            <p className="text-2xl font-bold">{summary?.profileComplete ? "Complete" : "Pending"}</p>
          </div>
        </div>

        <section>
          <h2 className="text-lg font-semibold mb-3">Eligible Drives</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {drives.map((drive) => (
              <div key={drive._id} className="bg-white rounded-xl p-4 shadow">
                <h3 className="font-semibold">{drive.role}</h3>
                <p>Package: {drive.packageLpa} LPA</p>
                <p>Vacancy: {drive.vacancy}</p>
                <button className="mt-2 bg-green-600 text-white px-3 py-1 rounded" onClick={() => apply(drive._id)}>
                  Apply
                </button>
              </div>
            ))}
            {!drives.length && (
              <div className="bg-white rounded-xl p-4 shadow text-slate-600">
                No eligible drives yet. Complete your profile (CGPA, branch, skills) or wait for new company drives.
              </div>
            )}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">AI Job Matching</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {recommendations.map((item) => (
              <div key={item.drive?._id} className="bg-white rounded-xl p-4 shadow">
                <p className="font-semibold">{item.drive?.role}</p>
                <p>Package: {item.drive?.packageLpa} LPA</p>
                <p className="text-blue-600 font-medium">Match Score: {item.matchScore}%</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4 shadow">
            <h2 className="text-lg font-semibold mb-2">Resume Parsing & Analysis</h2>
            <textarea
              className="w-full border rounded p-2 h-28"
              placeholder="Paste resume content for AI analysis..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
            />
            <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded" onClick={analyzeResume}>
              Analyze Resume
            </button>
            {resumeResult && <p className="mt-2 text-sm text-slate-700">{resumeResult}</p>}
          </div>

          <div className="bg-white rounded-xl p-4 shadow">
            <h2 className="text-lg font-semibold mb-2">Interview Scheduling</h2>
            <form className="space-y-2" onSubmit={scheduleInterview}>
              <input
                className="w-full border rounded p-2"
                placeholder="Company Name"
                value={interviewForm.companyName}
                onChange={(e) => setInterviewForm({ ...interviewForm, companyName: e.target.value })}
                required
              />
              <input
                className="w-full border rounded p-2"
                placeholder="Role"
                value={interviewForm.role}
                onChange={(e) => setInterviewForm({ ...interviewForm, role: e.target.value })}
                required
              />
              <input
                className="w-full border rounded p-2"
                type="datetime-local"
                value={interviewForm.slot}
                onChange={(e) => setInterviewForm({ ...interviewForm, slot: e.target.value })}
                required
              />
              <button className="bg-indigo-600 text-white px-3 py-1 rounded">Schedule</button>
            </form>
          </div>
        </section>

        <section className="grid lg:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 shadow lg:col-span-1">
            <h2 className="text-lg font-semibold mb-2">Leaderboard</h2>
            {leaderboard.map((entry, idx) => (
              <div key={entry._id} className="flex justify-between py-1 text-sm">
                <span>{idx + 1}. {entry.student?.name || "Student"}</span>
                <span>{entry.score}</span>
              </div>
            ))}
            {!leaderboard.length && <p className="text-sm text-slate-600">No test results yet.</p>}
          </div>

          <div className="bg-white rounded-xl p-4 shadow lg:col-span-1">
            <h2 className="text-lg font-semibold mb-2">Offer Letter (PDF)</h2>
            <p className="text-sm text-slate-600 mb-2">Generate and download a sample offer letter.</p>
            <button className="bg-emerald-600 text-white px-3 py-1 rounded" onClick={downloadOfferLetter}>
              Download PDF
            </button>
          </div>

          <div className="bg-white rounded-xl p-4 shadow lg:col-span-1">
            <h2 className="text-lg font-semibold mb-2">Placement History</h2>
            {history.map((item, idx) => (
              <p key={`${item.company}-${idx}`} className="text-sm py-1">
                {item.company} - {item.role} ({item.packageLpa} LPA)
              </p>
            ))}
            {!history.length && <p className="text-sm text-slate-600">No placement history yet.</p>}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
