import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

interface DashboardStats {
  pendingReports: number;
  verifiedToday: number;
  assignedCases: number;
  totalReviews: number;
}

interface PendingCase {
  id: string;
  farmerName: string;
  crop: string;
  aiDiagnosis: string;
  aiConfidence: number;
  severity: string;
  imageUrl: string;
  date: string;
  location: string;
}

export const ExpertDashboardPageEnhanced: React.FC = () => {
  const navigate = useNavigate();
  const { language, cases } = useApp();
  const [stats, setStats] = useState<DashboardStats>({
    pendingReports: 0,
    verifiedToday: 0,
    assignedCases: 0,
    totalReviews: 0
  });
  const [pendingCases, setPendingCases] = useState<PendingCase[]>([]);
  const [verifiedCases, setVerifiedCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [cases]);

  const loadDashboardData = async () => {
    setLoading(true);

    try {
      // Filter cases for expert dashboard
      const pending = cases.filter(c => c.status === 'pending_expert');
      const verified = cases.filter(c => c.status === 'verified');

      setPendingCases(pending as PendingCase[]);
      setVerifiedCases(verified);

      setStats({
        pendingReports: pending.length,
        verifiedToday: verified.filter(c => {
          const caseDate = new Date(c.date);
          const today = new Date();
          return caseDate.toDateString() === today.toDateString();
        }).length,
        assignedCases: pending.length + verified.length,
        totalReviews: verified.length
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewCase = (caseId: string) => {
    navigate(`/expert/case/${caseId}`);
  };

  return (
    <div className="min-h-screen bg-surface p-4 pb-24">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-primary mb-2">
          {language === 'hi' ? 'विशेषज्ञ डैशबोर्ड' : 'Expert Dashboard'}
        </h1>
        <p className="text-on-surface-variant">
          {language === 'hi' ? 'फसल रोग सत्यापन और उपचार सिफारिशें' : 'Crop Disease Verification & Treatment Recommendations'}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-warning-container rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-warning">pending_actions</span>
            <span className="text-sm text-on-surface-variant">Pending</span>
          </div>
          <div className="text-3xl font-bold text-warning">{stats.pendingReports}</div>
          <div className="text-xs text-on-surface-variant mt-1">Reports Awaiting Review</div>
        </div>

        <div className="bg-success-container rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-success">verified</span>
            <span className="text-sm text-on-surface-variant">Today</span>
          </div>
          <div className="text-3xl font-bold text-success">{stats.verifiedToday}</div>
          <div className="text-xs text-on-surface-variant mt-1">Verified Today</div>
        </div>

        <div className="bg-primary-container rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary">assignment</span>
            <span className="text-sm text-on-surface-variant">Assigned</span>
          </div>
          <div className="text-3xl font-bold text-primary">{stats.assignedCases}</div>
          <div className="text-xs text-on-surface-variant mt-1">Total Cases</div>
        </div>

        <div className="bg-secondary-container rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-secondary">history</span>
            <span className="text-sm text-on-surface-variant">Reviews</span>
          </div>
          <div className="text-3xl font-bold text-secondary">{stats.totalReviews}</div>
          <div className="text-xs text-on-surface-variant mt-1">Completed</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <button className="bg-primary text-on-primary rounded-xl p-4 flex items-center gap-3 hover:bg-primary-container transition-colors">
          <span className="material-symbols-outlined text-2xl">rate_review</span>
          <div className="text-left">
            <div className="font-bold">Review Cases</div>
            <div className="text-xs opacity-80">{stats.pendingReports} Pending</div>
          </div>
        </button>

        <button className="bg-secondary text-on-secondary rounded-xl p-4 flex items-center gap-3 hover:bg-secondary-container transition-colors">
          <span className="material-symbols-outlined text-2xl">history</span>
          <div className="text-left">
            <div className="font-bold">Review History</div>
            <div className="text-xs opacity-80">{stats.totalReviews} Cases</div>
          </div>
        </button>
      </div>

      {/* Pending Reports Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-primary">
            {language === 'hi' ? 'लंबित रिपोर्ट' : 'Pending Reports'}
          </h2>
          <span className="text-sm text-on-surface-variant">
            {pendingCases.length} {language === 'hi' ? 'मामले' : 'cases'}
          </span>
        </div>

        {loading ? (
          <div className="bg-surface-container rounded-xl p-8 text-center">
            <div className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full mb-3"></div>
            <p className="text-on-surface-variant">Loading cases...</p>
          </div>
        ) : pendingCases.length === 0 ? (
          <div className="bg-surface-container rounded-xl p-8 text-center">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant mb-3">task_alt</span>
            <p className="text-on-surface-variant">
              {language === 'hi' ? 'कोई लंबित मामला नहीं' : 'No pending cases'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingCases.map((case_) => (
              <div
                key={case_.id}
                className="bg-surface-container rounded-xl p-4 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => handleReviewCase(case_.id)}
              >
                <div className="flex gap-4">
                  {/* Case Image */}
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-surface flex-shrink-0">
                    <img
                      src={case_.imageUrl}
                      alt={case_.crop}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Case Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-primary text-lg">Case #{case_.id}</h3>
                        <p className="text-sm text-on-surface-variant">{case_.farmerName}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        case_.severity === 'Critical' ? 'bg-error-container text-error' :
                        case_.severity === 'High' ? 'bg-warning-container text-warning' :
                        case_.severity === 'Moderate' ? 'bg-info-container text-info' :
                        'bg-success-container text-success'
                      }`}>
                        {case_.severity}
                      </span>
                    </div>

                    <div className="space-y-1 mb-3">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="material-symbols-outlined text-sm text-primary">agriculture</span>
                        <span className="font-medium">{case_.crop}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        <span>{case_.location}</span>
                      </div>
                    </div>

                    {/* AI Prediction */}
                    <div className="bg-surface rounded-lg p-3 mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-on-surface-variant font-medium">AI DIAGNOSIS</span>
                        <span className={`text-xs font-bold ${
                          case_.aiConfidence >= 80 ? 'text-success' :
                          case_.aiConfidence >= 60 ? 'text-warning' :
                          'text-error'
                        }`}>
                          {case_.aiConfidence}% Confidence
                        </span>
                      </div>
                      <p className="font-medium text-on-surface">{case_.aiDiagnosis}</p>
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleReviewCase(case_.id);
                      }}
                      className="w-full bg-primary text-on-primary rounded-lg py-2 px-4 font-medium hover:bg-primary-container transition-colors flex items-center justify-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm">rate_review</span>
                      {language === 'hi' ? 'समीक्षा करें' : 'Review & Verify'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recently Verified Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-primary">
            {language === 'hi' ? 'हाल ही में सत्यापित' : 'Recently Verified'}
          </h2>
          <button className="text-sm text-primary font-medium">
            {language === 'hi' ? 'सभी देखें' : 'View All'}
          </button>
        </div>

        {verifiedCases.length === 0 ? (
          <div className="bg-surface-container rounded-xl p-6 text-center">
            <p className="text-on-surface-variant">
              {language === 'hi' ? 'कोई सत्यापित मामला नहीं' : 'No verified cases yet'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {verifiedCases.slice(0, 5).map((case_) => (
              <div
                key={case_.id}
                className="bg-surface-container rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(`/expert/case/${case_.id}`)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-success-container rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-success">verified</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-on-surface">Case #{case_.id}</h3>
                    <p className="text-sm text-on-surface-variant">{case_.crop} • {case_.expertDiagnosis || case_.aiDiagnosis}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-success">Verified</div>
                  <div className="text-xs text-on-surface-variant">{case_.date}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Performance Stats */}
      <div className="bg-gradient-to-br from-primary-container to-secondary-container rounded-xl p-6">
        <h2 className="text-lg font-bold text-primary mb-4">
          {language === 'hi' ? 'प्रदर्शन सारांश' : 'Performance Summary'}
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-2xl font-bold text-primary mb-1">{stats.totalReviews}</div>
            <div className="text-sm text-on-surface-variant">Total Reviews</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary mb-1">
              {stats.totalReviews > 0 ? Math.round((stats.totalReviews / (stats.totalReviews + stats.pendingReports)) * 100) : 0}%
            </div>
            <div className="text-sm text-on-surface-variant">Completion Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};
