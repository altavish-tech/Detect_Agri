import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export const OAuthCallbackPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing');

  useEffect(() => {
    const handleCallback = async () => {
      const token = searchParams.get('token');
      const error = searchParams.get('error');

      if (error) {
        setStatus('error');
        showToast(`Google Sign-In failed: ${error}`);
        setTimeout(() => navigate('/auth'), 3000);
        return;
      }

      if (!token) {
        setStatus('error');
        showToast('No authentication token received');
        setTimeout(() => navigate('/auth'), 3000);
        return;
      }

      try {
        // Verify the token and get user data
        const response = await fetch('/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Failed to verify token');
        }

        const data = await response.json();

        if (data.success) {
          // Store token and user data
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(data.user));

          setStatus('success');
          showToast('Welcome! Successfully signed in with Google.');

          // Navigate based on role
          const roleRoutes = {
            farmer: '/farmer/home',
            student: '/student/dashboard',
            expert: '/expert/dashboard',
            officer: '/dao/monitoring',
            admin: '/admin/dashboard'
          };

          setTimeout(() => {
            navigate(roleRoutes[data.user.role as keyof typeof roleRoutes] || '/farmer/home');
          }, 1500);
        } else {
          throw new Error(data.error || 'Authentication failed');
        }
      } catch (error) {
        console.error('OAuth callback error:', error);
        setStatus('error');
        showToast('Authentication verification failed');
        setTimeout(() => navigate('/auth'), 3000);
      }
    };

    handleCallback();
  }, [searchParams, navigate, showToast]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-surface to-secondary/5 flex items-center justify-center p-4">
      <div className="bg-surface-container-lowest rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <div className="flex items-center justify-center gap-2 text-primary font-bold text-2xl mb-6">
          <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            agriculture
          </span>
          <span>AgriDetect</span>
        </div>

        {status === 'processing' && (
          <>
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h2 className="text-xl font-bold text-on-surface mb-2">Completing Sign-In</h2>
            <p className="text-on-surface-variant">Please wait while we set up your account...</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
            </div>
            <h2 className="text-xl font-bold text-on-surface mb-2">Success!</h2>
            <p className="text-on-surface-variant">Redirecting to your dashboard...</p>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-16 h-16 bg-error-container rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-4xl text-error" style={{ fontVariationSettings: "'FILL' 1" }}>
                error
              </span>
            </div>
            <h2 className="text-xl font-bold text-on-surface mb-2">Sign-In Failed</h2>
            <p className="text-on-surface-variant">Redirecting back to login...</p>
          </>
        )}
      </div>
    </div>
  );
};
