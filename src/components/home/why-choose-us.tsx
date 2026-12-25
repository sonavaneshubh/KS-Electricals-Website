import { Award, ShieldCheck, Users, Target, Clock, Layers } from 'lucide-react'

const strengths = [
  { icon: Award, title: 'Professional Approach', text: 'Structured processes and disciplined project management from consultation to handover.', tint: 'bg-[#E7D8C5]' },
  { icon: Target, title: 'Technical Expertise', text: 'Engineering-led planning for electrical, solar and liaisoning requirements.', tint: 'bg-[#D3E5E1]' },
  { icon: ShieldCheck, title: 'Quality-Focused Execution', text: 'Attention to workmanship, safety practices and dependable installation standards.', tint: 'bg-[#E7D8C5]' },
  { icon: Users, title: 'Customer Coordination', text: 'Clear communication and regular updates so expectations stay aligned at every stage.', tint: 'bg-[#D3E5E1]' },
  { icon: Clock, title: 'Reliable Service', text: 'Commitment to timelines, responsiveness and practical follow-through.', tint: 'bg-[#E7D8C5]' },
  { icon: Layers, title: 'Project-Oriented Solutions', text: 'Solutions shaped around each site, load requirement and project constraint.', tint: 'bg-[#D3E5E1]' },
]

export function WhyChooseUs() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">
            <span className="w-6 h-0.5 bg-roseGold rounded-full" /> Why Choose Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-mainText mt-4 leading-tight">
            Built on Engineering Discipline
          </h2>
          <p className="text-secondaryText text-base mt-4 leading-relaxed">
            We combine technical capability with a customer-first approach to deliver dependable power solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {strengths.map((item) => (
            <div key={item.title} className="p-6 sm:p-7 rounded-lg bg-card border border-[rgba(184,107,54,0.18)] card-hover text-center flex flex-col items-center">
              <div className={`w-12 h-12 rounded-lg ${item.tint} text-roseGold flex items-center justify-center mb-5`}>
                <item.icon className="w-5 h-5" strokeWidth={1.7} />
              </div>
              <h3 className="font-display text-xl font-bold text-mainText mb-2.5">{item.title}</h3>
              <p className="text-sm text-secondaryText leading-relaxed max-w-xs">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
