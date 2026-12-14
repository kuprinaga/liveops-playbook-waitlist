import { SignupForm } from "../sections/SignupForm";

const sessions = [
  {
    index: "01",
    title: "Where to start with liveops events",
    desc: "The minimum viable event stack: what to build first, what to skip, and the early mistakes that burn player trust.",
    tags: ["FOUNDATIONS"],
  },
  {
    index: "02",
    title: "Scheduling the most efficient liveops calendar",
    desc: "Best practices and the newest trends: cadence, spacing, seasonal beats, and how top games avoid event fatigue, driving revenue spikes up to +25%.",
    tags: ["CALENDAR", "TRENDS"],
    stat: "+25%",
    statLabel: "REVENUE SPIKES · UP TO",
  },
  {
    index: "03",
    title: "An offer system that explains itself",
    desc: "Introduce an explainable, effective offer system, worth up to +20% revenue uplift depending on your baseline.",
    tags: ["OFFERS"],
    stat: "+20%",
    statLabel: "REVENUE UPLIFT · UP TO",
  },
] as const;

function Tag({ children }: { children: string }) {
  return (
    <span className="font-data inline-block rounded-[6px] bg-[#EFEFEF] px-2 py-[3px] text-[12px] font-bold uppercase tracking-[0.5px] text-[#262626]">
      {children}
    </span>
  );
}

const facts = [
  { value: "8", label: "seats", name: "8 seats" },
  { value: "€1,000", label: "per seat", name: "€1,000 per seat" },
  { value: "3", label: "sessions", name: "3 live sessions" },
] as const;

export function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-white">
      <header className="mx-auto flex w-full max-w-[880px] items-center justify-between px-6 pt-8 md:px-10">
        <p className="font-data text-[13px] font-extrabold uppercase tracking-[1px] text-[#262626] min-[340px]:text-[15px] min-[340px]:tracking-[2px]">
          Ana Kuprina
        </p>
        <p className="font-data text-[10px] font-bold uppercase tracking-[0.5px] text-[#767676] min-[340px]:text-[12px] min-[340px]:tracking-[2px]">
          LiveOps Playbook
        </p>
      </header>
      <main className="mx-auto w-full max-w-[880px] flex-1 px-6 md:px-10">
        <section className="pt-14 md:pt-20" aria-labelledby="hero-title">
          <p className="font-data text-[13px] font-bold uppercase tracking-[3px] text-[#FF914D]">
            February 2027 cohort
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-[40px] font-extrabold leading-[1.02] tracking-[-1px] text-[#262626] md:text-[58px]"
          >
            Run liveops like the top games do.
          </h1>
          <p className="mt-6 max-w-[60ch] text-[17px] leading-[1.5] text-[#5C5C5C] md:text-[19px]">
            Three live working sessions for games-industry operators. Join the list to get first
            access to a seat.
          </p>
          <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-6" aria-label="February 2027 cohort">
            {facts.map((fact) => (
              <li key={fact.name} aria-label={fact.name}>
                <p className="font-data whitespace-nowrap text-[22px] font-extrabold leading-none text-[#FF914D] min-[400px]:text-[26px] sm:text-[36px] md:text-[44px]">
                  {fact.value}
                </p>
                <p className="font-data mt-1 text-[11px] font-bold uppercase tracking-[1px] text-[#767676] sm:tracking-[1.5px]">
                  {fact.label}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-16 md:pt-24" aria-labelledby="syllabus-title">
          <div className="border-b-2 border-[#262626] pb-3">
            <h2
              id="syllabus-title"
              className="font-data text-[13px] font-bold uppercase tracking-[1.5px] text-[#767676]"
            >
              The syllabus
            </h2>
          </div>
          <ol>
            {sessions.map((session) => (
              <li
                key={session.index}
                className="flex flex-col gap-4 border-b border-[#E2E2E2] py-7 md:flex-row md:items-start md:gap-8 md:py-8"
              >
                <span className="font-data text-[36px] font-extrabold leading-none text-[#FF914D] md:w-[72px] md:shrink-0 md:text-[44px]">
                  {session.index}
                </span>
                <div className="flex-1">
                  <h3 className="text-[22px] font-extrabold leading-[1.05] text-[#262626] md:text-[26px]">
                    {session.title}
                  </h3>
                  <p className="mt-2 max-w-[58ch] text-[16px] leading-[1.4] text-[#5C5C5C]">
                    {session.desc}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {session.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </div>
                {"stat" in session ? (
                  <div className="md:shrink-0 md:text-right">
                    <p className="font-data text-[36px] font-extrabold leading-none text-[#FF914D] md:text-[44px]">
                      {session.stat}
                    </p>
                    <p className="font-data mt-1 text-[11px] font-bold uppercase tracking-[1.5px] text-[#767676]">
                      {session.statLabel}
                    </p>
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
        </section>

        <section className="pt-14 md:pt-20" aria-label="How it works">
          <div className="flex flex-col gap-4 rounded-[14px] border-2 border-[#FF914D] p-6 md:flex-row md:items-center md:gap-10 md:p-8">
            <p className="font-data shrink-0 text-[13px] font-bold uppercase tracking-[1.5px] text-[#FF914D]">
              The deal
            </p>
            <p className="text-[18px] font-medium leading-[1.35] text-[#262626] md:text-[21px]">
              February 2027 cohort. 3 live working sessions,{" "}
              <span className="font-data font-extrabold">8 seats</span>,{" "}
              <span className="font-data font-extrabold">€1,000</span> a seat. Join the list to get
              first access.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="signup-title">
          <p className="font-data text-[13px] font-bold uppercase tracking-[3px] text-[#FF914D]">
            February 2027
          </p>
          <h2
            id="signup-title"
            className="mt-4 text-[32px] font-extrabold leading-[1.02] tracking-[-0.5px] text-[#262626] md:text-[44px]"
          >
            Reserve your seat.
          </h2>
          <p className="mb-8 mt-4 max-w-[58ch] text-[16px] leading-[1.5] text-[#5C5C5C] md:text-[17px]">
            <span className="font-data font-bold text-[#262626]">8 seats</span> at{" "}
            <span className="font-data font-bold text-[#262626]">€1,000</span>. Join the list to
            get first access to a seat.
          </p>
          <SignupForm />
        </section>
      </main>
      <footer className="mx-auto w-full max-w-[880px] px-6 pb-8 md:px-10">
        <div className="flex flex-col gap-2 border-t border-[#E2E2E2] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-data text-[15px] font-extrabold uppercase tracking-[2px] text-[#262626]">
            Ana Kuprina
          </p>
          <p className="font-data text-[12px] font-bold uppercase tracking-[1px] text-[#767676] sm:tracking-[2px]">
            <span className="block sm:inline">LiveOps Playbook</span>
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">February 2027</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
