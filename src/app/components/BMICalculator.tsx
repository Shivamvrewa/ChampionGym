import { Calculator, TrendingDown, TrendingUp, Activity } from 'lucide-react';
import { useState } from 'react';

export function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState('');

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();

    const weightKg = parseFloat(weight);
    const heightCm = parseFloat(height);

    if (weightKg > 0 && heightCm > 0) {
      const heightM = heightCm / 100;
      const bmiValue = weightKg / (heightM * heightM);
      setBmi(parseFloat(bmiValue.toFixed(1)));

      if (bmiValue < 18.5) {
        setCategory('Underweight');
      } else if (bmiValue < 25) {
        setCategory('Normal Weight');
      } else if (bmiValue < 30) {
        setCategory('Overweight');
      } else {
        setCategory('Obese');
      }
    }
  };

  const getBMIColor = () => {
    if (!bmi) return 'text-gray-400';
    if (bmi < 18.5) return 'text-blue-400';
    if (bmi < 25) return 'text-green-400';
    if (bmi < 30) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getBMIIcon = () => {
    if (!bmi) return Activity;
    if (bmi < 18.5) return TrendingDown;
    if (bmi < 25) return Activity;
    return TrendingUp;
  };

  const IconComponent = getBMIIcon();

  return (
    <section className="py-20 bg-[var(--gym-darker)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[var(--gym-red)] uppercase tracking-wider text-sm">Health Tools</span>
          <h2 className="text-4xl md:text-5xl text-white mt-2 mb-4">
            BMI <span className="text-[var(--gym-red)]">CALCULATOR</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Calculate your Body Mass Index to understand your health status and set the right fitness goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="bg-gradient-to-b from-[var(--gym-dark)] to-black border border-white/10 rounded-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-[var(--gym-red)]/20 p-3 rounded-lg">
                <Calculator className="w-6 h-6 text-[var(--gym-red)]" />
              </div>
              <h3 className="text-2xl text-white">Calculate Your BMI</h3>
            </div>

            <form onSubmit={calculateBMI} className="space-y-6">
              <div>
                <label htmlFor="weight" className="block text-white mb-2">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  id="weight"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--gym-red)] transition-colors"
                  placeholder="Enter your weight in kg"
                  step="0.1"
                  required
                />
              </div>

              <div>
                <label htmlFor="height" className="block text-white mb-2">
                  Height (cm)
                </label>
                <input
                  type="number"
                  id="height"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--gym-red)] transition-colors"
                  placeholder="Enter your height in cm"
                  step="0.1"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[var(--gym-red)] hover:bg-red-700 text-white px-8 py-4 rounded-lg transition-all flex items-center justify-center gap-2"
              >
                <Calculator className="w-5 h-5" />
                <span>Calculate BMI</span>
              </button>
            </form>

            {bmi !== null && (
              <div className="mt-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6">
                <div className="text-center mb-4">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <IconComponent className={`w-8 h-8 ${getBMIColor()}`} />
                    <div className={`text-6xl ${getBMIColor()}`}>{bmi}</div>
                  </div>
                  <div className={`text-2xl ${getBMIColor()} mb-1`}>{category}</div>
                  <p className="text-gray-400 text-sm">Your Body Mass Index</p>
                </div>

                <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 via-green-500 via-yellow-500 to-red-500 rounded-full"
                    style={{ width: `${Math.min((bmi / 40) * 100, 100)}%` }}
                  ></div>
                </div>

                <div className="grid grid-cols-4 gap-2 mt-4 text-xs">
                  <div className="text-center">
                    <div className="text-blue-400 mb-1">&lt; 18.5</div>
                    <div className="text-gray-500">Under</div>
                  </div>
                  <div className="text-center">
                    <div className="text-green-400 mb-1">18.5-24.9</div>
                    <div className="text-gray-500">Normal</div>
                  </div>
                  <div className="text-center">
                    <div className="text-yellow-400 mb-1">25-29.9</div>
                    <div className="text-gray-500">Over</div>
                  </div>
                  <div className="text-center">
                    <div className="text-red-400 mb-1">&gt; 30</div>
                    <div className="text-gray-500">Obese</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-8 mb-6">
              <h3 className="text-2xl text-white mb-6">Understanding BMI</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="text-white mb-1">Underweight (BMI &lt; 18.5)</h4>
                  <p className="text-gray-400 text-sm">
                    You may need to gain weight. Consider strength training and increasing caloric intake with nutritious foods.
                  </p>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="text-white mb-1">Normal Weight (BMI 18.5-24.9)</h4>
                  <p className="text-gray-400 text-sm">
                    You're in a healthy weight range. Maintain your fitness with regular exercise and balanced nutrition.
                  </p>
                </div>

                <div className="border-l-4 border-yellow-500 pl-4">
                  <h4 className="text-white mb-1">Overweight (BMI 25-29.9)</h4>
                  <p className="text-gray-400 text-sm">
                    You may benefit from weight loss. Focus on cardio exercises and a calorie-controlled diet.
                  </p>
                </div>

                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="text-white mb-1">Obese (BMI ≥ 30)</h4>
                  <p className="text-gray-400 text-sm">
                    Consult with our trainers for a personalized weight loss program combining exercise and nutrition.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-[var(--gym-red)]/10 to-transparent border border-[var(--gym-red)]/30 rounded-lg p-6">
              <h4 className="text-white text-lg mb-3">Need Expert Guidance?</h4>
              <p className="text-gray-300 text-sm mb-4">
                Our certified trainers can create a personalized fitness and nutrition plan based on your BMI and goals.
              </p>
              <button className="w-full bg-[var(--gym-red)] hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-all">
                Book Free Consultation
              </button>
            </div>

            <div className="mt-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6">
              <h4 className="text-white mb-3">Additional Services</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--gym-red)] mt-1">•</span>
                  <span>Body Composition Analysis</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--gym-red)] mt-1">•</span>
                  <span>Custom Diet Plans</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--gym-red)] mt-1">•</span>
                  <span>Progress Tracking & Monitoring</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--gym-red)] mt-1">•</span>
                  <span>Supplement Recommendations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
