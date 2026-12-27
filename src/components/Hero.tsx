import { motion } from 'motion/react';
import { Phone, Clock, CheckCircle, ArrowRight, Target } from 'lucide-react';

export function Hero() {
  const stats = [
    { label: '24/7', desc: 'AI call answering, day and night' },
    { label: 'Missed calls', desc: 'captured as customer enquiries' },
    { label: 'Seconds', desc: 'to notify the contractor of a new lead' },
  ];

  return (
    <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#3978F6]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-[#071A38]/5 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="space-y-8">
            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-[#3978F6]/10 text-[#3978F6] text-sm font-medium border border-[#3978F6]/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-[#3978F6] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3978F6]"></span>
              </span>
              Product demonstration — AI Receptionist for HVAC
            </div>

            <motion.h1
              className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight text-navy-deep text-balance"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'expoOut' }}
            >
              Never Miss Another Customer Opportunity.
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-[#6B7280] leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: 'expoOut' }}
            >
              Practical AI solutions that help service businesses answer customers, capture enquiries and operate more efficiently.
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn btn--primary px-8 py-4 text-lg">
                Explore AI Solutions <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <a href="/contact" className="btn btn--outline px-8 py-4 text-lg">
                Request a Demo
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="p-4 rounded-xl border border-[#E5E7EB] bg-white"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: 'expoOut' }}
                >
                  <div className="text-2xl font-bold text-navy-deep">{stat.label}</div>
                  <div className="text-sm text-[#6B7280]">{stat.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            {/* Visual demonstration of the AI receptionist */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'expoOut' }}
            >
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#3978F6]/20 to-[#071A38]/10 blur rounded-2xl" />
              <div className="relative rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl overflow-hidden">
                <div className="bg-[#071A38] px-5 py-3 flex items-center gap-2 border-b border-[#E5E7EB]/30">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
                    <div className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <div className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" style={{ animationDelay: '0.4s' }} />
                  </div>
                  <span className="text-xs font-medium text-[#E5E7EB] tracking-widest">Uzera AI Receptionist</span>
                </div>
                <div className="p-6 h-64 overflow-y-auto space-y-4">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#F5F7FB] flex items-center justify-center text-navy-deep text-xs font-bold">
                      C
                    </div>
                    <div className="flex-1">
                      <div className="bg-[#F5F7FB] rounded-xl p-3 max-w-[220px]">
                        <p className="text-sm text-navy-deep leading-relaxed">Hi, I need help with my air conditioning — it's not cooling.</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 justify-end">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#3978F6] flex items-center justify-center text-white text-xs font-bold">
                      AI
                    </div>
                    <div className="flex-1">
                      <div className="bg-[#3978F6]/10 rounded-xl p-3 border border-[#3978F6]/20 max-w-[240px]">
                        <p className="text-sm text-[#3978F6] leading-relaxed">I'm sorry to hear that. Can you tell me your address and what kind of system you have?</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#F5F7FB] flex items-center justify-center text-navy-deep text-xs font-bold">
                      C
                    </div>
                    <div className="flex-1">
                      <div className="bg-[#F5F7FB] rounded-xl p-3 max-w-[220px]">
                        <p className="text-sm text-navy-deep leading-relaxed">It's a Carrier furnace, about 10 years old. Blowing warm air.</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 justify-end">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#3978F6] flex items-center justify-center text-white text-xs font-bold">
                      AI
                    </div>
                    <div className="flex-1">
                      <div className="bg-[#3978F6]/10 rounded-xl p-3 border border-[#3978F6]/20 max-w-[260px]">
                        <p className="text-sm text-[#3978F6] leading-relaxed">Thanks. That sounds like it could need service. I've collected your details — a team member will call you back shortly.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[#F5F7FB] px-5 py-3 border-t border-[#E5E7EB]/30">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#EF4444] animate-pulse" />
                    <div className="w-3 h-3 rounded-full bg-[#EF4444] animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <div className="w-3 h-3 rounded-full bg-[#EF4444] animate-pulse" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
              <div className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-[#3978F6] text-xl">
                <ArrowRight />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
