import { Link } from "react-router-dom";
import { ArrowLeft } from "../ui/Icons";

interface NotFoundProps {
  title?: string;
  text?: string;
}

export const NotFound = ({
  title = "Page not found",
  text = "The page you were looking for has moved or no longer exists.",
}: NotFoundProps) => (
  <section className="notfound">
    <div className="shell notfound__inner">
      <p className="eyebrow">404</p>
      <h1 className="notfound__title">{title}</h1>
      <p className="notfound__text">{text}</p>
      <div className="notfound__actions">
        <Link className="btn btn--gold" to="/properties">
          Browse properties
        </Link>
        <Link className="btn btn--ghost" to="/">
          <ArrowLeft size={15} /> Back home
        </Link>
      </div>
    </div>
  </section>
);
