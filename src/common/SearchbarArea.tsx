"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

interface SearchbarAreaProps {
  setSearchOpen?: (open: boolean) => void;
  searchOpen?: boolean;
}

export default function SearchbarArea({ setSearchOpen, searchOpen }: SearchbarAreaProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (setSearchOpen) setSearchOpen(false);
    if (trimmed) {
      router.push(`/software-hub?q=${encodeURIComponent(trimmed)}` as any);
    } else {
      router.push("/software-hub");
    }
  };

  return (
    <>
      <div
        className={`search-bg-overlay ${searchOpen ? "open" : ""}`}
        id="searchOverlay"
        onClick={() => setSearchOpen && setSearchOpen(false)}
      ></div>
      <div className={`search-form-popup ${searchOpen ? "open" : ""}`}>
        <h2 className="mb-5 display-6 fw-bold text-white">
          Search Elaf Technologies Software Hub
        </h2>
        <button
          type="button"
          className="close-btn"
          id="searchClose"
          aria-label="Close"
          onClick={() => setSearchOpen && setSearchOpen(false)}
        >
          <i className="ti ti-x"></i>
        </button>
        {/* Search Form */}
        <form className="search-form" onSubmit={handleSubmit}>
          <input
            type="search"
            className="form-control"
            placeholder="Search by software, stack, or industry..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <span>
              <i className="ti ti-search"></i> Search
            </span>
            <span>
              <i className="ti ti-search"></i> Search
            </span>
          </button>
        </form>
      </div>
    </>
  );
}
