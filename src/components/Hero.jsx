import { ArrowRight, Play, Sparkles } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden animated-bg">
      {/* Background Elements */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-300/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200 mb-8 animate-pulse-slow">
            <Sparkles className="w-4 h-4 text-primary-600" />
            <span className="text-sm font-semibold text-primary-700">New: AI-Powered Analytics</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-balance mb-6">
            Build Faster with{' '}
            <span className="gradient-text">Modern Tools</span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 text-balance leading-relaxed">
            Empower your team with cutting-edge solutions. Streamline workflows, 
            boost productivity, and scale your business with our intelligent platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="btn btn-primary text-base px-8 py-4 group">
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn btn-outline text-base px-8 py-4 group">
              <Play className="w-5 h-5 text-primary-600" />
              Watch Demo
            </button>
          </div>

          {/* Stats Preview */}
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: '10K+', label: 'Active Users' },
              { value: '99.9%', label: 'Uptime' },
              { value: '24/7', label: 'Support' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Image / Dashboard Preview */}
        <div className="mt-20 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl glow border border-gray-200/50">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-8">
              {/* Browser Chrome */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="flex-1 mx-4">
                  <div className="bg-gray-700/50 rounded-lg h-8 flex items-center px-4">
                    <span className="text-gray-400 text-sm">app.nexus.com/dashboard</span>
                  </div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-4 w-32 bg-gray-700 rounded" />
                    <div className="h-8 w-24 bg-primary-600/30 rounded-lg" />
                  </div>
                  <div className="h-48 bg-gradient-to-t from-primary-500/20 to-transparent rounded-lg flex items-end p-4">
                    <div className="flex items-end gap-2 w-full">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75].map((h, i) => (
                        <div 
                          key={i} 
                          className="flex-1 bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-sm transition-all hover:from-secondary-500 hover:to-secondary-400"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
                    <div className="h-3 w-20 bg-gray-700 rounded mb-3" />
                    <div className="text-3xl font-bold text-white">$48.2K</div>
                    <div className="text-sm text-green-400 mt-1">+12.5%</div>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
                    <div className="h-3 w-20 bg-gray-700 rounded mb-3" />
                    <div className="text-3xl font-bold text-white">2,847</div>
                    <div className="text-sm text-green-400 mt-1">+8.2%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary-500/20 rounded-full blur-2xl" />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-500/20 rounded-full blur-2xl" />
        </div>
      </div>
    </section>
  )
}

export default Hero
