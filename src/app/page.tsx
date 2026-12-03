import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { GitHubIcon, LinkedInIcon, NaverIcon } from "@/components/icons";

// 더미 데이터: 나중에 실제 내용으로 교체
const profile = {
  name: "김개발",
  bio: "AI 엔지니어 | 요즘 하네스 엔지니어링에 관심이 많아요",
  imageUrl: "/profile.jpeg",
};

const links = [
  {
    title: "GitHub",
    url: "https://github.com",
    icon: <GitHubIcon className="h-6 w-6" />,
  },
  {
    title: "LinkedIn",
    url: "https://linkedin.com",
    icon: <LinkedInIcon className="h-6 w-6" />,
  },
  {
    title: "Naver Blog",
    url: "https://blog.naver.com",
    icon: <NaverIcon className="h-6 w-6" />,
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#f6fbff] via-[#e0f2fe] to-[#bae6fd] px-6 py-16 text-stone-800 dark:from-[#0b1220] dark:via-[#0f1b2d] dark:to-[#13263d] dark:text-stone-100 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-200/60 blur-3xl dark:bg-sky-500/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-blue-200/50 blur-3xl dark:bg-blue-400/10"
      />
      <div className="relative mx-auto flex w-full max-w-md flex-col gap-10">
        <Profile
          name={profile.name}
          bio={profile.bio}
          imageUrl={profile.imageUrl}
        />
        <nav className="flex flex-col gap-4">
          {links.map((link) => (
            <LinkCard
              key={link.title}
              title={link.title}
              url={link.url}
              icon={link.icon}
            />
          ))}
        </nav>
      </div>
    </main>
  );
}
