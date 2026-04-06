import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Zap, Shield, FileText, BarChart3, Clock } from "lucide-react";

export default function MarketingPage() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative w-full py-20 lg:py-32 overflow-hidden flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-50"></div>
        
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 flex flex-col items-center z-10">
          <div className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-sm font-medium text-orange-600">
            <span className="flex h-2 w-2 rounded-full bg-orange-500 mr-2 animate-pulse"></span>
            Catalyst Dashboard 2.0 is now live
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.1]">
            Content operations,<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
              simplified.
            </span>
          </h1>
          
          <p className="max-w-2xl text-lg md:text-xl text-gray-600 leading-relaxed">
            Stop managing freelancers across spreadsheets and endless email threads. 
            Catalyst gives your brand a single, powerful dashboard to order, track, and receive premium content at scale.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-base font-medium shadow-md shadow-orange-500/20 transition-all hover:shadow-orange-500/40">
                Start for free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="#pricing">
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-8 h-14 text-base font-medium border-gray-200 hover:bg-gray-50 text-gray-900">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="w-full py-24 bg-gray-50 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-4">Everything you need to scale content</h2>
            <p className="text-lg text-gray-600">We built Catalyst from the ground up to handle the exact pain points of high-volume content marketing teams.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="h-6 w-6 text-orange-500" />}
              title="Lightning Fast Delivery"
              desc="Place an order and our pre-vetted writers start immediately. Average turnaround time is under 48 hours for standard articles."
            />
            <FeatureCard 
              icon={<Shield className="h-6 w-6 text-orange-500" />}
              title="Vetted Quality"
              desc="Every piece of content goes through our proprietary 3-stage editorial checking process before it ever hits your dashboard."
            />
            <FeatureCard 
              icon={<FileText className="h-6 w-6 text-orange-500" />}
              title="SEO Optimized"
              desc="We don't just write. We optimize. Every article includes strategic keyword placement, meta descriptions, and semantic structure."
            />
            <FeatureCard 
              icon={<BarChart3 className="h-6 w-6 text-orange-500" />}
              title="Track Everything"
              desc="Watch your orders move through drafting, editing, and delivery in real-time. Full transparency from start to finish."
            />
            <FeatureCard 
              icon={<Clock className="h-6 w-6 text-orange-500" />}
              title="Set & Forget"
              desc="Set up recurring content subscriptions and let our system automatically provision content exactly when you need it."
            />
            <FeatureCard 
              icon={<CheckCircle2 className="h-6 w-6 text-orange-500" />}
              title="Unlimited Revisions"
              desc="Not perfectly happy? Request revisions directly inside the dashboard with a single click. We work until you approve."
            />
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="w-full py-24 border-t border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-4">Simple, transparent pricing</h2>
            <p className="text-lg text-gray-600">No hidden fees or complex word-count math. Choose the plan that fits your growth.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Tier 1 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm flex flex-col">
              <h3 className="text-xl font-semibold text-gray-900">Starter</h3>
              <p className="text-sm text-gray-500 mt-2">Perfect for side projects and small blogs.</p>
              <div className="my-6">
                <span className="text-4xl font-extrabold text-gray-900">$499</span>
                <span className="text-gray-500 font-medium">/month</span>
              </div>
              <ul className="mb-8 flex-1 space-y-4">
                <PricingCheck text="4 SEO Articles per month" />
                <PricingCheck text="Up to 1,000 words each" />
                <PricingCheck text="Standard delivery (4 days)" />
                <PricingCheck text="1 revision per article" />
              </ul>
              <Link href="/signup" className="w-full">
                <Button variant="outline" className="w-full rounded-full h-12 text-gray-900 border-gray-300 hover:bg-gray-50">Choose Starter</Button>
              </Link>
            </div>

            {/* Tier 2 */}
            <div className="rounded-2xl border-2 border-orange-500 bg-white p-8 shadow-xl relative flex flex-col transform md:-translate-y-4">
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-0 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white uppercase tracking-wider mx-8 md:mx-auto md:left-1/2 md:-translate-x-1/2 w-max">
                Most Popular
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Professional</h3>
              <p className="text-sm text-gray-500 mt-2">For growing businesses needing consistent output.</p>
              <div className="my-6">
                <span className="text-4xl font-extrabold text-gray-900">$1,499</span>
                <span className="text-gray-500 font-medium">/month</span>
              </div>
              <ul className="mb-8 flex-1 space-y-4">
                <PricingCheck text="15 SEO Articles per month" />
                <PricingCheck text="Up to 1,500 words each" />
                <PricingCheck text="Priority delivery (48 hours)" />
                <PricingCheck text="Unlimited revisions" />
                <PricingCheck text="Dedicated Account Manager" />
              </ul>
              <Link href="/signup" className="w-full">
                <Button className="w-full rounded-full h-12 bg-primary hover:bg-primary/90 text-white shadow-md shadow-orange-500/20">Choose Pro</Button>
              </Link>
            </div>

            {/* Tier 3 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm flex flex-col">
              <h3 className="text-xl font-semibold text-gray-900">Agency</h3>
              <p className="text-sm text-gray-500 mt-2">High volume content for marketing agencies.</p>
              <div className="my-6">
                <span className="text-4xl font-extrabold text-gray-900">$4,999</span>
                <span className="text-gray-500 font-medium">/month</span>
              </div>
              <ul className="mb-8 flex-1 space-y-4">
                <PricingCheck text="50+ SEO Articles per month" />
                <PricingCheck text="Custom word counts" />
                <PricingCheck text="Priority delivery (24 hours)" />
                <PricingCheck text="Unlimited revisions" />
                <PricingCheck text="White-label dashboard access" />
                <PricingCheck text="Direct Slack channel" />
              </ul>
              <Link href="/signup" className="w-full">
                <Button variant="outline" className="w-full rounded-full h-12 text-gray-900 border-gray-300 hover:bg-gray-50">Contact Sales</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="w-full py-20 bg-gray-900 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500 via-gray-900 to-gray-900"></div>
        <div className="mx-auto max-w-4xl px-4 text-center relative z-10 flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to scale your content?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl">Join over 500+ companies that trust Catalyst to drive their organic growth and handle their content operations.</p>
          <Link href="/signup">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 h-14 text-lg font-medium">
              Create your free account
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm transition-shadow hover:shadow-md">
      <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{desc}</p>
    </div>
  );
}

function PricingCheck({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <CheckCircle2 className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
      <span className="text-sm text-gray-700">{text}</span>
    </li>
  );
}
