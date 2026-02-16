import React, { useState, useEffect } from 'react';
import { Heart, X, Settings, User, MessageCircle, Menu, ChevronLeft, Globe } from 'lucide-react';

// Sample profiles data for Bangladesh
const profilesData = [
  {
    id: 1,
    name: "Ayesha Rahman",
    age: 24,
    city: "Dhaka",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop",
    bio: "Love exploring new cafes in Gulshan. Foodie & travel enthusiast 🌍",
    interests: ["Travel", "Photography", "Food"]
  },
  {
    id: 2,
    name: "Rafiq Ahmed",
    age: 27,
    city: "Chittagong",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    bio: "Software engineer who loves cricket and mountains 🏔️",
    interests: ["Cricket", "Hiking", "Technology"]
  },
  {
    id: 3,
    name: "Nadia Islam",
    age: 23,
    city: "Sylhet",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop",
    bio: "Tea lover from the tea capital. Artist & book reader 📚",
    interests: ["Art", "Reading", "Music"]
  },
  {
    id: 4,
    name: "Karim Hossain",
    age: 29,
    city: "Dhaka",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop",
    bio: "Entrepreneur | Fitness enthusiast | Love biryani 🍛",
    interests: ["Business", "Fitness", "Cooking"]
  },
  {
    id: 5,
    name: "Sabrina Khan",
    age: 25,
    city: "Rajshahi",
    photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=600&fit=crop",
    bio: "Medical student passionate about helping others 💉",
    interests: ["Healthcare", "Volunteering", "Yoga"]
  },
  {
    id: 6,
    name: "Imran Sheikh",
    age: 26,
    city: "Khulna",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop",
    bio: "Marketing professional. Weekend soccer player ⚽",
    interests: ["Soccer", "Marketing", "Gaming"]
  },
  {
    id: 7,
    name: "Tania Begum",
    age: 22,
    city: "Dhaka",
    photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=600&fit=crop",
    bio: "Fashion designer with a passion for traditional wear 👗",
    interests: ["Fashion", "Design", "Shopping"]
  },
  {
    id: 8,
    name: "Zahir Mahmud",
    age: 30,
    city: "Chittagong",
    photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=600&fit=crop",
    bio: "Photographer capturing Bangladesh's beauty 📸",
    interests: ["Photography", "Travel", "Nature"]
  }
];

function App() {
  const [profiles, setProfiles] = useState(profilesData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matches, setMatches] = useState([]);
  const [showMatch, setShowMatch] = useState(false);
  const [matchedProfile, setMatchedProfile] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showMatches, setShowMatches] = useState(false);
  const [language, setLanguage] = useState('en'); // 'en' or 'bn'
  const [swipeDirection, setSwipeDirection] = useState(null);

  const translations = {
    en: {
      title: "Desh Date",
      subtitle: "Find Your Match in Bangladesh",
      noMore: "No more profiles",
      refresh: "Check back later for new matches!",
      itsMatch: "It's a Match!",
      matchMsg: "You and {name} liked each other",
      keepSwiping: "Keep Swiping",
      sendMessage: "Send Message",
      settings: "Settings",
      matches: "Matches",
      ageRange: "Age Range",
      distance: "Distance (km)",
      showMe: "Show Me",
      everyone: "Everyone",
      men: "Men",
      women: "Women",
      interests: "Interests",
      close: "Close"
    },
    bn: {
      title: "দেশ ডেট",
      subtitle: "বাংলাদেশে আপনার সঙ্গী খুঁজুন",
      noMore: "আর কোনো প্রোফাইল নেই",
      refresh: "নতুন ম্যাচের জন্য পরে আবার চেক করুন!",
      itsMatch: "এটি একটি ম্যাচ!",
      matchMsg: "আপনি এবং {name} একে অপরকে পছন্দ করেছেন",
      keepSwiping: "সোয়াইপ চালিয়ে যান",
      sendMessage: "মেসেজ পাঠান",
      settings: "সেটিংস",
      matches: "ম্যাচ",
      ageRange: "বয়সের পরিসীমা",
      distance: "দূরত্ব (কিমি)",
      showMe: "আমাকে দেখান",
      everyone: "সবাই",
      men: "পুরুষ",
      women: "মহিলা",
      interests: "আগ্রহ",
      close: "বন্ধ করুন"
    }
  };

  const t = translations[language];

  const handleSwipe = (direction) => {
    if (currentIndex >= profiles.length) return;

    setSwipeDirection(direction);
    
    setTimeout(() => {
      if (direction === 'right') {
        // Simulate match (30% chance)
        if (Math.random() > 0.7) {
          const profile = profiles[currentIndex];
          setMatches([...matches, profile]);
          setMatchedProfile(profile);
          setShowMatch(true);
        }
      }
      setCurrentIndex(currentIndex + 1);
      setSwipeDirection(null);
    }, 300);
  };

  const currentProfile = profiles[currentIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-pink-600 fill-pink-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-800">{t.title}</h1>
              <p className="text-xs text-gray-500">{t.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <Globe className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={() => setShowMatches(true)}
              className="relative p-2 hover:bg-gray-100 rounded-full transition"
            >
              <MessageCircle className="w-6 h-6 text-gray-600" />
              {matches.length > 0 && (
                <span className="absolute top-0 right-0 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {matches.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <Settings className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-6">
        {currentProfile ? (
          <div className="relative">
            {/* Profile Card */}
            <div
              className={`bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${
                swipeDirection === 'right' ? 'transform translate-x-full opacity-0' :
                swipeDirection === 'left' ? 'transform -translate-x-full opacity-0' : ''
              }`}
            >
              <div className="relative h-96">
                <img
                  src={currentProfile.photo}
                  alt={currentProfile.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h2 className="text-3xl font-bold">
                    {currentProfile.name}, {currentProfile.age}
                  </h2>
                  <p className="text-lg mt-1 flex items-center gap-1">
                    📍 {currentProfile.city}
                  </p>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-700 mb-4">{currentProfile.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {currentProfile.interests.map((interest, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center gap-6 mt-6">
              <button
                onClick={() => handleSwipe('left')}
                className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
              >
                <X className="w-8 h-8 text-red-500" />
              </button>
              <button
                onClick={() => handleSwipe('right')}
                className="w-20 h-20 bg-pink-600 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
              >
                <Heart className="w-10 h-10 text-white fill-white" />
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-700 mb-2">{t.noMore}</h3>
            <p className="text-gray-500">{t.refresh}</p>
          </div>
        )}
      </main>

      {/* Match Modal */}
      {showMatch && matchedProfile && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center animate-bounce-in">
            <div className="text-6xl mb-4">💕</div>
            <h2 className="text-3xl font-bold text-pink-600 mb-2">{t.itsMatch}</h2>
            <p className="text-gray-600 mb-6">
              {t.matchMsg.replace('{name}', matchedProfile.name)}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowMatch(false)}
                className="flex-1 py-3 border-2 border-pink-600 text-pink-600 rounded-full font-semibold hover:bg-pink-50 transition"
              >
                {t.keepSwiping}
              </button>
              <button
                onClick={() => {
                  setShowMatch(false);
                  setShowMatches(true);
                }}
                className="flex-1 py-3 bg-pink-600 text-white rounded-full font-semibold hover:bg-pink-700 transition"
              >
                {t.sendMessage}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Matches Panel */}
      {showMatches && (
        <div className="fixed inset-0 bg-white z-50">
          <div className="max-w-md mx-auto h-full flex flex-col">
            <div className="bg-pink-600 text-white p-4 flex items-center gap-3">
              <button onClick={() => setShowMatches(false)}>
                <ChevronLeft className="w-6 h-6" />
              </button>
              <h2 className="text-xl font-bold">{t.matches} ({matches.length})</h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {matches.length === 0 ? (
                <div className="text-center py-20">
                  <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No matches yet. Keep swiping!</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {matches.map((match) => (
                    <div key={match.id} className="bg-white rounded-xl shadow overflow-hidden">
                      <img src={match.photo} alt={match.name} className="w-full h-40 object-cover" />
                      <div className="p-3">
                        <p className="font-semibold text-gray-800">{match.name}</p>
                        <p className="text-sm text-gray-500">{match.city}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Settings Panel */}
      {showSettings && (
        <div className="fixed inset-0 bg-white z-50">
          <div className="max-w-md mx-auto h-full flex flex-col">
            <div className="bg-pink-600 text-white p-4 flex items-center gap-3">
              <button onClick={() => setShowSettings(false)}>
                <ChevronLeft className="w-6 h-6" />
              </button>
              <h2 className="text-xl font-bold">{t.settings}</h2>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t.ageRange}: 18-35
                  </label>
                  <input type="range" min="18" max="50" className="w-full" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t.distance}: 50km
                  </label>
                  <input type="range" min="5" max="100" className="w-full" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    {t.showMe}
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="gender" defaultChecked />
                      <span>{t.everyone}</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="gender" />
                      <span>{t.women}</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="gender" />
                      <span>{t.men}</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
