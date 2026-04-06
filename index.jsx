import { useState, useRef, useEffect } from "react";

const defaultData = {
  name: "Aniket Mishra",
  title: "Frontend Developer",
  tagline: "2.5+ years building high-scale fintech applications",
  phone: "+91-7804910359",
  email: "aniketmishra7024@gmail.com",
  linkedin: "aniket-mishra-253022210",
  photo: null,
  about:
    "Frontend Developer with 2.5+ years of experience building high-scale fintech applications using React.js and TypeScript. Experienced in designing end-to-end payment systems, performance optimization, and scalable UI architecture. Improved API performance by 20%, enhanced test coverage, and delivered production-ready features used by thousands of users.",
  education: [
    {
      id: 1,
      degree: "Master of Computer Application (MCA)",
      institution: "Maulana Azad National Institute of Technology (NIT-Bhopal)",
      duration: "Aug 2021 – May 2023",
      location: "Bhopal, Madhya Pradesh",
      grade: "CGPA - 8.5",
    },
  ],
  experience: [
    {
      id: 1,
      role: "Frontend Developer",
      company: "Kreditbee",
      duration: "November 2023 - Present",
      location: "Bangalore, Karnataka",
      points: [
        "Built end-to-end UPI payment system using React.js and TypeScript supporting Biometric Payments, Pay to UPI ID, QR scan/pay, Collect requests, UPI Lite, self-transfer and bank transfers.",
        "Optimized KYC and Repayment modules by migrating from React-Redux to React Query, reducing API latency by 20% and improving caching efficiency.",
        "Designed scalable loan lifecycle workflow engine in Admin Panel handling 7+ stages including Credit, FI, Negotiation and Disbursal.",
        "Improved automated test coverage using Cypress and Playwright, reducing regression bugs and increasing release reliability.",
        "Implemented performance optimizations including memoization, lazy loading and component reusability to improve UI responsiveness.",
      ],
    },
    {
      id: 2,
      role: "Intern",
      company: "HospitalSoftwareShop",
      duration: "March 2023 - April 2023",
      location: "Indore, Madhya Pradesh",
      points: [
        "Developed responsive mobile applications using Flutter for healthcare management systems.",
        "Led frontend development for Skyluxe Aviation booking platform, improving UI usability and performance.",
        "Integrated RESTful APIs enabling real-time data synchronization between client and backend services.",
      ],
    },
  ],
  projects: [
    {
      id: 1,
      name: "GitHub User Profile",
      description:
        "React-based dashboard integrating GitHub REST API to fetch user profile, repositories and follower data with FusionCharts visualizations.",
      tech: ["React.js", "Context API", "FusionCharts", "GitHub API"],
      link: "",
    },
    {
      id: 2,
      name: "Job Finder Web Application",
      description:
        "Scalable job search application using React with dynamic API integration, pagination, and useReducer for advanced state management.",
      tech: ["React.js", "useReducer", "REST API", "Pagination"],
      link: "",
    },
  ],
  skills: {
    Languages: ["JavaScript", "TypeScript", "Java"],
    Frontend: ["React.js", "React Native", "Redux", "React Query", "Saga", "HTML5", "CSS3", "Bootstrap", "Storybook"],
    Concepts: ["Component Architecture", "Performance Optimization", "Lazy Loading", "Memoization", "REST API Integration"],
    Testing: ["Cypress", "Playwright"],
    Tools: ["Git", "Webpack", "JIRA", "VS Code", "Android Studio"],
    "Cloud & Others": ["AWS S3", "CI/CD Pipelines", "Firebase", "MySQL"],
  },
};

// ── tiny helpers ──────────────────────────────────────────────
const uid = () => Math.random().toString(36).slice(2, 9);

function Modal({ title, onClose, children }) {
  return (
    <div style={s.overlay} onClick={onClose}>
      <div style={s.modal} onClick={(e) => e.stopPropagation()}>
        <div style={s.modalHeader}>
          <span style={s.modalTitle}>{title}</span>
          <button style={s.closeBtn} onClick={onClose}>✕</button>
        </div>
        <div style={s.modalBody}>{children}</div>
      </div>
    </div>
  );
}

function EditableText({ value, onChange, multiline, placeholder, style: extraStyle }) {
  const Tag = multiline ? "textarea" : "input";
  return (
    <Tag
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || ""}
      style={{ ...s.input, ...(multiline ? { minHeight: 80, resize: "vertical" } : {}), ...extraStyle }}
      rows={multiline ? 4 : undefined}
    />
  );
}

// ── main component ─────────────────────────────────────────────
export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [data, setData] = useState(defaultData);
  const [activeSection, setActiveSection] = useState("about");
  const [editModal, setEditModal] = useState(null); // null | string key
  const [editBuffer, setEditBuffer] = useState(null);
  const photoRef = useRef();

  const theme = dark ? darkTheme : lightTheme;

  // inject CSS variables
  useEffect(() => {
    Object.entries(theme).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
  }, [dark]);

  const openEdit = (key, value) => {
    setEditModal(key);
    setEditBuffer(JSON.parse(JSON.stringify(value)));
  };
  const closeEdit = () => { setEditModal(null); setEditBuffer(null); };
  const saveEdit = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
    closeEdit();
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setData((p) => ({ ...p, photo: reader.result }));
    reader.readAsDataURL(file);
  };

  const sections = ["about", "experience", "projects", "skills", "education"];

  return (
    <div style={{ ...s.root, background: "var(--bg)", color: "var(--text)", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :root { transition: background 0.3s, color 0.3s; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 3px; }
        .nav-btn:hover { background: var(--accent) !important; color: #fff !important; }
        .edit-fab:hover { transform: scale(1.08); box-shadow: 0 8px 24px rgba(0,0,0,0.3) !important; }
        .skill-chip { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 500;
          background: var(--chip-bg); color: var(--accent); border: 1px solid var(--chip-border); margin: 3px; }
        .card { background: var(--card); border-radius: 16px; border: 1px solid var(--border); padding: 24px; transition: box-shadow 0.2s; }
        .card:hover { box-shadow: 0 4px 24px var(--shadow); }
        .section-fade { animation: fadeUp 0.4s ease both; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
        .timeline-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--accent); flex-shrink: 0; margin-top: 6px; }
      `}</style>

      {/* ── Top Nav ── */}
      <header style={{ ...s.header, background: "var(--header)", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 16, color: "var(--accent)", letterSpacing: 1 }}>
          AM.dev
        </span>
        <nav style={{ display: "flex", gap: 6 }}>
          {sections.map((sec) => (
            <button
              key={sec}
              className="nav-btn"
              onClick={() => setActiveSection(sec)}
              style={{
                ...s.navBtn,
                background: activeSection === sec ? "var(--accent)" : "transparent",
                color: activeSection === sec ? "#fff" : "var(--text-muted)",
                fontWeight: activeSection === sec ? 600 : 400,
              }}
            >
              {sec.charAt(0).toUpperCase() + sec.slice(1)}
            </button>
          ))}
        </nav>
        <button onClick={() => setDark((d) => !d)} style={s.themeBtn}>
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </header>

      <div style={s.layout}>
        {/* ── Sidebar ── */}
        <aside style={{ ...s.sidebar, background: "var(--card)", borderRight: "1px solid var(--border)" }}>
          {/* Photo */}
          <div style={{ position: "relative", marginBottom: 20 }}>
            <div style={s.photoWrap}>
              {data.photo
                ? <img src={data.photo} alt="profile" style={s.photo} />
                : <div style={s.photoPlaceholder}><span style={{ fontSize: 40 }}>👤</span></div>}
            </div>
            <button className="edit-fab" onClick={() => photoRef.current.click()} style={s.photoEditBtn} title="Change photo">📷</button>
            <input ref={photoRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhotoUpload} />
          </div>

          {/* Name / Title */}
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 20, color: "var(--text)", marginBottom: 4 }}>{data.name}</div>
            <div style={{ fontSize: 13, color: "var(--accent)", fontWeight: 600, marginBottom: 4 }}>{data.title}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.4 }}>{data.tagline}</div>
            <button className="edit-fab" style={{ ...s.editChip, marginTop: 10 }} onClick={() => openEdit("meta", { name: data.name, title: data.title, tagline: data.tagline, phone: data.phone, email: data.email, linkedin: data.linkedin })}>✏️ Edit Info</button>
          </div>

          {/* Contact */}
          <div style={{ marginBottom: 24 }}>
            <div style={s.sideLabel}>Contact</div>
            {[
              { icon: "📞", val: data.phone },
              { icon: "✉️", val: data.email },
              { icon: "💼", val: data.linkedin },
            ].map((c, i) => (
              <div key={i} style={s.contactRow}>
                <span>{c.icon}</span>
                <span style={{ fontSize: 12, color: "var(--text-muted)", wordBreak: "break-all" }}>{c.val}</span>
              </div>
            ))}
          </div>

          {/* Quick Skills */}
          <div>
            <div style={s.sideLabel}>Core Skills</div>
            {["React.js", "TypeScript", "JavaScript", "React Query", "Redux", "Cypress"].map((sk) => (
              <span key={sk} className="skill-chip">{sk}</span>
            ))}
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main style={s.main}>
          {activeSection === "about" && <AboutSection data={data} openEdit={openEdit} />}
          {activeSection === "experience" && <ExperienceSection data={data} setData={setData} openEdit={openEdit} />}
          {activeSection === "projects" && <ProjectsSection data={data} setData={setData} openEdit={openEdit} />}
          {activeSection === "skills" && <SkillsSection data={data} setData={setData} openEdit={openEdit} />}
          {activeSection === "education" && <EducationSection data={data} setData={setData} openEdit={openEdit} />}
        </main>
      </div>

      {/* ── Edit Modals ── */}
      {editModal === "meta" && (
        <Modal title="Edit Personal Info" onClose={closeEdit}>
          {["name", "title", "tagline", "phone", "email", "linkedin"].map((field) => (
            <div key={field} style={{ marginBottom: 12 }}>
              <label style={s.label}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              <EditableText value={editBuffer[field]} onChange={(v) => setEditBuffer((b) => ({ ...b, [field]: v }))} placeholder={field} />
            </div>
          ))}
          <button style={s.saveBtn} onClick={() => { setData((p) => ({ ...p, ...editBuffer })); closeEdit(); }}>Save Changes</button>
        </Modal>
      )}
      {editModal === "about" && (
        <Modal title="Edit About" onClose={closeEdit}>
          <EditableText value={editBuffer} onChange={setEditBuffer} multiline />
          <button style={s.saveBtn} onClick={() => saveEdit("about", editBuffer)}>Save Changes</button>
        </Modal>
      )}
    </div>
  );
}

// ── ABOUT ──────────────────────────────────────────────────────
function AboutSection({ data, openEdit }) {
  return (
    <div className="section-fade">
      <SectionHeader title="About Me" subtitle="Who I am & what I do" />
      <div className="card" style={{ position: "relative", marginBottom: 24 }}>
        <button className="edit-fab" style={s.editChip} onClick={() => openEdit("about", data.about)}>✏️ Edit</button>
        <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text-muted)" }}>{data.about}</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
        {[
          { label: "Experience", value: "2.5+ Years", icon: "⚡" },
          { label: "API Improvement", value: "20% Faster", icon: "🚀" },
          { label: "Tech Stack", value: "React + TS", icon: "⚛️" },
          { label: "Domain", value: "Fintech", icon: "💳" },
        ].map((stat) => (
          <div key={stat.label} className="card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{stat.icon}</div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 18, color: "var(--accent)" }}>{stat.value}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── EXPERIENCE ─────────────────────────────────────────────────
function ExperienceSection({ data, setData, openEdit }) {
  const [editExp, setEditExp] = useState(null);

  const deleteExp = (id) => setData((p) => ({ ...p, experience: p.experience.filter((e) => e.id !== id) }));
  const addExp = () => {
    const newExp = { id: uid(), role: "New Role", company: "Company", duration: "2024 - Present", location: "Location", points: ["Describe your responsibility here."] };
    setData((p) => ({ ...p, experience: [...p.experience, newExp] }));
    setEditExp({ ...newExp });
  };
  const saveExp = () => {
    setData((p) => ({ ...p, experience: p.experience.map((e) => (e.id === editExp.id ? editExp : e)) }));
    setEditExp(null);
  };

  return (
    <div className="section-fade">
      <SectionHeader title="Experience" subtitle="My professional journey">
        <button style={s.addBtn} onClick={addExp}>+ Add Experience</button>
      </SectionHeader>
      {data.experience.map((exp) => (
        <div key={exp.id} className="card" style={{ marginBottom: 16, position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 17, color: "var(--text)" }}>{exp.role}</div>
              <div style={{ color: "var(--accent)", fontWeight: 600, fontSize: 14 }}>{exp.company}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{exp.duration} · {exp.location}</div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={s.editChip} onClick={() => setEditExp({ ...exp, points: [...exp.points] })}>✏️ Edit</button>
              <button style={{ ...s.editChip, background: "#ff4d4d22", color: "#ff4d4d", borderColor: "#ff4d4d44" }} onClick={() => deleteExp(exp.id)}>🗑️</button>
            </div>
          </div>
          <ul style={{ marginTop: 16, paddingLeft: 0, listStyle: "none" }}>
            {exp.points.map((pt, i) => (
              <li key={i} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                <span className="timeline-dot" style={{ marginTop: 6 }} />
                <span style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.6 }}>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {editExp && (
        <Modal title="Edit Experience" onClose={() => setEditExp(null)}>
          {["role", "company", "duration", "location"].map((f) => (
            <div key={f} style={{ marginBottom: 10 }}>
              <label style={s.label}>{f.charAt(0).toUpperCase() + f.slice(1)}</label>
              <EditableText value={editExp[f]} onChange={(v) => setEditExp((b) => ({ ...b, [f]: v }))} />
            </div>
          ))}
          <label style={s.label}>Bullet Points (one per line)</label>
          <EditableText
            value={editExp.points.join("\n")}
            onChange={(v) => setEditExp((b) => ({ ...b, points: v.split("\n") }))}
            multiline
          />
          <button style={s.saveBtn} onClick={saveExp}>Save Changes</button>
        </Modal>
      )}
    </div>
  );
}

// ── PROJECTS ───────────────────────────────────────────────────
function ProjectsSection({ data, setData, openEdit }) {
  const [editProj, setEditProj] = useState(null);

  const deleteProj = (id) => setData((p) => ({ ...p, projects: p.projects.filter((pr) => pr.id !== id) }));
  const addProj = () => {
    const newP = { id: uid(), name: "New Project", description: "Describe your project here.", tech: ["React"], link: "" };
    setData((p) => ({ ...p, projects: [...p.projects, newP] }));
    setEditProj({ ...newP, techStr: "React" });
  };
  const saveProj = () => {
    const proj = { ...editProj, tech: editProj.techStr.split(",").map((t) => t.trim()).filter(Boolean) };
    delete proj.techStr;
    setData((p) => ({ ...p, projects: p.projects.map((pr) => (pr.id === proj.id ? proj : pr)) }));
    setEditProj(null);
  };

  return (
    <div className="section-fade">
      <SectionHeader title="Projects" subtitle="Things I've built">
        <button style={s.addBtn} onClick={addProj}>+ Add Project</button>
      </SectionHeader>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {data.projects.map((proj) => (
          <div key={proj.id} className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 15, color: "var(--text)" }}>{proj.name}</div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button style={s.editChip} onClick={() => setEditProj({ ...proj, techStr: proj.tech.join(", ") })}>✏️</button>
                  <button style={{ ...s.editChip, background: "#ff4d4d22", color: "#ff4d4d", borderColor: "#ff4d4d44" }} onClick={() => deleteProj(proj.id)}>🗑️</button>
                </div>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 12 }}>{proj.description}</p>
              <div>{proj.tech.map((t) => <span key={t} className="skill-chip">{t}</span>)}</div>
            </div>
            {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" style={{ marginTop: 12, fontSize: 13, color: "var(--accent)", textDecoration: "none" }}>🔗 View Project</a>}
          </div>
        ))}
      </div>

      {editProj && (
        <Modal title="Edit Project" onClose={() => setEditProj(null)}>
          <div style={{ marginBottom: 10 }}><label style={s.label}>Name</label><EditableText value={editProj.name} onChange={(v) => setEditProj((b) => ({ ...b, name: v }))} /></div>
          <div style={{ marginBottom: 10 }}><label style={s.label}>Description</label><EditableText value={editProj.description} onChange={(v) => setEditProj((b) => ({ ...b, description: v }))} multiline /></div>
          <div style={{ marginBottom: 10 }}><label style={s.label}>Tech (comma-separated)</label><EditableText value={editProj.techStr} onChange={(v) => setEditProj((b) => ({ ...b, techStr: v }))} /></div>
          <div style={{ marginBottom: 10 }}><label style={s.label}>Link (optional)</label><EditableText value={editProj.link} onChange={(v) => setEditProj((b) => ({ ...b, link: v }))} placeholder="https://..." /></div>
          <button style={s.saveBtn} onClick={saveProj}>Save Changes</button>
        </Modal>
      )}
    </div>
  );
}

// ── SKILLS ─────────────────────────────────────────────────────
function SkillsSection({ data, setData }) {
  const [editCat, setEditCat] = useState(null);
  const [newCatName, setNewCatName] = useState("");

  const addCategory = () => {
    if (!newCatName.trim()) return;
    setData((p) => ({ ...p, skills: { ...p.skills, [newCatName]: [] } }));
    setNewCatName("");
  };
  const deleteCat = (cat) => setData((p) => { const s = { ...p.skills }; delete s[cat]; return { ...p, skills: s }; });
  const saveSkills = (cat, val) => {
    const arr = val.split(",").map((s) => s.trim()).filter(Boolean);
    setData((p) => ({ ...p, skills: { ...p.skills, [cat]: arr } }));
    setEditCat(null);
  };

  return (
    <div className="section-fade">
      <SectionHeader title="Skills" subtitle="Technologies & tools I work with" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16, marginBottom: 20 }}>
        {Object.entries(data.skills).map(([cat, skills]) => (
          <div key={cat} className="card">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontWeight: 700, fontSize: 14, color: "var(--text)", fontFamily: "'Space Mono', monospace" }}>{cat}</span>
              <div style={{ display: "flex", gap: 6 }}>
                <button style={s.editChip} onClick={() => setEditCat({ cat, val: skills.join(", ") })}>✏️</button>
                <button style={{ ...s.editChip, color: "#ff4d4d", background: "#ff4d4d22", borderColor: "#ff4d4d44" }} onClick={() => deleteCat(cat)}>🗑️</button>
              </div>
            </div>
            <div>{skills.map((sk) => <span key={sk} className="skill-chip">{sk}</span>)}</div>
          </div>
        ))}
      </div>
      <div className="card" style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <EditableText value={newCatName} onChange={setNewCatName} placeholder="New category name…" style={{ flex: 1 }} />
        <button style={s.saveBtn} onClick={addCategory}>+ Add Category</button>
      </div>

      {editCat && (
        <Modal title={`Edit: ${editCat.cat}`} onClose={() => setEditCat(null)}>
          <label style={s.label}>Skills (comma-separated)</label>
          <EditableText value={editCat.val} onChange={(v) => setEditCat((b) => ({ ...b, val: v }))} multiline />
          <button style={s.saveBtn} onClick={() => saveSkills(editCat.cat, editCat.val)}>Save Changes</button>
        </Modal>
      )}
    </div>
  );
}

// ── EDUCATION ──────────────────────────────────────────────────
function EducationSection({ data, setData }) {
  const [editEdu, setEditEdu] = useState(null);

  const addEdu = () => {
    const newE = { id: uid(), degree: "Degree", institution: "Institution", duration: "Year - Year", location: "Location", grade: "CGPA - X.X" };
    setData((p) => ({ ...p, education: [...p.education, newE] }));
    setEditEdu({ ...newE });
  };
  const deleteEdu = (id) => setData((p) => ({ ...p, education: p.education.filter((e) => e.id !== id) }));
  const saveEdu = () => {
    setData((p) => ({ ...p, education: p.education.map((e) => (e.id === editEdu.id ? editEdu : e)) }));
    setEditEdu(null);
  };

  return (
    <div className="section-fade">
      <SectionHeader title="Education" subtitle="Academic background">
        <button style={s.addBtn} onClick={addEdu}>+ Add Education</button>
      </SectionHeader>
      {data.education.map((edu) => (
        <div key={edu.id} className="card" style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🎓</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, color: "var(--text)" }}>{edu.degree}</div>
              <div style={{ color: "var(--accent)", fontWeight: 600, fontSize: 14 }}>{edu.institution}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{edu.duration} · {edu.location}</div>
              <div style={{ marginTop: 6 }}><span className="skill-chip">{edu.grade}</span></div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button style={s.editChip} onClick={() => setEditEdu({ ...edu })}>✏️ Edit</button>
            <button style={{ ...s.editChip, color: "#ff4d4d", background: "#ff4d4d22", borderColor: "#ff4d4d44" }} onClick={() => deleteEdu(edu.id)}>🗑️</button>
          </div>
        </div>
      ))}

      {editEdu && (
        <Modal title="Edit Education" onClose={() => setEditEdu(null)}>
          {["degree", "institution", "duration", "location", "grade"].map((f) => (
            <div key={f} style={{ marginBottom: 10 }}>
              <label style={s.label}>{f.charAt(0).toUpperCase() + f.slice(1)}</label>
              <EditableText value={editEdu[f]} onChange={(v) => setEditEdu((b) => ({ ...b, [f]: v }))} />
            </div>
          ))}
          <button style={s.saveBtn} onClick={saveEdu}>Save Changes</button>
        </Modal>
      )}
    </div>
  );
}

// ── Section Header ──────────────────────────────────────────────
function SectionHeader({ title, subtitle, children }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24, flexWrap: "wrap", gap: 10 }}>
      <div>
        <h2 style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 26, color: "var(--text)", marginBottom: 2 }}>{title}</h2>
        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{subtitle}</div>
      </div>
      {children}
    </div>
  );
}

// ── Static styles ───────────────────────────────────────────────
const s = {
  root: { display: "flex", flexDirection: "column" },
  header: { position: "sticky", top: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 24px", backdropFilter: "blur(12px)", flexWrap: "wrap", gap: 8 },
  navBtn: { border: "none", borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 13, transition: "all 0.2s" },
  themeBtn: { border: "1px solid var(--border)", borderRadius: 8, padding: "6px 14px", background: "transparent", color: "var(--text)", cursor: "pointer", fontSize: 13 },
  layout: { display: "flex", flex: 1, minHeight: "calc(100vh - 53px)" },
  sidebar: { width: 260, minWidth: 220, padding: 24, display: "flex", flexDirection: "column", overflowY: "auto", position: "sticky", top: 53, height: "calc(100vh - 53px)" },
  main: { flex: 1, padding: "32px 28px", overflowY: "auto" },
  photoWrap: { width: 100, height: 100, borderRadius: "50%", overflow: "hidden", margin: "0 auto", border: "3px solid var(--accent)" },
  photo: { width: "100%", height: "100%", objectFit: "cover" },
  photoPlaceholder: { width: "100%", height: "100%", background: "var(--chip-bg)", display: "flex", alignItems: "center", justifyContent: "center" },
  photoEditBtn: { position: "absolute", bottom: 0, right: "calc(50% - 60px)", background: "var(--accent)", border: "none", borderRadius: "50%", width: 28, height: 28, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s", boxShadow: "0 2px 8px rgba(0,0,0,0.2)" },
  sideLabel: { fontSize: 11, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 10 },
  contactRow: { display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 8 },
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" },
  modal: { background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, width: "min(500px, 92vw)", maxHeight: "88vh", overflow: "hidden", display: "flex", flexDirection: "column" },
  modalHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid var(--border)" },
  modalTitle: { fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 16, color: "var(--text)" },
  closeBtn: { background: "transparent", border: "none", cursor: "pointer", fontSize: 16, color: "var(--text-muted)" },
  modalBody: { padding: 20, overflowY: "auto" },
  input: { width: "100%", padding: "10px 12px", border: "1px solid var(--border)", borderRadius: 8, background: "var(--bg)", color: "var(--text)", fontSize: 14, outline: "none", fontFamily: "inherit" },
  label: { display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 6, textTransform: "capitalize" },
  saveBtn: { marginTop: 16, width: "100%", padding: "12px", background: "var(--accent)", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit" },
  editChip: { background: "var(--chip-bg)", border: "1px solid var(--chip-border)", color: "var(--accent)", borderRadius: 8, padding: "4px 10px", fontSize: 12, cursor: "pointer", fontWeight: 600, whiteSpace: "nowrap", transition: "all 0.2s" },
  addBtn: { background: "var(--accent)", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontWeight: 600, fontSize: 13, cursor: "pointer" },
};

// ── Themes ──────────────────────────────────────────────────────
const darkTheme = {
  "--bg": "#0d0f12",
  "--card": "#161a1f",
  "--header": "rgba(13,15,18,0.88)",
  "--text": "#e8eaf0",
  "--text-muted": "#8892a4",
  "--accent": "#4f9cf9",
  "--border": "#242830",
  "--chip-bg": "rgba(79,156,249,0.1)",
  "--chip-border": "rgba(79,156,249,0.25)",
  "--shadow": "rgba(79,156,249,0.08)",
};
const lightTheme = {
  "--bg": "#f4f6fb",
  "--card": "#ffffff",
  "--header": "rgba(244,246,251,0.9)",
  "--text": "#1a1d23",
  "--text-muted": "#5a6270",
  "--accent": "#2563eb",
  "--border": "#e2e6ef",
  "--chip-bg": "rgba(37,99,235,0.07)",
  "--chip-border": "rgba(37,99,235,0.2)",
  "--shadow": "rgba(37,99,235,0.07)",
};
