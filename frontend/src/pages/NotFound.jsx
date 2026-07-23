import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="min-h-screen pt-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h1 className="text-6xl font-black text-blue-700">404</h1>
        <p className="mt-4 text-xl font-bold">Page not found</p>

        <Link
          to="/"
          className="mt-6 inline-flex rounded-lg bg-blue-700 px-6 py-3 font-bold text-white"
        >
          Go Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;