import React from 'react';

interface Disease {
  id: number;
  disease_name: string;
  crop_name: string;
  scientific_name?: string;
  category: string;
  severity: string;
  symptoms?: string;
  visual_symptoms?: string;
  causes?: string;
  pathogen_name?: string;
  favorable_temperature?: string;
  favorable_humidity?: string;
  favorable_conditions?: string;
  prevention_methods?: string;
  cultural_practices?: string;
  management_methods?: string;
  chemical_control?: string;
  biological_control?: string;
  ipm_strategy?: string;
  thumbnail_image?: string;
  gallery_images?: string[];
}

interface DiseaseDetailModalProps {
  disease: Disease | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DiseaseDetailModal: React.FC<DiseaseDetailModalProps> = ({
  disease,
  isOpen,
  onClose
}) => {
  if (!isOpen || !disease) return null;

  const getPlaceholderImage = (): string => {
    const params = new URLSearchParams({
      name: disease.disease_name,
      crop: disease.crop_name,
      category: disease.category,
      severity: disease.severity
    });
    return `/api/placeholder/disease/${disease.id}?${params.toString()}`;
  };

  const getSeverityColor = (severity: string): string => {
    switch (severity.toLowerCase()) {
      case 'critical': return 'bg-red-100 text-red-700 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'moderate': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default: return 'bg-green-100 text-green-700 border-green-300';
    }
  };

  const getCategoryColor = (category: string): string => {
    switch (category.toLowerCase()) {
      case 'fungal': return 'bg-purple-100 text-purple-700';
      case 'bacterial': return 'bg-blue-100 text-blue-700';
      case 'viral': return 'bg-red-100 text-red-700';
      case 'nematode': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full my-8 overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10">
            <span className="material-symbols-outlined" style={{ fontSize: '150px' }}>agriculture</span>
          </div>
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${getCategoryColor(disease.category)} bg-white`}>
                    {disease.category}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getSeverityColor(disease.severity)}`}>
                    {disease.severity} Severity
                  </span>
                </div>
                <h2 className="text-3xl font-bold mb-2">{disease.disease_name}</h2>
                <div className="flex items-center gap-2 text-green-100">
                  <span className="material-symbols-outlined">eco</span>
                  <span className="text-lg">Crop: {disease.crop_name}</span>
                </div>
                {disease.scientific_name && (
                  <p className="text-green-100 italic mt-1">Scientific name: {disease.scientific_name}</p>
                )}
                {disease.pathogen_name && (
                  <p className="text-green-100 mt-1">Pathogen: {disease.pathogen_name}</p>
                )}
              </div>
              <button
                onClick={onClose}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center transition-colors ml-4"
                aria-label="Close"
              >
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>
          </div>
        </div>

        {/* Disease Image */}
        <div className="relative h-64 bg-gradient-to-br from-green-100 to-green-200 overflow-hidden">
          <img
            src={getPlaceholderImage()}
            alt={disease.disease_name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          <div className="space-y-6">
            {/* Symptoms */}
            {disease.symptoms && (
              <div className="bg-red-50 rounded-2xl p-5">
                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-red-600">warning</span>
                  Symptoms
                </h3>
                <p className="text-gray-700 leading-relaxed mb-3">{disease.symptoms}</p>
                {disease.visual_symptoms && (
                  <div className="bg-white rounded-xl p-4 mt-3">
                    <p className="text-sm font-semibold text-gray-600 mb-2">Visual Identification:</p>
                    <p className="text-gray-700">{disease.visual_symptoms}</p>
                  </div>
                )}
              </div>
            )}

            {/* Causes & Favorable Conditions */}
            {disease.causes && (
              <div className="bg-blue-50 rounded-2xl p-5">
                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-600">science</span>
                  Causes & Favorable Conditions
                </h3>
                <p className="text-gray-700 leading-relaxed mb-3">{disease.causes}</p>
                {disease.favorable_conditions && (
                  <div className="bg-white rounded-xl p-4 mt-3 space-y-2">
                    <p className="text-gray-700"><strong>Conditions:</strong> {disease.favorable_conditions}</p>
                    {disease.favorable_temperature && (
                      <p className="text-gray-700"><strong>Temperature:</strong> {disease.favorable_temperature}</p>
                    )}
                    {disease.favorable_humidity && (
                      <p className="text-gray-700"><strong>Humidity:</strong> {disease.favorable_humidity}</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Prevention */}
            {disease.prevention_methods && (
              <div className="bg-green-50 rounded-2xl p-5">
                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-green-600">shield</span>
                  Prevention Methods
                </h3>
                <p className="text-gray-700 leading-relaxed mb-3">{disease.prevention_methods}</p>
                {disease.cultural_practices && (
                  <div className="bg-white rounded-xl p-4 mt-3">
                    <p className="text-sm font-semibold text-gray-600 mb-2">Cultural Practices:</p>
                    <p className="text-gray-700">{disease.cultural_practices}</p>
                  </div>
                )}
              </div>
            )}

            {/* Management */}
            {disease.management_methods && (
              <div className="bg-yellow-50 rounded-2xl p-5">
                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-yellow-600">medical_services</span>
                  Management & Control
                </h3>
                <p className="text-gray-700 leading-relaxed mb-3">{disease.management_methods}</p>
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  {disease.chemical_control && (
                    <div className="bg-white rounded-xl p-4">
                      <p className="text-sm font-semibold text-gray-600 mb-2">Chemical Control:</p>
                      <p className="text-gray-700 text-sm">{disease.chemical_control}</p>
                    </div>
                  )}
                  {disease.biological_control && (
                    <div className="bg-white rounded-xl p-4">
                      <p className="text-sm font-semibold text-gray-600 mb-2">Biological Control:</p>
                      <p className="text-gray-700 text-sm">{disease.biological_control}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* IPM Strategy */}
            {disease.ipm_strategy && (
              <div className="bg-purple-50 rounded-2xl p-5">
                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-purple-600">integrate_instructions</span>
                  Integrated Pest Management (IPM) Strategy
                </h3>
                <p className="text-gray-700 leading-relaxed">{disease.ipm_strategy}</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-4 flex items-center justify-between border-t">
          <div className="text-sm text-gray-600">
            <span className="material-symbols-outlined text-lg inline align-middle mr-1">info</span>
            For accurate diagnosis, consult agricultural experts
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300"
          >
            Close
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
};
