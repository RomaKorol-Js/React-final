import { Link } from "react-router";
export default function NotFoundPage() {
  return (
    <div>
      <section>
        <h1>Page is not found</h1>
        <p>
          <Link to="/">Please return to main page</Link>
        </p>
      </section>
    </div>
  );
}
