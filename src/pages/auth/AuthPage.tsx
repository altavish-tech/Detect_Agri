import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

type AuthMode = 'signin' | 'signup' | 'role-select';
type UserRole = 'farmer' | 'student' | 'expert' | 'officer';

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [searchParams] = useSearchParams();
  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  // Check for error messages from OAuth or other sources
  useEffect(() => {
    const error = searchParams.get('error');
    const message = searchParams.get('message');

    if (error === 'google_not_configured') {
      showToast('Google Sign-In को setup करना आवश्यक है। कृपया email/password से login करें।');
    } else if (error === 'google_failed') {
      showToast(message || 'Google Sign-In failed. Please use email/password login.');
    } else if (message) {
      showToast(message);
    }
  }, [searchParams, showToast]);

  // Sign In Form State
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');

  // Sign Up Form State (role-specific)
  const [signUpData, setSignUpData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    // Farmer specific
    state: '',
    district: '',
    village: '',
    // Student specific
    college: '',
    course: '',
    year: '',
    // Expert specific
    qualification: '',
    specialization: '',
    experience: '',
    organization: '',
    working_district: '',
    // Officer specific
    department: '',
    designation: '',
    employee_id: '',
    assigned_district: '',
    officer_state: ''
  });

  const roleInfo = {
    farmer: {
      title: 'Farmer',
      subtitle: 'Create Account',
      description: 'Get instant crop disease detection and expert advice',
      icon: 'agriculture',
      color: 'primary',
      immediate: true
    },
    student: {
      title: 'Agriculture Student',
      subtitle: 'Create Account',
      description: 'Access educational content, quizzes, and VR learning experiences',
      icon: 'school',
      color: 'secondary',
      immediate: true
    },
    expert: {
      title: 'Agriculture Expert',
      subtitle: 'Request Access',
      description: 'Verify crop reports and provide professional recommendations',
      icon: 'verified',
      color: 'tertiary',
      immediate: false
    },
    officer: {
      title: 'District Officer',
      subtitle: 'Request Access',
      description: 'Monitor regional agriculture health and disease surveillance',
      icon: 'admin_panel_settings',
      color: 'error',
      immediate: false
    }
  };

  const handleGoogleSignIn = () => {
    // Redirect to backend OAuth endpoint
    window.location.href = '/api/auth/google';
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!signInEmail || !signInPassword) {
      showToast('Please enter email and password');
      return;
    }

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: signInEmail,
          password: signInPassword
        })
      });

      const data = await response.json();

      if (data.success) {
        // Check if account is pending approval
        if (data.user.account_status === 'pending') {
          showToast('Your account is awaiting administrative approval. You will be notified once approved.');
          return; // Don't proceed with login
        }

        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        showToast('Welcome back! Login successful.');

        // Navigate based on role
        const roleRoutes = {
          farmer: '/farmer/home',
          student: '/student/dashboard',
          expert: '/expert/dashboard',
          officer: '/dao/monitoring',
          admin: '/admin/dashboard'
        };

        navigate(roleRoutes[data.user.role as keyof typeof roleRoutes] || '/farmer/home');
      } else {
        showToast(data.error || 'Invalid email or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      showToast('Cannot connect to server. Please make sure the backend is running on port 5000.');
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedRole) return;

    // Validation
    if (!signUpData.name || !signUpData.email || !signUpData.password) {
      showToast('Please fill in all required fields');
      return;
    }

    if (signUpData.password.length < 8) {
      showToast('Password must be at least 8 characters');
      return;
    }

    if (signUpData.password !== signUpData.confirmPassword) {
      showToast('Passwords do not match');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(signUpData.email)) {
      showToast('Please enter a valid email address');
      return;
    }

    try {
      const endpoint = `/api/auth/register/${selectedRole}`;
      let requestBody: any = {
        name: signUpData.name,
        email: signUpData.email,
        phone: signUpData.phone,
        password: signUpData.password
      };

      // Add role-specific fields
      if (selectedRole === 'farmer') {
        if (!signUpData.state || !signUpData.district) {
          showToast('Please fill in State and District');
          return;
        }
        requestBody = {
          ...requestBody,
          state: signUpData.state,
          district: signUpData.district,
          village: signUpData.village || ''
        };
      } else if (selectedRole === 'student') {
        if (!signUpData.college || !signUpData.course || !signUpData.year || !signUpData.state || !signUpData.district) {
          showToast('Please fill in all required fields');
          return;
        }
        requestBody = {
          ...requestBody,
          college_university: signUpData.college,
          course: signUpData.course,
          current_year: signUpData.year,
          state: signUpData.state,
          district: signUpData.district
        };
      } else if (selectedRole === 'expert') {
        if (!signUpData.qualification || !signUpData.specialization || !signUpData.experience || !signUpData.organization || !signUpData.working_district) {
          showToast('Please fill in all required fields');
          return;
        }
        requestBody = {
          ...requestBody,
          qualification: signUpData.qualification,
          specialization: signUpData.specialization,
          experience_years: parseInt(signUpData.experience),
          organization: signUpData.organization,
          working_district: signUpData.working_district
        };
      } else if (selectedRole === 'officer') {
        if (!signUpData.department || !signUpData.designation || !signUpData.employee_id || !signUpData.assigned_district || !signUpData.officer_state) {
          showToast('Please fill in all required fields');
          return;
        }
        requestBody = {
          ...requestBody,
          department: signUpData.department,
          designation: signUpData.designation,
          employee_id: signUpData.employee_id,
          assigned_district: signUpData.assigned_district,
          state: signUpData.officer_state
        };
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      const data = await response.json();

      if (data.success) {
        if (roleInfo[selectedRole].immediate) {
          // Auto-login for farmer and student
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
          showToast('Account created successfully! Welcome to AgriDetect.');

          const roleRoutes = {
            farmer: '/farmer/home',
            student: '/student/dashboard'
          };
          navigate(roleRoutes[selectedRole as keyof typeof roleRoutes]);
        } else {
          // Show pending approval message for expert and officer
          showToast(data.message || 'Registration submitted! Awaiting admin approval.');
          setAuthMode('signin');
        }
      } else {
        showToast(data.error || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      showToast('Cannot connect to server. Please make sure the backend is running on port 5000.');
    }
  };

  // Role Selection Screen
  if (authMode === 'role-select' || (authMode === 'signup' && !selectedRole)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-surface to-secondary/5 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 text-primary font-bold text-2xl mb-2">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                agriculture
              </span>
              <span>AgriDetect</span>
            </div>
            <h1 className="text-3xl font-bold text-on-surface mb-2">Join AgriDetect</h1>
            <p className="text-on-surface-variant">Select your role to get started</p>
          </div>

          {/* Role Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {(Object.keys(roleInfo) as UserRole[]).map((role) => {
              const info = roleInfo[role];
              return (
                <button
                  key={role}
                  onClick={() => {
                    setSelectedRole(role);
                    setAuthMode('signup');
                  }}
                  className="bg-surface-container-lowest border-2 border-outline-variant hover:border-primary rounded-xl p-6 text-left transition-all hover:shadow-lg group"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-full bg-${info.color}-container flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <span className={`material-symbols-outlined text-3xl text-on-${info.color}-container`}>
                        {info.icon}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-on-surface mb-1">{info.title}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-sm font-semibold ${info.immediate ? 'text-secondary' : 'text-tertiary'}`}>
                          {info.subtitle}
                        </span>
                        {!info.immediate && (
                          <span className="bg-tertiary-container text-on-tertiary-container text-xs px-2 py-0.5 rounded-full">
                            Requires Approval
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-on-surface-variant">{info.description}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Back to Sign In */}
          <div className="text-center">
            <button
              onClick={() => setAuthMode('signin')}
              className="text-primary hover:underline font-semibold"
            >
              ← Back to Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Sign In Screen
  if (authMode === 'signin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-surface to-secondary/5 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-surface-container-lowest rounded-2xl shadow-xl p-8">
            {/* Logo */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 text-primary font-bold text-2xl mb-2">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  agriculture
                </span>
                <span>AgriDetect</span>
              </div>
              <h1 className="text-2xl font-bold text-on-surface mb-1">Welcome Back</h1>
              <p className="text-on-surface-variant text-sm">Sign in to continue</p>
            </div>

            {/* Sign In Form */}
            <form onSubmit={handleSignIn} className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-on-surface mb-2">Email Address</label>
                <input
                  type="email"
                  value={signInEmail}
                  onChange={(e) => setSignInEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-on-surface mb-2">Password</label>
                <input
                  type="password"
                  value={signInPassword}
                  onChange={(e) => setSignInPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  required
                />
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => showToast('Password reset coming soon!')}
                  className="text-sm text-primary hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                className="w-full bg-primary text-on-primary py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-md"
              >
                Sign In
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-surface-container-lowest text-on-surface-variant">Or continue with</span>
              </div>
            </div>

            {/* Google Sign In */}
            <button
              onClick={handleGoogleSignIn}
              className="w-full border-2 border-outline-variant bg-surface hover:bg-surface-container-low py-3 rounded-lg font-semibold flex items-center justify-center gap-3 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="text-on-surface">Sign in with Google</span>
            </button>

            {/* Sign Up Link */}
            <div className="text-center mt-6">
              <span className="text-on-surface-variant text-sm">Don't have an account? </span>
              <button
                onClick={() => setAuthMode('role-select')}
                className="text-primary font-semibold hover:underline"
              >
                Create Account
              </button>
            </div>

            {/* Demo Accounts */}
            <div className="mt-6 p-4 bg-surface-container-high rounded-lg">
              <p className="text-xs text-on-surface-variant font-semibold mb-2">Demo Accounts:</p>
              <div className="space-y-1 text-xs text-on-surface-variant">
                <div>Farmer: ramesh.patel@farmer.com / Demo@123</div>
                <div>Student: priya.sharma@student.com / Demo@123</div>
                <div>Expert: dr.dipesh@expert.com / Demo@123</div>
                <div>District Officer: admin@dao.bihar.gov.in / Demo@123</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Sign Up Form (after role selection)
  if (authMode === 'signup' && selectedRole) {
    const info = roleInfo[selectedRole];

    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-surface to-secondary/5 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <div className="bg-surface-container-lowest rounded-2xl shadow-xl p-8">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => {
                  setSelectedRole(null);
                  setAuthMode('role-select');
                }}
                className="p-2 hover:bg-surface-container-high rounded-full"
              >
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-on-surface">{info.title}</h1>
                <p className="text-sm text-on-surface-variant">{info.subtitle}</p>
              </div>
              <div className={`w-12 h-12 rounded-full bg-${info.color}-container flex items-center justify-center`}>
                <span className={`material-symbols-outlined text-on-${info.color}-container`}>{info.icon}</span>
              </div>
            </div>

            {!info.immediate && (
              <div className="bg-tertiary-container text-on-tertiary-container p-4 rounded-lg mb-6 flex items-start gap-3">
                <span className="material-symbols-outlined">info</span>
                <div className="text-sm">
                  <strong>Approval Required:</strong> Your registration will be reviewed by an administrator before activation.
                </div>
              </div>
            )}

            {/* Sign Up Form */}
            <form onSubmit={handleSignUp} className="space-y-4">
              {/* Common Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-on-surface mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={signUpData.name}
                    onChange={(e) => setSignUpData({ ...signUpData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-2">Email Address *</label>
                  <input
                    type="email"
                    value={signUpData.email}
                    onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={signUpData.phone}
                    onChange={(e) => setSignUpData({ ...signUpData, phone: e.target.value })}
                    placeholder="+91-9876543210"
                    className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-2">Password *</label>
                  <input
                    type="password"
                    value={signUpData.password}
                    onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
                    placeholder="Min. 8 characters"
                    className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-2">Confirm Password *</label>
                  <input
                    type="password"
                    value={signUpData.confirmPassword}
                    onChange={(e) => setSignUpData({ ...signUpData, confirmPassword: e.target.value })}
                    placeholder="Re-enter password"
                    className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    required
                  />
                </div>
              </div>

              {/* Role-Specific Fields */}
              {selectedRole === 'farmer' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">State *</label>
                    <input
                      type="text"
                      value={signUpData.state}
                      onChange={(e) => setSignUpData({ ...signUpData, state: e.target.value })}
                      placeholder="e.g., Bihar"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">District *</label>
                    <input
                      type="text"
                      value={signUpData.district}
                      onChange={(e) => setSignUpData({ ...signUpData, district: e.target.value })}
                      placeholder="e.g., Siwan"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Village</label>
                    <input
                      type="text"
                      value={signUpData.village}
                      onChange={(e) => setSignUpData({ ...signUpData, village: e.target.value })}
                      placeholder="Your village"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    />
                  </div>
                </div>
              )}

              {selectedRole === 'student' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-on-surface mb-2">College/University *</label>
                    <input
                      type="text"
                      value={signUpData.college}
                      onChange={(e) => setSignUpData({ ...signUpData, college: e.target.value })}
                      placeholder="e.g., Bihar Agricultural University"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Course *</label>
                    <input
                      type="text"
                      value={signUpData.course}
                      onChange={(e) => setSignUpData({ ...signUpData, course: e.target.value })}
                      placeholder="e.g., B.Sc. Agriculture"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Current Year *</label>
                    <select
                      value={signUpData.year}
                      onChange={(e) => setSignUpData({ ...signUpData, year: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    >
                      <option value="">Select Year</option>
                      <option value="First Year">First Year</option>
                      <option value="Second Year">Second Year</option>
                      <option value="Third Year">Third Year</option>
                      <option value="Fourth Year">Fourth Year</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">State *</label>
                    <input
                      type="text"
                      value={signUpData.state}
                      onChange={(e) => setSignUpData({ ...signUpData, state: e.target.value })}
                      placeholder="e.g., Bihar"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">District *</label>
                    <input
                      type="text"
                      value={signUpData.district}
                      onChange={(e) => setSignUpData({ ...signUpData, district: e.target.value })}
                      placeholder="e.g., Patna"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                </div>
              )}

              {selectedRole === 'expert' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Qualification *</label>
                    <input
                      type="text"
                      value={signUpData.qualification}
                      onChange={(e) => setSignUpData({ ...signUpData, qualification: e.target.value })}
                      placeholder="e.g., PhD in Plant Pathology"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Specialization *</label>
                    <input
                      type="text"
                      value={signUpData.specialization}
                      onChange={(e) => setSignUpData({ ...signUpData, specialization: e.target.value })}
                      placeholder="e.g., Crop Diseases"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Experience (Years) *</label>
                    <input
                      type="number"
                      value={signUpData.experience}
                      onChange={(e) => setSignUpData({ ...signUpData, experience: e.target.value })}
                      placeholder="e.g., 10"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Working District *</label>
                    <input
                      type="text"
                      value={signUpData.working_district}
                      onChange={(e) => setSignUpData({ ...signUpData, working_district: e.target.value })}
                      placeholder="e.g., Patna"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-on-surface mb-2">Organization *</label>
                    <input
                      type="text"
                      value={signUpData.organization}
                      onChange={(e) => setSignUpData({ ...signUpData, organization: e.target.value })}
                      placeholder="e.g., Agricultural Research Institute"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                </div>
              )}

              {selectedRole === 'officer' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Department *</label>
                    <input
                      type="text"
                      value={signUpData.department}
                      onChange={(e) => setSignUpData({ ...signUpData, department: e.target.value })}
                      placeholder="e.g., Department of Agriculture"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Designation *</label>
                    <input
                      type="text"
                      value={signUpData.designation}
                      onChange={(e) => setSignUpData({ ...signUpData, designation: e.target.value })}
                      placeholder="e.g., District Agriculture Officer"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Employee ID *</label>
                    <input
                      type="text"
                      value={signUpData.employee_id}
                      onChange={(e) => setSignUpData({ ...signUpData, employee_id: e.target.value })}
                      placeholder="e.g., AGR-BH-001"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-on-surface mb-2">Assigned District *</label>
                    <input
                      type="text"
                      value={signUpData.assigned_district}
                      onChange={(e) => setSignUpData({ ...signUpData, assigned_district: e.target.value })}
                      placeholder="e.g., Patna"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-on-surface mb-2">State *</label>
                    <input
                      type="text"
                      value={signUpData.officer_state}
                      onChange={(e) => setSignUpData({ ...signUpData, officer_state: e.target.value })}
                      placeholder="e.g., Bihar"
                      className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      required
                    />
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-primary text-on-primary py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-md mt-6"
              >
                {info.immediate ? 'Create Account' : 'Submit for Approval'}
              </button>
            </form>

            {/* Sign In Link */}
            <div className="text-center mt-6">
              <span className="text-on-surface-variant text-sm">Already have an account? </span>
              <button
                onClick={() => setAuthMode('signin')}
                className="text-primary font-semibold hover:underline"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
