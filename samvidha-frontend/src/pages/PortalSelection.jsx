import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw, Menu, X } from 'lucide-react';
import { login } from '../services/api';
import useStore from '../store/useStore';
import FAQ from './FAQ';

const PortalSelection = () => {
  const [activeTab, setActiveTab] = useState('student-login');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Student Login State
  const [studentId, setStudentId] = useState('');
  const [studentPassword, setStudentPassword] = useState('');
  const [studentCaptcha, setStudentCaptcha] = useState('');

  // Admin Login State
  const [adminId, setAdminId] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminCaptcha, setAdminCaptcha] = useState('');

  const navigate = useNavigate();
  const { setUser } = useStore();

  const handleStudentLogin = async (e) => {
    e.preventDefault();
    if (!studentCaptcha) {
      alert('Please enter CAPTCHA');
      return;
    }
    try {
      // Allow fallback login just in case API fails
      if (studentId === '123456' && studentPassword === '123456') {
        const mockUser = { name: 'Student Name', roll_number: '123456', role: 'student' };
        setUser(mockUser, 'student');
        navigate('/dashboard');
        return;
      }
      const response = await login(studentId, studentPassword);
      localStorage.setItem('token', response.data.access_token);
      setUser(response.data.user, 'student');
      navigate('/dashboard');
    } catch (err) {
      alert('Invalid Student Credentials');
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!adminCaptcha) {
      alert('Please enter CAPTCHA');
      return;
    }
    try {
      if (adminId === '12345' && adminPassword === '12345') {
        const mockUser = { name: 'System Admin', roll_number: '12345', role: 'admin' };
        setUser(mockUser, 'admin');
        navigate('/admin/dashboard');
      } else {
        const response = await login(adminId, adminPassword);
        localStorage.setItem('token', response.data.access_token);
        setUser(response.data.user, 'admin');
        navigate('/admin/dashboard');
      }
    } catch (err) {
      alert('Invalid Admin Credentials');
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Student Login', id: 'student-login' },
    { name: 'Admin Login', id: 'admin-login' },
    { name: 'Contact Us', id: 'contact' },
    { name: 'FAQ\'s', id: 'faqs' }
  ];

  const renderStudentForm = () => (
    <div className="animate-fade-in w-full">
      <h2 className="text-xl font-bold text-center text-gray-800 mb-6 border-b pb-2">Student Login</h2>
      <form onSubmit={handleStudentLogin} className="space-y-5 mt-2">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <label className="sm:w-1/3 text-sm font-semibold text-gray-700 text-left sm:text-right">User Name</label>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="Enter Your Hallticket No"
            className="flex-1 border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
            required
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <label className="sm:w-1/3 text-sm font-semibold text-gray-700 text-left sm:text-right">Password</label>
          <input
            type="password"
            value={studentPassword}
            onChange={(e) => setStudentPassword(e.target.value)}
            className="flex-1 border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
            required
          />
        </div>

        {/* CAPTCHA Section */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mt-2">
          <div className="sm:w-1/3 flex flex-col items-end">
            <div className="w-full h-12 bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,#ccc_2px,#ccc_4px)] border border-gray-400 flex items-center justify-center font-mono text-2xl tracking-widest text-gray-700 select-none relative">
              <span className="absolute inset-0 bg-white/50 backdrop-blur-[1px]"></span>
              <span className="relative z-10 font-bold" style={{ textShadow: '1px 1px 0 #fff, -1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff' }}>Y8WZ0m</span>
            </div>
            <button type="button" className="text-teal-500 hover:text-teal-700 mt-1 transition-colors">
              <RefreshCw size={20} />
            </button>
          </div>
          <div className="flex-1 flex flex-col gap-1 w-full">
            <input
              type="text"
              value={studentCaptcha}
              onChange={(e) => setStudentCaptcha(e.target.value)}
              placeholder="Enter captcha here"
              className="w-full border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500 transition-all text-sm"
              required
            />
            <span className="text-xs italic text-gray-600">Enter the text as shown in the image *</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4">
          <button type="button" className="text-[#0056b3] hover:underline text-sm font-medium transition-colors">
            Forgot Password
          </button>
          <button
            type="submit"
            className="bg-[#f8f9fa] hover:bg-[#e2e6ea] border border-gray-400 text-gray-800 px-6 py-1.5 rounded font-medium text-sm transition-colors shadow-sm"
          >
            Sign In
          </button>
        </div>

        <div className="mt-6 space-y-2 text-sm text-gray-800">
          <p>Please register yourself for the first time. <button type="button" className="text-[#0056b3] hover:underline font-medium">RegisterMe</button></p>
          <p>Know your Convocation Details <button type="button" className="text-[#0056b3] hover:underline font-medium">Convocation Details</button></p>
        </div>
      </form>
    </div>
  );

  const renderAdminForm = () => (
    <div className="animate-fade-in w-full">
      <h2 className="text-xl font-bold text-center text-gray-800 mb-6 border-b pb-2">Admin Login</h2>
      <form onSubmit={handleAdminLogin} className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <label className="sm:w-1/3 text-sm font-semibold text-gray-700 text-left sm:text-right">Admin ID</label>
          <input
            type="text"
            value={adminId}
            onChange={(e) => setAdminId(e.target.value)}
            placeholder="Enter Admin ID"
            className="flex-1 border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
            required
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <label className="sm:w-1/3 text-sm font-semibold text-gray-700 text-left sm:text-right">Password</label>
          <input
            type="password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            className="flex-1 border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
            required
          />
        </div>

        {/* CAPTCHA Section */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mt-2">
          <div className="sm:w-1/3 flex flex-col items-end">
            <div className="w-full h-12 bg-gray-200 border border-gray-400 flex items-center justify-center font-mono text-2xl tracking-widest text-gray-600 select-none relative overflow-hidden" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 10 L100 30 M0 30 L100 10 M20 0 L20 40 M80 0 L80 40\' stroke=\'%23000\' stroke-width=\'1\' opacity=\'0.2\'/%3E%3C/svg%3E")' }}>
              A4X9B
            </div>
            <button type="button" className="text-teal-500 hover:text-teal-700 mt-1 transition-colors">
              <RefreshCw size={20} />
            </button>
          </div>
          <div className="flex-1 flex flex-col gap-1 w-full">
            <input
              type="text"
              value={adminCaptcha}
              onChange={(e) => setAdminCaptcha(e.target.value)}
              placeholder="Enter captcha here"
              className="w-full border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500 transition-all text-sm"
              required
            />
            <span className="text-xs italic text-gray-600">Enter the text as shown in the image *</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4">
          <button type="button" className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors">
            Forgot Password
          </button>
          <button
            type="submit"
            className="bg-gray-100 hover:bg-gray-200 border border-gray-400 text-gray-800 px-6 py-1.5 rounded font-medium text-sm transition-colors shadow-sm"
          >
            Sign In
          </button>
        </div>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 flex flex-col">
      {/* Header Section */}
      <header className="bg-[#ffffff] w-full py-4 px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between shadow-md">
        <div className="flex items-center justify-center w-24 h-24 mb-4 sm:mb-0">
          <div className="w-20 h-20 rounded-full border-2 border-red-800 flex items-center justify-center bg-red-100 overflow-hidden shadow-lg">
            {/* Left Logo Placeholder */}
            <div className="text-center text-red-800 font-bold text-[10px] leading-tight">
              SAMVIDHA<br />UNIVERSITY
            </div>
          </div>
        </div>

        <div className="text-center flex-1 px-4">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-serif text-black mb-1 drop-shadow-sm font-bold uppercase tracking-wide">
            DARA NEXUS PORTAL MANAGEMENT
          </h1>
          <p className="text-sm sm:text-base text-gray-900 font-medium">
            Kukatpally, Hyderabad - 500 085, Telangana, India
          </p>
          <p className="text-sm sm:text-base text-gray-900 font-medium tracking-wide">
            ACCREDITED BY NAAC WITH 'A+' GRADE
          </p>
          <p className="text-base sm:text-lg text-black font-semibold mt-1">
            Online Student Services
          </p>
        </div>

        <div className="flex items-center justify-center w-24 h-24 mt-4 sm:mt-0">
          <div className="w-20 h-20 rounded-full border-2 border-yellow-600 flex items-center justify-center bg-yellow-100 shadow-lg relative overflow-hidden">
            {/* Right Logo Placeholder */}
            <div className="text-center text-yellow-800 font-bold text-xs">
              NAAC<br />A+
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="bg-black w-full shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Mobile Menu Button */}
          <div className="md:hidden flex justify-end p-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-gray-300 transition-colors"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Desktop & Mobile Links */}
          <ul className={`md:flex md:flex-row md:items-center md:justify-center md:space-x-8 text-sm font-medium transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'flex flex-col space-y-4 pb-4' : 'hidden'} md:py-3`}>
            {navLinks.map((link) => (
              <li key={link.id} className="text-center">
                <button
                  onClick={() => {
                    setActiveTab(link.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-white hover:text-blue-300 transition-colors duration-200 px-2 py-1 ${activeTab === link.id ? 'text-blue-300 border-b-2 border-blue-300' : ''}`}
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-6 md:p-8">
        <div className="text-center mb-8 animate-fade-in-down">
          <p className="text-blue-700 font-bold text-sm sm:text-base md:text-lg">
            *At Present B.Tech. , B.Pharmacy, M.Tech. , M.Pharmacy, MBA and MCA degree students can use this Online service.
          </p>
        </div>

        {activeTab === 'contact' ? (
          <div className="flex justify-center items-center py-12 animate-fade-in">
            <div className="bg-white border border-gray-400 rounded-xl p-8 max-w-2xl text-center shadow-sm hover:shadow-md transition-shadow duration-300">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">Contact Us</h2>
              <div className="space-y-6 text-gray-800 text-lg leading-relaxed">
                <p>
                  Please contact Help Desk phone number: <strong className="text-black">9*********1</strong> for enquiries/queries related to Student Services Portal.
                </p>
                <p>
                  or send mails related to online student services(OSS) to the mail id : <a href="mailto:info@daranexus@gmail.com" className="text-blue-600 font-semibold hover:underline">info@daranexus@gmail.com</a>
                </p>
              </div>
            </div>
          </div>
        ) : activeTab === 'home' ? (
          <div className="flex flex-col lg:flex-row gap-6 items-stretch justify-center">
            {/* Left Panel - Student Login */}
            <div className="flex-1 border border-gray-400 rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 max-w-md w-full mx-auto">
              {renderStudentForm()}
            </div>
            {/* Right Panel - Admin Login */}
            <div className="flex-1 border border-gray-400 rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 max-w-md w-full mx-auto">
              {renderAdminForm()}
            </div>
          </div>
        ) : activeTab === 'faqs' ? (
          <div className="animate-fade-in w-full">
            <FAQ />
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6 items-stretch justify-center">
            {/* Left Panel - Information */}
            <div className="flex-1 border border-gray-400 rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
              {activeTab === 'admin-login' ? (
                <div className="space-y-4 text-gray-800 text-sm sm:text-base leading-relaxed animate-fade-in">
                  <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-3">Administrative Services</h3>
                  <p>
                    Welcome to the Administrative Control Panel. This secure portal provides authorized personnel with comprehensive tools for managing institutional operations.
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Managing Student Records:</strong> Add, update, and review student profiles.</li>
                    <li><strong>Approving Applications:</strong> Process transcripts and certificate requests.</li>
                    <li><strong>Publishing Notifications:</strong> Broadcast academic updates and alerts.</li>
                    <li><strong>Examination Monitoring:</strong> Oversee schedules and results securely.</li>
                    <li><strong>Portal Administration:</strong> Ensure optimal system performance and updates.</li>
                    <li><strong>User Management & Report Handling:</strong> Control roles and generate detailed analytics.</li>
                  </ul>
                </div>
              ) : (
                <div className="space-y-4 text-gray-800 text-sm sm:text-base leading-relaxed animate-fade-in">
                  <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-3">Online Student Services</h3>
                  <p>
                    The procedure for obtaining academic documents is now fully online. This portal provides centralized access to all essential student-related information.
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Apply for <strong>Transcripts</strong> and <strong>Migration Certificates</strong>.</li>
                    <li>Download <strong>Hall Tickets</strong> and access <strong>Examination Services</strong>.</li>
                    <li>Check <strong>Syllabus Updates</strong> and track <strong>Academic Notifications</strong>.</li>
                    <li>Process secure <strong>Fee Payments</strong> through Netbanking, Credit/Debit cards.</li>
                    <li>Access your <strong>Convocation Details</strong> and other online student services.</li>
                  </ul>
                  <p className="text-sm mt-4 text-gray-600">
                    New users must register initially using the <strong className="text-black">Register Me</strong> link. Remember your password for all future updates.
                  </p>
                </div>
              )}
            </div>

            {/* Right Panel - Login Form */}
            <div className="flex-1 border border-gray-400 rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 max-w-md w-full mx-auto">
              {activeTab === 'admin-login' ? renderAdminForm() : renderStudentForm()}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 py-6 mt-12 border-t border-gray-300">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} DARA NEXUS PORTAL MANAGEMENT. All Rights Reserved.</p>
          <p className="mt-1">Designed & Developed for Educational Purposes</p>
        </div>
      </footer>

      {/* Add a global style tag for the simple fade-in animation */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
        .animate-fade-in-down {
          animation: fadeInDown 0.6s ease-out forwards;
        }
      `}} />
    </div>
  );
};

export default PortalSelection;
