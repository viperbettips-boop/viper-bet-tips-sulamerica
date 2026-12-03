"use client";

import { useRouter } from "next/navigation";
import { DICTS, LOCALES, type Locale } from "@/lib/i18n";

export default function LangSelect({ current, country, label }: { current: Locale; country: string; label: string }) {
  const router = useRouter();

  return (
    <label className="lang">
      <span>{label}</span>
      <select
        aria-label="Language"
        value={current}
        onChange={(e) => {
          const code = e.target.value;
          document.cookie = `vbt_lang=${code}; path=/; max-age=31536000; samesite=lax`;
          router.push(`/${code}/${country}`);
        }}
      >
        {LOCALES.map((code) => (
          <option key={code} value={code}>
            {DICTS[code].name}
          </option>
        ))}
      </select>
    </label>
  );
}
