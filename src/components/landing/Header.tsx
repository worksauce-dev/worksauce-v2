import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../../common/Logo";
import { MdMenu, MdClose } from "react-icons/md";

interface MenuItem {
  href: string;
  label: string;
  isExternal?: boolean;
}

const menuItems: MenuItem[] = [
  {
    href: "https://worksauce.gitbook.io/infomation",
    label: "도움말",
    isExternal: true,
  },
  { href: "/login", label: "로그인 / 회원가입" },
];

interface MenuLinkProps {
  item: MenuItem;
  isMobile: boolean;
  onClose: () => void;
}

const MenuLink = ({ item, isMobile, onClose }: MenuLinkProps) => {
  const commonClasses = `block transition-all duration-200 ${
    isMobile
      ? "py-4 px-6 text-base w-full text-left text-gray-700 hover:bg-orange-50 hover:text-orange-600 hover:translate-x-2 group"
      : "py-2 px-4 rounded-md text-gray-800 hover:bg-orange-500 hover:text-white hover:scale-105 active:scale-95"
  }`;

  if (item.isExternal) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClose}
        className={commonClasses}
      >
        <span className="flex items-center justify-between">
          {item.label}
          {isMobile && (
            <svg
              className="w-4 h-4 opacity-40 group-hover:opacity-70 transition-opacity"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          )}
        </span>
      </a>
    );
  }

  return (
    <Link to={item.href} onClick={onClose} className={commonClasses}>
      <span className="flex items-center justify-between">
        {item.label}
        {isMobile && (
          <svg
            className="w-4 h-4 opacity-40 group-hover:opacity-70 transition-all duration-200 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        )}
      </span>
    </Link>
  );
};

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // 메뉴 외부 클릭 감지
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="z-[99] bg-white w-full fixed top-0 shadow-sm py-3">
      <nav className="mx-auto px-6 flex justify-between items-center container">
        <Logo className="h-8 w-auto" />

        <div className="hidden md:flex space-x-1">
          {menuItems.map((item, index) => (
            <MenuLink
              key={index}
              item={item}
              isMobile={false}
              onClose={() => setIsOpen(false)}
            />
          ))}
        </div>

        <div className="md:hidden relative" ref={menuRef}>
          <button
            className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 ${
              isOpen
                ? "bg-orange-500 text-white"
                : "text-gray-600 hover:text-orange-500 hover:bg-orange-50"
            }`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "메뉴 닫기" : "메뉴 열기"}
          >
            {isOpen ? (
              <MdClose className="w-5 h-5" />
            ) : (
              <MdMenu className="w-6 h-6" />
            )}
          </button>

          {/* 반투명 오버레이 */}
          {isOpen && (
            <div
              className="fixed inset-0 bg-black/20 z-10 animate-in fade-in duration-300"
              onClick={() => setIsOpen(false)}
              style={{ backdropFilter: "blur(4px)" }}
            />
          )}

          {/* 드롭다운 메뉴 */}
          <div
            className={`absolute right-0 top-14 bg-white/95 backdrop-blur-md rounded-2xl overflow-hidden w-64 z-20 shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100 origin-top-right transition-all duration-300 ${
              isOpen
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 -translate-y-4 pointer-events-none"
            }`}
          >
            {/* 상단 그라데이션 헤더 */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-400 px-6 py-4">
              <h3 className="text-white font-semibold text-lg">메뉴</h3>
              <div className="w-8 h-1 bg-white/30 rounded-full mt-2"></div>
            </div>

            {/* 메뉴 아이템들 */}
            <div className="py-2">
              {menuItems.map((item, index) => (
                <MenuLink
                  key={index}
                  item={item}
                  isMobile={true}
                  onClose={() => setIsOpen(false)}
                />
              ))}
            </div>

            {/* 하단 장식 */}
            <div className="px-6 py-4 bg-gray-50/80 border-t border-gray-100">
              <p className="text-xs text-gray-500 text-center">WORKSAUCE</p>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
