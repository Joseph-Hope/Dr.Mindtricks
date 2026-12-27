import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="wrap section">
      <h1 className="display max-w-[14ch]">This page has moved, or never existed</h1>
      <p className="lead mt-6 max-w-[46ch] text-blush">Check the address, or start again from one of these.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-main">Go to Home</Link>
        <Link to="/projects" className="btn btn-line">See projects</Link>
      </div>
    </section>
  );
}
