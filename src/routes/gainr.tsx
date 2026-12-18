
import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
   type LucideIcon,
} from "lucide-react";
import GainrLogo from "../assets/gainr-logo.png";

export const Route = createFileRoute("/gainr")({
  head: () => ({
    meta: [
      { title: "Gainr | Local Marketplace" },
      {
        name: "description",
        content: "Discover local opportunities with Gainr.",
      },
    ],
  }),
  component: GainrPage,
});

type Feature = {
  icon: LucideIcon | string;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon:  "🚗",
    title: "Rentals",
    description:
      "Have anything to rent out? List it on Gainr and earn from them.",
  },
  {
    icon: "💻",
    title: "Freelancing",
    description:
      "Discover freelance opportunities, offer your skills and connect with people looking for services.",
  },
  {
    icon: "🧭",
    title: "Gainr Trips",
    description:
      "Find available return trips and empty-trip opportunities, or share your own travel plans.",
  },
  {
    icon: "📊",
    title: "Gainr Surveys",
    description:
      "Participate in surveys, share your opinions and get opportunities to earn rewards.",
  },
  {
    icon: "🤝",
    title: "Refer & Earn",
    description:
      "Refer businesses to Gainr's 'Verify Your Client' feature and earn 30% commisions when they recharge.",
  },
];

function GainrPage() {
  return (
    <main className="mx-auto my-7 w-full max-w-[900px] overflow-hidden bg-white text-[#17243a] shadow-[0_12px_40px_#1e293b18]">
        <header className="relative flex items-center justify-between px-[6%] py-[22px]">
        <img
            src={GainrLogo}
            alt="Gainr Logo"
            className="absolute left-1/2 h-auto w-[115px] -translate-x-1/2 object-contain sm:static sm:w-[90px] sm:translate-x-0 lg:w-[105px]"/>
        <a href="https://gainr.in"
            className="ml-auto hidden rounded-full bg-[#e8f6ed] px-[13px] py-[7px] text-[13px] font-bold text-[#16834a] sm:inline-flex">
            FREE TO JOIN
        </a>
        </header>
      {/* <header className="flex items-center justify-between px-[6%] py-[22px]">
        <img
            src={GainrLogo}
            alt="Gainr Logo"
            className="absolute left-1/2 h-auto w-[75px] -translate-x-1/2 object-contain sm:static sm:w-[90px] sm:translate-x-0 lg:w-[105px]"
        />
         <a
          href="https://gainr.in" className="rounded-full bg-[#e8f6ed] px-[13px] py-[7px] text-[13px] font-bold text-[#16834a]">
          FREE TO JOIN
        </a>
      </header> */}
      <div className="mx-[6%] flex items-center gap-[15px] rounded-2xl border border-[#ccebd7] bg-[#f1fbf4] px-5 py-[18px]">
        <div className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-[#d9f4e2] text-[#16834a]">
          <Check size={25} strokeWidth={3} />
        </div>
        <div>
          <h3 className="text-[18px] font-bold text-[#166534]">
            Verification Completed Successfully!
          </h3>
          <p className="text-sm text-[#547363]">
            Your Aadhaar verification has been completed successfully.
          </p>
        </div>
      </div>
      <section className="bg-gradient-to-b from-[#f4f8ff] to-white px-[8%] py-12 text-center">
        <span className="text-base font-extrabold uppercase tracking-[2px] text-[#2463b5]">
          Welcome to Gainr
        </span>
        <h2 className="my-3 text-[clamp(32px,5vw,48px)] font-bold leading-[1.12] tracking-[-1.5px] text-[#173b72]">
          Earn Extra. Every Day.
          <br />
          Every Way.
        </h2>
        <p className="mx-auto max-w-[610px] text-[17px] text-[#64748b]">
          Discover a platform that helps you earn extra income,
          find services, access rentals and explore new opportunities.
        </p>
        <a
          href="https://gainr.in"
          className="mt-6 inline-block rounded-[9px] bg-[#173b72] px-[27px] py-[13px] font-bold text-white transition hover:bg-[#2463b5]">
          Explore Gainr ↓
        </a>
      </section>
      <section id="explore" className="px-[6%] py-[38px]">
        <h2 className="mb-6 text-center text-[27px] font-bold text-[#173b72]">
          Explore What You Can Do with Gainr
        </h2>
        <div className="grid grid-cols-2 gap-4 max-sm:gap-[10px]">
            {features.map((item, index) => {
  const Icon = item.icon;

  return (
    <article
      key={item.title}
      className={`min-h-40 rounded-[15px] border border-[#e6ebf2] p-[22px] transition hover:-translate-y-1 hover:shadow-md max-sm:p-4 ${
        index === 4
          ? "col-span-2 border-[#dce8f8] bg-[#f7faff]"
          : "bg-white"
      }`}
    >
        <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-[#eaf2ff]">
                {typeof Icon === "string" ? (
                Icon.startsWith("/") ? (
                    <img
                    src={Icon}
                    alt={item.title}
                    className="h-8 w-8 object-contain"
                    />
                ) : (
                    <span className="text-2xl">{Icon}</span>
                )
                ) : (
                <Icon size={23} className="text-[#2463b5]" />
                )}
         </div>   

        <h3 className="mb-[6px] text-[18px] font-bold text-[#173b72]">
            {item.title}
        </h3>
        <p className="text-sm leading-[1.5] text-[#64748b]">
            {item.description}
        </p>
        </article>
            );
            })}
        </div>
      </section>
      <section className="mx-[6%] mb-9 rounded-[20px] bg-gradient-to-br from-[#173b72] to-[#245da5] px-[7%] py-[38px] text-center text-white">
        <h2 className="mb-3 text-[29px] font-bold leading-[1.2]">
          Your Next Opportunity Could Be on Gainr!
        </h2>
        <p className="mx-auto max-w-[570px] text-[#e1ebfb]">
          Join Gainr and discover new ways to earn,
          connect and make the most of your resources.
        </p>
         <a
          href="https://gainr.in" className="my-[18px] inline-block rounded-full bg-[#d9f4e2] px-[13px] py-[5px] text-xs font-extrabold text-[#166534]">
          FREE TO JOIN
        </a>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="https://play.google.com/store/apps/details?id=com.slowr.app" target="_blank"
            className="min-w-[190px] rounded-[9px] bg-white px-[18px] py-[13px] font-bold text-[#173b72] hover:bg-[#eaf2ff]">
            Download for Android
          </a>
          <a
            href="https://apps.apple.com/us/app/slowr/id1541274926" target="_blank"
            className="min-w-[190px] rounded-[9px] border border-white/65 px-[18px] py-[13px] font-bold text-white hover:bg-white/10">
            Download for iOS
          </a>
        </div>
      </section>
      <footer className="px-5 pb-7 text-center text-xs text-[#7b8798]">
        Gainr – Earn Extra. Every Day. Every Way.
        <br />
        A product of Empowernet Technologies Private Limited.
      </footer>
    </main>
  );
}

export default GainrPage;
