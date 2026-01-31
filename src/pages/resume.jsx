import React, { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Resume() {
  const previewRef = useRef();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    dob: "",
    gender: "",
    marital: "",
    nationality: "",
    objective: "",
    education: "",
    experience: "",
    skills: "",
    languages: "",
    profileImage: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profileImage") {
      setFormData({ ...formData, profileImage: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };
const downloadPDF = async () => {
  const element = previewRef.current;

  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: "#ffffff",

    onclone: (doc) => {
      const cloned = doc.querySelector("[data-pdf-root]");
      if (cloned) {
        cloned.style.background = "#ffffff";
      }

      // gradients hatao (sirf PDF ke liye)
      doc.querySelectorAll("*").forEach((el) => {
        const style = window.getComputedStyle(el);
        if (style.backgroundImage.includes("gradient")) {
          el.style.backgroundImage = "none";
        }
      });
    }
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  pdf.save("resume.pdf");
};

  

  return (
    <div className="min-h-screen bg-linear-to-b from-black via-[#0a0a12] to-black py-16 px-4">

      {/* TITLE */}
      <h1 className="text-center text-4xl font-extrabold mb-14
        bg-clip-text text-transparent
        bg-linear-to-r from-[#C63A4A] to-[#7A1E5C]">
        CVNest Resume Builder
      </h1>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">

        {/* ================= FORM ================= */}
        <form className="bg-white/5 backdrop-blur-xl p-10 rounded-2xl shadow-2xl text-white">
          <h2 className="text-xl font-semibold mb-6 text-[#C63A4A]">
            Personal Information
          </h2>

          <input className="input" name="name" placeholder="Full Name" onChange={handleChange} />
          <input className="input" name="email" placeholder="Email" onChange={handleChange} />
          <input className="input" name="phone" placeholder="Phone Number" onChange={handleChange} />
          <input className="input" name="address" placeholder="Address" onChange={handleChange} />

          <div className="grid grid-cols-2 gap-4">
            <input className="input" type="date" name="dob" onChange={handleChange} />
            <input className="input" name="gender" placeholder="Gender" onChange={handleChange} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input className="input" name="marital" placeholder="Marital Status" onChange={handleChange} />
            <input className="input" name="nationality" placeholder="Nationality" onChange={handleChange} />
          </div>

          <label className="block mt-4 text-sm text-gray-300">Profile Image</label>
          <input type="file" name="profileImage" accept="image/*" onChange={handleChange}
            className="mt-2 text-sm" />

          <h2 className="text-xl font-semibold mt-10 mb-4 text-[#7A1E5C]">
            Professional Details
          </h2>

          <textarea className="input h-24" name="objective" placeholder="Career Objective" onChange={handleChange} />
          <textarea className="input h-24" name="education" placeholder="Education" onChange={handleChange} />
          <textarea className="input h-24" name="experience" placeholder="Experience" onChange={handleChange} />
          <input className="input" name="skills" placeholder="Skills (comma separated)" onChange={handleChange} />
          <input className="input" name="languages" placeholder="Languages" onChange={handleChange} />

          <button
            type="button"
            onClick={downloadPDF}
            className="w-full mt-8 py-4 rounded-full font-bold text-white
              bg-linear-to-r from-[#C63A4A] to-[#7A1E5C]
              hover:opacity-90 transition shadow-xl">
            Download Resume PDF
          </button>
        </form>

        {/* ================= PREVIEW ================= */}
        <div
          ref={previewRef}
          className="bg-white rounded-2xl shadow-2xl grid grid-cols-3">

          {/* LEFT */}
          <div className="col-span-1 bg-linear-to-b from-[#C63A4A] to-[#7A1E5C]
            text-white p-8">

            {formData.profileImage && (
              <img
                src={URL.createObjectURL(formData.profileImage)}
                alt="Profile"
                className="rounded-xl mb-6 border-2 border-white"
              />
            )}

            <h4 className="font-semibold text-lg mb-3 border-b border-white/40 pb-2">
              Personal Info
            </h4>

            <p className="text-sm mb-1"><b>Email:</b> {formData.email}</p>
            <p className="text-sm mb-1"><b>Phone:</b> {formData.phone}</p>
            <p className="text-sm mb-1"><b>Address:</b> {formData.address}</p>
            <p className="text-sm mb-1"><b>DOB:</b> {formData.dob}</p>
            <p className="text-sm mb-1"><b>Gender:</b> {formData.gender}</p>
            <p className="text-sm mb-1"><b>Marital:</b> {formData.marital}</p>
            <p className="text-sm"><b>Nationality:</b> {formData.nationality}</p>
          </div>

          {/* RIGHT */}
          <div className="col-span-2 p-10 text-gray-800">

            <h1 className="text-4xl font-extrabold mb-2">
              {formData.name || "Your Name"}
            </h1>

            <section className="mb-6">
              <h3 className="section-title">Objective</h3>
              <p className="section-text">{formData.objective}</p>
            </section>

            <section className="mb-6">
              <h3 className="section-title">Education</h3>
              <p className="section-text">{formData.education}</p>
            </section>

            <section className="mb-6">
              <h3 className="section-title">Experience</h3>
              <p className="section-text">{formData.experience}</p>
            </section>

            <section className="mb-6">
              <h3 className="section-title">Skills</h3>
              <p className="section-text">{formData.skills}</p>
            </section>

            <section>
              <h3 className="section-title">Languages</h3>
              <p className="section-text">{formData.languages}</p>
            </section>

          </div>
        </div>
      </div>

      {/* TAILWIND UTILITIES */}
      <style>
        {`
          .input {
            width: 100%;
            padding: 0.9rem;
            margin-bottom: 1rem;
            border-radius: 0.75rem;
            background: rgba(255,255,255,0.08);
            border: 1px solid rgba(255,255,255,0.15);
            color: white;
          }
          .input::placeholder { color: rgba(255,255,255,0.6); }

          .section-title {
            font-weight: 700;
            font-size: 1.1rem;
            margin-bottom: 0.4rem;
            border-bottom: 2px solid #C63A4A;
            display: inline-block;
          }
          .section-text {
            font-size: 0.95rem;
            line-height: 1.6;
            white-space: pre-line;
          }
        `}
      </style>
    </div>
  );
}
