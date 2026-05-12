import { 
  Zap, Shield, BarChart3, Globe, Lock, Clock, 
  Users, Layers, ArrowUpRight 
} from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized performance with sub-second load times and real-time updates for seamless user experience.',
    color: 'from-yellow-400 to-orange-500',
    bgColor: 'bg-yellow-50',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption with SOC 2 compliance, SSO integration, and advanced threat protection.',
    color: 'from-green-400 to-emerald-500',
    bgColor: 'bg-green-50',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Deep insights with customizable dashboards, predictive analytics, and automated reporting.',
    color: 'from-blue-400 to-cyan-500',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Globe,
    title: 'Global CDN',
    description: 'Content delivered from 200+ edge locations worldwide for minimal latency everywhere.',
    color: 'from-purple-400 to-violet-500',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Lock,
    title: 'Data Privacy',
    description: 'GDPR compliant with end-to-end encryption, data residency options, and privacy controls.',
    color: 'from-pink-400 to-rose-500',
    bgColor: 'bg-pink-50',
  },
  {
    icon: Clock,
    title: '24/7 Uptime',
    description: '99.99% SLA guarantee with automated failover, redundant infrastructure, and monitoring.',
    color: 'from-indigo-400 to-blue-500',
    bgColor: 'bg-indigo-50',
  },
]

const Features = () => {
  return (
    <section id="features" className="section bg-gray-50/50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge badge-primary mb-4">Features</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Everything You Need to{' '}
            <span className="gradient-text">Scale</span>
          </h2>
          <p className="text-lg text-gray-600 text-balance">
            Powerful features designed to help you build, launch, and grow your business 
            with confidence and ease.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="card group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-7 h-7 bg-gradient-to-br ${feature.color} text-white rounded-lg p-1`} />
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-primary-600 transition-colors">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed mb-4">
                {feature.description}
              </p>

              <div className="flex items-center text-primary-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more
                <ArrowUpRight className="w-4 h-4 ml-1 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-4">And much more...</p>
          <button className="btn btn-outline">
            View All Features
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Features
