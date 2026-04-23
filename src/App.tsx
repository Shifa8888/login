import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

const HomePage = () => (
  <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
    <div className="max-w-md w-full space-y-8">
      <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">Harry Intelligence Hub</h1>
      <p className="text-gray-600 text-lg">Secure access portal for administration and staff members.</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/admin/login" className="px-8 py-4 bg-blue-700 text-white font-semibold rounded-xl shadow-lg hover:bg-blue-800 transition">Admin Login</Link>
        <Link to="/employee/login" className="px-8 py-4 bg-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:bg-emerald-700 transition">Employee Login</Link>
      </div>
    </div>
  </div>
);

const FormInput = ({ label, type = "text", placeholder, theme = "light" }: { label: string; type?: string; placeholder: string, theme?: "light" | "dark" }) => {
  const isDark = theme === "dark";
  return (
    <div className="w-full">
      <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-stone-700'}`}>{label}</label>
      <input 
        type={type} 
        placeholder={placeholder} 
        className={`w-full px-4 py-3 rounded-lg border outline-none transition ${isDark ? 'bg-slate-800 border-slate-700 text-white focus:ring-2 focus:ring-blue-500' : 'bg-white border-gray-300 text-gray-900 focus:ring-2 focus:ring-emerald-500'}`} 
      />
    </div>
  );
};

const AdminLogin = () => (
  <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6 font-sans">
    <div className="bg-slate-900 p-8 rounded-2xl shadow-2xl w-full max-w-sm border border-slate-700">
      <h2 className="text-2xl font-bold mb-6">Admin Portal</h2>
      <div className="space-y-4">
        <FormInput label="Username" placeholder="Enter admin username" theme="dark" />
        <FormInput label="Password" type="password" placeholder="••••••••" theme="dark" />
        <Link to="/admin/dashboard" className="block w-full py-3 bg-blue-600 hover:bg-blue-700 text-center rounded-lg font-semibold transition">Login</Link>
      </div>
    </div>
  </div>
);

const EmployeeLogin = () => (
  <div className="min-h-screen bg-amber-50 text-stone-900 flex items-center justify-center p-6 font-serif">
    <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm border border-amber-200">
      <h2 className="text-2xl font-bold mb-6">Employee Portal</h2>
      <div className="space-y-4">
        <FormInput label="Username" placeholder="Enter your ID" />
        <FormInput label="Password" type="password" placeholder="••••••••" />
        <Link to="/employee/dashboard" className="block w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white text-center rounded-lg font-semibold transition">Login</Link>
      </div>
    </div>
  </div>
);

const AdminDashboard = () => (
  <div className="min-h-screen bg-slate-100 text-slate-900 font-sans">
    <nav className="bg-slate-900 text-white p-4 shadow-md flex justify-between items-center">
      <h1 className="text-xl font-bold">Admin Panel</h1>
      <Link to="/" className="text-sm bg-slate-700 px-4 py-2 rounded hover:bg-slate-600">Logout</Link>
    </nav>
    <main className="p-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4">Dashboard Overview</h2>
        <p className="text-slate-600">Welcome, Administrator. System monitoring is active.</p>
      </div>
    </main>
  </div>
);

const EmployeeDashboard = () => (
  <div className="min-h-screen bg-amber-50 text-stone-900 font-serif">
    <nav className="bg-emerald-900 text-white p-4 shadow-md flex justify-between items-center">
      <h1 className="text-xl font-bold">Employee Portal</h1>
      <Link to="/" className="text-sm bg-emerald-800 px-4 py-2 rounded hover:bg-emerald-700">Logout</Link>
    </nav>
    <main className="p-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-amber-200">
        <h2 className="text-2xl font-bold mb-4">My Tasks</h2>
        <p className="text-stone-700">Welcome, Employee. Here is your daily task list.</p>
      </div>
    </main>
  </div>
);

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/employee/login" element={<EmployeeLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
      </Routes>
    </Router>
  );
}
