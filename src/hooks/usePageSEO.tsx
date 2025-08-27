import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
}

export const usePageSEO = ({
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
}: SEOProps) => {
  useEffect(() => {
    // 페이지 타이틀
    document.title = title;

    // 메타 description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", description);
    }

    // 키워드 (필요시)
    if (keywords) {
      const metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute("content", keywords);
      }
    }

    // Open Graph 태그들
    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute("content", ogTitle || title);
    }

    const ogDescTag = document.querySelector('meta[property="og:description"]');
    if (ogDescTag) {
      ogDescTag.setAttribute("content", ogDescription || description);
    }
  }, [title, description, keywords, ogTitle, ogDescription]);
};
