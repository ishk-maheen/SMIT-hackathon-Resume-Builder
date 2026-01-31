import { useState } from "react";
import { Link } from "react-router-dom";
import {
    createUserWithEmailAndPassword,
    signInWithPopup,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase.js";

export default function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Email signup
    const handleSignup = (e) => {
        e.preventDefault();
        createUserWithEmailAndPassword(auth, email, password)
            .then(() => alert("Account created successfully!"))
            .catch((error) => alert(error.message));
    };

    // Google signup
    const handleGoogleSignup = () => {
        signInWithPopup(auth, googleProvider)
            .then(() => alert("Signed up with Google successfully!"))
            .catch((error) => alert(error.message));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleSignup}
                className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md"
            >
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
                    SignUp
                </h2>

                {/* Email */}
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full mb-4 px-4 py-3 border rounded-lg
          focus:outline-none focus:ring-2 focus:ring-[#C63A4A]"
                />

                {/* Password */}
                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full mb-6 px-4 py-3 border rounded-lg
          focus:outline-none focus:ring-2 focus:ring-[#7A1E5C]"
                />

                {/* Signup Button */}
                <button
                    type="submit"
                    className="w-full text-white py-3 rounded-lg text-lg font-semibold
          bg-linear-to-r from-[#C63A4A] to-[#7A1E5C]
          hover:opacity-90 transition"
                >
                    SignUp
                </button>

                {/* Login text */}
                <p className="text-center mt-4 text-gray-600">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-[#7A1E5C] font-medium hover:underline"
                    >
                        Login
                    </Link>
                </p>


                {/* Divider */}
                <div className="flex items-center my-6">
                    <hr className="grow border-gray-300" />
                    <span className="px-3 text-gray-400 text-sm">OR</span>
                    <hr className="grow border-gray-300" />
                </div>

                {/* Google Signup Button */}
                <button
                    type="button"
                    onClick={handleGoogleSignup}
                    className="w-full flex items-center justify-center gap-3
          border py-3 rounded-lg hover:bg-gray-50 transition font-medium"
                >
                    <img
                        src="https://www.svgrepo.com/show/355037/google.svg"
                        alt="Google"
                        className="w-5 h-5"
                    />
                    Continue with Google
                </button>
            </form>
        </div>
    );
}
