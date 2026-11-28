import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";

// 더미 데이터: 나중에 실제 내용으로 교체
const profile = {
  name: "rmndr",
  bio: "the best ai engineer",
};

const links = [
  { title: "GitHub", url: "https://github.com" },
  { title: "LinkedIn", url: "https://www.linkedin.com" },
  { title: "Blog", url: "https://example.com/blog" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white px-4 py-12 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mx-auto flex w-full max-w-md flex-col gap-8">
        <Profile name={profile.name} bio={profile.bio} />
        <nav className="flex flex-col gap-4">
          {links.map((link) => (
            <LinkCard key={link.title} title={link.title} url={link.url} />
          ))}
        </nav>
      </div>
    </main>
  );
}
