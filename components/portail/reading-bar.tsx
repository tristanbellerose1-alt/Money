"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getMemberBook } from "@/lib/mentor-actions";
import { usePortal } from "@/components/portail/portal-context";

export function ReadingBar() {
  const pathname = usePathname();
  const { subject } = usePortal();
  const [name, setName] = useState<string | null>(null);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    if (!subject) return;
    let cancelled = false;
    setName(null);
    setDenied(false);
    getMemberBook(subject).then((result) => {
      if (cancelled) return;
      if (result.ok) setName(result.name);
      else setDenied(true);
    });
    return () => {
      cancelled = true;
    };
  }, [subject]);

  if (!subject) return null;

  return (
    <div className="border-b border-[#E0742D]/45 px-6 py-3 sm:px-10 lg:px-14 xl:px-20">
      {denied ? (
        <p className="text-sm text-[#E6D6C3]">
          Ce courriel n’est pas lié à ton compte.{" "}
          <Link href="/portail/mentor" className="text-[#E0742D] hover:text-[#E6D6C3]">
            Ouvrir Mentor
          </Link>
        </p>
      ) : (
        <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-[#E6D6C3]">
          <span>{name ? `Journal de ${name}` : "Ouverture du journal…"}</span>
          <span className="text-[#C9B8A5]">{subject}</span>
          <Link href={pathname} className="text-[#E0742D] hover:text-[#E6D6C3]">
            Mon compte
          </Link>
        </p>
      )}
    </div>
  );
}
