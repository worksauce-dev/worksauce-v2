import { Landing } from "../components/landing/Landing";
import { usePageSEO } from "../hooks/usePageSEO";

export function LandingPage() {
  usePageSEO({
    title: "워크소스 | 지속가능한 인재 채용 관리",
    description:
      "지원자 직무실행유형 검사 서비스. 검사 이메일 발송, AI 기반 직무적합성 분석, 유형별 면접질문 및 온보딩 가이드 제공. 크레딧 기반 과금.",
    keywords: "워크소스, 직무실행유형, 검사, 채용, 인재, 면접, 온보딩",
    ogTitle: "워크소스 | 지속가능한 인재 채용 관리",
    ogDescription:
      "지원자 직무실행유형 검사 서비스. 검사 이메일 발송, AI 기반 직무적합성 분석, 유형별 면접질문 및 온보딩 가이드 제공. 크레딧 기반 과금.",
  });

  return <Landing />;
}
