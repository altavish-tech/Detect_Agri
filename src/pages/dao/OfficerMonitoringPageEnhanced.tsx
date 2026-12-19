import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

interface DistrictStats {
  totalFarmers: number;
  totalReports: number;
  activeHotspots: number;
  criticalAlerts: number;
  reportsThisWeek: number;
  verifiedReports: number;
}

interface DiseaseStats {
  disease: string;
  cases: number;
  trend: 'up' | 'down' | 'stable';
  severity: string;
}

export const OfficerMonitoringPageEnhanced: React.FC = () => {
  const navigate = useNavigate();
  const { language, cases, alerts } = useApp();
  const [stats, setStats] = useState<DistrictStats>({
    totalFarmers: 0,
    totalReports: 0,
    activeHotspots: 0,
    criticalAlerts: 0,
    reportsThisWeek: 0,
    verifiedReports: 0
  });
  const [diseaseStats, setDiseaseStats] = useState<DiseaseStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDistrictData();
  }, [cases, alerts]);

  const loadDistrictData = async () => {
    setLoading(true);

    try {
      // Calculate statistics from cases
      const totalReports = cases.length;
      const verifiedReports = cases.filter(c => c.status === 'verified').length;
      const criticalAlerts = alerts.filter(a => a.level === 'CRITICAL').length;

      // Count disease occurrences
      const diseaseCount: { [key: string]: { count: number; severity: string } } = {};
      cases.forEach(c => {
        const disease = c.aiDiagnosis || c.expertDiagnosis || 'Unknown';
        if (!diseaseCount[disease]) {
          diseaseCount[disease] = { count: 0, severity: c.severity };
        }
        diseaseCount[disease].count++;
      });

      // Convert to array and sort by count
      const diseaseStatsArray: DiseaseStats[] = Object.entries(diseaseCount)
        .map(([disease, data]) => ({
          disease,
          cases: data.count,
          trend: 'stable' as const,
          severity: data.severity
        }))
        .sort((a, b) => b.cases - a.cases)
        .slice(0, 5);

      setDiseaseStats(diseaseStatsArray);

      // Estimate unique farmers (in real app, would query database)
      const uniqueFarmers = new Set(cases.map(c => c.farmerName)).size;

      setStats({
        totalFarmers: uniqueFarmers || 24,
        totalReports,
        activeHotspots: 2,
        criticalAlerts,
        reportsThisWeek: Math.floor(totalReports * 0.3),
        verifiedReports
      });
    } catch (error) {
      console.error('Error loading district data:', error);
    } finally {
      setLoading(false);
    }
  };

  const exportReport = (format: 'pdf' | 'csv') => {
    // TODO: Implement actual export functionality
    alert(`Exporting district report as ${format.toUpperCase()}...`);
  };

  return (
    <div className="min-h-screen bg-surface p-4 pb-24">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-primary mb-2">
          {language === 'hi' ? 'जिला निगरानी डैशबोर्ड' : 'District Monitoring Dashboard'}
        </h1>
        <p className="text-on-surface-variant">
          {language === 'hi' ? 'कृषि आँकड़े और रोग निगरानी' : 'Agricultural Statistics & Disease Surveillance'}
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-primary-container rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary">group</span>
            <span className="text-sm text-on-surface-variant">Farmers</span>
          </div>
          <div className="text-3xl font-bold text-primary">{stats.totalFarmers}</div>
          <div className="text-xs text-on-surface-variant mt-1">Registered</div>
        </div>

        <div className="bg-secondary-container rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-secondary">description</span>
            <span className="text-sm text-on-surface-variant">Reports</span>
          </div>
          <div className="text-3xl font-bold text-secondary">{stats.totalReports}</div>
          <div className="text-xs text-on-surface-variant mt-1">Total Submitted</div>
        </div>

        <div className="bg-error-container rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-error">location_on</span>
            <span className="text-sm text-on-surface-variant">Hotspots</span>
          </div>
          <div className="text-3xl font-bold text-error">{stats.activeHotspots}</div>
          <div className="text-xs text-on-surface-variant mt-1">Active</div>
        </div>

        <div className="bg-warning-container rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-warning">notification_important</span>
            <span className="text-sm text-on-surface-variant">Alerts</span>
          </div>
          <div className="text-3xl font-bold text-warning">{stats.criticalAlerts}</div>
          <div className="text-xs text-on-surface-variant mt-1">Critical</div>
        </div>

        <div className="bg-info-container rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-info">calendar_today</span>
            <span className="text-sm text-on-surface-variant">This Week</span>
          </div>
          <div className="text-3xl font-bold text-info">{stats.reportsThisWeek}</div>
          <div className="text-xs text-on-surface-variant mt-1">New Reports</div>
        </div>

        <div className="bg-success-container rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-success">verified</span>
            <span className="text-sm text-on-surface-variant">Verified</span>
          </div>
          <div className="text-3xl font-bold text-success">{stats.verifiedReports}</div>
          <div className="text-xs text-on-surface-variant mt-1">Expert Reviewed</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => exportReport('pdf')}
          className="bg-primary text-on-primary rounded-xl p-4 flex items-center gap-3 hover:bg-primary-container transition-colors"
        >
          <span className="material-symbols-outlined text-2xl">picture_as_pdf</span>
          <div className="text-left">
            <div className="font-bold">Export PDF</div>
            <div className="text-xs opacity-80">District Report</div>
          </div>
        </button>

        <button
          onClick={() => exportReport('csv')}
          className="bg-secondary text-on-secondary rounded-xl p-4 flex items-center gap-3 hover:bg-secondary-container transition-colors"
        >
          <span className="material-symbols-outlined text-2xl">table_chart</span>
          <div className="text-left">
            <div className="font-bold">Export CSV</div>
            <div className="text-xs opacity-80">Raw Data</div>
          </div>
        </button>
      </div>

      {/* Disease Statistics */}
      <div className="bg-surface-container rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-primary">
            {language === 'hi' ? 'रोग सांख्यिकी' : 'Disease Statistics'}
          </h2>
          <button className="text-sm text-primary font-medium">
            {language === 'hi' ? 'विस्तृत रिपोर्ट' : 'Detailed Report'}
          </button>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
          </div>
        ) : diseaseStats.length === 0 ? (
          <p className="text-center text-on-surface-variant py-8">
            {language === 'hi' ? 'कोई डेटा उपलब्ध नहीं' : 'No data available'}
          </p>
        ) : (
          <div className="space-y-3">
            {diseaseStats.map((stat, index) => (
              <div key={index} className="bg-surface rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-on-surface">{stat.disease}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        stat.severity === 'Critical' ? 'bg-error-container text-error' :
                        stat.severity === 'High' ? 'bg-warning-container text-warning' :
                        stat.severity === 'Moderate' ? 'bg-info-container text-info' :
                        'bg-success-container text-success'
                      }`}>
                        {stat.severity}
                      </span>
                      <span className="text-xs text-on-surface-variant">{stat.cases} cases</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{stat.cases}</div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-surface-variant rounded-full h-2 mt-3">
                  <div
                    className="bg-primary rounded-full h-2 transition-all"
                    style={{ width: `${Math.min((stat.cases / stats.totalReports) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Disease Hotspot Map */}
      <div className="bg-surface-container rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-primary">
            {language === 'hi' ? 'रोग हॉटस्पॉट मानचित्र' : 'Disease Hotspot Map'}
          </h2>
          <button
            onClick={() => navigate('/dao/early-warnings')}
            className="text-sm text-primary font-medium"
          >
            {language === 'hi' ? 'पूर्ण दृश्य' : 'Full View'}
          </button>
        </div>

        <div className="bg-surface rounded-xl h-64 flex items-center justify-center border-2 border-dashed border-outline">
          <div className="text-center">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant mb-3">map</span>
            <p className="text-on-surface-variant">
              {language === 'hi' ? 'इंटरैक्टिव मानचित्र लोड हो रहा है...' : 'Interactive map view...'}
            </p>
            <button
              onClick={() => navigate('/dao/early-warnings')}
              className="mt-3 px-4 py-2 bg-primary text-on-primary rounded-lg text-sm"
            >
              View Hotspots
            </button>
          </div>
        </div>
      </div>

      {/* Block-wise Analysis */}
      <div className="bg-surface-container rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-primary">
            {language === 'hi' ? 'ब्लॉक-वार विश्लेषण' : 'Block-wise Analysis'}
          </h2>
        </div>

        <div className="space-y-3">
          {[
            { block: 'Siwan Block', reports: 12, farmers: 8, risk: 'High' },
            { block: 'Mairwa Block', reports: 8, farmers: 6, risk: 'Medium' },
            { block: 'Raghunathpur Block', reports: 5, farmers: 4, risk: 'Low' },
            { block: 'Ziradei Block', reports: 3, farmers: 3, risk: 'Low' }
          ].map((block, index) => (
            <div key={index} className="bg-surface rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-bold text-on-surface mb-2">{block.block}</h3>
                  <div className="flex gap-4 text-sm text-on-surface-variant">
                    <span>{block.farmers} Farmers</span>
                    <span>•</span>
                    <span>{block.reports} Reports</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    block.risk === 'High' ? 'bg-error-container text-error' :
                    block.risk === 'Medium' ? 'bg-warning-container text-warning' :
                    'bg-success-container text-success'
                  }`}>
                    {block.risk} Risk
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Seasonal Trends */}
      <div className="bg-gradient-to-br from-primary-container to-secondary-container rounded-xl p-6">
        <h2 className="text-lg font-bold text-primary mb-4">
          {language === 'hi' ? 'मौसमी रोग रुझान' : 'Seasonal Disease Trends'}
        </h2>
        <div className="bg-surface/50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-on-surface">Current Season: Rabi</span>
            <span className="text-sm text-on-surface-variant">Nov 2024 - Feb 2025</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Wheat Rust Diseases</span>
              <span className="font-bold text-warning">↑ 23% increase</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Fungal Infections</span>
              <span className="font-bold text-error">↑ 15% increase</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Pest Infestations</span>
              <span className="font-bold text-success">↓ 8% decrease</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
