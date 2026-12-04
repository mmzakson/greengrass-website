import { Link } from "react-router-dom";
import { ROUTES } from "../routes";

/** Internal link keyed by the old `data-path` name. Unmapped keys render a "#" placeholder anchor. */
export default function SiteLink({ to, children, ...props }) {
  const path = ROUTES[to];
  if (!path) {
    return (
      <a href="#" {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link to={path} {...props}>
      {children}
    </Link>
  );
}
