import { Link } from "react-router-dom"

const Home = () => {
  return (
    <div className="min-h-screen w-screen bg-pink-50 flex flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center gap-6 max-w-sm w-full text-center">

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-pink-500 rounded-xl flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1.5" fill="white" stroke="none"/>
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-gray-800">InstaLight</h1>
        </div>

        <p className="text-gray-500 text-sm leading-relaxed">
          Share moments. Discover photos. Connect with people.
        </p>

        <div className="grid grid-cols-3 gap-1 w-52 rounded-xl overflow-hidden opacity-80">
          {["bg-pink-200","bg-pink-400","bg-pink-500","bg-pink-600","bg-pink-300","bg-pink-400","bg-pink-500","bg-pink-200","bg-pink-600"].map((c, i) => (
            <div key={i} className={`${c} aspect-square`} />
          ))}
        </div>

        <div className="flex flex-col gap-3 w-full">
          <Link
            to="/login"
            className="bg-pink-500 text-white py-3 rounded-lg font-medium text-center hover:bg-pink-600 transition"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="border border-pink-500 text-pink-500 py-3 rounded-lg font-medium text-center hover:bg-pink-50 transition"
          >
            Sign up
          </Link>
        </div>

        <p className="text-xs text-gray-400">Built with React · Node.js · MongoDB</p>
      </div>
    </div>
  )
}

export default Home