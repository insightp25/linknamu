type ProfileProps = {
  name: string;
  bio: string;
  imageUrl?: string;
};

export default function Profile({ name, bio, imageUrl }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={`${name} 프로필 사진`}
          className="h-28 w-28 rounded-full object-cover ring-4 ring-white/80 shadow-[0_12px_32px_rgba(30,100,160,0.25)] dark:ring-white/20"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-sky-500 text-4xl font-bold text-white"
        >
          {name.charAt(0).toUpperCase()}
        </div>
      )}
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-3 max-w-xs text-balance text-sm leading-relaxed text-stone-500 dark:text-stone-400">{bio}</p>
    </header>
  );
}
