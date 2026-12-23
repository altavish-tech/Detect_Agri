/**
 * API Service for AgriDetect
 * Handles all backend communication
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  error?: string;
  data?: T;
}

export interface User {
  id: number;
  email: string;
  name: string;
  phone: string;
  role: 'farmer' | 'expert' | 'officer' | 'student';
  account_status: 'active' | 'pending' | 'suspended';
  profile: any;
}

export interface AuthResponse {
  user: User;
  token: string;
  message?: string;
}

/**
 * Get authorization header with token
 */
function getAuthHeader(): HeadersInit {
  const token = localStorage.getItem('agridetect_token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
}

/**
 * Handle API errors
 */
function handleApiError(error: any): never {
  if (error.message) {
    throw new Error(error.message);
  }
  throw new Error('An unexpected error occurred');
}

// ============================================================================
// AUTHENTICATION API
// ============================================================================

/**
 * Register a new farmer
 */
export async function registerFarmer(data: {
  name: string;
  email: string;
  phone: string;
  password: string;
  state: string;
  district: string;
  village?: string;
}): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/register/farmer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Registration failed');
  }

  // Store token
  localStorage.setItem('agridetect_token', result.token);
  localStorage.setItem('agridetect_user', JSON.stringify(result.user));

  return result;
}

/**
 * Register a new student
 */
export async function registerStudent(data: {
  name: string;
  email: string;
  phone: string;
  password: string;
  college_university: string;
  course: string;
  current_year: string;
  current_semester?: string;
  state: string;
  district: string;
}): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/register/student`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Registration failed');
  }

  // Store token
  localStorage.setItem('agridetect_token', result.token);
  localStorage.setItem('agridetect_user', JSON.stringify(result.user));

  return result;
}

/**
 * Register a new expert
 */
export async function registerExpert(data: {
  name: string;
  email: string;
  phone: string;
  password: string;
  qualification: string;
  specialization: string;
  experience_years: number;
  organization: string;
  working_district: string;
  supporting_documents?: string[];
}): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/register/expert`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Registration failed');
  }

  // Store token
  localStorage.setItem('agridetect_token', result.token);
  localStorage.setItem('agridetect_user', JSON.stringify(result.user));

  return result;
}

/**
 * Register a new district officer
 */
export async function registerOfficer(data: {
  name: string;
  email: string;
  phone: string;
  password: string;
  department: string;
  designation: string;
  employee_id: string;
  assigned_district: string;
  state: string;
  supporting_documents?: string[];
}): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/register/officer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Registration failed');
  }

  // Store token
  localStorage.setItem('agridetect_token', result.token);
  localStorage.setItem('agridetect_user', JSON.stringify(result.user));

  return result;
}

/**
 * Login user
 */
export async function login(email: string, password: string): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Login failed');
  }

  // Store token and user
  localStorage.setItem('agridetect_token', result.token);
  localStorage.setItem('agridetect_user', JSON.stringify(result.user));

  return result;
}

/**
 * Logout user
 */
export async function logout(): Promise<void> {
  localStorage.removeItem('agridetect_token');
  localStorage.removeItem('agridetect_user');

  // Optional: Call backend logout endpoint
  try {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: getAuthHeader(),
    });
  } catch (error) {
    // Ignore errors on logout
  }
}

/**
 * Get current user profile
 */
export async function getCurrentUser(): Promise<User> {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: {
      ...getAuthHeader(),
    },
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to get user profile');
  }

  // Update stored user
  localStorage.setItem('agridetect_user', JSON.stringify(result.user));

  return result.user;
}

/**
 * Request password reset
 */
export async function forgotPassword(email: string): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Password reset request failed');
  }

  return { message: result.message };
}

/**
 * Reset password with token
 */
export async function resetPassword(token: string, password: string): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token, password }),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Password reset failed');
  }

  return { message: result.message };
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return !!localStorage.getItem('agridetect_token');
}

/**
 * Get stored user from localStorage
 */
export function getStoredUser(): User | null {
  const userStr = localStorage.getItem('agridetect_user');
  if (!userStr) return null;

  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

// ============================================================================
// ADMIN API
// ============================================================================

/**
 * Get pending approvals (experts and officers)
 */
export async function getPendingApprovals(): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/auth/admin/pending-approvals`, {
    headers: {
      ...getAuthHeader(),
    },
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to get pending approvals');
  }

  return result;
}

/**
 * Approve expert account
 */
export async function approveExpert(expertId: number): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE_URL}/auth/admin/approve-expert/${expertId}`, {
    method: 'POST',
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'application/json',
    },
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to approve expert');
  }

  return { message: result.message };
}

/**
 * Approve officer account
 */
export async function approveOfficer(officerId: number): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE_URL}/auth/admin/approve-officer/${officerId}`, {
    method: 'POST',
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'application/json',
    },
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to approve officer');
  }

  return { message: result.message };
}

/**
 * Reject expert or officer account
 */
export async function rejectAccount(id: number, type: 'expert' | 'officer'): Promise<{ message: string }> {
  const endpoint = type === 'expert'
    ? `${API_BASE_URL}/auth/admin/reject-expert/${id}`
    : `${API_BASE_URL}/auth/admin/reject-officer/${id}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'application/json',
    },
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to reject account');
  }

  return { message: result.message };
}

// ============================================================================
// LEARNING/STUDENT API
// ============================================================================

/**
 * Get all diseases for learning
 */
export async function getDiseases(): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/learning/diseases`, {
    headers: getAuthHeader(),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to get diseases');
  }

  return result;
}

/**
 * Get VR experiences
 */
export async function getVRExperiences(): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/learning/vr-experiences`, {
    headers: getAuthHeader(),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to get VR experiences');
  }

  return result;
}

/**
 * Get quiz topics
 */
export async function getQuizTopics(): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/learning/quiz-topics`, {
    headers: getAuthHeader(),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to get quiz topics');
  }

  return result;
}

/**
 * Get quiz questions for a topic
 */
export async function getQuizQuestions(topicId: string): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/learning/quiz-topics/${topicId}/questions`, {
    headers: getAuthHeader(),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to get quiz questions');
  }

  return result;
}

/**
 * Submit quiz attempt
 */
export async function submitQuizAttempt(data: {
  topic_id: number;
  answers: Array<{ question_id: number; selected_option: number }>;
  time_taken: number;
}): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/learning/quiz-attempt`, {
    method: 'POST',
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to submit quiz attempt');
  }

  return result;
}

// ============================================================================
// VIDEO API
// ============================================================================

/**
 * Get video categories
 */
export async function getVideoCategories(): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/videos/categories`, {
    headers: getAuthHeader(),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to get video categories');
  }

  return result;
}

/**
 * Upload video
 */
export async function uploadVideo(formData: FormData): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/videos/upload`, {
    method: 'POST',
    headers: getAuthHeader(),
    body: formData,
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to upload video');
  }

  return result;
}

// ============================================================================
// GOOGLE OAUTH
// ============================================================================

/**
 * Get Google OAuth URL
 */
export function getGoogleOAuthURL(): string {
  return `${API_BASE_URL}/auth/google`;
}
