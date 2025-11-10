import React, { useState, useEffect } from 'react';

const FuelEfficiencyCalculator = () => {
  const [formData, setFormData] = useState({
    fuelType: 'petrol',
    fuelPrice: '',
    distance: '',
    fuelCost: ''
  });
  
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});
  const [isMobile, setIsMobile] = useState(false);

  const fuelTypes = [
    { value: 'petrol', label: 'Petrol', color: 'bg-orange-100 border-orange-300', icon: '⛽' },
    { value: 'diesel', label: 'Diesel', color: 'bg-gray-100 border-gray-300', icon: '🛢️' },
    { value: 'cng', label: 'CNG', color: 'bg-blue-100 border-blue-300', icon: '🔥' },
    { value: 'electric', label: 'Electric', color: 'bg-green-100 border-green-300', icon: '⚡' }
  ];

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fuelPrice || formData.fuelPrice <= 0) {
      newErrors.fuelPrice = 'Please enter a valid fuel price';
    }
    
    if (!formData.distance || formData.distance <= 0) {
      newErrors.distance = 'Please enter a valid distance';
    }
    
    if (!formData.fuelCost || formData.fuelCost <= 0) {
      newErrors.fuelCost = 'Please enter fuel cost';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateEfficiency = () => {
    if (!validateForm()) return;

    const distance = parseFloat(formData.distance);
    const fuelCost = parseFloat(formData.fuelCost);
    const fuelPrice = parseFloat(formData.fuelPrice);

    const fuelConsumed = fuelCost / fuelPrice;
    const average = distance / fuelConsumed;
    const costPerKm = fuelCost / distance;
    const totalCost = fuelCost;

    setResult({
      average: average.toFixed(2),
      costPerKm: costPerKm.toFixed(2),
      totalCost: totalCost.toFixed(2),
      fuelConsumed: fuelConsumed.toFixed(2)
    });

    // Scroll to results
    setTimeout(() => {
      const resultsElement = document.getElementById('results-section');
      if (resultsElement) {
        resultsElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 100);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const resetForm = () => {
    setFormData({
      fuelType: 'petrol',
      fuelPrice: '',
      distance: '',
      fuelCost: ''
    });
    setResult(null);
    setErrors({});
  };

  const getFuelUnit = () => {
    return formData.fuelType === 'electric' ? 'kWh' : 'liter';
  };

  const fillExample = () => {
    setFormData({
      fuelType: 'petrol',
      fuelPrice: '102',
      distance: '200',
      fuelCost: '550'
    });
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Main Container */}
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-2xl text-white">🚗</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Fuel Efficiency Calculator</h1>
          <p className="text-gray-600">Calculate your vehicle's mileage and cost per km</p>
        </div>

        {/* Calculator Card */}
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden mb-6">
          {/* Fuel Type Selection */}
          <div className="p-6 border-b border-gray-100">
            <label className="block text-lg font-semibold text-gray-800 mb-4">
              Fuel Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              {fuelTypes.map((fuel) => (
                <button
                  key={fuel.value}
                  onClick={() => handleInputChange('fuelType', fuel.value)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                    formData.fuelType === fuel.value 
                      ? `${fuel.color} border-${fuel.color.split('-')[1]}-500 shadow-md scale-105` 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <span className="text-2xl mb-2">{fuel.icon}</span>
                    <span className="font-medium text-gray-800">{fuel.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <div className="p-6 space-y-6">
            {/* Fuel Price */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Fuel Price (₹ per {getFuelUnit()})
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={formData.fuelPrice}
                  onChange={(e) => handleInputChange('fuelPrice', e.target.value)}
                  className={`w-full p-4 pl-12 border-2 rounded-xl text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                    errors.fuelPrice ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="102.00"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <span className="text-2xl text-gray-500">₹</span>
                </div>
              </div>
              {errors.fuelPrice && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <span className="mr-2">⚠️</span> {errors.fuelPrice}
                </p>
              )}
            </div>

            {/* Distance */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Distance Driven (KM)
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.1"
                  value={formData.distance}
                  onChange={(e) => handleInputChange('distance', e.target.value)}
                  className={`w-full p-4 pl-12 border-2 rounded-xl text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                    errors.distance ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="200.0"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <span className="text-2xl text-gray-500">📏</span>
                </div>
              </div>
              {errors.distance && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <span className="mr-2">⚠️</span> {errors.distance}
                </p>
              )}
            </div>

            {/* Fuel Cost */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Fuel Cost (₹)
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={formData.fuelCost}
                  onChange={(e) => handleInputChange('fuelCost', e.target.value)}
                  className={`w-full p-4 pl-12 border-2 rounded-xl text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                    errors.fuelCost ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="550.00"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <span className="text-2xl text-gray-500">💰</span>
                </div>
              </div>
              {errors.fuelCost && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <span className="mr-2">⚠️</span> {errors.fuelCost}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <button
                onClick={calculateEfficiency}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 px-6 rounded-xl font-bold text-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-200 transform hover:scale-105 shadow-lg active:scale-95"
              >
                🚀 Calculate Efficiency
              </button>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={fillExample}
                  className="py-3 border-2 border-green-400 text-green-600 rounded-xl font-semibold hover:bg-green-50 transition-all duration-200 active:scale-95 flex items-center justify-center"
                >
                  <span className="mr-2">📝</span> Example
                </button>
                <button
                  onClick={resetForm}
                  className="py-3 border-2 border-gray-300 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200 active:scale-95 flex items-center justify-center"
                >
                  <span className="mr-2">🔄</span> Reset
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <div id="results-section" className="max-w-md mx-auto animate-fade-in">
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl shadow-lg p-6 border border-green-200">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center">
                <span className="mr-3">📊</span> Calculation Results
              </h3>
              
              <div className="space-y-4">
                {/* Main Average */}
                <div className="bg-white rounded-xl p-5 shadow-md border border-green-200">
                  <div className="text-center">
                    <div className="text-4xl font-extrabold text-green-600 mb-2">
                      {result.average}
                    </div>
                    <div className="text-lg font-semibold text-gray-700">
                      KM per {getFuelUnit()}
                    </div>
                    <div className="text-sm text-gray-500 mt-2 flex items-center justify-center">
                      <span className="mr-2">🎯</span> Your Vehicle Average
                    </div>
                  </div>
                </div>

                {/* Secondary Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-blue-200">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-1">
                        ₹{result.costPerKm}
                      </div>
                      <div className="text-sm font-medium text-gray-600">Cost per KM</div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-purple-200">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">
                        ₹{result.totalCost}
                      </div>
                      <div className="text-sm font-medium text-gray-600">Total Cost</div>
                    </div>
                  </div>
                </div>

                {/* Fuel Consumed */}
                <div className="bg-white rounded-lg p-3 shadow-sm border border-orange-200">
                  <div className="text-center">
                    <div className="text-sm text-gray-600">
                      Fuel consumed: <span className="font-bold text-orange-600">{result.fuelConsumed} {getFuelUnit()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tip Section */}
            <div className="mt-6 bg-yellow-50 rounded-xl p-4 border border-yellow-200">
              <div className="flex items-start">
                <span className="text-2xl mr-3">💡</span>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Pro Tip</h4>
                  <p className="text-sm text-gray-600">
                    Regular vehicle maintenance and proper tire pressure can improve your fuel efficiency by up to 10%.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* How to Use Section */}
        {!result && (
          <div className="max-w-md mx-auto mt-8 bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="mr-2">ℹ️</span> How to Use
            </h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start">
                <span className="text-blue-500 mr-2">1.</span>
                <p>Select your vehicle's fuel type</p>
              </div>
              <div className="flex items-start">
                <span className="text-blue-500 mr-2">2.</span>
                <p>Enter current fuel price per liter/kWh</p>
              </div>
              <div className="flex items-start">
                <span className="text-blue-500 mr-2">3.</span>
                <p>Enter distance you've driven</p>
              </div>
              <div className="flex items-start">
                <span className="text-blue-500 mr-2">4.</span>
                <p>Enter total fuel cost for that distance</p>
              </div>
              <div className="flex items-start">
                <span className="text-blue-500 mr-2">5.</span>
                <p>Click calculate to see your results!</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-gray-200 py-6 mt-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600 text-sm">
            Made with ❤️ for better fuel management
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default FuelEfficiencyCalculator;