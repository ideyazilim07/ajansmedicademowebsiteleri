import { useParams, useSearchParams } from "react-router-dom";
import { getClinic } from "../data/clinics";
import type { ClinicData } from "../types/clinic";

export function useClinic(): ClinicData {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const queryClinic = searchParams.get("clinic");

  const resolvedSlug = slug || queryClinic || "";
  return getClinic(resolvedSlug);
}
