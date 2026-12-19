import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const EarlyWarningCenterPage: React.FC = () => {
  const { alerts, broadcastAdvisory, dispatchTeam, showToast } = useApp();
  const [showManualModal, setShowManualModal] = useState(false);
  const [manualTitle, setManualTitle] = useState('');
  const [manualSector, setManualSector] = useState('North Valley Sector');
  const [manualMessage, setManualMessage] = useState('');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [severityFilter, setSeverityFilter] = useState<string>('all');

  // Get user role from localStorage
  const getUserRole = () => {
    try {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        return user.role;
      }
    } catch (error) {
      console.error('Error parsing user data:', error);
    }
    return 'officer'; // Default to officer
  };

  const userRole = getUserRole();
  const isOfficer = userRole === 'officer';

  const handleCreateManualAlert = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(`Emergency Alert "${manualTitle}" created and queued for broadcast to ${manualSector}!`);
    setShowManualModal(false);
    setManualTitle('');
    setManualMessage('');
  };

  return (
    <div className="p-container-margin max-w-7xl mx-auto space-y-gutter w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <h1 className={`font-headline-lg text-headline-lg font-bold ${isOfficer ? 'text-primary' : 'text-on-surface'}`}>
            Early Warning Center
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Manage, dispatch, and broadcast emergency notices across high-risk agricultural clusters.
          </p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <button
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className={`h-10 px-4 flex items-center gap-2 rounded-full font-body-md transition-colors text-sm font-semibold cursor-pointer ${
                isOfficer
                  ? 'border-2 border-primary text-primary hover:bg-primary/10'
                  : 'border border-outline text-on-surface hover:bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined text-sm">filter_list</span>
              Filter
            </button>

            {showFilterMenu && (
              <div className="absolute right-0 top-12 bg-surface-container-highest rounded-xl shadow-lg border border-outline-variant p-4 z-50 min-w-[200px]">
                <h3 className="font-body-lg font-bold text-on-surface mb-3">Filter by Severity</h3>
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="severity"
                      value="all"
                      checked={severityFilter === 'all'}
                      onChange={(e) => setSeverityFilter(e.target.value)}
                      className="cursor-pointer"
                    />
                    <span className="text-on-surface text-sm">All Alerts</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="severity"
                      value="critical"
                      checked={severityFilter === 'critical'}
                      onChange={(e) => setSeverityFilter(e.target.value)}
                      className="cursor-pointer"
                    />
                    <span className="text-on-surface text-sm">Critical Only</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="severity"
                      value="high"
                      checked={severityFilter === 'high'}
                      onChange={(e) => setSeverityFilter(e.target.value)}
                      className="cursor-pointer"
                    />
                    <span className="text-on-surface text-sm">High Priority</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="severity"
                      value="medium"
                      checked={severityFilter === 'medium'}
                      onChange={(e) => setSeverityFilter(e.target.value)}
                      className="cursor-pointer"
                    />
                    <span className="text-on-surface text-sm">Medium Priority</span>
                  </label>
                </div>
                <button
                  onClick={() => setShowFilterMenu(false)}
                  className="mt-4 w-full px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-semibold"
                >
                  Apply Filter
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setShowManualModal(true)}
            className={`h-10 px-5 flex items-center gap-2 rounded-full font-body-md hover:opacity-90 transition-opacity text-sm font-bold cursor-pointer ${
              isOfficer
                ? 'bg-gradient-to-r from-primary to-secondary text-on-primary shadow-md'
                : 'bg-primary text-on-primary shadow-sm'
            }`}
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Issue Manual Alert
          </button>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter">
        {/* Left Column: Active Warnings Feed */}
        <div className="xl:col-span-2 flex flex-col gap-gutter">
          <h3 className={`font-headline-md text-headline-md font-bold text-lg flex items-center gap-2 ${
            isOfficer ? 'text-primary' : 'text-on-surface'
          }`}>
            {isOfficer && <span className="material-symbols-outlined text-primary">notifications_active</span>}
            {isOfficer ? 'District-Wide Alerts' : 'Active Regional Warnings'}
          </h3>

          {/* CRITICAL OUTBREAK ALERT */}
          <div className={`rounded-xl shadow-lg overflow-hidden relative ${
            isOfficer
              ? 'bg-gradient-to-br from-error-container/20 to-error-container/40 border-2 border-error'
              : 'bg-surface-container-lowest border border-error-container shadow-[0_4px_12px_rgba(0,0,0,0.08)]'
          }`}>
            <div className={`w-full ${isOfficer ? 'h-3 bg-gradient-to-r from-error to-error/70' : 'h-2 bg-error'}`}></div>
            <div className="p-card-padding flex flex-col md:flex-row gap-6">
              {/* Visual/Status */}
              <div className={`flex flex-col items-center justify-center rounded-xl p-4 min-w-[120px] ${
                isOfficer
                  ? 'bg-error/20 backdrop-blur-sm border-2 border-error'
                  : 'bg-error-container/30 rounded-lg'
              }`}>
                <span className={`material-symbols-outlined text-error text-4xl mb-2 filled ${isOfficer ? 'drop-shadow-lg' : ''}`}>warning</span>
                <span className={`font-label-caps text-label-caps font-bold ${
                  isOfficer
                    ? 'text-on-error bg-error px-3 py-1.5 rounded-full shadow-md'
                    : 'text-error bg-error-container px-2.5 py-1 rounded'
                }`}>
                  CRITICAL
                </span>
              </div>
              {/* Content */}
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-headline-md text-headline-md text-on-surface font-bold text-lg">
                      Tomato Late Blight Outbreak
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-1 mt-1 font-medium">
                      <span className="material-symbols-outlined text-sm text-primary">location_on</span>
                      Village A Sector (Siwan)
                    </p>
                  </div>
                  <span className="font-label-caps text-label-caps text-error bg-error-container px-2 py-1 rounded font-bold">
                    24 cases / 48h
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface mt-3 leading-relaxed">
                  Rapid spread detected across multiple adjacent farms. High humidity accelerating spore dispersion. Immediate intervention required to prevent total crop failure in the sector.
                </p>
                {/* Action Buttons */}
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => broadcastAdvisory('Village A Sector')}
                    className={`px-5 py-2.5 rounded-lg font-body-md flex items-center gap-2 font-bold text-sm cursor-pointer ${
                      isOfficer
                        ? 'bg-gradient-to-r from-primary to-secondary text-on-primary hover:opacity-90 shadow-md transition-all transform hover:scale-105'
                        : 'bg-primary text-on-primary hover:opacity-90 shadow-sm transition-opacity'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">campaign</span>
                    {isOfficer ? 'Approve & Broadcast' : 'Broadcast Advisory SMS'}
                  </button>
                  <button
                    onClick={() => dispatchTeam('Village A Sector')}
                    className={`border-2 border-primary text-primary px-5 py-2.5 rounded-lg font-body-md flex items-center gap-2 font-bold text-sm cursor-pointer ${
                      isOfficer
                        ? 'hover:bg-primary/10 transition-all transform hover:scale-105'
                        : 'hover:bg-surface-container-low transition-colors'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">local_shipping</span>
                    {isOfficer ? 'Assign Field Team' : 'Dispatch Extension Team'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* WARNING ALERT CARD */}
          <div className={`rounded-xl shadow-lg overflow-hidden relative ${
            isOfficer
              ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-500'
              : 'bg-surface-container-lowest border border-outline-variant/50 shadow-[0_4px_12px_rgba(0,0,0,0.08)]'
          }`}>
            <div className={`w-full ${isOfficer ? 'h-3 bg-gradient-to-r from-amber-500 to-orange-500' : 'h-2 bg-[#f59e0b]'}`}></div>
            <div className="p-card-padding flex flex-col md:flex-row gap-6">
              <div className={`flex flex-col items-center justify-center rounded-xl p-4 min-w-[120px] ${
                isOfficer
                  ? 'bg-orange-100 backdrop-blur-sm border-2 border-amber-500'
                  : 'bg-[#fef3c7] rounded-lg'
              }`}>
                <span className={`material-symbols-outlined text-4xl mb-2 ${isOfficer ? 'text-amber-700 drop-shadow-md' : 'text-[#d97706]'}`}>thermostat</span>
                <span className={`font-label-caps text-label-caps font-bold ${
                  isOfficer
                    ? 'text-amber-900 bg-amber-300 px-3 py-1.5 rounded-full shadow-md'
                    : 'text-[#d97706] bg-[#fde68a] px-2.5 py-1 rounded'
                }`}>
                  WARNING
                </span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-headline-md text-headline-md text-on-surface font-bold text-lg">
                      Elevated Microclimate Humidity Warning
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-1 mt-1 font-medium">
                      <span className="material-symbols-outlined text-sm text-primary">location_on</span>
                      Eastern District Plain
                    </p>
                  </div>
                  <span className="text-xs text-on-surface-variant font-medium">2 hours ago</span>
                </div>
                <p className="font-body-md text-body-md text-on-surface mt-3 leading-relaxed">
                  Persistent relative humidity &gt; 85% with nighttime dew point convergence creates severe fungal spore multiplication conditions. Farmers are advised to avoid night overhead irrigation.
                </p>
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() => broadcastAdvisory('Eastern District')}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                      isOfficer
                        ? 'border-2 border-amber-600 text-amber-900 bg-amber-50 hover:bg-amber-100 transform hover:scale-105'
                        : 'border border-outline text-on-surface hover:bg-surface-container-low transition-colors'
                    }`}
                  >
                    Push Weather Advisory
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Broadcast Intelligence & Stats */}
        <div className="flex flex-col gap-6">
          <div className={`rounded-xl shadow-md p-card-padding ${
            isOfficer
              ? 'bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-primary/30'
              : 'bg-surface-container-lowest border border-outline-variant shadow-sm'
          }`}>
            <h3 className={`font-headline-md text-headline-md mb-4 font-bold text-base flex items-center gap-2 ${
              isOfficer ? 'text-primary' : 'text-on-surface'
            }`}>
              {isOfficer && <span className="material-symbols-outlined">monitoring</span>}
              {isOfficer ? 'District Response Statistics' : 'Disaster Response Statistics'}
            </h3>
            <div className="space-y-4">
              <div className={`p-3 rounded-xl flex items-center justify-between ${
                isOfficer
                  ? 'bg-white shadow-sm border-l-4 border-error'
                  : 'bg-surface-container-low rounded-lg'
              }`}>
                <div className="flex items-center gap-2.5">
                  <span className={`material-symbols-outlined text-error ${isOfficer ? 'text-xl' : ''}`}>campaign</span>
                  <span className={`text-sm ${isOfficer ? 'font-semibold' : 'font-medium'}`}>Active Alert Bulletins</span>
                </div>
                <span className={`font-status-number text-error font-bold ${isOfficer ? 'text-xl' : ''}`}>2</span>
              </div>

              <div className={`p-3 rounded-xl flex items-center justify-between ${
                isOfficer
                  ? 'bg-white shadow-sm border-l-4 border-secondary'
                  : 'bg-surface-container-low rounded-lg'
              }`}>
                <div className="flex items-center gap-2.5">
                  <span className={`material-symbols-outlined text-secondary ${isOfficer ? 'text-xl' : ''}`}>groups</span>
                  <span className={`text-sm ${isOfficer ? 'font-semibold' : 'font-medium'}`}>Farmers Notified (SMS/App)</span>
                </div>
                <span className={`font-status-number text-secondary font-bold ${isOfficer ? 'text-xl' : ''}`}>4,850</span>
              </div>

              <div className={`p-3 rounded-xl flex items-center justify-between ${
                isOfficer
                  ? 'bg-white shadow-sm border-l-4 border-primary'
                  : 'bg-surface-container-low rounded-lg'
              }`}>
                <div className="flex items-center gap-2.5">
                  <span className={`material-symbols-outlined text-primary ${isOfficer ? 'text-xl' : ''}`}>engineering</span>
                  <span className={`text-sm ${isOfficer ? 'font-semibold' : 'font-medium'}`}>Mobile Squads in Field</span>
                </div>
                <span className={`font-status-number text-primary font-bold ${isOfficer ? 'text-xl' : ''}`}>4 Teams</span>
              </div>
            </div>
          </div>

          <div className={`rounded-xl p-card-padding shadow-lg ${
            isOfficer
              ? 'bg-gradient-to-br from-green-700 to-green-900 text-white'
              : 'bg-primary-container text-on-primary-container shadow-sm'
          }`}>
            <h4 className="font-headline-md font-bold text-base mb-1 flex items-center gap-2">
              {isOfficer && <span className="material-symbols-outlined">verified</span>}
              Standard Operating Protocol
            </h4>
            <p className="text-xs leading-relaxed opacity-90 mb-4">
              Per ICAR Guidelines, automated bulletins trigger when cluster incidence exceeds 20 cases within a 5km radius in under 72 hours.
            </p>
            <button
              onClick={() => showToast('Protocol Guidelines Document opened.')}
              className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                isOfficer
                  ? 'bg-white text-green-800 shadow-md hover:bg-green-50 transition-colors'
                  : 'bg-surface text-primary shadow-xs hover:bg-surface-variant transition-colors'
              }`}
            >
              Review Protocol Doc
            </button>
          </div>
        </div>
      </div>

      {/* Manual Alert Modal */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-surface rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-outline-variant">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-headline-md font-bold text-on-surface text-lg">Dispatch Manual Agricultural Warning</h3>
              <button
                onClick={() => setShowManualModal(false)}
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleCreateManualAlert} className="space-y-4">
              <div>
                <label className="block text-xs font-label-caps uppercase font-bold text-on-surface-variant mb-1">
                  Alert Headline
                </label>
                <input
                  type="text"
                  required
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  placeholder="e.g. Yellow Rust Spore Influx Warning"
                  className="w-full bg-surface-container-low border border-outline rounded-lg p-2.5 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-label-caps uppercase font-bold text-on-surface-variant mb-1">
                  Target Sector
                </label>
                <select
                  value={manualSector}
                  onChange={(e) => setManualSector(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline rounded-lg p-2.5 text-sm outline-none focus:border-primary"
                >
                  <option>North Valley Sector</option>
                  <option>Village A Sector</option>
                  <option>Village C Sector</option>
                  <option>District-Wide Broadcast</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-label-caps uppercase font-bold text-on-surface-variant mb-1">
                  Advisory Message
                </label>
                <textarea
                  rows={3}
                  required
                  value={manualMessage}
                  onChange={(e) => setManualMessage(e.target.value)}
                  placeholder="Specific symptoms to look for and immediate chemical/preventive actions..."
                  className="w-full bg-surface-container-low border border-outline rounded-lg p-2.5 text-sm outline-none focus:border-primary"
                ></textarea>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  className="px-4 py-2 border border-outline rounded-lg text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-primary text-on-primary rounded-lg text-sm font-bold shadow-sm hover:bg-primary-container"
                >
                  Dispatch Alert
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
