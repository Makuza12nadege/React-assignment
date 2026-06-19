import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white border rounded-xl shadow-sm p-8 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Create an account</h1>
        <p className="text-sm text-gray-500 mb-6">Join millions of travelers saving on their stays.</p>
        <form className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Full name</label>
            <input type="text" placeholder="Your name"
              className="w-full mt-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003580]" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Email address</label>
            <input type="email" placeholder="you@example.com"
              className="w-full mt-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003580]" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input type="password" placeholder="Min. 8 characters"
              className="w-full mt-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003580]" />
          </div>
          <button type="submit"
            className="w-full bg-[#003580] text-white font-semibold py-2.5 rounded-lg hover:bg-blue-900 transition">
            Create account
          </button>
        </form>
        <p className="text-sm text-center mt-4 text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="text-[#003580] font-semibold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
