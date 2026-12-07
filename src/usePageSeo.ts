import { createContext, useContext, useEffect } from "react";
import { PUBLIC_SITE_ORIGIN } from "../services/site-origin.mjs";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
};

// Per-render collection used only by the static build, without shared request state.
export const PageSeoCaptureContext = createContext<((metadata: PageSeo) => void) | null>(null);

function getOrCreateMeta(selector: string, attribute: "name" | "property", value: string) {
  const existing = document.querySelector<HTMLMetaElement>(selector);
  if (existing) return { element: existing, created: false };
  const element = document.createElement("meta");
  element.setAttribute(attribute, value);
  document.head.appendChild(element);
  return { element, created: true };
}

export function usePageSeo({ title, description, path, image }: PageSeo) {
  title = title.replace(/\bNacional(?: Contabilidade)?$/i, "Polla Coelho");
  const capture = useContext(PageSeoCaptureContext);
  capture?.({ title, description, path, image });
  useEffect(() => {
    const url = `${PUBLIC_SITE_ORIGIN}${path}`;
    const previousTitle = document.title;
    const descriptionMeta = getOrCreateMeta('meta[name="description"]', "name", "description");
    const ogTitle = getOrCreateMeta('meta[property="og:title"]', "property", "og:title");
    const ogDescription = getOrCreateMeta('meta[property="og:description"]', "property", "og:description");
    const ogUrl = getOrCreateMeta('meta[property="og:url"]', "property", "og:url");
    const ogImage = image
      ? getOrCreateMeta('meta[property="og:image"]', "property", "og:image")
      : undefined;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? document.createElement("link");
    const canonicalCreated = !canonical.parentNode;
    const previousCanonical = canonical.href;
    const metaItems = [descriptionMeta, ogTitle, ogDescription, ogUrl, ...(ogImage ? [ogImage] : [])];
    const previousValues = metaItems.map(({ element }) => element.content);

    document.title = title;
    descriptionMeta.element.content = description;
    ogTitle.element.content = title;
    ogDescription.element.content = description;
    ogUrl.element.content = url;
    if (ogImage) ogImage.element.content = `${PUBLIC_SITE_ORIGIN}${image}`;
    canonical.rel = "canonical";
    canonical.href = url;
    if (canonicalCreated) document.head.appendChild(canonical);

    return () => {
      document.title = previousTitle;
      metaItems.forEach((item, index) => {
        if (item.created) item.element.remove();
        else item.element.content = previousValues[index];
      });
      if (canonicalCreated) canonical.remove();
      else canonical.href = previousCanonical;
    };
  }, [description, image, path, title]);
}
