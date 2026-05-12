import { TrendingUp, Users, Globe, Award } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: '50,000+',
    label: 'Active Users',
    description: 'Trusted by teams worldwide',
    trend: '+23%',
  },
  {
    icon: Globe,
    value: '150+',
    label: 'Countries',
    description: 'Global presence',
    trend: '+12%',
  },
  {
    icon: TrendingUp,
    value: '$2.5B',
    label: 'Transactions',
    description: 'Processed securely',
    trend: '+45%',
  },
  {
    icon: Award,
    value: '99.9%',
    label: 'Uptime',
    description: 'Reliability guaranteed',
    trend: 'Stable',
  },
]

const Stats = () => {
  return (
    <section id="stats" className="section relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-bg opacity-95" />
      <div className="absolute inset-0 grid-pattern opacity-10" />

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">
            Trusted by Thousands
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto text-balance">
            Join the growing community of businesses that rely on our platform 
            for their mission-critical operations.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <div 
              key={stat.label}
              className="glass rounded-2xl p-6 lg:p-8 text-center hover:bg-white/20 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-6 h-6 text-white" />
              </div>

              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                {stat.value}
              </div>

              <div className="text-white/90 font-semibold mb-1">
                {stat.label}
              </div>

              <div className="text-white/60 text-sm mb-3">
                {stat.description}
              </div>

              <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-400/20 text-green-300 text-xs font-semibold">
                {stat.trend}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
