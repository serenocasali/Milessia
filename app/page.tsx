"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Masonry from "react-masonry-css";
import { ShoppingBag, ChevronDown, Heart, User, Search, X } from "lucide-react";
import Link from "next/link";
import { FILTER_CONFIG } from "@/lib/filters";
import PinterestMoodboardClient from "@/components/PinterestMoodboardClient";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";

const colors = {
  black: "#0A0A0A",
  offWhite: "#F5F5F0",
  terracotta: "#C7522A",
  gold: "#D4AF37",
  darkGrey: "#2A2A2A",
  midGrey: "#8B8B8B",
  lightGrey: "#D4D4D4",
};

function useScrollHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return scrolled;
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const [isPflanzenOpen, setIsPflanzenOpen] = useState(false);
  const [isToepfeOpen, setIsToepfeOpen] = useState(false);
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<{ [key: string]: boolean }>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const { cartItems, cartCount, cartTotal, updateQuantity, removeFromCart } = useCart();
  const { wishlistCount } = useWishlist();

  // Meist gesuchte Begriffe
  const popularSearches = [
    'Monstera',
    'Grandeur',
    'Petite',
    'Töpfe Minimal',
    'Winter 25',
    'Hotel Marrakech',
  ];
  const showSearchBar =
    activeDropdown === "pflanzen" ||
    activeDropdown === "toepfe" ||
    activeDropdown === "explore";

  useEffect(() => {
    // Set active dropdown when any opens
    if (isPflanzenOpen) setActiveDropdown("pflanzen");
    else if (isToepfeOpen) setActiveDropdown("toepfe");
    else if (isExploreOpen) setActiveDropdown("explore");
    else setActiveDropdown(null);
  }, [isPflanzenOpen, isToepfeOpen, isExploreOpen]);


  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
        setMobileOpen({});
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ESC Key zum Schließen des Search Overlays
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setSearchQuery('');
      }
    };

    if (searchOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [searchOpen]);

  // Body Scroll verhindern wenn Search offen ist
  useEffect(() => {
    if (searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [searchOpen]);

  const closeOverlay = () => {
    setIsPflanzenOpen(false);
    setIsToepfeOpen(false);
    setIsExploreOpen(false);
    setActiveDropdown(null);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-black"
        onMouseLeave={closeOverlay}
      >
        {/* Main Navigation Bar */}
        <div className="relative flex items-center justify-between px-6 md:px-10 py-4">
        {/* Left Navigation */}
        <div className="hidden lg:flex items-center gap-6 md:gap-8">
          <Link
            href="/winter-25"
            className="font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black hover:border hover:border-black hover:px-2 hover:py-1 transition-all duration-200"
          >
            Winter 25
          </Link>

          {/* Pflanzen Dropdown (replaces Collections) */}
          <div
            className="relative nav-dropdown"
            onMouseEnter={() => setIsPflanzenOpen(true)}
            onMouseLeave={() => setIsPflanzenOpen(false)}
          >
            <button className="font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black hover:border hover:border-black hover:px-2 hover:py-1 transition-all duration-200 flex items-center gap-1">
              Pflanzen
              <ChevronDown
                size={12}
                className={`transition-transform duration-200 ${isPflanzenOpen ? "rotate-180" : ""}`}
              />
            </button>
            {/* Small dropdown indicator (optional) */}
            {isPflanzenOpen && (
              <div className="dropdown-menu left-0 opacity-0 pointer-events-none">
                <div className="dropdown-content">
                  <Link href="/pflanzen/all" className="dropdown-item main-item">
                    Alle Pflanzen
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Töpfe Dropdown */}
          <div
            className="relative nav-dropdown"
            onMouseEnter={() => setIsToepfeOpen(true)}
            onMouseLeave={() => setIsToepfeOpen(false)}
          >
            <button className="font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black hover:border hover:border-black hover:px-2 hover:py-1 transition-all duration-200 flex items-center gap-1">
              Töpfe
              <ChevronDown
                size={12}
                className={`transition-transform duration-200 ${isToepfeOpen ? "rotate-180" : ""}`}
              />
            </button>
            {/* Small dropdown indicator (optional) */}
            {isToepfeOpen && (
              <div className="dropdown-menu left-0 opacity-0 pointer-events-none">
                <div className="dropdown-content">
                  <Link href="/toepfe/all" className="dropdown-item main-item">
                    ALLE TÖPFE
                  </Link>
                  
                  <div className="border-t border-gray-300 my-3" />

                  <p className="text-xs uppercase tracking-wider text-gray-600 mb-4">
                    DISCOVER
                  </p>
                  
                  <Link href="/toepfe/sicilia" className="dropdown-item">
                    SICILIA
                  </Link>
                  
                  <Link href="/toepfe/studio" className="dropdown-item">
                    STUDIO
                  </Link>
                  
                  <Link href="/toepfe/minimal" className="dropdown-item">
                    MINIMAL
                  </Link>
                  
                  <Link href="/toepfe/vintage" className="dropdown-item">
                    VINTAGE
                  </Link>
                  
                  <Link href="/toepfe/essentials" className="dropdown-item">
                    ESSENTIALS
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Explore Dropdown */}
          <div
            className="relative nav-dropdown"
            onMouseEnter={() => setIsExploreOpen(true)}
            onMouseLeave={() => setIsExploreOpen(false)}
          >
            <button className="font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black hover:border hover:border-black hover:px-2 hover:py-1 transition-all duration-200 flex items-center gap-1">
              Explore
              <ChevronDown
                size={12}
                className={`transition-transform duration-200 ${isExploreOpen ? "rotate-180" : ""}`}
              />
            </button>
            {/* Small dropdown indicator (optional) */}
            {isExploreOpen && (
              <div className="dropdown-menu left-0 opacity-0 pointer-events-none">
                <div className="dropdown-content">
                  <Link href="/explore" className="dropdown-item main-item">
                    ALLE PRODUKTE
                  </Link>
                  
                  <p className="text-xs text-gray-600 mt-4">
                    Zufällige Auswahl aus allen Kollektionen
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          aria-label="Menu"
          className="lg:hidden h-6 w-6 flex flex-col justify-center gap-1"
          onClick={() => setOpen((v) => !v)}
        >
          <div
            className="h-px w-full bg-black transition-all duration-200"
            style={{
              transform: open ? "rotate(45deg) translateY(6px)" : "none",
            }}
          />
          <div
            className="h-px w-full bg-black transition-all duration-200"
            style={{ opacity: open ? 0 : 1 }}
          />
          <div
            className="h-px w-full bg-black transition-all duration-200"
            style={{
              transform: open ? "rotate(-45deg) translateY(-6px)" : "none",
            }}
          />
        </button>

        {/* Center Logo - Absolutely Positioned */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 font-playfair text-[18px] font-bold uppercase tracking-[0.2em] text-black hover:opacity-70 transition-opacity"
        >
          MILESSIA
        </Link>

        {/* Right Navigation */}
        <div className="flex items-center gap-4 md:gap-6">
          <Link
            href="/client-services"
            className="hidden lg:block font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black hover:opacity-60 transition-opacity duration-200"
          >
            Client Services
          </Link>

          {/* Collection Links */}
          <Link
            href="/c/plants"
            className="hidden lg:block font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black hover:opacity-60 transition-opacity duration-200"
          >
            Collections
          </Link>

          <Link
            href="/cart"
            className="hidden lg:block font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black hover:opacity-60 transition-opacity duration-200"
          >
            Cart
          </Link>

          <Link
            href="/login"
            className="hidden lg:block font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black hover:opacity-60 transition-opacity duration-200"
          >
            Login
          </Link>

          {/* Search Icon */}
          <button 
            onClick={() => setSearchOpen(true)}
            className="nav-icon p-2 hover:opacity-60 transition-opacity duration-200"
            aria-label="Search"
          >
            <svg 
              width="22" 
              height="22" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5"
              className="text-black"
            >
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
          </button>

          {/* Wishlist - Bookmark Icon */}
          <Link
            href="/wishlist"
            className="nav-icon relative p-2 hover:opacity-60 transition-opacity duration-200"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-black"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="nav-badge">{wishlistCount}</span>
            )}
          </Link>

          {/* Cart with Orange Badge */}
          <div className="relative">
            <button 
              onClick={() => setCartOpen(true)}
              className="nav-icon p-2 hover:opacity-60 transition-opacity duration-200"
            >
              <ShoppingBag
                size={22}
                strokeWidth={1.5}
                className="text-black"
              />
            </button>
            {cartCount > 0 && (
              <div className="absolute -top-2 -right-2 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center z-10">
                <span className="text-white text-xs font-bold">
                  {cartCount}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

        {/* Search Bar */}
        {showSearchBar && (
          <div className="border-t border-[#E5E5E5] bg-[#F2F2F2] px-6 md:px-10 py-3 transition-opacity duration-300">
            <div className="relative max-w-md">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]"
              />
              <input
                type="text"
                placeholder="WHAT ARE YOU LOOKING FOR?"
                className="w-full pl-10 pr-4 py-2 font-dmsans text-[11px] uppercase tracking-[0.15em] placeholder-[#999] border-none focus:outline-none bg-transparent"
              />
            </div>
          </div>
        )}

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-[#E5E5E5] max-h-[80vh] overflow-y-auto">
          <div className="px-10 py-4 flex flex-col gap-2">
            <Link
              href="/cart"
              className="font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black py-2"
              onClick={() => setOpen(false)}
            >
              Cart
            </Link>
            <Link
              href="/c/plants"
              className="font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black py-2"
              onClick={() => setOpen(false)}
            >
              Collections
            </Link>
            <Link
              href="/winter-25"
              className="font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black py-2"
              onClick={() => setOpen(false)}
            >
              Winter 25
            </Link>

            <div>
              <button
                className="w-full flex items-center justify-between font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black py-2"
                onClick={() =>
                  setMobileOpen({ ...mobileOpen, pflanzen: !mobileOpen.pflanzen })
                }
              >
                Pflanzen
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${
                    mobileOpen.pflanzen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileOpen.pflanzen && (
                <div className="pl-4 py-2 space-y-1">
                  <Link
                    href="/pflanzen/all"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Alle Pflanzen
                  </Link>
                  <Link
                    href="/pflanzen/hotel-marrakech"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Hotel Marrakech
                  </Link>
                  <Link
                    href="/pflanzen/berlin-loft"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Berlin Loft
                  </Link>
                  <Link
                    href="/pflanzen/rio-de-janeiro-studio"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Rio de Janeiro Studio
                  </Link>
                  <Link
                    href="/pflanzen/palermo-sharehouse"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Palermo Sharehouse
                  </Link>
                  <Link
                    href="/pflanzen/copenhagen-atelier"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Copenhagen Atelier
                  </Link>
                  <Link
                    href="/pflanzen/fundus-oase"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Fundus Oase
                  </Link>
                </div>
              )}
            </div>

            <div>
              <button
                className="w-full flex items-center justify-between font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black py-2"
                onClick={() =>
                  setMobileOpen({ ...mobileOpen, toepfe: !mobileOpen.toepfe })
                }
              >
                Töpfe
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${
                    mobileOpen.toepfe ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileOpen.toepfe && (
                <div className="pl-4 py-2 space-y-1">
                  <Link
                    href="/toepfe"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Alle Töpfe
                  </Link>
                  <Link
                    href="/toepfe/sicilia"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Sicilia
                  </Link>
                  <Link
                    href="/toepfe/studio"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Studio
                  </Link>
                  <Link
                    href="/toepfe/minimal"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Minimal
                  </Link>
                  <Link
                    href="/toepfe/vintage"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Vintage
                  </Link>
                  <Link
                    href="/toepfe/essentials"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Essentials
                  </Link>
                </div>
              )}
            </div>

            <div>
              <button
                className="w-full flex items-center justify-between font-dmsans text-[11px] font-medium uppercase tracking-[0.15em] text-black py-2"
                onClick={() =>
                  setMobileOpen({ ...mobileOpen, explore: !mobileOpen.explore })
                }
              >
                Explore
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${
                    mobileOpen.explore ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileOpen.explore && (
                <div className="pl-4 py-2 space-y-1">
                  <Link
                    href="/explore/special-projects"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Special Projects
                  </Link>
                  <Link
                    href="/explore/milessia-world"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Milessia World
                  </Link>
                  <Link
                    href="/explore/our-commitment"
                    className="block font-dmsans text-[11px] uppercase tracking-[0.15em] text-black py-1"
                    onClick={() => setOpen(false)}
                  >
                    Our Commitment
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      </nav>

      {/* Hover Overlay System */}
      {activeDropdown && (
        <div className="fixed inset-0 z-[999] pointer-events-none">
          {/* Gray Overlay Background */}
          <div
            className="absolute inset-0 bg-black/40 transition-opacity duration-300"
            style={{ pointerEvents: "auto" }}
            onClick={closeOverlay}
          />

          {/* Content Container */}
          <div
            className="absolute inset-0 flex"
            style={{ pointerEvents: "none" }}
            onMouseLeave={closeOverlay}
          >
            {/* Left Sidebar - Subcategories */}
            <div
              className="w-[320px] bg-white border-r border-black relative z-10"
              style={{ pointerEvents: "auto" }}
            >
              {/* Dropdown Header */}
              <div className="px-6 py-4 border-b border-black">
                <button onClick={closeOverlay}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Subcategories List */}
              <div className="pt-8 px-8 pb-8">
                {activeDropdown === "pflanzen" && (
                  <div className="space-y-6">
                    <Link
                      href="/pflanzen/all"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Discover
                    </Link>
                    <Link
                      href="/pflanzen/hotel-marrakech"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Hotel Marrakech
                    </Link>
                    <Link
                      href="/pflanzen/berlin-loft"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Berlin Loft
                    </Link>
                    <Link
                      href="/pflanzen/rio-de-janeiro-studio"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Rio de Janeiro Studio
                    </Link>
                    <Link
                      href="/pflanzen/palermo-sharehouse"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Palermo Sharehouse
                    </Link>
                    <Link
                      href="/pflanzen/copenhagen-atelier"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Copenhagen Atelier
                    </Link>
                    <Link
                      href="/pflanzen/fundus-oase"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Fundus Oase
                    </Link>
                  </div>
                )}

                {activeDropdown === "toepfe" && (
                  <div className="space-y-6">
                    <Link
                      href="/toepfe"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Discover
                    </Link>
                    <Link
                      href="/toepfe/sicilia"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Sicilia
                    </Link>
                    <Link
                      href="/toepfe/studio"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Studio
                    </Link>
                    <Link
                      href="/toepfe/minimal"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Minimal
                    </Link>
                    <Link
                      href="/toepfe/vintage"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Vintage
                    </Link>
                    <Link
                      href="/toepfe/essentials"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Essentials
                    </Link>
                  </div>
                )}

                {activeDropdown === "explore" && (
                  <div className="space-y-6">
                    <Link
                      href="/explore"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Discover
                    </Link>
                    <Link
                      href="/explore/special-projects"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Special Projects
                    </Link>
                    <Link
                      href="/explore/milessia-world"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Milessia World
                    </Link>
                    <Link
                      href="/explore/our-commitment"
                      className="block font-dmsans text-[13px] uppercase tracking-[0.1em] text-black hover:opacity-60 transition-opacity"
                      onClick={closeOverlay}
                    >
                      Our Commitment
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side - Lifestyle Image */}
            <div
              className="flex-1 bg-gray-200 relative"
              style={{ pointerEvents: "auto" }}
            >
              {/* Lifestyle Image Placeholder */}
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                <span className="font-dmsans text-sm text-gray-600 uppercase tracking-wider">
                  Lifestyle Image
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {cartOpen && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-30 z-40"
            onClick={() => setCartOpen(false)}
          />

          {/* Cart Sidebar - 1/3 rechts */}
          <div className="fixed top-0 right-0 h-full w-full lg:w-1/3 bg-white z-50 flex flex-col">
            
            {/* Header - Orange */}
            <div className="bg-orange-500 flex items-center justify-between px-6 h-[48px]">
              <h2 className="text-white text-sm font-bold uppercase tracking-wider">
                CART ({cartCount})
              </h2>
              <button 
                onClick={() => setCartOpen(false)}
                className="text-white hover:opacity-80"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items - Scrollable */}
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-sm text-gray-600 mb-4">
                    Dein Warenkorb ist leer
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="text-sm underline hover:opacity-60"
                  >
                    Weiter einkaufen
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="border border-black p-4">
                      <div className="flex gap-4">
                        <div className="w-20 h-24 bg-gray-100 flex-shrink-0 flex items-center justify-center">
                          <span className="text-xs text-gray-400">IMAGE</span>
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-sm font-bold mb-1">{item.name}</h3>
                          <p className="text-xs text-gray-600 mb-2">
                            Size: {item.size}
                          </p>
                          <p className="text-sm font-medium mb-3">
                            CHF {item.price}
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 border border-black flex items-center justify-center hover:bg-gray-100"
                            >
                              -
                            </button>
                            <span className="text-sm font-medium w-8 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 border border-black flex items-center justify-center hover:bg-gray-100"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="hover:opacity-60"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer - Sticky */}
            {cartItems.length > 0 && (
              <div className="border-t border-black p-6 bg-white">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span>Zwischensumme</span>
                    <span>CHF {cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Versand</span>
                    <span>KOSTENLOS</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-3 border-t border-black">
                    <span>TOTAL</span>
                    <span>CHF {cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Link
                    href="/cart"
                    onClick={() => setCartOpen(false)}
                    className="block w-full border-2 border-black bg-white text-black text-center py-3 text-xs font-bold uppercase tracking-wider hover:bg-gray-100 transition-colors"
                  >
                    WARENKORB ANSEHEN
                  </Link>
                  
                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="block w-full bg-black text-white text-center py-3 text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
                  >
                    ZUR KASSE
                  </Link>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <>
          {/* Overlay - Startet UNTER dem Header */}
          <div 
            className="fixed top-[64px] left-0 right-0 bottom-0 bg-black bg-opacity-50 z-40"
            onClick={() => {
              setSearchOpen(false);
              setSearchQuery('');
            }}
          />

          {/* Search Panel - Startet UNTER dem Header */}
          <div className="fixed top-[64px] left-0 right-0 bg-white z-40 shadow-xl h-[calc(100vh-64px)] flex flex-col">
            
            {/* Search Header */}
            <div className="border-b border-black flex-shrink-0">
              <div className="max-w-7xl mx-auto px-6 py-6 flex items-center gap-4">
                
                {/* Search Icon */}
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  className="flex-shrink-0 text-black"
                >
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
                
                {/* Search Input */}
                <input
                  type="text"
                  placeholder="WHAT ARE YOU LOOKING FOR?"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 text-base uppercase tracking-wider border-none outline-none bg-transparent placeholder:text-gray-400 text-black"
                />
                
                {/* Close Button */}
                <button 
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="hover:opacity-60 transition-opacity"
                >
                  <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    className="text-black"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Search Content - Mit max-height für Scrolling */}
            <div className="max-w-7xl mx-auto px-6 py-8 flex-1 overflow-y-auto">
              
              {/* Wenn KEIN Search Query */}
              {!searchQuery && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-black">
                    MOST SEARCHED
                  </h3>
                  
                  <div className="space-y-3">
                    {popularSearches.map((term) => (
                      <button
                        key={term}
                        onClick={() => {
                          setSearchQuery(term);
                          // Hier später: Suche ausführen
                        }}
                        className="block w-full text-left text-sm hover:opacity-60 transition-opacity text-black"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Wenn Search Query vorhanden */}
              {searchQuery && (
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-600 mb-6">
                    Searching for "{searchQuery}"...
                  </p>
                  
                  {/* Search Results Grid */}
                  {searchResults.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {searchResults.map((result, i) => (
                        <Link
                          key={i}
                          href={`/pflanzen/${result.handle || 'monstera-deliciosa'}`}
                          className="border border-black group cursor-pointer"
                          onClick={() => setSearchOpen(false)}
                        >
                          <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center">
                            <span className="text-gray-400 text-sm">RESULT {i + 1}</span>
                          </div>
                          <div className="bg-white p-6 text-center">
                            <h4 className="text-sm font-bold uppercase tracking-wide mb-2 text-black">
                              {result.name || 'PLANT NAME'}
                            </h4>
                            <p className="text-sm text-black">CHF {result.price || '450'}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    /* No Results */
                    searchQuery.length > 2 ? (
                      <div className="text-center py-12">
                        <p className="text-sm text-gray-600">
                          No results found for "{searchQuery}"
                        </p>
                        <button 
                          onClick={() => setSearchQuery('')}
                          className="mt-4 text-sm underline hover:opacity-60 text-black"
                        >
                          Clear search
                        </button>
                      </div>
                    ) : (
                      /* Placeholder Results wenn Query kurz */
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                          <Link
                            key={i}
                            href={`/pflanzen/monstera-deliciosa`}
                            className="border border-black group cursor-pointer"
                            onClick={() => setSearchOpen(false)}
                          >
                            <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center">
                              <span className="text-gray-400 text-sm">RESULT {i}</span>
                            </div>
                            <div className="bg-white p-6 text-center">
                              <h4 className="text-sm font-bold uppercase tracking-wide mb-2 text-black">
                                MONSTERA DELICIOSA
                              </h4>
                              <p className="text-sm text-black">CHF 450</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}

function HeroCarousel() {
  const slides = [
    { title: "Living with Icons", gradient: "linear-gradient(180deg, #F5F5F0 0%, #E8E8E0 100%)" },
    { title: "The Third Space", gradient: "linear-gradient(180deg, #D4D4CC 0%, #C8C8C0 100%)" },
    { title: "Rooted in the City", gradient: "linear-gradient(180deg, #B8B8B0 0%, #A8A8A0 100%)" },
  ];
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="top" className="relative h-[100vh] w-full overflow-hidden">
      {slides.map((s, i) => (
        <div key={i} className={`absolute inset-0 transition-opacity duration-[1000ms] ${i === active ? "opacity-100" : "opacity-0"}`} style={{ backgroundImage: s.gradient }} />
      ))}

      <div className="relative z-10 flex h-full items-center justify-center text-center px-0">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl"
        >
          <h1 className="font-playfair text-5xl md:text-[88px] lg:text-9xl font-medium tracking-[0.02em] text-white drop-shadow-md">
            {slides[active].title}
          </h1>
        </motion.div>
      </div>

      {/* Hero CTA Buttons */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-[100px] z-10">
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/pflanzen/all"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-[4px] border border-black bg-white px-[28px] py-[14px] font-['Arial'] text-[14px] font-bold uppercase tracking-[0.14em] text-black leading-none whitespace-nowrap"
          >
            <span className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
              SHOP PLANTS
            </span>
            <span className="absolute left-0 top-full w-full text-center transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
              SHOP PLANTS
            </span>
          </Link>
          <Link
            href="/winter-25"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-[4px] border border-black bg-white px-[28px] py-[14px] font-['Arial'] text-[14px] font-bold uppercase tracking-[0.14em] text-black leading-none whitespace-nowrap"
          >
            <span className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
              WINTER COLLECTION
            </span>
            <span className="absolute left-0 top-full w-full text-center transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
              WINTER COLLECTION
            </span>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              i === active ? "bg-white" : "bg-white/50"
            }`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-black/30" />
    </section>
  );
}

function ManifestoSection() {
  return (
    <section className="bg-[var(--milessia-black)] text-white">
      <div className="max-w-7xl mx-auto py-16 md:py-24 lg:py-32 px-5 md:px-10 lg:px-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-playfair text-[52px] font-medium leading-[1.2]">
            NICHT DEKORATION.
            <br />
            ARCHITEKTUR.
          </h2>
          <p className="mt-8 font-inter text-[20px] font-light leading-[1.8]">
            Deine Pflanzen sind nicht da,
            <br />
            um deinen Raum zu füllen.
            <br />
            <br />
            Sie sind da,
            <br />
            um ihn zu definieren.
            <br />
            <br />
            Jede Pflanze ein Statement.
            <br />
            Jeder Raum eine Story.
            <br />
            <br />
            Willkommen im Studio.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ThreeWorldsModule() {
  const worlds = [
    { title: "Creative Chaos", style: "creative-chaos", gradient: "linear-gradient(180deg, #C7522A 0%, #E2725B 100%)" },
    { title: "Urban Edge", style: "urban-edge", gradient: "linear-gradient(180deg, #1A1A1A 0%, #3A3A3A 100%)" },
    { title: "Vintage Soul", style: "vintage-soul", gradient: "linear-gradient(180deg, #D4AF37 0%, #F4E5C3 100%)" },
  ];
  return (
    <section id="worlds" className="w-screen">
      <div className="w-screen">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {worlds.map((w) => (
            <a key={w.title} href={`/shop?style=${encodeURIComponent(w.style!)}`} className="block group">
              <div className="relative h-[75vh] overflow-hidden transition duration-300 hover:brightness-105" style={{ backgroundImage: w.gradient }}>
                <div className="absolute left-1/2 -translate-x-1/2 bottom-[60px] md:bottom-20 flex items-center justify-center">
                  <div className="group relative inline-flex items-center justify-center overflow-hidden rounded-[4px] border border-black bg-white px-[28px] py-[14px] font-['Arial'] text-[14px] font-bold uppercase tracking-[0.14em] text-black leading-none whitespace-nowrap">
                    <span className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                      {w.title.toUpperCase()}
                    </span>
                    <span className="absolute left-0 top-full w-full text-center transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                      {w.title.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExploreCollectionSlider() {
  const items = [
    { name: "Monstera Deliciosa", gradient: "linear-gradient(180deg, #2D5016 0%, #4A7C2C 100%)" },
    { name: "Strelitzia", gradient: "linear-gradient(180deg, #1B4D3E 0%, #2E6B5A 100%)" },
    { name: "Ficus Lyrata", gradient: "linear-gradient(180deg, #3D5A2C 0%, #5A7A3C 100%)" },
  ];

  return (
    <section id="collection" className="bg-white">
      <div className="max-w-7xl mx-auto py-16 md:py-24 lg:py-32 px-5 md:px-10 lg:px-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-playfair text-[42px] font-normal tracking-[0.08em] text-[var(--milessia-black)] mb-[60px] text-center uppercase"
        >
          COLLECTION
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
          {items.map((it) => (
            <div key={it.name} className="flex flex-col">
              <a href={`/shop?plant=${encodeURIComponent(it.name)}`} className="relative w-full border border-[#E5E5E5] overflow-hidden group" style={{ aspectRatio: "3/4", backgroundImage: it.gradient }}>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-[60px] group relative inline-flex items-center justify-center overflow-hidden rounded-[4px] border border-black bg-white px-[28px] py-[14px] font-['Arial'] text-[14px] font-bold uppercase tracking-[0.14em] text-black leading-none whitespace-nowrap">
                    <span className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                      VIEW PLANT
                    </span>
                    <span className="absolute left-0 top-full w-full text-center transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                      VIEW PLANT
                    </span>
                  </div>
                </div>
              </a>
              <h3 className="mt-4 font-dmsans text-[20px] font-light uppercase tracking-[0.15em]">{it.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PinterestMoodboard() {
  // Build curated 20 slots with exactly 12 images and 8 empty slots
  const gradientPool = [
    "linear-gradient(180deg, #2D5016 0%, #4A7C2C 100%)",
    "linear-gradient(180deg, #1B4D3E 0%, #2E6B5A 100%)",
    "linear-gradient(180deg, #3D5A2C 0%, #5A7A3C 100%)",
    "linear-gradient(180deg, #C7522A 0%, #E2725B 100%)",
    "linear-gradient(180deg, #B25C3A 0%, #E09E73 100%)",
    "linear-gradient(180deg, #1A1A1A 0%, #3A3A3A 100%)",
    "linear-gradient(180deg, #444444 0%, #777777 100%)",
  ];
  // Exact height distribution: 5 short(220), 4 medium(350), 3 tall(480)
  const heightsPool = [
    ...Array(5).fill(220),
    ...Array(4).fill(350),
    ...Array(3).fill(480),
  ];
  // Simple shuffle
  for (let i = heightsPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [heightsPool[i], heightsPool[j]] = [heightsPool[j], heightsPool[i]];
  }

  type GridItem = { image: string | null; height: number };
  const slots: GridItem[] = Array.from({ length: 20 }).map(() => ({ image: null, height: 300 }));
  // Pick 12 indices to place images
  const indices = Array.from({ length: 20 }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  const imageIndices = indices.slice(0, 12);
  imageIndices.forEach((idx, i) => {
    slots[idx] = {
      image: gradientPool[i % gradientPool.length],
      height: heightsPool[i % heightsPool.length] ?? 350,
    };
  });
  // Assign varied heights to empty slots as well for organic rhythm
  indices.slice(12).forEach((idx) => {
    const h = [220, 350, 480][Math.floor(Math.random() * 3)];
    slots[idx].height = h;
  });

  const breakpoints = { default: 5, 1280: 5, 1024: 4, 640: 2 };

  return (
    <section id="discover" className="bg-[var(--milessia-offwhite)] w-screen">
      <div className="w-screen py-16 md:py-24 lg:py-32 px-0">
        <Masonry
          breakpointCols={breakpoints}
          className="flex w-screen -ml-2"
          columnClassName="pl-2 bg-clip-padding"
        >
          {slots.map((item, i) => (
            <div key={i} className="mb-2 overflow-hidden">
              {item.image ? (
                <div
                  className="relative w-full"
                  style={{
                    height: `${item.height}px`,
                    backgroundImage: item.image,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
              ) : (
                <div
                  className="relative w-full"
                  style={{ height: `${item.height}px`, backgroundColor: "#F5F5F0" }}
                />
              )}
            </div>
          ))}
        </Masonry>
      </div>
    </section>
  );
}

function VideoSection() {
  return (
    <section id="video" className="relative h-[80vh] w-full overflow-hidden bg-black">
      <div className="absolute inset-0 bg-black" />
      <video className="absolute inset-0 h-full w-full object-cover opacity-80" autoPlay muted loop playsInline />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="relative z-10 h-full w-full">
        <div className="absolute left-10 bottom-10">
          <h2 className="font-playfair text-white text-4xl md:text-5xl">Milessia Studio</h2>
        </div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-inter text-white/60">Video kommt hier</span>
      </div>
    </section>
  );
}

function BrandPillars() {
  // Config-driven for easy CMS replacement
  const pillars = [
    { title: "Curated by Obsession", desc: "Jede Pflanze wird geprüft und mit Liebe ausgewählt", icon: "/vercel.svg" },
    { title: "Rare Studio Editions", desc: "Limited Drops. Seltene Stücke. Keine Massenware.", icon: "/globe.svg" },
    { title: "Delivered to Your Door", desc: "Schweizweit in maximal 6 Wochen. Safe verpackt.", icon: "/window.svg" },
  ];
  return (
    <section id="pillars" className="bg-white">
      <div className="max-w-7xl mx-auto py-16 md:py-24 lg:py-32 px-5 md:px-10 lg:px-20 text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {pillars.map((p) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="px-6"
            >
              <div className="mx-auto h-14 w-14 relative mb-4">
                <Image src={p.icon} alt="" fill className="object-contain" />
              </div>
              <h3 className="font-dmsans text-[16px] uppercase tracking-[0.2em] font-medium">{p.title}</h3>
              <p className="font-inter text-[14px] font-light leading-[1.7] text-[var(--milessia-darkGrey)] mt-2">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok = /.+@.+\..+/.test(email);
    if (!ok) {
      setError("Please enter a valid email");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <section id="newsletter" className="bg-[var(--milessia-black)] text-white">
      <div className="max-w-3xl mx-auto py-16 md:py-24 lg:py-32 px-5 md:px-10 lg:px-20 text-center">
        <h2 className="font-playfair text-[42px] font-normal leading-[1.2] tracking-[0.05em]">Join our Passion</h2>
        <p className="font-inter text-[16px] font-light leading-[1.7] mt-4 text-white/80">Be first to know about new drops, rare editions, and plant inspiration.</p>
        {!submitted ? (
          <form onSubmit={onSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full sm:w-96 px-4 py-3 rounded-sm text-black outline-none"
            />
            <button
              type="submit"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-[4px] border border-black bg-white px-[28px] py-[14px] font-['Arial'] text-[14px] font-bold uppercase tracking-[0.14em] text-black leading-none whitespace-nowrap"
            >
              <span className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                Join
              </span>
              <span className="absolute left-0 top-full w-full text-center transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                Join
              </span>
            </button>
          </form>
        ) : (
          <p className="font-inter text-lg mt-8">Thank you — you’re on the list.</p>
        )}
        {error && <p className="mt-3 text-red-300 font-inter text-sm">{error}</p>}
        <p className="font-inter text-sm mt-8 opacity-80">Instagram: @milessia</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-20 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-inter text-sm text-[var(--milessia-midGrey)]">© {new Date().getFullYear()} MILESSIA</p>
        <nav className="flex items-center gap-6 font-inter text-sm">
          <a href="#drops" className="hover:opacity-80">Shop</a>
          <a href="#top" className="hover:opacity-80">About</a>
          <a href="#newsletter" className="hover:opacity-80">Contact</a>
          <a href="#" className="hover:opacity-80">Terms</a>
          <a href="#" className="hover:opacity-80">Privacy</a>
        </nav>
        </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="bg-white text-[var(--milessia-black)]">
      <Navigation />
      <main className="pt-[140px]">
        <HeroCarousel />
        <ThreeWorldsModule />
        <ExploreCollectionSlider />
        <VideoSection />
        <PinterestMoodboardClient>
          <PinterestMoodboard />
        </PinterestMoodboardClient>
        <ManifestoSection />
        <BrandPillars />
        <NewsletterSignup />
      </main>
      <Footer />
    </div>
  );
}
