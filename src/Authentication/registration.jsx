import { useState } from 'react';
import { Link } from 'react-router';
import { Eye, EyeOff, User, Mail, Lock, Phone } from 'lucide-react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './Firebase.Config';

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        agreeTerms: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };


    // User Registration
    const Registration = (email, password) => {
        setLoading(true)
        createUserWithEmailAndPassword(auth, email, password)
            .then((userInfo) => {
                const user = userInfo.user
            })
            .catch((error) => {
                console.log('message: ', error.message);
                console.log('code:', error.code);
            })
            .finally(() => {
                setLoading(false)
            })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        // console.log('Registration Data:', formData);
        Registration(formData.email, formData.password)
    };

    return (
        <>
            {loading &&
                <div class="flex justify-center items-center h-screen">
                    <span class="loading loading-spinner loading-lg text-primary"></span>
                </div>
            }
            <div className="min-h-screen bg-base-200">
                <div className="hero min-h-screen bg-base-100">
                    <div className="hero-content flex-col lg:flex-row gap-12 px-6 py-12 max-w-7xl mx-auto">
                        {/* left Side - Registration Form */}
                        <div className="flex-1 w-full max-w-md">
                            <div className="card bg-base-100 shadow-2xl">
                                <div className="card-body p-8">
                                    {/* Header */}
                                    <div className="text-center mb-8">

                                        <h2 className="text-4xl font-bold text-base-content">Create Your Account</h2>
                                        <p className="text-base-content/70 mt-3 text-lg">
                                            Start shopping smarter today
                                        </p>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        {/* Full Name */}
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Full Name</span>
                                            </label>
                                            <div className="relative">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50" size={20} />
                                                <input
                                                    type="text"
                                                    name="fullName"
                                                    value={formData.fullName}
                                                    onChange={handleChange}
                                                    placeholder="Emma Watson"
                                                    className="input input-bordered w-full pl-11 rounded-xl"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Email */}
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Email Address</span>
                                            </label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50" size={20} />
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    placeholder="you@email.com"
                                                    className="input input-bordered w-full pl-11 rounded-xl"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Phone */}
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Phone Number</span>
                                            </label>
                                            <div className="relative">
                                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50" size={20} />
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    placeholder="+880 17XX-XXXXXX"
                                                    className="input input-bordered w-full pl-11 rounded-xl"
                                                />
                                            </div>
                                        </div>

                                        {/* Password */}
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Password</span>
                                            </label>
                                            <div className="relative">
                                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50" size={20} />
                                                <input
                                                    type={showPassword ? "text" : "password"}
                                                    name="password"
                                                    value={formData.password}
                                                    onChange={handleChange}
                                                    placeholder="Create a strong password"
                                                    className="input input-bordered w-full pl-11 pr-12 rounded-xl"
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-base-content/60 hover:text-base-content"
                                                >
                                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                                </button>
                                            </div>
                                        </div>

                                        {/* Confirm Password */}
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Confirm Password</span>
                                            </label>
                                            <div className="relative">
                                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50" size={20} />
                                                <input
                                                    type={showConfirmPassword ? "text" : "password"}
                                                    name="confirmPassword"
                                                    value={formData.confirmPassword}
                                                    onChange={handleChange}
                                                    placeholder="Confirm your password"
                                                    className="input input-bordered w-full pl-11 pr-12 rounded-xl"
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-base-content/60 hover:text-base-content"
                                                >
                                                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                                </button>
                                            </div>
                                        </div>

                                        {/* Terms */}
                                        <div className="form-control pt-2">
                                            <label className="label cursor-pointer justify-start gap-3">
                                                <input
                                                    type="checkbox"
                                                    name="agreeTerms"
                                                    checked={formData.agreeTerms}
                                                    onChange={handleChange}
                                                    className="checkbox checkbox-primary"
                                                    required
                                                />
                                                <span className="label-text text-base-content/80">
                                                    I agree to the <Link to="/terms" className="link link-primary">Terms</Link> and{' '}
                                                    <Link to="/privacy" className="link link-primary">Privacy Policy</Link>
                                                </span>
                                            </label>
                                        </div>

                                        {/* Submit Button */}
                                        <button
                                            type="submit"
                                            className="btn btn-primary w-full text-lg font-semibold h-14 rounded-2xl shadow-md hover:shadow-xl transition-all"
                                        >
                                            Create Account & Start Shopping
                                        </button>
                                    </form>

                                    <div className="text-center mt-6">
                                        <p className="text-base-content/70">
                                            Already a member?{' '}
                                            <Link to="/login" className="link link-primary font-semibold">
                                                Login
                                            </Link>
                                        </p>
                                    </div>

                                    <div className="divider my-6 text-base-content/50">OR</div>

                                    <button className="btn btn-outline w-full gap-3 rounded-2xl">
                                        <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
                                        Continue with Google
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Image with E-commerce Vibe */}
                        <div className='flex-col flex-1 hidden lg:block'>
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://i0.wp.com/shopmart.com.bd/wp-content/uploads/2014/01/customer-satisfaction.jpg?fit=1020%2C680&ssl=1"
                                    alt="Happy woman shopping online"
                                    className="w-full h-full object-cover"
                                />
                                {/* Overlay for better text visibility */}
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent"></div>

                                <div className="absolute bottom-10 left-10 text-white">
                                    <h1 className="text-4xl font-bold leading-tight">
                                        Join the <span className="text-white">Shopping Family</span>
                                    </h1>

                                </div>

                                {/* Floating badges */}
                                <div className="absolute top-5 right-5 badge badge-lg badge-success shadow-md">
                                    ✨ 10% Off First Order
                                </div>
                            </div>


                            <div className="relative mt-5 rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.herzindagi.info/image/2021/Jan/7-Signs-ToIf-Youre-An-Online-Shopaholic.jpg"
                                    alt="Happy woman shopping online"
                                    className="w-full h-full object-cover"
                                />
                                {/* Overlay for better text visibility */}
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent"></div>

                                <div className="absolute bottom-10 left-10 text-white">
                                    <h1 className="text-4xl font-bold leading-tight">
                                        Join the <span className="text-secondary">Shopping Family</span>
                                    </h1>
                                    <p className="mt-4 text-md opacity-90 max-w-md">
                                        Create your account and enjoy exclusive deals, fast checkout, and personalized recommendations.
                                    </p>
                                </div>

                                {/* Floating badges */}
                                <div className="absolute top-5 left-5 badge badge-lg badge-success shadow-md">
                                    ✨ 10% Off First Order
                                </div>
                            </div>


                        </div>


                    </div>
                </div>
            </div>
        </>
    );
};

export default Register;
