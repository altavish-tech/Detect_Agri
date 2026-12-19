import React from 'react';
import { useApp } from '../../context/AppContext';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({ isOpen, onClose }) => {
  const { language } = useApp();

  const notifications = [
    {
      id: 1,
      type: 'alert',
      title: language === 'hi' ? 'क्षेत्रीय अलर्ट' : 'Regional Alert',
      message: language === 'hi'
        ? 'उत्तरी सेक्टर में टमाटर की फसल में Early Blight का प्रकोप। 70% से अधिक विश्वास के साथ पता लगाया गया।'
        : 'Regional Blight Outbreak detected in North Sector. Priority verification requested for cases with confidence < 70%.',
      time: language === 'hi' ? '2 घंटे पहले' : '2 hours ago',
      icon: 'warning',
      color: 'error'
    },
    {
      id: 2,
      type: 'case',
      title: language === 'hi' ? 'नया केस असाइन किया गया' : 'New Case Assigned',
      message: language === 'hi'
        ? 'केस #AD-7829-T आपकी समीक्षा के लिए तैयार है। High Priority - Tomato Early Blight।'
        : 'Case #AD-7829-T is ready for your review. High Priority - Tomato Early Blight.',
      time: language === 'hi' ? '5 घंटे पहले' : '5 hours ago',
      icon: 'folder_open',
      color: 'primary'
    },
    {
      id: 3,
      type: 'success',
      title: language === 'hi' ? 'सत्यापन पूर्ण' : 'Verification Complete',
      message: language === 'hi'
        ? 'केस #CA-8924 को सफलतापूर्वक सत्यापित किया गया। किसान को सलाह भेज दी गई है।'
        : 'Case #CA-8924 has been successfully verified. Advisory sent to farmer.',
      time: language === 'hi' ? '1 दिन पहले' : '1 day ago',
      icon: 'check_circle',
      color: 'secondary'
    }
  ];

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />

      {/* Notification Panel */}
      <div className="fixed top-16 right-4 w-96 max-h-[80vh] bg-surface-container-low rounded-2xl shadow-2xl border border-outline-variant z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
        {/* Header */}
        <div className="bg-primary text-on-primary px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">notifications</span>
            <h3 className="font-headline-sm text-lg font-bold">
              {language === 'hi' ? 'सूचनाएं' : 'Notifications'}
            </h3>
            <span className="bg-error text-on-error px-2 py-0.5 rounded-full text-xs font-bold">
              {notifications.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="hover:bg-primary-container/20 rounded-full p-1 transition-colors"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Notifications List */}
        <div className="overflow-y-auto max-h-[calc(80vh-60px)]">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className="p-4 border-b border-outline-variant/50 hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              <div className="flex gap-3">
                <div className={`w-10 h-10 rounded-full bg-${notif.color}-container text-on-${notif.color}-container flex items-center justify-center flex-shrink-0`}>
                  <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {notif.icon}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="font-body-md font-bold text-on-surface text-sm">
                      {notif.title}
                    </h4>
                    <span className="text-xs text-on-surface-variant whitespace-nowrap">
                      {notif.time}
                    </span>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {notif.message}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-surface-container-highest px-4 py-3 border-t border-outline-variant">
          <button className="w-full text-center text-sm font-semibold text-primary hover:underline">
            {language === 'hi' ? 'सभी सूचनाएं देखें' : 'View All Notifications'}
          </button>
        </div>
      </div>
    </>
  );
};
