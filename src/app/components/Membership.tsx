import { Check, Crown, Zap, Target } from 'lucide-react';

const plans = [
  {
    id: 1,
    name: 'Monthly',
    icon: Zap,
    price: '1,999',
    duration: '/month',
    popular: false,
    features: [
      'Access to all equipment',
      'Locker facility',
      'Group classes',
      'Basic diet consultation',
      'Workout tracking app',
      'Free gym orientation'
    ],
    cta: 'Get Started'
  },
  {
    id: 2,
    name: 'Quarterly',
    icon: Target,
    price: '4,999',
    duration: '/3 months',
    popular: true,
    savings: 'Save ₹999',
    features: [
      'Everything in Monthly',
      '1 Personal Training session/week',
      'Custom workout plan',
      'Nutrition guidance',
      'Body composition analysis',
      'Priority class booking',
      'Free Champion Gym t-shirt'
    ],
    cta: 'Most Popular'
  },
  {
    id: 3,
    name: 'Yearly',
    icon: Crown,
    price: '14,999',
    duration: '/12 months',
    popular: false,
    savings: 'Save ₹8,999',
    features: [
      'Everything in Quarterly',
      '2 Personal Training sessions/week',
      'Advanced nutrition planning',
      'Monthly body assessments',
      'Supplement guidance',
      'Guest passes (2/month)',
      'Premium locker access',
      'Free merchandise kit'
    ],
    cta: 'Best Value'
  },
  {
    id: 4,
    name: 'Personal Training',
    icon: Crown,
    price: '999',
    duration: '/session',
    popular: false,
    features: [
      '1-on-1 expert coaching',
      'Customized workout plan',
      'Form correction',
      'Goal-specific training',
      'Flexible scheduling',
      'Progress tracking',
      'Nutritional guidance'
    ],
    cta: 'Book Session',
    note: 'Packages available: 10 sessions @ ₹8,999'
  }
];

export function Membership() {
  return (
    <section className="py-20 bg-[var(--gym-darker)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[var(--gym-red)] uppercase tracking-wider text-sm">Pricing Plans</span>
          <h2 className="text-4xl md:text-5xl text-white mt-2 mb-4">
            INVEST IN YOUR <span className="text-[var(--gym-red)]">TRANSFORMATION</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Choose the perfect membership plan that fits your fitness journey and budget. All plans include world-class facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => {
            const IconComponent = plan.icon;
            return (
              <div
                key={plan.id}
                className={`relative bg-gradient-to-b from-[var(--gym-dark)] to-black border rounded-lg overflow-hidden transition-all duration-300 ${
                  plan.popular
                    ? 'border-[var(--gym-red)] shadow-lg shadow-[var(--gym-red)]/20 scale-105'
                    : 'border-white/10 hover:border-[var(--gym-red)]/50'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-[var(--gym-red)] text-white text-center py-2 text-sm uppercase tracking-wide">
                    Most Popular
                  </div>
                )}

                <div className={`p-6 ${plan.popular ? 'pt-12' : ''}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-lg ${plan.popular ? 'bg-[var(--gym-red)]' : 'bg-white/5'}`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl text-white">{plan.name}</h3>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-gray-400 text-lg">₹</span>
                      <span className="text-5xl text-white">{plan.price}</span>
                      <span className="text-gray-400">{plan.duration}</span>
                    </div>
                    {plan.savings && (
                      <div className="mt-2 inline-block bg-green-500/20 border border-green-500/30 text-green-400 px-3 py-1 rounded-full text-xs">
                        {plan.savings}
                      </div>
                    )}
                  </div>

                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-300 text-sm">
                        <Check className="w-5 h-5 text-[var(--gym-red)] flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.note && (
                    <p className="text-xs text-[var(--gym-light-gray)] mb-4 p-3 bg-white/5 rounded border border-white/10">
                      {plan.note}
                    </p>
                  )}

                  <button
                    className={`w-full py-3 rounded-lg transition-all ${
                      plan.popular
                        ? 'bg-[var(--gym-red)] hover:bg-red-700 text-white'
                        : 'bg-white/5 hover:bg-[var(--gym-red)] text-white border border-white/10 hover:border-[var(--gym-red)]'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-lg text-center">
            <div className="bg-[var(--gym-red)]/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-6 h-6 text-[var(--gym-red)]" />
            </div>
            <h4 className="text-white mb-2">No Hidden Fees</h4>
            <p className="text-gray-400 text-sm">Transparent pricing with no surprise charges. What you see is what you pay.</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-lg text-center">
            <div className="bg-[var(--gym-red)]/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-[var(--gym-red)]" />
            </div>
            <h4 className="text-white mb-2">Flexible Plans</h4>
            <p className="text-gray-400 text-sm">Choose monthly, quarterly, or yearly plans based on your commitment level.</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-lg text-center">
            <div className="bg-[var(--gym-red)]/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Crown className="w-6 h-6 text-[var(--gym-red)]" />
            </div>
            <h4 className="text-white mb-2">Premium Facilities</h4>
            <p className="text-gray-400 text-sm">All memberships include access to our world-class equipment and amenities.</p>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-[var(--gym-red)]/10 to-transparent border border-[var(--gym-red)]/30 rounded-lg p-8 text-center">
          <h3 className="text-2xl md:text-3xl text-white mb-3">Special Offers Available!</h3>
          <p className="text-gray-300 mb-4">
            Students get 20% off | Corporate packages available | Family memberships at special rates
          </p>
          <button className="bg-[var(--gym-red)] hover:bg-red-700 text-white px-8 py-3 rounded-lg transition-all">
            Contact for Special Offers
          </button>
        </div>
      </div>
    </section>
  );
}
