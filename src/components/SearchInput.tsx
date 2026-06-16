"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

export function SearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const currentQuery = searchParams.get("q") ?? "";

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    startTransition(() => {
      const params = new URLSearchParams(searchParams);
      if (value) {
        params.set("q", value);
      } else {
        params.delete("q");
      }
      router.push(`/?${params.toString()}`);
    });
  }

  return (
    <div className="search-wrapper">
      <input
        type="text"
        className="search-input"
        placeholder="搜索片名 / 导演 / 类型..."
        value={currentQuery}
        onChange={handleChange}
        autoFocus={false}
      />
      <span className="search-icon">&#x2315;</span>
    </div>
  );
}
