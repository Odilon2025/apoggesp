import { Navigate, useLocation, useParams } from "react-router-dom";

export default function WikiLegacyRedirect() {
  const { slug } = useParams();
  const { search, hash } = useLocation();
  return <Navigate to={`/wiki${slug ? `/${encodeURIComponent(slug)}` : ""}${search}${hash}`} replace />;
}