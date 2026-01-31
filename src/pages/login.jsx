import { useState } from "react";
import { Link } from "react-router-dom";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase.js";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Email login
    const handleLogin = (e) => {
        e.preventDefault();
        signInWithEmailAndPassword(auth, email, password)
            .then(() => alert("Logged in Successfully!"))
            .catch((error) => alert(error.message));
    };

    // Google login
    const handleGoogleLogin = () => {
        signInWithPopup(auth, googleProvider)
            .then(() => alert("Logged in with Google Successfully!"))
            .catch((error) => alert(error.message));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleLogin}
                className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md"
            >
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
                    Login
                </h2>

                {/* Email */}
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full mb-4 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C63A4A]"
                />

                {/* Password */}
                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full mb-6 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A1E5C]"
                />

                {/* Login Button */}
                <button
                    type="submit"
                    className="w-full text-white py-3 rounded-lg text-lg font-semibold
          bg-linear-to-r from-[#C63A4A] to-[#7A1E5C]
          hover:opacity-90 transition"
                >
                    Login
                </button>

                {/* Signup text */}
                <p className="text-center mt-4 text-gray-600">
                    Don&apos;t have an account?{" "}
                    <Link
                        to="/signup"
                        className="text-[#7A1E5C] font-medium hover:underline"
                    >
                        SignUp
                    </Link>
                </p>

                {/* Divider */}
                <div className="flex items-center my-6">
                    <hr className="grow border-gray-300" />
                    <span className="px-3 text-gray-400 text-sm">OR</span>
                    <hr className="grow border-gray-300" />
                </div>

                {/* Google Button */}
                <button
                    type="button"
                    onClick={handleGoogleLogin}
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
