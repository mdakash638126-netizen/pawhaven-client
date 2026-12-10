import { HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "How do I submit an adoption request?",
    a: "Click View Details or Adopt Now on any pet card, select your preferred pickup date, add a short message about your home, and submit.",
  },
  {
    q: "Can I list a pet for rehoming?",
    a: "Yes. Log in to your account, open Add Pet from your profile menu, complete the pet's profile details, and publish your listing.",
  },
  {
    q: "What happens when an owner approves a request?",
    a: "The pet's status automatically updates to adopted and all remaining pending requests for that pet are marked as rejected.",
  },
  {
    q: "Can I cancel a pending adoption request?",
    a: "Yes. Go to My Requests in your dashboard and click Cancel on any request whose status is still pending.",
  },
];

export default function SanctuaryFaqSection() {
  return (
    <section className="bg-[#060A12] py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Sanctuary <span className="text-[#00D67D]">Protocol</span>{" "}
            <span className="text-cyan-400">FAQ</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
            Clear answers on safe pet adoption, verification, and dashboard
            management
          </p>
          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-[#00D67D] to-cyan-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-3xl border border-slate-800/80 bg-[#0B101B] p-6 shadow-xl flex items-start gap-4 hover:border-cyan-500/35 transition"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <HelpCircle size={20} />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">
                  {item.q}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}