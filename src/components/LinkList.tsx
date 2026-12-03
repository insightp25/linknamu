"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import { GitHubIcon, LinkedInIcon, NaverIcon } from "@/components/icons";
import { links } from "@/lib/links";

const icons: Record<string, React.ReactNode> = {
  github: <GitHubIcon className="h-6 w-6" />,
  linkedin: <LinkedInIcon className="h-6 w-6" />,
  "naver-blog": <NaverIcon className="h-6 w-6" />,
};

export default function LinkList() {
  // 데이터를 받기 전에는 비어 있고, 카드는 0회로 표시한다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Record<string, number>) => {
        if (!cancelled) setCounts(data);
      })
      .catch((error) => console.error("클릭 수를 불러오지 못했습니다", error));
    return () => {
      cancelled = true;
    };
  }, []);

  function handleClick(id: string) {
    // 새 탭이 열리므로 이 페이지는 유지된다. 화면은 바로 올리고 저장은 뒤에서 한다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    }).catch((error) => console.error("클릭 수 저장 실패", error));
  }

  return (
    <nav className="flex flex-col gap-4">
      {links.map((link) => (
        <LinkCard
          key={link.id}
          title={link.title}
          url={link.url}
          icon={icons[link.id]}
          count={counts[link.id] ?? 0}
          onClick={() => handleClick(link.id)}
        />
      ))}
    </nav>
  );
}
