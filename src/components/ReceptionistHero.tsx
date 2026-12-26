import { motion } from 'motion/react';
import { Phone } from 'lucide-react';

export function ReceptionistHero() {
  return (
    <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#3978F6]/10 rounded-full blur-[120px] pointer-events-none" />
      </div>
      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="space-y-8">
            <span className="badge badge--brand inline-block">AI Receptionist for HVAC</span>
            <motion.h1
              className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight text-navy-deep text-balance"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'expoOut' }}
            >
              Never miss another HVAC service call.
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-[#6B7280] leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: 'expoOut' }}
            >
              An AI-powered phone answering service for HVAC contractors. Answers calls, collects customer details, identifies the heating or cooling problem, flags emergencies and notifies your team — 24 hours a day.
            </motion.p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/contact" className="btn btn--primary px-10 py-4 text-lg inline-block">
                Request a Demo
              </a>
              <a href="#how-it-works" className="btn btn--outline px-10 py-4 text-lg inline-block">
                See how it works
              </a>
            </div>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'expoOut' }}
              className="relative rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl overflow-hidden"
            >
              <div className="bg-[#071A38] px-5 py-3 flex items-center gap-2 border-b border-[#E5E7EB]/30">
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
                  <div className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <div className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
                <span className="text-xs font-medium text-[#E5E7EB] tracking-widest">Uzera AI Receptionist — Live Call</span>
              </div>
              <div className="p-6 h-80 overflow-y-auto space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#F5F7FB] flex items-center justify-center text-navy-deep text-xs font-bold">C</div>
                  <div className="flex-1">
                    <div className="bg-[#F5F7FB] rounded-xl p-3 max-w-[240px]">
                      <p className="text-sm text-navy-deep leading-relaxed">Hi, my furnace stopped working and the house is getting cold.</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 justify-end">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#3978F6] flex items-center justify-center text-white text-xs font-bold">AI</div>
                  <div className="flex-1">
                    <div className="bg-[#3978F6]/10 rounded-xl p-3 border border-[#3978F6]/20 max-w-[260px]">
                      <p className="text-sm text-[#3978F6] leading-relaxed">I'm sorry to hear that. Can I get your name, address and phone number so our team can reach you?</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#F5F7FB] flex items-center justify-center text-navy-deep text-xs font-bold">C</div>
                  <div className="flex-1">
                    <div className="bg-[#F5F7FB] rounded-xl p-3 max-w-[260px]">
                      <p className="text-sm text-navy-deep leading-relaxed">Sarah Miller, 124 Oak Lane, 555-0142. It's a gas furnace, about eight years old.</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 justify-end">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#3978F6] flex items-center justify-center text-white text-xs font-bold">AI</div>
                  <div className="flex-1">
                    <div className="bg-[#3978F6]/10 rounded-xl p-3 border border-[#3978F6]/20 max-w-[260px]">
                      <p className="text-sm text-[#3978F6] leading-relaxed">Thanks Sarah. I've noted a heating emergency — no heat, gas furnace. Our team will call you back right away.</p>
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
            </motion.div>
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-[#E5E7EB] shadow-lg">
              <Phone className="w-5 h-5 text-[#3978F6]" />
              <span className="text-sm font-medium text-navy-deep">24/7 AI call answering</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ReceptionistHero;
