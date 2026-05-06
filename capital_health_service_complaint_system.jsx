const crestLogo = "https://i.postimg.cc/7L05xnHb/Chat-GPT-Image-May-4-2026-11-06-25-PM.png";

const bannerLogo = "https://i.postimg.cc/1zw89rmf/chs-banner.png";

export default function CapitalHealthComplaintSystem() {
  const teams = [
    {
      name: "Gold Command",
      description: "Executive oversight for critical or high-risk complaints.",
      color: "bg-yellow-100 text-yellow-900 border-yellow-300",
    },
    {
      name: "Silver Command",
      description: "Management-level review and escalation handling.",
      color: "bg-slate-100 text-slate-900 border-slate-300",
    },
    {
      name: "Bronze Command",
      description: "Frontline operational complaint handling and rapid response.",
      color: "bg-amber-100 text-amber-900 border-amber-300",
    },
  ];

  const complaintTypes = [
    "Staff Conduct",
    "Clinical Care",
    "Communication",
    "Safeguarding Concern",
    "Professional Standards",
    "Discrimination or Harassment",
    "Other",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-6">
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-3xl shadow-xl p-6 border border-slate-200">
            <div className="mb-6">
              <img
                src={bannerLogo}
                alt="Capital Health Service Banner"
                className="w-full h-24 object-cover rounded-2xl border border-slate-200"
              />
            </div>

            <div className="flex items-center gap-4 mb-4">
              <img
                src={crestLogo}
                alt="Capital Ambulance Service Crest"
                className="w-20 h-20 object-contain"
              />

              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Capital Health Service
                </h1>
                <p className="text-slate-500 text-sm">
                  Staff Complaint Management Portal
                </p>
              </div>
            </div>

            <div className="space-y-4 mt-6">
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
                <h2 className="font-semibold text-blue-900 mb-1">
                  Secure Reporting
                </h2>
                <p className="text-sm text-blue-800">
                  Complaints are securely reviewed and processed through the Capital Health Service complaint handling system.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                <h2 className="font-semibold text-slate-900 mb-2">
                  Command Structure
                </h2>

                <div className="space-y-3">
                  {teams.map((team) => (
                    <div
                      key={team.name}
                      className={`rounded-xl border p-3 ${team.color}`}
                    >
                      <div className="font-semibold">{team.name}</div>
                      <div className="text-sm opacity-80">
                        {team.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="lg:col-span-2 bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-blue-700 px-8 py-6 text-white">
            <h2 className="text-3xl font-bold">Submit a Complaint</h2>
            <p className="text-blue-100 mt-2">
              Complete the form below to report concerns regarding a member of staff.
            </p>
          </div>

          <form className="p-8 space-y-8">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Your Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Staff Member Name
                </label>
                <input
                  type="text"
                  placeholder="Name of staff member"
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Staff Member Callsign
                </label>
                <input
                  type="text"
                  placeholder="Enter staff callsign"
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Department / Location
                </label>
                <input
                  type="text"
                  placeholder="Department or location"
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Complaint Category
              </label>
              <select className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select complaint type</option>
                {complaintTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Incident Date
              </label>
              <input
                type="date"
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Complaint Details
              </label>
              <textarea
                rows={7}
                placeholder="Provide full details regarding the incident or complaint..."
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Upload Supporting Evidence
              </label>
              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center bg-slate-50">
                <p className="text-slate-600">
                  Drag & drop files here or click to upload
                </p>
                <p className="text-xs text-slate-400 mt-2">
                  Supported formats: PDF, DOCX, PNG, JPG
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
              <label className="flex items-start gap-3 text-sm text-slate-700">
                <input type="checkbox" className="mt-1" />
                <span>
                  I confirm that the information provided is accurate to the best of my knowledge and understand that false reporting may result in further review.
                </span>
              </label>
            </div>

            <div className="flex justify-end">
              

              <button
                type="submit"
                className="px-8 py-3 rounded-2xl bg-blue-700 text-white font-semibold hover:bg-blue-800 transition shadow-lg"
              >
                Submit Complaint
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
