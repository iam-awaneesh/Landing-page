import { ArrowRight, Sparkles } from 'lucide-react'

const CTA = () => {
  return (
    <section className="section relative overflow-hidden">
      <div className="absolute inset-0 bg-gray-900" />

      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8">
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span className="text-sm font-semibold text-white">Limited Time Offer</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 text-balance">
            Ready to Transform Your{' '}
            <span className="gradient-text">Workflow?</span>
          </h2>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 text-balance">
            Join thousands of teams already using our platform. Start your free trial today 
            and experience the difference.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="btn bg-white text-gray-900 hover:bg-gray-100 text-base px-8 py-4 group shadow-xl">
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn border-2 border-white/20 text-white hover:bg-white/10 text-base px-8 py-4">
              Schedule Demo
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-6">
            No credit card required. 14-day free trial.
          </p>
        </div>
      </div>
    </section>
  )
}

export default CTA
