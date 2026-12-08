import { useEffect } from "react";

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · WB Business Intelligence` : "WB · Business Intelligence e Power BI";
  }, [title]);
}
