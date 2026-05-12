import { Check, X } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for individuals and small projects',
    price: 0,
    period: 'forever',
    features: [
      { text: 'Up to 3 projects', included: true },
      { text: 'Basic analytics', included: true },
      { text: 'Community support', included: true },
      { text: '1GB storage', included: true },
      { text: 'Custom domains', included: false },
      { text: 'Priority support', included: false },
      { text: 'Advanced security', included: false },
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Professional',
    description: 'Best for growing teams and businesses',
    price: 29,
    period: 'month',
    features: [
      { text: 'Unlimited projects', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'Priority support', included: true },
      { text: '50GB storage', included: true },
      { text: 'Custom domains', included: true },
      { text: 'Team collaboration', included: true },
      { text: 'Advanced security', included: false },
    ],
    cta: 'Start Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'For large organizations with custom needs',
    price: 99,
    period: 'month',
    features: [
      { text: 'Everything in Pro', included: true },
      { text: 'Unlimited storage', included: true },
      { text: '24/7 phone support', included: true },
      { text: 'Custom integrations', included: true },
      { text: 'SLA guarantee', included: true },
      { text: 'Dedicated manager', included: true },
      { text: 'Advanced security', included: true },
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

const Pricing = () => {
  return (
    <section id="pricing" className="section">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge badge-primary mb-4">Pricing</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Simple, Transparent{' '}
            <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-lg text-gray-600 text-balance">
            Choose the plan that fits your needs. All plans include a 14-day free trial 
            with no credit card required.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:scale-105 ${
                plan.popular
                  ? 'gradient-bg text-white shadow-xl shadow-primary-500/25 scale-105'
                  : 'bg-white border border-gray-200 hover:border-primary-300 hover:shadow-xl'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="badge bg-white text-primary-700 shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className={`text-xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.popular ? 'text-white/80' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center gap-1">
                  <span className={`text-5xl font-bold ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                    ${plan.price}
                  </span>
                  <span className={`text-sm ${plan.popular ? 'text-white/70' : 'text-gray-500'}`}>
                    /{plan.period}
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-3">
                    {feature.included ? (
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        plan.popular ? 'bg-white/20' : 'bg-green-100'
                      }`}>
                        <Check className={`w-3 h-3 ${plan.popular ? 'text-white' : 'text-green-600'}`} />
                      </div>
                    ) : (
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        plan.popular ? 'bg-white/10' : 'bg-gray-100'
                      }`}>
                        <X className={`w-3 h-3 ${plan.popular ? 'text-white/40' : 'text-gray-400'}`} />
                      </div>
                    )}
                    <span className={`text-sm ${
                      feature.included
                        ? plan.popular ? 'text-white' : 'text-gray-700'
                        : plan.popular ? 'text-white/40' : 'text-gray-400'
                    }`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button className={`w-full btn justify-center ${
                plan.popular
                  ? 'bg-white text-primary-700 hover:bg-gray-100'
                  : 'btn-primary'
              }`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
