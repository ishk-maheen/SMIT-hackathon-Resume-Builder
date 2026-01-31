import React, { useState } from "react";
import gsap from "gsap";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import hero from "../assets/hero.png";
import r1 from "../assets/resume1.png";
import r2 from "../assets/resume2.png";
import r3 from "../assets/resume3.png";
import "../App.css";

function Home() {
    const navigate = useNavigate();
    const [activeColor, setActiveColor] = useState("#C63A4A");

    const resumes = [r1, r2, r3];

    const colors = [
        "#C63A4A",
        "#7A1E5C",
        "#2563eb",
        "#059669",
        "#f97316",
        "#000000",
    ];
    return (
        <>
            <nav className="border-b border-gray-300 bg-white fixed w-full z-20 top-0 start-0">
                <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
                    <a href="https://flowbite.com/" className="flex items-center space-x-3 rtl:space-x-reverse">
                        <img src={logo} className="h-12" alt="Logo" />
                    </a>
                    <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                        <button type="button" className="bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] text-lg rounded text-white box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base px-3 py-2 focus:outline-none" onClick={() => navigate("/login")}>Login</button>
                        <button data-collapse-toggle="navbar-sticky" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-sticky" aria-expanded="false">
                            <span className="sr-only">Open main menu</span>
                            <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14" /></svg>
                        </button>
                    </div>
                    <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-sticky">
                        <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-default rounded-base bg-neutral-secondary-soft md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-neutral-primary">
                            <li>
                                <a href="#" className="block py-2 px-3 text-lg bg-brand rounded-sm md:bg-transparent md:text-fg-brand md:p-0" aria-current="page">Home</a>
                            </li>
                            <li>
                                <a href="#who" className="block py-2 px-3 text-lg text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Who am I?</a>
                            </li>
                            <li>
                                <a href="#templates" className="block py-2 px-3 text-lg text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Templates</a>
                            </li>
                            <li>
                                <a href="#contact" className="block py-2 px-3 text-lg text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Contact</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Hero section */}
            <section className="text-gray-700 body-font pt-32">
                <div className="container max-w-7xl mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
                    {/* Left Content */}
                    <div className="lg:grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
                        <h1 className="title-font sm:text-5xl text-4xl mb-6 font-bold text-gray-900">Build a Resume that
                            <span className="block bg-clip-text text-transparent bg-linear-to-r from-[#C63A4A] to-[#7A1E5C]">Gets You Hired</span>
                        </h1>
                        <p className="mb-8 leading-relaxed text-lg text-gray-600 max-w-xl">Create a professional, ATS-friendly resume in minutes. Choose from modern templates and stand out to recruiters with CVNest.</p>

                        <div className="flex justify-center md:justify-start gap-4">
                            <button className="inline-flex text-white bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] border-0 py-3 px-8 focus:outline-none hover:opacity-90 rounded-lg text-lg font-medium shadow" onClick={() => navigate("/resume")}>Build Resume</button>
                            <button className="inline-flex text-[#7A1E5C] bg-white border border-[#7A1E5C] py-3 px-8 focus:outline-none hover:bg-gray-50 rounded-lg text-lg font-medium">View Templates</button>
                        </div>
                    </div>
                    {/* Right Image */}
                    <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
                        <img
                            className="object-cover object-center rounded-xl drop-shadow-[0_20px_20px_#BF384C]"
                            alt="Resume Builder Preview"
                            src={hero}
                        />
                    </div>
                </div>
            </section>

            {/* services section */}
            <section id="who" className="text-gray-600 body-font bg-gray-50">
                <div className="max-w-7xl container px-5 py-18 mx-auto">

                    {/* Heading */}
                    <div className="flex flex-wrap w-full mb-16 flex-col items-center text-center">
                        <h1 className="sm:text-4xl text-3xl font-bold title-font mb-4 text-gray-900">
                            Why choose our AI-powered Resume Builder
                        </h1>
                        <p className="lg:w-1/2 w-full leading-relaxed text-gray-600 text-lg">
                            CVNest helps you create professional, ATS-friendly resumes faster —
                            designed to impress recruiters and land more interviews.
                        </p>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap -m-4">

                        {/* Card 1 */}
                        <div className="xl:w-1/3 md:w-1/2 p-4">
                            <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition">
                                <div className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] text-white mb-4">
                                    ⏱️
                                </div>
                                <h2 className="text-lg text-gray-900 font-semibold mb-2">
                                    Time-saving solutions
                                </h2>
                                <p className="leading-relaxed text-base text-gray-600">
                                    Build a complete resume in minutes while we handle formatting,
                                    structure, and layout for you.
                                </p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="xl:w-1/3 md:w-1/2 p-4">
                            <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition">
                                <div className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] text-white mb-4">
                                    📄
                                </div>
                                <h2 className="text-lg text-gray-900 font-semibold mb-2">
                                    HR-approved templates
                                </h2>
                                <p className="leading-relaxed text-base text-gray-600">
                                    Professionally designed templates approved by hiring experts
                                    who know what recruiters look for.
                                </p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="xl:w-1/3 md:w-1/2 p-4">
                            <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition">
                                <div className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] text-white mb-4">
                                    ✅
                                </div>
                                <h2 className="text-lg text-gray-900 font-semibold mb-2">
                                    ATS-friendly resumes
                                </h2>
                                <p className="leading-relaxed text-base text-gray-600">
                                    Optimized for Applicant Tracking Systems so your resume
                                    actually reaches recruiters.
                                </p>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="xl:w-1/3 md:w-1/2 p-4">
                            <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition">
                                <div className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] text-white mb-4">
                                    🎓
                                </div>
                                <h2 className="text-lg text-gray-900 font-semibold mb-2">
                                    Designs for every level
                                </h2>
                                <p className="leading-relaxed text-base text-gray-600">
                                    Whether you are a student, professional, or career-changer,
                                    we have templates for you.
                                </p>
                            </div>
                        </div>

                        {/* Card 5 */}
                        <div className="xl:w-1/3 md:w-1/2 p-4">
                            <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition">
                                <div className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] text-white mb-4">
                                    ✨
                                </div>
                                <h2 className="text-lg text-gray-900 font-semibold mb-2">
                                    AI-powered writing
                                </h2>
                                <p className="leading-relaxed text-base text-gray-600">
                                    Smart suggestions, keyword optimization, and content guidance
                                    to write better resumes.
                                </p>
                            </div>
                        </div>

                        {/* Card 6 */}
                        <div className="xl:w-1/3 md:w-1/2 p-4">
                            <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition">
                                <div className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] text-white mb-4">
                                    🔒
                                </div>
                                <h2 className="text-lg text-gray-900 font-semibold mb-2">
                                    Security first
                                </h2>
                                <p className="leading-relaxed text-base text-gray-600">
                                    Your personal data stays safe with industry-standard
                                    security and privacy practices.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* CTA */}
                    <button className="flex mx-auto mt-16 text-white bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] border-0 py-3 px-10 focus:outline-none hover:opacity-90 rounded-lg text-lg font-semibold shadow">Build Your Resume Now</button>
                </div>
            </section>

            <section id="templates" className="min-h-screen pt-24 pb-20">

                {/* Heading */}
                <div className="text-center mb-16 px-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                        Resume templates that get you{" "}
                        <span
                            className="block bg-clip-text text-transparent"
                            style={{
                                backgroundImage: `linear-gradient(90deg, ${activeColor}, #7A1E5C)`,
                            }}
                        >
                            noticed — and hired
                        </span>
                    </h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Choose a template, pick a color, and start building your resume.
                    </p>
                </div>

                {/* Templates */}
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex justify-center gap-10 flex-wrap">

                        {resumes.map((img, index) => (
                            <div
                                key={index}
                                className="group relative w-80 bg-white rounded-2xl shadow-md
              hover:shadow-xl transition overflow-hidden"
                            >
                                {/* Resume image */}
                                <img
                                    src={img}
                                    alt="Resume Template"
                                    className="w-full h-105 object-cover"
                                    style={{
                                        borderTop: `6px solid ${activeColor}`,
                                    }}
                                />
                                <div
                                    className="absolute inset-0 flex items-center justify-center
                bg-black/40 opacity-0 group-hover:opacity-100 transition"
                                >
                                    <button
                                        className="text-white px-6 py-2 rounded-lg font-semibold shadow"
                                        style={{
                                            background: `linear-gradient(90deg, ${activeColor}, #7A1E5C)`,
                                        }}
                                        onClick={() => navigate("/resume")}
                                    >
                                        Choose Template
                                    </button>

                                </div>
                            </div>
                        ))}

                    </div>

                    {/* Hover Button */}

                    {/* Color Picker */}
                    <div className="flex justify-center gap-4 mt-14">
                        {colors.map((color, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveColor(color)}
                                className={`w-9 h-9 rounded-full border-2 transition
                ${activeColor === color ? "scale-110 border-black" : "border-gray-300"}`}
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-5">

                    {/* Heading */}
                    <div className="text-center mb-20">
                        <h2 className="text-4xl font-bold text-gray-900">
                            4 easy steps to create a resume
                        </h2>
                    </div>

                    {/* Steps */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

                        {/* Step 1 */}
                        <div className="group relative bg-linear-to-b from-white to-gray-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition">
                            <div className="w-14 h-14 flex items-center justify-center rounded-xl
          bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] text-white text-xl mb-6">
                                👤
                            </div>

                            <span className="absolute top-6 right-6 text-6xl font-bold text-gray-100 group-hover:text-[#F3D6DB] transition">
                                01
                            </span>

                            <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                Upload your CV or start fresh
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Upload an existing resume or create a new one from scratch using
                                AI-powered suggestions.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="group relative bg-linear-to-b from-white to-gray-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition">
                            <div className="w-14 h-14 flex items-center justify-center rounded-xl
          bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] text-white text-xl mb-6">
                                ✏️
                            </div>

                            <span className="absolute top-6 right-6 text-6xl font-bold text-gray-100 group-hover:text-[#F3D6DB] transition">
                                02
                            </span>

                            <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                Enter your details
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Fill in your experience, education, skills, and achievements — we’ll
                                handle the layout.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="group relative bg-linear-to-b from-white to-gray-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition">
                            <div className="w-14 h-14 flex items-center justify-center rounded-xl
          bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] text-white text-xl mb-6">
                                🎨
                            </div>

                            <span className="absolute top-6 right-6 text-6xl font-bold text-gray-100 group-hover:text-[#F3D6DB] transition">
                                03
                            </span>

                            <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                Choose a template
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Pick a modern, ATS-friendly template and customize colors, fonts, and
                                sections.
                            </p>
                        </div>

                        {/* Step 4 */}
                        <div className="group relative bg-linear-to-b from-white to-gray-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition">
                            <div className="w-14 h-14 flex items-center justify-center rounded-xl
          bg-linear-to-r from-[#C63A4A] to-[#7A1E5C] text-white text-xl mb-6">
                                ✅
                            </div>

                            <span className="absolute top-6 right-6 text-6xl font-bold text-gray-100 group-hover:text-[#F3D6DB] transition">
                                04
                            </span>

                            <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                Download your resume
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Download your professional resume instantly and start applying with
                                confidence.
                            </p>
                        </div>

                    </div>

                    {/* CTA Button */}
                    <div className="flex justify-center mt-20">
                        <button
                            className="px-10 py-4 text-white text-lg font-semibold rounded-xl
        bg-linear-to-r from-[#C63A4A] to-[#7A1E5C]
        hover:opacity-90 shadow-lg transition"
                        onClick={() => navigate("/resume")}>
                            Create my resume
                        </button>
                    </div>

                </div>
            </section>


            <section id="contact" className="bg-gray-50 py-18">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Heading */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            Get in{" "}
                            <span className="bg-clip-text text-transparent bg-linear-to-r from-[#C63A4A] to-[#7A1E5C]">
                                Touch
                            </span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Have a question, feedback, or need help building your resume?
                            We will love to hear from you.
                        </p>
                    </div>

                    {/* Form Card */}
                    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-10">
                        <form className="flex flex-wrap -m-2">

                            {/* Name */}
                            <div className="p-2 w-1/2">
                                <label className="text-sm text-gray-600">Name</label>
                                <input
                                    type="text"
                                    placeholder="Your name"
                                    className="w-full mt-1 px-4 py-3 rounded-lg border
            focus:outline-none focus:ring-2 focus:ring-[#C63A4A]"
                                />
                            </div>

                            {/* Email */}
                            <div className="p-2 w-1/2">
                                <label className="text-sm text-gray-600">Email</label>
                                <input
                                    type="email"
                                    placeholder="you@example.com"
                                    className="w-full mt-1 px-4 py-3 rounded-lg border
            focus:outline-none focus:ring-2 focus:ring-[#7A1E5C]"
                                />
                            </div>

                            {/* Message */}
                            <div className="p-2 w-full">
                                <label className="text-sm text-gray-600">Message</label>
                                <textarea
                                    rows="4"
                                    placeholder="Write your message here..."
                                    className="w-full mt-1 px-4 py-3 rounded-lg border resize-none
            focus:outline-none focus:ring-2 focus:ring-[#C63A4A]"
                                />
                            </div>

                            {/* Button */}
                            <div className="p-2 w-full mt-4">
                                <button
                                    type="submit"
                                    className="w-full text-white py-3 rounded-lg text-lg font-semibold
            bg-linear-to-r from-[#C63A4A] to-[#7A1E5C]
            hover:opacity-90 transition"
                                >
                                    Send Message
                                </button>
                            </div>
                        </form>

                        {/* Footer Info */}
                        <div className="mt-10 pt-8 border-t text-center">
                            <p className="text-gray-600 mb-3">📧 support@cvnest.com</p>
                            <p className="text-gray-500 text-sm">
                                Karachi, Pakistan <br />
                                Available Mon – Fri, 9am – 6pm
                            </p>
                        </div>
                    </div>
                </div>
            </section>



        </>
    )
}

export default Home
