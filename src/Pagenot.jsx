import { Link } from "react-router";

export default function Pagenot() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1> Page Not Found</h1>
      <div>
        <Link className="hello" to="/">
          Go To Home Page
        </Link>
      </div>
      <img className="img1" src="404-error-page-templates.jpg" alt="" />
    </div>
  );
}
