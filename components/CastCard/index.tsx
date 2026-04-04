import Image from "next/image";
import { getImageUrl } from "@/lib/tmdb";
import type { TMDBCastMember } from "@/types/tmdb";

interface CastCardProps {
  member: TMDBCastMember;
}

export default function CastCard({ member }: CastCardProps) {
  const profileUrl = getImageUrl(member.profile_path, "w185");

  return (
    <div className="flex flex-col items-center text-center gap-2">
      {/* Avatar */}
      <div className="relative w-16 h-16 rounded-full overflow-hidden bg-[#1a1a2e] border border-white/10 shrink-0">
        {profileUrl ? (
          <Image
            src={profileUrl}
            alt={member.name}
            fill
            className="object-cover"
            sizes="64px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xl font-bold text-[#e94560]">
            {member.name[0]}
          </div>
        )}
      </div>

      {/* Name & character */}
      <div>
        <p className="text-xs font-semibold text-white leading-tight line-clamp-1">
          {member.name}
        </p>
        <p className="text-xs text-[#6b6b80] line-clamp-1 mt-0.5">
          {member.character}
        </p>
      </div>
    </div>
  );
}
