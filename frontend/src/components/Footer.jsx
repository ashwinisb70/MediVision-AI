import { HeartPulse } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <HeartPulse size={20} className="text-blue-700" />
          MediVisionAI
        </div>

        <p>
          AI-powered healthcare prediction platform for academic project use.
        </p>
      </div>
    </footer>
  );
}

export default Footer;