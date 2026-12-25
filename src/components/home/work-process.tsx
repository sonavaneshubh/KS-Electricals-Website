import { MessageSquare, Compass, HardHat, CheckCircle2 } from 'lucide-react'

const steps = [
  { icon: MessageSquare, title: 'Consultation', text: 'Understand your requirements, site conditions, load and project timeline.', tint: 'bg-[#E7D8C5]' },
  { icon: Compass, title: 'Planning & Approvals', text: 'Prepare SLD, layouts, documentation, drawing approvals and execution plan.', tint: 'bg-[#D3E5E1]' },
  { icon: HardHat, title: 'Execution & Coordination', text: 'Carry out installation and coordinate with all stakeholders safely.', tint: 'bg-[#E7D8C5]' },
  { icon: CheckCircle2, title: 'Testing & Handover', text: 'Test, inspect and document the completed work before handover.', tint: 'bg-[#D3E5E1]' },
]

export function WorkProcess() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">
            <span className="w-6 h-0.5 bg-roseGold rounded-full" /> How We Work
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-mainText mt-4">
            Our Working Approach
          </h2>
          <p className="text-secondaryText text-base mt-4 leading-relaxed">
            A clear four-step workflow that keeps every project organised from first discussion to final handover.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 relative">
          <div className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-px bg-gradient-to-r from-roseGold/10 via-roseGold/50 to-roseGold/10" aria-hidden="true" />
          {steps.map((step, i) => (
            <div key={step.title} className="relative flex flex-col items-center text-center p-6 sm:p-7 rounded-lg bg-card border border-[rgba(184,107,54,0.18)] card-hover">
              <span className="absolute top-4 left-1/2 -translate-x-1/2 text-xs font-bold text-roseGold tracking-widest">
                0{i + 1}
              </span>
              <div className={`w-14 h-14 rounded-full ${step.tint} border border-roseGold/30 flex items-center justify-center mt-3 mb-5 relative z-10 text-roseGold`}>
                <step.icon className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <h3 className="font-display text-xl font-bold text-mainText mb-2.5">{step.title}</h3>
              <p className="text-sm text-secondaryText leading-relaxed max-w-xs">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
