import { useState } from "react";
import { Link } from "react-router-dom";
import { SparklesIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import Seo from "../Seo";

const SERVICES_CATEGORIES = [
  {
    id: "matching",
    category: "🎓 University & Program Matching",
    desc: "Find your ideal academic destination.",
    items: [
      { name: "AI University Recommendations", details: "Matches your profile with 500+ top universities globally." },
      { name: "Course Interest Profiler", details: "Recommends majors and course paths based on your academic history and hobbies." },
      { name: "Admission Chance Calculator", details: "Uses historical data to calculate your acceptance rate at desired universities." }
    ]
  },
  {
    id: "application",
    category: "📄 Application Support",
    desc: "Stand out with a polished, professional file.",
    items: [
      { name: "SOP/Personal Statement Drafting", details: "AI templates and advisor edits for high-impact statements." },
      { name: "CV/Resume Builder", details: "Creates academic resumes optimized for university admissions." },
      { name: "Recommendation Letter Templates", details: "Custom templates for academic and professional references." }
    ]
  },
  {
    id: "scholarship",
    category: "💰 Scholarship Services",
    desc: "Maximize funding and minimize costs.",
    items: [
      { name: "Fully Funded Scholarships Database", details: "Access 1,200+ global funding opportunities." },
      { name: "Eligibility Checker", details: "Instantly checks which scholarships match your GPA and nationality." },
      { name: "Scholarship Essay Review", details: "Expert feedback on motivation letters and funding applications." }
    ]
  },
  {
    id: "country",
    category: "🌎 Country Guidance",
    desc: "Detailed guides for top student destinations.",
    items: [
      { name: "USA & Canada Study Guides", details: "F-1 visa rules, cost of living, post-study work permits." },
      { name: "Germany & Europe Guides", details: "Tuition-free options, block account setup, language requirements." },
      { name: "Australia & Asia Guides", details: "Student visa pathways, part-time work rules, and campus culture." }
    ]
  },
  {
    id: "language",
    category: "🗣️ Language Test Prep",
    desc: "Score high on required English and competency tests.",
    items: [
      { name: "IELTS & TOEFL Prep Programs", details: "Live mock tests, vocabulary sheets, and writing feedback." },
      { name: "Duolingo & GRE/GMAT Guides", details: "Practice resources tailored to your target score." }
    ]
  },
  {
    id: "visa",
    category: "🛂 Visa Assistance",
    desc: "Navigate embassy requirements with confidence.",
    items: [
      { name: "Visa Interview Preparation", details: "Mock interviews and common questions answered by specialists." },
      { name: "Document Checklist Review", details: "Step-by-step verification of your visa application file." },
      { name: "Embassy Appointment Guidance", details: "Booking tips, biometrics prep, and timeline planning." }
    ]
  },
  {
    id: "financial",
    category: "💵 Financial Planning",
    desc: "Budget smartly for tuition, living costs, and proof of funds.",
    items: [
      { name: "Tuition & Living Cost Estimator", details: "Country-by-country breakdown of expected study expenses." },
      { name: "Blocked Account & GIC Setup", details: "Guidance for Germany, Canada, and other proof-of-funds requirements." },
      { name: "Education Loan Advisory", details: "Compare loan options and sponsor documentation requirements." }
    ]
  },
  {
    id: "predeparture",
    category: "🏠 Pre-Departure Support",
    desc: "Arrive prepared and settle in smoothly.",
    items: [
      { name: "Accommodation Search", details: "Helps you secure student dorms or shared apartments before landing." },
      { name: "Airport Pickup & Orientation", details: "Local arrival support and first-week campus orientation." },
      { name: "SIM Card & Banking Setup", details: "Practical guides for opening accounts and staying connected abroad." }
    ]
  }
];

const VISA_DOCUMENTS = [
  { id: "acceptance", label: "Official university acceptance letter", checked: "visaQ1" },
  { id: "financial", label: "Proof of financial resources (blocked account, GIC, or sponsor statement)", checked: "visaQ2" },
  { id: "insurance", label: "Valid travel/student health insurance for full study duration", checked: "visaQ3" },
  { id: "passport", label: "Valid passport (6+ months beyond intended stay)", always: true },
  { id: "photos", label: "Passport-size biometric photos (embassy specifications)", always: true },
  { id: "forms", label: "Completed visa application form and appointment confirmation", always: true },
  { id: "academic", label: "Academic transcripts, diplomas, and language test results", always: true },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState("explore");
  const [toolTab, setToolTab] = useState("chatbot");
  const [expandedCategories, setExpandedCategories] = useState(
    () => new Set(SERVICES_CATEGORIES.map((c) => c.id))
  );

  const toggleCategory = (id) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // 1. Chatbot state
  const [chatMessages, setChatMessages] = useState([
    { sender: "ai", text: "Hello! I am your 24/7 AI Counselor. Ask me about study destinations, SOPs, scholarships, or visa blocked accounts!" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // 2. SOP Generator state
  const [sopName, setSopName] = useState("");
  const [sopDegree, setSopDegree] = useState("Master's");
  const [sopMajor, setSopMajor] = useState("Computer Science");
  const [sopSkills, setSopSkills] = useState("");
  const [sopGoal, setSopGoal] = useState("");
  const [generatedSop, setGeneratedSop] = useState("");
  const [isGeneratingSop, setIsGeneratingSop] = useState(false);

  // 3. Match Calculator state
  const [matchGpa, setMatchGpa] = useState("3.5");
  const [matchIelts, setMatchIelts] = useState("6.5");
  const [matchCountry, setMatchCountry] = useState("Germany");
  const [matchResult, setMatchResult] = useState(null);
  const [isCalculatingMatch, setIsCalculatingMatch] = useState(false);

  // 4. Scholarship Finder state
  const [scholarshipDest, setScholarshipDest] = useState("Germany");
  const [scholarshipsFound, setScholarshipsFound] = useState([]);

  // 5. Visa Checker state
  const [visaQ1, setVisaQ1] = useState(false);
  const [visaQ2, setVisaQ2] = useState(false);
  const [visaQ3, setVisaQ3] = useState(false);
  const [visaChecked, setVisaChecked] = useState(false);

  // Handle chatbot send
  const handleChatSend = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput.trim();
    setChatMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setChatInput("");
    setIsTyping(true);

    setTimeout(() => {
      let reply = "That is an excellent question! For detailed and personalized academic advice, I recommend booking a free 1-on-1 video session with our consultants by clicking 'Book Consulting' at the top.";
      const cleanText = userText.toLowerCase();

      if (cleanText.includes("sop") || cleanText.includes("statement of purpose")) {
        reply = "A Statement of Purpose (SOP) should detail your academic goals, research interests, why you chose the university, and your career plan. You can use our interactive SOP Generator in the next tab to build a customized draft right now!";
      } else if (cleanText.includes("visa") || cleanText.includes("blocked account")) {
        reply = "Visa requirements depend on the country. Germany requires a blocked account (around €11,900), whereas Canada uses GIC. Try out our Visa Eligibility Checker tool to test your document readiness!";
      } else if (cleanText.includes("germany") || cleanText.includes("europe")) {
        reply = "Germany is highly popular because public universities offer tuition-free education! You only need to cover living expenses (€11,900/year). Classes are widely taught in English.";
      } else if (cleanText.includes("scholarship") || cleanText.includes("funding")) {
        reply = "We offer matches for fully funded opportunities, including the DAAD in Germany, Fulbright in the US, and Pearson in Canada. Check out our Scholarship Finder tab next door!";
      }

      setChatMessages((prev) => [...prev, { sender: "ai", text: reply }]);
      setIsTyping(false);
    }, 1200);
  };

  // Handle SOP generation
  const handleGenerateSop = (e) => {
    e.preventDefault();
    if (!sopName || !sopSkills || !sopGoal) {
      alert("Please fill in your name, skills, and goals first.");
      return;
    }

    setIsGeneratingSop(true);
    setTimeout(() => {
      const sopText = `STATEMENT OF PURPOSE\n\nApplicant: ${sopName}\nProgram: ${sopDegree} in ${sopMajor}\n\nDear Admissions Committee,\n\nI am writing to express my enthusiastic candidacy for the ${sopDegree} program in ${sopMajor} at your prestigious institution. My decision to pursue this pathway stems from my long-term career ambition of becoming a leading ${sopGoal}.\n\nThroughout my academic journey, I have focused heavily on development and study. I have built solid competencies in ${sopSkills}. These experiences have taught me how to approach complex problems with precision. Your esteemed university offers the ideal curriculum to expand my research and practical understanding in this field.\n\nThank you for considering my application. I look forward to contributing actively to your international student community.\n\nSincerely,\n${sopName}`;
      setGeneratedSop(sopText);
      setIsGeneratingSop(false);
    }, 1500);
  };

  // Handle Match Score calculation
  const handleCalculateMatch = (e) => {
    e.preventDefault();
    setIsCalculatingMatch(true);
    setTimeout(() => {
      const gpaNum = parseFloat(matchGpa) || 3.0;
      const ieltsNum = parseFloat(matchIelts) || 6.0;

      // Simple score computation
      const score = Math.min(100, Math.round((gpaNum / 4.0) * 60 + ((ieltsNum - 4.5) / 4.5) * 30 + 10));

      let recommendations = [];
      if (matchCountry === "Germany") {
        recommendations = score > 85 ? ["TU Munich (92%)", "RWTH Aachen (88%)"] : ["University of Hamburg (82%)", "Heidelberg University (80%)"];
      } else if (matchCountry === "USA") {
        recommendations = score > 85 ? ["Boston University (90%)", "NYU (87%)"] : ["Arizona State University (83%)", "UT Dallas (79%)"];
      } else if (matchCountry === "Canada") {
        recommendations = score > 85 ? ["University of Toronto (91%)", "UBC (88%)"] : ["York University (81%)", "Concordia University (78%)"];
      } else {
        recommendations = score > 85 ? ["University of Manchester (89%)", "King's College (86%)"] : ["University of Leicester (80%)", "Coventry University (77%)"];
      }

      setMatchResult({ score, recommendations });
      setIsCalculatingMatch(false);
    }, 1200);
  };

  // Handle Scholarship Search
  const handleSearchScholarships = (country) => {
    setScholarshipDest(country);
    let list = [];
    if (country === "Germany") {
      list = [
        { name: "DAAD Scholarships", coverage: "100% Fully Funded", allowance: "€934/month + Travel costs" },
        { name: "Deutschlandstipendium", coverage: "Partial Support", allowance: "€300/month merit stipend" }
      ];
    } else if (country === "USA") {
      list = [
        { name: "Fulbright Foreign Student Award", coverage: "100% Fully Funded", allowance: "Tuition, airfare, living allowance" },
        { name: "Hubert Humphrey Fellowship", coverage: "Fully Funded", allowance: "Professional development & travel allowance" }
      ];
    } else if (country === "Canada") {
      list = [
        { name: "Lester B. Pearson Scholarships", coverage: "100% Fully Funded", allowance: "Full tuition, books, fees, and 4 years residence" },
        { name: "Vanier Graduate Fellowships", coverage: "High Value PhD", allowance: "$50,000 per year for 3 years" }
      ];
    } else {
      list = [
        { name: "Chevening Scholarships (UK)", coverage: "100% Fully Funded", allowance: "Full tuition fees + monthly stipend + flights" },
        { name: "Great Scholarships (UK)", coverage: "Tuition Waiver", allowance: "£10,000 tuition reduction" }
      ];
    }
    setScholarshipsFound(list);
  };

  return (
    <div id="services" className="bg-[#F8FAFC] min-h-screen pt-24 pb-16">
      <Seo 
        title="Consultancy Services | Brightway" 
        description="Explore automated visa check, SOP generator, and AI chatbot consultancy services." 
        type="website" 
      />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Title */}
        <div className="text-center mb-10">
          <span className="inline-block bg-[#F48E20]/15 text-[#F48E20] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Services &amp; Tools
          </span>
          <h1 className="text-4xl font-extrabold text-[#2C3F63] sm:text-5xl tracking-tight">
            Consultancy &amp; Automation Hub
          </h1>
          <p className="mt-3 text-gray-500 text-base max-w-xl mx-auto">
            Browse our expert study-abroad consultancy services, or test your profile instantly with our automated AI assistant tools.
          </p>
        </div>

        {/* Top Tab Selectors */}
        <div className="flex justify-center mb-10">
          <div className="bg-white border border-gray-100 p-1.5 rounded-2xl shadow-sm flex gap-2">
            <button
              onClick={() => setActiveTab("explore")}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === "explore"
                  ? "bg-[#2C3F63] text-white shadow-md"
                  : "text-gray-500 hover:text-[#2C3F63]"
              }`}
            >
              💼 Explore Services
            </button>
            <button
              onClick={() => {
                setActiveTab("ai-tools");
                // Trigger initial scholarship search
                if (scholarshipsFound.length === 0) handleSearchScholarships("Germany");
              }}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === "ai-tools"
                  ? "bg-gradient-to-r from-[#F48E20] to-[#f5a142] text-white shadow-md"
                  : "text-gray-500 hover:text-[#F48E20]"
              }`}
            >
              <SparklesIcon className="w-5 h-5 animate-pulse" />
              AI &amp; Automation Tools
            </button>
          </div>
        </div>

        {/* Tab Content 1: Explore Services */}
        {activeTab === "explore" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SERVICES_CATEGORIES.map((cat) => {
              const isOpen = expandedCategories.has(cat.id);
              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-gray-50/80 transition-colors"
                  >
                    <div>
                      <h3 className="text-lg font-black text-[#2C3F63]">{cat.category}</h3>
                      <p className="text-xs text-[#F48E20] font-bold mt-1">{cat.desc}</p>
                    </div>
                    <ChevronDownIcon
                      className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 border-t border-gray-50">
                      <ul className="space-y-4 pt-5">
                        {cat.items.map((item) => (
                          <li key={item.name} className="text-xs">
                            <span className="font-bold text-[#2C3F63] block mb-0.5">✦ {item.name}</span>
                            <span className="text-gray-500 leading-relaxed block">{item.details}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        to="/bookconsulting"
                        className="mt-6 w-full py-3 rounded-xl bg-orange-50 border border-orange-100 hover:bg-[#F48E20] hover:text-white text-[#F48E20] text-xs font-black transition-all flex items-center justify-center"
                      >
                        Consult an Expert
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Tab Content 2: AI & Automation Tools Workspace */}
        {activeTab === "ai-tools" && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-4 min-h-[500px]">
            
            {/* Left Sidebar Menu */}
            <div className="bg-gray-50 border-r border-gray-100 p-6 flex flex-col gap-2">
              <span className="text-[10px] font-black tracking-wider text-gray-400 uppercase mb-3 px-3">
                Select AI Assistant
              </span>
              {[
                { id: "chatbot", name: "24/7 Counselor Chat", icon: "🗣️" },
                { id: "sop", name: "SOP Generator", icon: "📄" },
                { id: "match", name: "University Matcher", icon: "🎓" },
                { id: "scholarship", name: "Scholarship Finder", icon: "💰" },
                { id: "visa", name: "Visa Checker", icon: "🛂" }
              ].map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setToolTab(tool.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-3 ${
                    toolTab === tool.id
                      ? "bg-white text-[#F48E20] shadow-sm border-l-4 border-l-[#F48E20]"
                      : "text-gray-500 hover:bg-white/50 hover:text-gray-800"
                  }`}
                >
                  <span className="text-base">{tool.icon}</span>
                  {tool.name}
                </button>
              ))}
            </div>

            {/* Right Interactive Area */}
            <div className="lg:col-span-3 p-8 flex flex-col justify-between">
              
              {/* Tool A: AI Chat Counselor */}
              {toolTab === "chatbot" && (
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#2C3F63] flex items-center gap-2 mb-1">
                      <span>🗣️</span> 24/7 AI Counselor Chat
                    </h3>
                    <p className="text-gray-500 text-xs mb-6">Ask questions about countries, tuition costs, or general requirements.</p>

                    <div className="space-y-4 max-h-[300px] overflow-y-auto mb-6 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                      {chatMessages.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[75%] rounded-2xl p-4 text-xs leading-relaxed shadow-sm ${
                              msg.sender === "user"
                                ? "bg-[#2C3F63] text-white"
                                : "bg-white text-gray-700 border border-gray-100"
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>
                      ))}
                      {isTyping && (
                        <div className="flex justify-start">
                          <div className="bg-white text-gray-400 border border-gray-100 rounded-2xl px-4 py-3 text-xs flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <form onSubmit={handleChatSend} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ask me: 'How can I apply to Germany?' or 'What goes in an SOP?'..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20]"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 bg-[#F48E20] hover:bg-[#d97c1a] text-white font-bold text-xs rounded-xl shadow-md transition-all shrink-0"
                    >
                      Send
                    </button>
                  </form>
                </div>
              )}

              {/* Tool B: SOP Generator */}
              {toolTab === "sop" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#2C3F63] flex items-center gap-2 mb-1">
                      <span>📄</span> AI Statement of Purpose Generator
                    </h3>
                    <p className="text-gray-500 text-xs">Fill in your information to generate a customized draft Statement of Purpose.</p>
                  </div>

                  {!generatedSop ? (
                    <form onSubmit={handleGenerateSop} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-[#2C3F63]">Full Name</label>
                        <input
                          type="text"
                          placeholder="e.g. John Doe"
                          value={sopName}
                          onChange={(e) => setSopName(e.target.value)}
                          className="px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-[#2C3F63]">Target Degree</label>
                        <select
                          value={sopDegree}
                          onChange={(e) => setSopDegree(e.target.value)}
                          className="px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] focus:outline-none bg-white"
                        >
                          <option>Bachelor's</option>
                          <option>Master's</option>
                          <option>PhD</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-[#2C3F63]">Field / Major</label>
                        <select
                          value={sopMajor}
                          onChange={(e) => setSopMajor(e.target.value)}
                          className="px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] focus:outline-none bg-white"
                        >
                          <option>Computer Science</option>
                          <option>Business Administration</option>
                          <option>Medicine</option>
                          <option>Engineering</option>
                          <option>Data Science</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-[#2C3F63]">Your Core Skills</label>
                        <input
                          type="text"
                          placeholder="e.g. Javascript, algorithms, project management"
                          value={sopSkills}
                          onChange={(e) => setSopSkills(e.target.value)}
                          className="px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 md:col-span-2">
                        <label className="text-xs font-bold text-[#2C3F63]">Career Goal</label>
                        <input
                          type="text"
                          placeholder="e.g. Software Architect at a global tech firm"
                          value={sopGoal}
                          onChange={(e) => setSopGoal(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isGeneratingSop}
                        className="md:col-span-2 py-3.5 bg-[#2C3F63] text-white text-xs font-bold rounded-xl hover:bg-[#F48E20] transition-colors flex items-center justify-center gap-2"
                      >
                        {isGeneratingSop ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            AI Drafting Statement...
                          </>
                        ) : "Generate Draft SOP ✦"}
                      </button>
                    </form>
                  ) : (
                    <div className="space-y-4">
                      <textarea
                        readOnly
                        value={generatedSop}
                        className="w-full h-64 p-4 bg-gray-50 border border-gray-150 rounded-2xl text-xs font-mono focus:outline-none text-[#2C3F63] leading-relaxed"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(generatedSop);
                            alert("SOP Draft copied to clipboard!");
                          }}
                          className="flex-1 py-3 bg-[#F48E20] text-white font-bold text-xs rounded-xl hover:bg-[#d97c1a]"
                        >
                          Copy Draft
                        </button>
                        <button
                          onClick={() => setGeneratedSop("")}
                          className="px-6 py-3 border border-gray-200 text-gray-600 text-xs font-bold rounded-xl hover:bg-gray-50"
                        >
                          Generate New
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tool C: University Matcher */}
              {toolTab === "match" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#2C3F63] flex items-center gap-2 mb-1">
                      <span>🎓</span> Admission Chance Calculator
                    </h3>
                    <p className="text-gray-500 text-xs">Verify your estimated admission chances based on your GPA and IELTS scores.</p>
                  </div>

                  <form onSubmit={handleCalculateMatch} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#2C3F63]">CGPA (Scale 4.0)</label>
                      <input
                        type="number"
                        step="0.01"
                        min="1.0"
                        max="4.0"
                        value={matchGpa}
                        onChange={(e) => setMatchGpa(e.target.value)}
                        className="px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#2C3F63]">IELTS Band Score</label>
                      <select
                        value={matchIelts}
                        onChange={(e) => setMatchIelts(e.target.value)}
                        className="px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] focus:outline-none bg-white"
                      >
                        {["5.5", "6.0", "6.5", "7.0", "7.5", "8.0", "8.5", "9.0"].map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#2C3F63]">Destination</label>
                      <select
                        value={matchCountry}
                        onChange={(e) => setMatchCountry(e.target.value)}
                        className="px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#F48E20]/40 focus:border-[#F48E20] focus:outline-none bg-white"
                      >
                        <option>USA</option>
                        <option>Canada</option>
                        <option>Germany</option>
                        <option>UK</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      disabled={isCalculatingMatch}
                      className="md:col-span-3 py-3.5 bg-[#2C3F63] text-white text-xs font-bold rounded-xl hover:bg-[#F48E20] transition-colors flex items-center justify-center"
                    >
                      {isCalculatingMatch ? "Calculating match score..." : "Evaluate Admission Chance →"}
                    </button>
                  </form>

                  {matchResult && (
                    <div className="p-6 bg-orange-50/50 border border-orange-100 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                      <div className="text-center md:border-r md:border-dashed md:border-orange-200/60 py-2">
                        <div className="text-5xl font-black text-[#F48E20]">{matchResult.score}%</div>
                        <div className="text-[10px] font-bold text-[#2C3F63] uppercase tracking-wider mt-1.5">Admission Match Score</div>
                      </div>
                      <div className="md:col-span-2">
                        <h4 className="text-xs font-bold text-[#2C3F63] mb-2">Recommended Matching Universities:</h4>
                        <ul className="space-y-1.5">
                          {matchResult.recommendations.map((rec) => (
                            <li key={rec} className="text-xs text-gray-600 flex items-center gap-1.5">
                              <span className="text-green-500">✓</span> {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tool D: Scholarship Finder */}
              {toolTab === "scholarship" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#2C3F63] flex items-center gap-2 mb-1">
                      <span>💰</span> Scholarship Eligibility Finder
                    </h3>
                    <p className="text-gray-500 text-xs">Select a destination to browse matching fully-funded scholarships.</p>
                  </div>

                  <div className="flex gap-2 flex-wrap mb-4">
                    {["Germany", "USA", "Canada", "UK"].map((c) => (
                      <button
                        key={c}
                        onClick={() => handleSearchScholarships(c)}
                        className={`px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                          scholarshipDest === c
                            ? "bg-[#2C3F63] text-white shadow-sm"
                            : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {scholarshipsFound.map((sch, idx) => (
                      <div key={idx} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs font-black text-[#2C3F63] mb-1">{sch.name}</h4>
                          <span className="inline-block px-2.5 py-1 text-[9px] font-bold text-green-700 bg-green-50 rounded-full mb-3 uppercase tracking-wide">
                            {sch.coverage}
                          </span>
                          <p className="text-[11px] text-gray-500">{sch.allowance}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tool E: Visa Checker */}
              {toolTab === "visa" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#2C3F63] flex items-center gap-2 mb-1">
                      <span>🛂</span> Student Visa Eligibility Checker
                    </h3>
                    <p className="text-gray-500 text-xs">Verify your visa document checklist by checking the items below.</p>
                  </div>

                  <div className="space-y-4 max-w-md bg-gray-50 p-6 rounded-3xl border border-gray-100">
                    <label className="flex items-start gap-3.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={visaQ1}
                        onChange={(e) => {
                          setVisaQ1(e.target.checked);
                          setVisaChecked(false);
                        }}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-[#F48E20] focus:ring-[#F48E20]"
                      />
                      <span className="text-xs text-gray-600 leading-normal">
                        I have received an official acceptance letter from a recognized university.
                      </span>
                    </label>

                    <label className="flex items-start gap-3.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={visaQ2}
                        onChange={(e) => {
                          setVisaQ2(e.target.checked);
                          setVisaChecked(false);
                        }}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-[#F48E20] focus:ring-[#F48E20]"
                      />
                      <span className="text-xs text-gray-600 leading-normal">
                        I have proof of financial resources (e.g. Blocked account, GIC certificate, or sponsor bank statement).
                      </span>
                    </label>

                    <label className="flex items-start gap-3.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={visaQ3}
                        onChange={(e) => {
                          setVisaQ3(e.target.checked);
                          setVisaChecked(false);
                        }}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-[#F48E20] focus:ring-[#F48E20]"
                      />
                      <span className="text-xs text-gray-600 leading-normal">
                        I have valid travel/student health insurance for the entire study duration.
                      </span>
                    </label>

                    <button
                      onClick={() => setVisaChecked(true)}
                      className="w-full py-3 bg-[#2C3F63] text-white text-xs font-bold rounded-xl hover:bg-[#F48E20] transition-colors mt-2"
                    >
                      Verify Document Eligibility
                    </button>
                  </div>

                  {visaChecked && (
                    <div className="space-y-4">
                      <div className={`p-5 rounded-3xl border text-xs leading-relaxed ${
                        visaQ1 && visaQ2 && visaQ3
                          ? "bg-green-50 border-green-200 text-green-800"
                          : "bg-orange-50 border-orange-200 text-orange-800"
                      }`}>
                        {visaQ1 && visaQ2 && visaQ3 ? (
                          <div>
                            <p className="font-bold mb-1">🎉 You are Visa-Ready!</p>
                            <p>All three eligibility pillars are confirmed. Review your full document checklist below and book your embassy appointment.</p>
                          </div>
                        ) : (
                          <div>
                            <p className="font-bold mb-1">⚠️ Missing Critical Documents</p>
                            <p>Complete the unchecked eligibility items above before your embassy appointment.</p>
                          </div>
                        )}
                      </div>

                      <div className="bg-white border border-gray-100 rounded-3xl p-6">
                        <h4 className="text-xs font-black text-[#2C3F63] uppercase tracking-wider mb-4">
                          Your Visa Documents Checklist
                        </h4>
                        <ul className="space-y-2.5">
                          {VISA_DOCUMENTS.map((doc) => {
                            const pillarMet = doc.always || (doc.checked === "visaQ1" ? visaQ1 : doc.checked === "visaQ2" ? visaQ2 : visaQ3);
                            return (
                              <li
                                key={doc.id}
                                className={`flex items-start gap-2.5 text-xs ${
                                  pillarMet ? "text-green-700" : "text-gray-500"
                                }`}
                              >
                                <span className="shrink-0 mt-0.5">{pillarMet ? "✅" : "⬜"}</span>
                                <span>{doc.label}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
