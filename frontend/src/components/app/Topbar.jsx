import { useState } from "react";
import { Menu, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import NotificationMenu from "./NotificationMenu";
import UserMenu from "./UserMenu";
import Logo from "../brand/Logo";

function Topbar({ onOpenMenu, onLogout }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  function handleSearch(e) {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/history?q=${encodeURIComponent(q)}` : "/history");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur-md">
      <div className="flex h-[68px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onOpenMenu}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-ink lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>
        <div className="lg:hidden">
          <Logo to="/dashboard" />
        </div>

        <form onSubmit={handleSearch} className="hidden max-w-md flex-1 md:block" role="search">
          <label className="field h-10 bg-canvas">
            <Search size={16} className="text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your analyses…"
              aria-label="Search your analyses"
            />
          </label>
        </form>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <NotificationMenu />
          <UserMenu onLogout={onLogout} />
        </div>
      </div>
    </header>
  );
}

export default Topbar;
