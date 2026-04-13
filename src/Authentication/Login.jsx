import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./Firebase.Config";
import { Link, useNavigate } from "react-router";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('')
    const Navigation = useNavigate()

    const notify = () => { toast.success('Logged in successfully 🚀') }

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        const email = e.target.email.value;
        const password = e.target.password.value;

        signInWithEmailAndPassword(auth, email, password)
            .then((res) => { notify();Navigation('/') })
            .catch((error) => { setErrorMessage(error.message); })
            .finally(() => { setLoading(false); })
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200">
            <div className="card w-full max-w-md shadow-2xl bg-base-100">
                <div className="card-body">
                    <h2 className="text-2xl font-bold text-center">TrendyCart Login</h2>

                    <form onSubmit={handleLogin} className="space-y-4 mt-4">
                        {/* Email */}
                        <div>
                            <label className="label">Email</label>
                            <input
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                className="input input-bordered w-full"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="relative">
                            <label className="label">Password</label>
                            <input
                                name="password"
                                type={showPassword ? "text" : "password"}
                                onChange={() => setErrorMessage('')}
                                placeholder="Enter your password"
                                className="input input-bordered w-full pr-10"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-10"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        {/* Show error message */}
                        {
                            errorMessage &&
                            <p className="text-md text-red-600  ">
                                {errorMessage}
                            </p>
                        }


                        {/* Forgot password */}
                        <div className="text-right">
                            <a href="#" className="text-sm link link-hover">
                                Forgot password?
                            </a>
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="btn btn-primary w-full"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="divider">OR</div>

                    {/* Social login */}
                    <button className="btn btn-outline w-full">
                        Continue with Google
                    </button>

                    {/* Register link */}
                    <p className="text-center text-sm mt-2">
                        Don't have an account?{' '}
                        <Link to={'/registration'} className="link link-primary">
                            Register
                        </Link >
                    </p>
                </div>
            </div>
        </div>
    );
}
