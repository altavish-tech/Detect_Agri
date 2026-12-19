import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { VideoPlayerModal } from '../../components/VideoPlayerModal';
import { DiseaseDetailModal } from '../../components/DiseaseDetailModal';

interface DiseaseLibraryItem {
  id: number;
  disease_name: string;
  crop_name: string;
  severity: string;
  category: string;
  thumbnail_image: string;
  scientific_name?: string;
  pathogen?: string;
  pathogen_name?: string;
  symptoms?: string;
  visual_symptoms?: string;
  causes?: string;
  favorable_temperature?: string;
  favorable_humidity?: string;
  favorable_conditions?: string;
  prevention_methods?: string;
  cultural_practices?: string;
  management_methods?: string;
  chemical_control?: string;
  biological_control?: string;
  ipm_strategy?: string;
  gallery_images?: string[];
}

interface VRExperience {
  id: number;
  title: string;
  description: string;
  experience_type: string;
  video_url: string;
  video_duration: number;
  thumbnail_url: string;
  difficulty_level: string;
}

interface QuizTopic {
  id: number;
  topic_name: string;
  topic_category: string;
  description: string;
  difficulty_level: string;
  total_questions: number;
  passing_score: number;
  time_limit: number;
}

export const StudentDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { language } = useApp();

  // Get saved tab from localStorage or default to 'overview'
  const getSavedTab = (): 'overview' | 'library' | 'vr' | 'quiz' => {
    const saved = localStorage.getItem('studentDashboard_activeTab');
    if (saved && ['overview', 'library', 'vr', 'quiz'].includes(saved)) {
      return saved as 'overview' | 'library' | 'vr' | 'quiz';
    }
    return 'overview';
  };

  const [activeTab, setActiveTab] = useState<'overview' | 'library' | 'vr' | 'quiz'>(getSavedTab());
  const [loading, setLoading] = useState(true);

  // Video player modal state
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<{
    url: string;
    title: string;
    description: string;
  } | null>(null);

  // Disease detail modal state
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedDisease, setSelectedDisease] = useState<DiseaseLibraryItem | null>(null);

  // State for fetched data
  const [diseases, setDiseases] = useState<DiseaseLibraryItem[]>([]);
  const [allDiseases, setAllDiseases] = useState<DiseaseLibraryItem[]>([]); // Store all diseases
  const [selectedCropFilter, setSelectedCropFilter] = useState<string | null>(null);
  const [vrExperiences, setVrExperiences] = useState<VRExperience[]>([]);
  const [quizTopics, setQuizTopics] = useState<QuizTopic[]>([]);

  // Hardcoded learning stats for demo
  const learningStats = {
    coursesCompleted: 12,
    hoursLearned: 45,
    quizzesCompleted: 28,
    currentStreak: 7
  };

  const recentActivity = [
    { type: 'quiz', title: 'Completed: Tomato Diseases Quiz', score: 87, time: '2 hours ago' },
    { type: 'vr', title: 'Watched: Rice Paddy VR Tour', time: '1 day ago' },
    { type: 'library', title: 'Studied: Early Blight Disease', time: '2 days ago' },
    { type: 'quiz', title: 'Completed: IPM Strategies Quiz', score: 92, time: '3 days ago' }
  ];

  useEffect(() => {
    fetchLearningContent();
  }, []);

  const fetchLearningContent = async () => {
    try {
      setLoading(true);

      // Fetch diseases
      const diseasesRes = await fetch('/api/learning/diseases');
      const diseasesData = await diseasesRes.json();
      if (diseasesData.success) {
        setAllDiseases(diseasesData.diseases); // Store all
        setDiseases(diseasesData.diseases); // Show all initially
      }

      // Fetch VR experiences
      const vrRes = await fetch('/api/learning/vr-experiences');
      const vrData = await vrRes.json();
      if (vrData.success) {
        setVrExperiences(vrData.experiences);
      }

      // Fetch quiz topics
      const quizRes = await fetch('/api/learning/quiz-topics');
      const quizData = await quizRes.json();
      if (quizData.success) {
        setQuizTopics(quizData.topics);
      }

    } catch (error) {
      console.error('Error fetching learning content:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    return `${mins} min`;
  };

  const getSeverityColor = (severity: string): string => {
    switch (severity.toLowerCase()) {
      case 'critical': return 'bg-red-100 text-red-700 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'moderate': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default: return 'bg-green-100 text-green-700 border-green-300';
    }
  };

  const getDifficultyColor = (level: string): string => {
    switch (level.toLowerCase()) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-blue-100 text-blue-700';
      case 'advanced': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleCropFilter = (crop: string | null) => {
    setSelectedCropFilter(crop);
    if (crop === null) {
      setDiseases(allDiseases); // Show all
    } else {
      setDiseases(allDiseases.filter(d => d.crop_name.toLowerCase() === crop.toLowerCase()));
    }
  };

  const handleTabChange = (tab: 'overview' | 'library' | 'vr' | 'quiz') => {
    setActiveTab(tab);
    localStorage.setItem('studentDashboard_activeTab', tab);
  };

  const getPlaceholderImage = (disease: DiseaseLibraryItem): string => {
    const params = new URLSearchParams({
      name: disease.disease_name,
      crop: disease.crop_name,
      category: disease.category,
      severity: disease.severity
    });
    return `http://localhost:5000/api/placeholder/disease/${disease.id}?${params.toString()}`;
  };

  const handlePlayVRExperience = (vr: VRExperience) => {
    setSelectedVideo({
      url: vr.video_url,
      title: vr.title,
      description: vr.description
    });
    setIsVideoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 p-4 md:p-6 pb-24">
      {/* Modern Header with Gradient */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-gradient-to-br from-green-500 to-green-600 p-3 rounded-2xl shadow-lg">
            <span className="material-symbols-outlined text-white text-3xl">eco</span>
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              {language === 'hi' ? 'कृषि शिक्षा केंद्र' : 'Agricultural Learning Hub'}
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
              {language === 'hi' ? 'वीआर आधारित फसल रोग शिक्षा और जागरूकता' : 'VR-Based Crop Disease Education & Awareness'}
            </p>
          </div>
        </div>
      </div>

      {/* Modern Stats Cards with Gradients */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-5 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center justify-between mb-3">
            <span className="material-symbols-outlined text-4xl opacity-90">school</span>
            <div className="bg-white/20 rounded-full px-3 py-1 text-xs font-semibold">+12</div>
          </div>
          <div className="text-3xl font-bold mb-1">{learningStats.coursesCompleted}</div>
          <div className="text-sm opacity-90">Courses Completed</div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-5 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center justify-between mb-3">
            <span className="material-symbols-outlined text-4xl opacity-90">schedule</span>
            <div className="bg-white/20 rounded-full px-3 py-1 text-xs font-semibold">+45h</div>
          </div>
          <div className="text-3xl font-bold mb-1">{learningStats.hoursLearned}</div>
          <div className="text-sm opacity-90">Hours Learned</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-5 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center justify-between mb-3">
            <span className="material-symbols-outlined text-4xl opacity-90">quiz</span>
            <div className="bg-white/20 rounded-full px-3 py-1 text-xs font-semibold">+28</div>
          </div>
          <div className="text-3xl font-bold mb-1">{learningStats.quizzesCompleted}</div>
          <div className="text-sm opacity-90">Quizzes Passed</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-5 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center justify-between mb-3">
            <span className="material-symbols-outlined text-4xl opacity-90">local_fire_department</span>
            <div className="bg-white/20 rounded-full px-3 py-1 text-xs font-semibold">🔥</div>
          </div>
          <div className="text-3xl font-bold mb-1">{learningStats.currentStreak}</div>
          <div className="text-sm opacity-90">Day Streak</div>
        </div>
      </div>

      {/* Modern Tab Navigation */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => handleTabChange('overview')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap ${
            activeTab === 'overview'
              ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-200'
              : 'bg-white text-gray-600 hover:bg-gray-50 shadow'
          }`}
        >
          <span className="material-symbols-outlined text-xl">dashboard</span>
          Overview
        </button>
        <button
          onClick={() => handleTabChange('library')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap ${
            activeTab === 'library'
              ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-200'
              : 'bg-white text-gray-600 hover:bg-gray-50 shadow'
          }`}
        >
          <span className="material-symbols-outlined text-xl">library_books</span>
          Disease Library
        </button>
        <button
          onClick={() => handleTabChange('vr')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap ${
            activeTab === 'vr'
              ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-200'
              : 'bg-white text-gray-600 hover:bg-gray-50 shadow'
          }`}
        >
          <span className="material-symbols-outlined text-xl">vrpano</span>
          VR Learning
        </button>
        <button
          onClick={() => handleTabChange('quiz')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap ${
            activeTab === 'quiz'
              ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-200'
              : 'bg-white text-gray-600 hover:bg-gray-50 shadow'
          }`}
        >
          <span className="material-symbols-outlined text-xl">quiz</span>
          Quiz
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Hero Banner */}
          <div className="relative bg-gradient-to-r from-green-600 via-green-500 to-blue-500 rounded-3xl p-8 md:p-10 text-white overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 opacity-10">
              <span className="material-symbols-outlined" style={{ fontSize: '200px' }}>eco</span>
            </div>
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">Master Agricultural Disease Detection</h2>
              <p className="text-green-50 mb-6 max-w-2xl">Learn through immersive VR experiences, real-world video examples, and interactive quizzes. Become an expert in crop disease identification and management.</p>
              <button
                onClick={() => handleTabChange('vr')}
                className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-colors inline-flex items-center gap-2 shadow-lg"
              >
                <span className="material-symbols-outlined">play_circle</span>
                Start VR Learning
              </button>
            </div>
          </div>

          {/* Quick Access Cards */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Access</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                onClick={() => handleTabChange('library')}
                className="bg-white hover:shadow-xl rounded-2xl p-6 text-left transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-green-200"
              >
                <div className="bg-gradient-to-br from-green-100 to-green-200 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-green-600 text-3xl">library_books</span>
                </div>
                <div className="font-bold text-gray-800 mb-1">Disease Library</div>
                <div className="text-sm text-gray-500">Browse & learn</div>
              </button>

              <button
                onClick={() => handleTabChange('vr')}
                className="bg-white hover:shadow-xl rounded-2xl p-6 text-left transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-blue-200"
              >
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-blue-600 text-3xl">vrpano</span>
                </div>
                <div className="font-bold text-gray-800 mb-1">VR Tours</div>
                <div className="text-sm text-gray-500">360° field visits</div>
              </button>

              <button
                onClick={() => handleTabChange('quiz')}
                className="bg-white hover:shadow-xl rounded-2xl p-6 text-left transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-purple-200"
              >
                <div className="bg-gradient-to-br from-purple-100 to-purple-200 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-purple-600 text-3xl">quiz</span>
                </div>
                <div className="font-bold text-gray-800 mb-1">Quiz</div>
                <div className="text-sm text-gray-500">Test knowledge</div>
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold text-gray-800">Recent Activity</h3>
              <span className="text-sm text-gray-500">Last 7 days</span>
            </div>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    activity.type === 'quiz' ? 'bg-purple-100' :
                    activity.type === 'vr' ? 'bg-blue-100' :
                    'bg-green-100'
                  }`}>
                    <span className={`material-symbols-outlined text-2xl ${
                      activity.type === 'quiz' ? 'text-purple-600' :
                      activity.type === 'vr' ? 'text-blue-600' :
                      'text-green-600'
                    }`}>
                      {activity.type === 'quiz' ? 'quiz' :
                       activity.type === 'vr' ? 'vrpano' : 'book'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-800">{activity.title}</div>
                    {activity.score && (
                      <div className="text-sm text-green-600 font-medium mt-1">Score: {activity.score}%</div>
                    )}
                    <div className="text-xs text-gray-500 mt-1">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Disease Library Tab */}
      {activeTab === 'library' && (
        <div className="space-y-6">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <span className="material-symbols-outlined text-4xl">library_books</span>
              <div>
                <h2 className="text-2xl font-bold">Crop Disease Library</h2>
                <p className="text-green-50 text-sm">Comprehensive disease identification guide</p>
              </div>
            </div>
          </div>

          {/* Filter Section */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            <button
              onClick={() => handleCropFilter(null)}
              className={`px-5 py-2 rounded-xl font-medium border-2 whitespace-nowrap transition-colors ${
                selectedCropFilter === null
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-white hover:bg-green-50 text-gray-700 border-gray-200'
              }`}
            >
              All Crops
            </button>
            <button
              onClick={() => handleCropFilter('Tomato')}
              className={`px-5 py-2 rounded-xl font-medium border whitespace-nowrap transition-colors ${
                selectedCropFilter === 'Tomato'
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-white hover:bg-green-50 text-gray-700 border-gray-200'
              }`}
            >
              Tomato
            </button>
            <button
              onClick={() => handleCropFilter('Rice')}
              className={`px-5 py-2 rounded-xl font-medium border whitespace-nowrap transition-colors ${
                selectedCropFilter === 'Rice'
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-white hover:bg-green-50 text-gray-700 border-gray-200'
              }`}
            >
              Rice
            </button>
            <button
              onClick={() => handleCropFilter('Wheat')}
              className={`px-5 py-2 rounded-xl font-medium border whitespace-nowrap transition-colors ${
                selectedCropFilter === 'Wheat'
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-white hover:bg-green-50 text-gray-700 border-gray-200'
              }`}
            >
              Wheat
            </button>
            <button
              onClick={() => handleCropFilter('Potato')}
              className={`px-5 py-2 rounded-xl font-medium border whitespace-nowrap transition-colors ${
                selectedCropFilter === 'Potato'
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-white hover:bg-green-50 text-gray-700 border-gray-200'
              }`}
            >
              Potato
            </button>
            <button
              onClick={() => handleCropFilter('Maize')}
              className={`px-5 py-2 rounded-xl font-medium border whitespace-nowrap transition-colors ${
                selectedCropFilter === 'Maize'
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-white hover:bg-green-50 text-gray-700 border-gray-200'
              }`}
            >
              Maize
            </button>
            <button
              onClick={() => handleCropFilter('Chilli')}
              className={`px-5 py-2 rounded-xl font-medium border whitespace-nowrap transition-colors ${
                selectedCropFilter === 'Chilli'
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-white hover:bg-green-50 text-gray-700 border-gray-200'
              }`}
            >
              Chilli
            </button>
            <button
              onClick={() => handleCropFilter('Cabbage')}
              className={`px-5 py-2 rounded-xl font-medium border whitespace-nowrap transition-colors ${
                selectedCropFilter === 'Cabbage'
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-white hover:bg-green-50 text-gray-700 border-gray-200'
              }`}
            >
              Cabbage
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-500 mt-4">Loading diseases...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {diseases.map((disease) => (
                <div key={disease.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  {/* Disease Image */}
                  <div className="relative h-48 bg-gradient-to-br from-green-100 to-green-200 overflow-hidden">
                    <img
                      src={getPlaceholderImage(disease)}
                      alt={disease.disease_name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold border-2 ${getSeverityColor(disease.severity)}`}>
                      {disease.severity}
                    </div>
                  </div>

                  {/* Disease Info */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="material-symbols-outlined text-green-600 text-sm">eco</span>
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{disease.crop_name}</span>
                    </div>
                    <h3 className="font-bold text-gray-800 text-lg mb-2">{disease.disease_name}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                      <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium">{disease.category}</span>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedDisease(disease);
                        setIsDetailModalOpen(true);
                      }}
                      className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
                    >
                      <span className="material-symbols-outlined text-xl">visibility</span>
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && diseases.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl">
              <span className="material-symbols-outlined text-gray-300 text-6xl mb-4">library_books</span>
              <p className="text-gray-500">No diseases found</p>
            </div>
          )}
        </div>
      )}

      {/* VR Experience Tab */}
      {activeTab === 'vr' && (
        <div className="space-y-6">
          {/* VR Header Banner */}
          <div className="relative bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 rounded-3xl p-8 text-white overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 opacity-10">
              <span className="material-symbols-outlined" style={{ fontSize: '180px' }}>vrpano</span>
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
                  <span className="material-symbols-outlined text-4xl">vrpano</span>
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold">360° Virtual Reality Learning</h2>
                  <p className="text-blue-50 text-sm md:text-base">Immersive agricultural field experiences</p>
                </div>
              </div>
              <p className="text-blue-50 max-w-2xl mb-6">
                Experience real agricultural scenarios through immersive VR videos. Learn how diseases develop, how to identify symptoms in the field, and understand pest attack patterns through realistic simulations.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span className="text-sm font-medium">360° Field Tours</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span className="text-sm font-medium">Disease Progression</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span className="text-sm font-medium">Pest Attack Patterns</span>
                </div>
              </div>
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">Browse by Type</h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              <button className="px-5 py-2 bg-blue-500 text-white rounded-xl font-medium shadow-md whitespace-nowrap">
                All Experiences
              </button>
              <button className="px-5 py-2 bg-white hover:bg-gray-50 text-gray-700 rounded-xl font-medium border border-gray-200 whitespace-nowrap transition-colors">
                Field Visit
              </button>
              <button className="px-5 py-2 bg-white hover:bg-gray-50 text-gray-700 rounded-xl font-medium border border-gray-200 whitespace-nowrap transition-colors">
                Disease Detection
              </button>
              <button className="px-5 py-2 bg-white hover:bg-gray-50 text-gray-700 rounded-xl font-medium border border-gray-200 whitespace-nowrap transition-colors">
                IPM Demo
              </button>
              <button className="px-5 py-2 bg-white hover:bg-gray-50 text-gray-700 rounded-xl font-medium border border-gray-200 whitespace-nowrap transition-colors">
                Pest Management
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-500 mt-4">Loading VR experiences...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {vrExperiences.map((vr) => (
                <div key={vr.id} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  {/* VR Video Thumbnail */}
                  <div
                    className="relative h-56 bg-gradient-to-br from-blue-500 to-purple-600 overflow-hidden cursor-pointer"
                    onClick={() => handlePlayVRExperience(vr)}
                  >
                    {vr.thumbnail_url ? (
                      <img
                        src={vr.thumbnail_url}
                        alt={vr.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.nextElementSibling?.classList.remove('hidden');
                        }}
                      />
                    ) : null}
                    <div className="hidden absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
                      <span className="material-symbols-outlined text-white text-7xl opacity-50">vrpano</span>
                    </div>

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="bg-white/90 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                        <span className="material-symbols-outlined text-blue-600 text-4xl">play_arrow</span>
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {formatDuration(vr.video_duration)}
                    </div>

                    {/* VR Badge */}
                    <div className="absolute top-3 left-3 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">vrpano</span>
                      360° VR
                    </div>
                  </div>

                  {/* VR Info */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getDifficultyColor(vr.difficulty_level)}`}>
                        {vr.difficulty_level}
                      </span>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-700">
                        {vr.experience_type}
                      </span>
                    </div>

                    <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-2">{vr.title}</h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{vr.description}</p>

                    <button
                      onClick={() => handlePlayVRExperience(vr)}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
                    >
                      <span className="material-symbols-outlined text-xl">play_circle</span>
                      Start VR Experience
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && vrExperiences.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl">
              <span className="material-symbols-outlined text-gray-300 text-6xl mb-4">vrpano</span>
              <p className="text-gray-500">No VR experiences available</p>
            </div>
          )}
        </div>
      )}

      {/* Quiz Tab */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          {/* Quiz Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-3xl p-8 text-white overflow-hidden shadow-xl relative">
            <div className="absolute top-0 right-0 opacity-10">
              <span className="material-symbols-outlined" style={{ fontSize: '180px' }}>quiz</span>
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
                  <span className="material-symbols-outlined text-4xl">quiz</span>
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold">Interactive Quizzes</h2>
                  <p className="text-purple-50 text-sm md:text-base">Test your agricultural knowledge</p>
                </div>
              </div>
              <p className="text-purple-50 max-w-2xl mb-6">
                Challenge yourself with interactive quizzes on crop diseases, pest management, and agricultural best practices. Track your progress and improve your knowledge!
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span className="text-sm font-medium">Multiple Topics</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span className="text-sm font-medium">Instant Results</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span className="text-sm font-medium">Track Progress</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quiz Topics Grid */}
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-500 mt-4">Loading quizzes...</p>
            </div>
          ) : quizTopics.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quizTopics.map((topic) => (
                <div key={topic.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  {/* Topic Header */}
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-5 text-white">
                    <div className="flex items-center justify-between mb-3">
                      <span className="material-symbols-outlined text-4xl">quiz</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${getDifficultyColor(topic.difficulty_level)}`}>
                        {topic.difficulty_level}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{topic.topic_name}</h3>
                    <p className="text-xs text-purple-100">{topic.topic_category}</p>
                  </div>

                  {/* Topic Info */}
                  <div className="p-5">
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{topic.description}</p>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-purple-50 rounded-xl p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="material-symbols-outlined text-purple-600 text-sm">quiz</span>
                          <span className="text-xs text-gray-500">Questions</span>
                        </div>
                        <div className="text-lg font-bold text-purple-600">{topic.total_questions}</div>
                      </div>
                      <div className="bg-green-50 rounded-xl p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="material-symbols-outlined text-green-600 text-sm">emoji_events</span>
                          <span className="text-xs text-gray-500">Pass Score</span>
                        </div>
                        <div className="text-lg font-bold text-green-600">{topic.passing_score}%</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                      <span className="material-symbols-outlined text-sm">schedule</span>
                      <span>Time Limit: {topic.time_limit} minutes</span>
                    </div>

                    <button
                      onClick={() => navigate(`/student/quiz/${topic.id}`)}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
                    >
                      <span className="material-symbols-outlined text-xl">play_arrow</span>
                      Start Quiz
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl">
              <span className="material-symbols-outlined text-gray-300 text-6xl mb-4">quiz</span>
              <p className="text-gray-500 mb-2">No quizzes available yet</p>
              <p className="text-sm text-gray-400">New quizzes will be added soon!</p>
            </div>
          )}
        </div>
      )}

      {/* Video Player Modal */}
      {selectedVideo && (
        <VideoPlayerModal
          isOpen={isVideoModalOpen}
          onClose={() => setIsVideoModalOpen(false)}
          videoUrl={selectedVideo.url}
          title={selectedVideo.title}
          description={selectedVideo.description}
        />
      )}

      {/* Disease Detail Modal */}
      {selectedDisease && (
        <DiseaseDetailModal
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          disease={selectedDisease}
        />
      )}
    </div>
  );
};
