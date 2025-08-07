import React, { useState, useEffect } from 'react';
import { Calculator, Ruler, User, ChefHat, Dumbbell, Heart, Moon, Sun, ExternalLink, Activity, Target, Zap } from 'lucide-react';

interface BMIData {
  value: number;
  category: string;
  color: string;
  recommendations: {
    foods: string[];
    exercises: string[];
    lifestyle: string[];
  };
}

function App() {
  const [height, setHeight] = useState(() => {
    const saved = localStorage.getItem('bmi-height');
    return saved ? parseInt(saved) : 175;
  });
  
  const [weight, setWeight] = useState(() => {
    const saved = localStorage.getItem('bmi-weight');
    return saved ? parseInt(saved) : 70;
  });
  
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('bmi-theme');
    return saved ? JSON.parse(saved) : true;
  });

  const [bmiData, setBmiData] = useState<BMIData>({
    value: 0,
    category: '',
    color: '',
    recommendations: { foods: [], exercises: [], lifestyle: [] }
  });

  // Save to localStorage whenever values change
  useEffect(() => {
    localStorage.setItem('bmi-height', height.toString());
  }, [height]);

  useEffect(() => {
    localStorage.setItem('bmi-weight', weight.toString());
  }, [weight]);

  useEffect(() => {
    localStorage.setItem('bmi-theme', JSON.stringify(darkMode));
  }, [darkMode]);

  const getRecommendations = (bmi: number) => {
    const recommendations = {
      foods: [] as string[],
      exercises: [] as string[],
      lifestyle: [] as string[]
    };

    if (bmi < 18.5) {
      recommendations.foods = [
        'Nuts and nut butters',
        'Avocados and olive oil',
        'Whole grain breads',
        'Protein-rich eggs and fish'
      ];
      recommendations.exercises = [
        'Strength training 3x/week',
        'Compound exercises',
        'Progressive overload',
        'Focus on muscle building'
      ];
      recommendations.lifestyle = [
        'Eat frequent meals',
        'Get 8+ hours sleep',
        'Manage stress levels',
        'Stay hydrated'
      ];
    } else if (bmi >= 18.5 && bmi < 25) {
      recommendations.foods = [
        'Lean proteins daily',
        'Colorful vegetables',
        'Whole grains',
        'Healthy fats'
      ];
      recommendations.exercises = [
        'Mix cardio and strength',
        '150 min/week exercise',
        'Flexibility work',
        'Core strengthening'
      ];
      recommendations.lifestyle = [
        'Maintain current habits',
        'Regular check-ups',
        'Stress management',
        'Stay active daily'
      ];
    } else if (bmi >= 25 && bmi < 30) {
      recommendations.foods = [
        'Lean proteins',
        'High-fiber vegetables',
        'Reduce processed foods',
        'Smaller portions'
      ];
      recommendations.exercises = [
        'Cardio 4-5x/week',
        'HIIT training',
        'Walk 10k+ steps',
        'Swimming'
      ];
      recommendations.lifestyle = [
        'Create calorie deficit',
        'Track food intake',
        'Prioritize sleep',
        'Set realistic goals'
      ];
    } else {
      recommendations.foods = [
        'Whole unprocessed foods',
        'Increase vegetables',
        'Lean proteins',
        'Practice portion control'
      ];
      recommendations.exercises = [
        'Low-impact exercises',
        'Water aerobics',
        'Resistance training',
        'Daily walks'
      ];
      recommendations.lifestyle = [
        'Consult professionals',
        'Build support system',
        'Focus on sustainability',
        'Monitor progress'
      ];
    }

    return recommendations;
  };

  useEffect(() => {
    calculateBMI();
  }, [height, weight]);

  const calculateBMI = () => {
    const heightInMeters = height / 100;
    const calculatedBMI = weight / (heightInMeters * heightInMeters);
    const roundedBMI = Math.round(calculatedBMI * 10) / 10;

    let category = '';
    let color = '';

    if (calculatedBMI < 18.5) {
      category = 'Underweight';
      color = 'text-blue-400';
    } else if (calculatedBMI < 25) {
      category = 'Normal Weight';
      color = 'text-emerald-400';
    } else if (calculatedBMI < 30) {
      category = 'Overweight';
      color = 'text-amber-400';
    } else {
      category = 'Obese';
      color = 'text-red-400';
    }

    const recommendations = getRecommendations(calculatedBMI);

    setBmiData({
      value: roundedBMI,
      category,
      color,
      recommendations
    });
  };

  const bmiCategories = [
    { range: 'Under 18.5', category: 'Underweight', color: 'bg-blue-500/10 border-blue-500/20 text-blue-400', icon: Target },
    { range: '18.5 - 24.9', category: 'Normal Weight', color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400', icon: Heart },
    { range: '25.0 - 29.9', category: 'Overweight', color: 'bg-amber-500/10 border-amber-500/20 text-amber-400', icon: Activity },
    { range: '30.0+', category: 'Obese', color: 'bg-red-500/10 border-red-500/20 text-red-400', icon: Zap }
  ];

  return (
    <div className={`min-h-screen transition-all duration-700 ${darkMode ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Subtle Background */}
      <div className={`absolute inset-0 transition-all duration-1000 ${
        darkMode 
          ? 'bg-gradient-to-br from-slate-900 via-purple-900/20 to-blue-900/10' 
          : 'bg-gradient-to-br from-blue-50 via-indigo-50/30 to-purple-50/20'
      }`}></div>
      
      <div className="relative z-10 container mx-auto px-4 py-4 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={`inline-flex items-center justify-center p-2.5 rounded-xl backdrop-blur-sm border transition-all duration-300 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-gray-200/50'}`}>
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h1 className={`text-2xl md:text-3xl font-light tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                BMI Calculator
              </h1>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                Health insights at your fingertips
              </p>
            </div>
          </div>
          
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2.5 rounded-xl backdrop-blur-sm border transition-all duration-300 hover:scale-105 ${darkMode ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-white/80 border-gray-200/50 hover:bg-white'}`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile-First Layout */}
        <div className="space-y-4">
          {/* BMI Result - First on Mobile */}
          <div className={`backdrop-blur-sm rounded-xl border p-6 text-center transition-all duration-300 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-gray-200/50'}`}>
            <h2 className="text-lg font-medium mb-2">Your BMI</h2>
            <div className="text-4xl md:text-5xl font-light mb-2 tracking-tight">{bmiData.value}</div>
            <div className={`text-lg font-medium ${bmiData.color} mb-3`}>
              {bmiData.category}
            </div>
            <div className={`w-full rounded-full h-2 mb-3 ${darkMode ? 'bg-black/30' : 'bg-gray-200'}`}>
              <div
                className="h-2 rounded-full bg-gradient-to-r from-blue-500 via-emerald-500 via-amber-500 to-red-500 relative"
                style={{ width: '100%' }}
              >
                <div
                  className="absolute top-0 w-0.5 h-2 bg-white rounded-full shadow-lg"
                  style={{
                    left: `${Math.min(Math.max(((bmiData.value - 15) / 25) * 100, 0), 100)}%`,
                    transform: 'translateX(-50%)'
                  }}
                />
              </div>
            </div>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
              Based on WHO standards
            </p>
          </div>

          {/* Input Controls - Responsive Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Height Input */}
            <div className={`backdrop-blur-sm rounded-xl border p-4 transition-all duration-300 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-gray-200/50'}`}>
              <div className="flex items-center gap-2 mb-3">
                <Ruler className={`w-4 h-4 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`} />
                <h3 className="text-sm font-medium">Height</h3>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                  Centimeters
                </span>
                <span className="text-lg font-medium">
                  {height} cm
                </span>
              </div>
              <input
                type="range"
                min="100"
                max="250"
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value))}
                className="w-full h-2 bg-black/20 rounded-full appearance-none cursor-pointer slider"
              />
            </div>

            {/* Weight Input */}
            <div className={`backdrop-blur-sm rounded-xl border p-4 transition-all duration-300 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-gray-200/50'}`}>
              <div className="flex items-center gap-2 mb-3">
                <User className={`w-4 h-4 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`} />
                <h3 className="text-sm font-medium">Weight</h3>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                  Kilograms
                </span>
                <span className="text-lg font-medium">
                  {weight} kg
                </span>
              </div>
              <input
                type="range"
                min="30"
                max="200"
                value={weight}
                onChange={(e) => setWeight(parseInt(e.target.value))}
                className="w-full h-2 bg-black/20 rounded-full appearance-none cursor-pointer slider"
              />
            </div>
          </div>

          {/* BMI Categories */}
          <div className={`backdrop-blur-sm rounded-xl border p-4 transition-all duration-300 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-gray-200/50'}`}>
            <h3 className="text-sm font-medium mb-3">BMI Categories</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {bmiCategories.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className={`p-2 rounded-lg border transition-all duration-300 ${item.color}`}
                  >
                    <div className="flex flex-col items-center text-center">
                      <IconComponent className="w-3 h-3 mb-1" />
                      <span className="font-medium text-xs mb-1">{item.category}</span>
                      <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>{item.range}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommendations - Responsive Grid */}
          <div className="grid md:grid-cols-3 gap-4">
            {/* Food Recommendations */}
            <div className={`backdrop-blur-sm rounded-xl border p-4 transition-all duration-300 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-gray-200/50'}`}>
              <div className="flex items-center gap-2 mb-3">
                <ChefHat className={`w-4 h-4 ${darkMode ? 'text-emerald-400' : 'text-emerald-500'}`} />
                <h3 className="text-sm font-medium">Nutrition</h3>
              </div>
              <div className="space-y-2">
                {bmiData.recommendations.foods.map((food, index) => (
                  <div key={index} className={`p-2 rounded-lg transition-all duration-300 ${darkMode ? 'bg-black/20' : 'bg-gray-50'}`}>
                    <p className={`text-xs ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{food}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Exercise Recommendations */}
            <div className={`backdrop-blur-sm rounded-xl border p-4 transition-all duration-300 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-gray-200/50'}`}>
              <div className="flex items-center gap-2 mb-3">
                <Dumbbell className={`w-4 h-4 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
                <h3 className="text-sm font-medium">Exercise</h3>
              </div>
              <div className="space-y-2">
                {bmiData.recommendations.exercises.map((exercise, index) => (
                  <div key={index} className={`p-2 rounded-lg transition-all duration-300 ${darkMode ? 'bg-black/20' : 'bg-gray-50'}`}>
                    <p className={`text-xs ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{exercise}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Lifestyle Recommendations */}
            <div className={`backdrop-blur-sm rounded-xl border p-4 transition-all duration-300 ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-gray-200/50'}`}>
              <div className="flex items-center gap-2 mb-3">
                <Heart className={`w-4 h-4 ${darkMode ? 'text-red-400' : 'text-red-500'}`} />
                <h3 className="text-sm font-medium">Lifestyle</h3>
              </div>
              <div className="space-y-2">
                {bmiData.recommendations.lifestyle.map((tip, index) => (
                  <div key={index} className={`p-2 rounded-lg transition-all duration-300 ${darkMode ? 'bg-black/20' : 'bg-gray-50'}`}>
                    <p className={`text-xs ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Credits Footer */}
        <div className="mt-6 pt-4 border-t border-white/10">
          <div className="text-center">
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
              Site made by{' '}
              <a
                href="https://portfolioxayush.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className={`font-medium transition-all duration-300 inline-flex items-center gap-1 ${
                  darkMode 
                    ? 'text-blue-400 hover:text-blue-300' 
                    : 'text-blue-600 hover:text-blue-700'
                }`}
              >
                AYUSH
                <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ffffff, #f1f5f9);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          border: 2px solid rgba(255, 255, 255, 0.3);
          transition: all 0.3s ease;
        }

        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
        }

        .slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ffffff, #f1f5f9);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          border: 2px solid rgba(255, 255, 255, 0.3);
          transition: all 0.3s ease;
        }

        .slider::-webkit-slider-track {
          background: linear-gradient(90deg, #3b82f6, #10b981, #f59e0b, #ef4444);
          height: 8px;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}

export default App;