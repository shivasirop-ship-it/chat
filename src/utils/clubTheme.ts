import { createContext, useContext } from 'react';

export type ClubThemeId = 'obsidian' | 'parchment' | 'emerald';

export interface ClubThemeTokens {
  id: ClubThemeId;
  name: string;
  tagline: string;
  isLight: boolean;
  swatches: [string, string, string];
  metaThemeColor: string;
  bodyBgHex: string;
  bodyInkHex: string;
  particleRgb: [number, number, number];
  particleCoreRgba: string;
  // Shell & Header
  shellClass: string;
  headerClass: string;
  brandClass: string;
  navActiveClass: string;
  navInactiveClass: string;
  navUnderlineClass: string;
  headerHairlineClass: string;
  soundBtnOffClass: string;
  soundBtnOnClass: string;
  userChipClass: string;
  logoutBtnClass: string;
  loginBtnClass: string;
  popoverClass: string;
  mobileDrawerClass: string;
  mobileBarClass: string;
  // Introduction & Shared Surfaces
  heroBackdropStyle: string;
  sectionDividerClass: string;
  surfacePrimaryClass: string;
  surfaceMutedClass: string;
  cardClass: string;
  cardAltClass: string;
  headingClass: string;
  bodyTextClass: string;
  mutedTextClass: string;
  accentTextClass: string;
  accentBorderClass: string;
  primaryCtaClass: string;
  secondaryCtaClass: string;
  footerClass: string;
  newsStripClass: string;
  arenaFrameClass: string;
}

export const CLUB_THEMES: Record<ClubThemeId, ClubThemeTokens> = {
  obsidian: {
    id: 'obsidian',
    name: 'Obsidian Gold',
    tagline: 'Signature midnight arena & imperial gold',
    isLight: false,
    swatches: ['#08080a', '#d4af37', '#E63946'],
    metaThemeColor: '#08080a',
    bodyBgHex: '#08080a',
    bodyInkHex: '#f5f2eb',
    particleRgb: [212, 175, 55],
    particleCoreRgba: 'rgba(255, 240, 185, 0.92)',
    shellClass: 'min-h-screen bg-[#08080a] text-[#f5f2eb] transition-colors duration-300',
    headerClass: 'sticky top-0 z-40 border-b border-[#FCA5A5]/20 bg-[#100B10]/95 backdrop-blur-md transition-colors duration-300',
    brandClass: 'text-[#E63946] hover:text-[#FCA5A5]',
    navActiveClass: 'text-white',
    navInactiveClass: 'text-[#D4D4D8]/75 hover:text-white',
    navUnderlineClass:
      'bg-gradient-to-r from-[#E63946] via-[#FCA5A5] to-[#E63946] shadow-[0_0_10px_rgba(230,57,70,0.65)]',
    headerHairlineClass:
      'bg-gradient-to-r from-[#E63946] via-[#f5dc82] to-[#d4af37]',
    soundBtnOffClass: 'border-[#FCA5A5]/20 bg-[#21131C]/80 text-[#D4D4D8]',
    soundBtnOnClass:
      'border-[#E63946]/65 bg-[#21131C] text-[#FCA5A5] shadow-[0_0_16px_rgba(230,57,70,0.24)]',
    userChipClass: 'border-[#FCA5A5]/25 bg-[#21131C] text-[#D4D4D8]',
    logoutBtnClass:
      'border-[#E63946]/45 bg-[#21131C] text-[#FCA5A5] hover:border-[#FCA5A5] hover:text-white',
    loginBtnClass:
      'bg-gradient-to-r from-[#E63946] to-[#be123c] text-white shadow-[0_4px_18px_rgba(230,57,70,0.38)] hover:from-[#f04754] hover:to-[#E63946]',
    popoverClass:
      'border border-[#FCA5A5]/25 bg-[#100B10]/98 text-[#f5f2eb] shadow-[0_24px_60px_rgba(0,0,0,0.8)]',
    mobileDrawerClass: 'border-t border-[#FCA5A5]/15 bg-[#100B10]',
    mobileBarClass:
      'border-t border-[#FCA5A5]/20 bg-[#100B10]/95 text-[#D4D4D8]',
    heroBackdropStyle:
      'bg-[radial-gradient(ellipse_70%_55%_at_50%_40%,rgba(212,175,55,0.12),transparent_70%)]',
    sectionDividerClass: 'border-[#d4af37]/15',
    surfacePrimaryClass: 'bg-[#08080a] text-[#f5f2eb]',
    surfaceMutedClass: 'bg-[#0b0a08] text-[#f5f2eb]',
    cardClass: 'border-[#d4af37]/25 bg-[#11100d]/95 text-[#f5f2eb]',
    cardAltClass: 'border-white/10 bg-[#12110e]',
    headingClass: 'text-[#f8f5ee]',
    bodyTextClass: 'text-[#d6d0c4]',
    mutedTextClass: 'text-[#beb6a4]',
    accentTextClass: 'text-[#d4af37]',
    accentBorderClass: 'border-[#d4af37]/35',
    primaryCtaClass:
      'bg-gradient-to-r from-[#c79a26] via-[#f0cb65] to-[#d4af37] text-[#08080a] shadow-[0_12px_32px_rgba(212,175,55,0.28)] hover:shadow-[0_16px_40px_rgba(212,175,55,0.4)]',
    secondaryCtaClass:
      'border-[#d4af37]/35 bg-[#12110e]/80 text-[#f5dc82] hover:border-[#d4af37] hover:bg-[#1b1810]',
    footerClass: 'border-t border-[#d4af37]/15 bg-[#060607] text-[#b8b0a0]',
    newsStripClass:
      'border-b border-[#d4af37]/30 bg-gradient-to-r from-[#1a0d12] via-[#13100b] to-[#1a0d12] text-[#f5f2eb]',
    arenaFrameClass: '',
  },
  parchment: {
    id: 'parchment',
    name: 'Royal Parchment',
    tagline: 'Sunlit Oxford vellum, espresso ink & burgundy',
    isLight: true,
    swatches: ['#f4ecdc', '#9a6b16', '#9f1d2c'],
    metaThemeColor: '#f4ecdc',
    bodyBgHex: '#f4ecdc',
    bodyInkHex: '#1f1810',
    particleRgb: [154, 107, 22],
    particleCoreRgba: 'rgba(159, 29, 44, 0.72)',
    shellClass: 'min-h-screen bg-[#f4ecdc] text-[#1f1810] transition-colors duration-300',
    headerClass: 'sticky top-0 z-40 border-b border-[#9a6b16]/25 bg-[#fbf6ea]/95 backdrop-blur-md shadow-xs transition-colors duration-300',
    brandClass: 'text-[#9f1d2c] hover:text-[#7a1420]',
    navActiveClass: 'text-[#1f1810] font-bold',
    navInactiveClass: 'text-[#5b4d3c] hover:text-[#1f1810]',
    navUnderlineClass:
      'bg-gradient-to-r from-[#9f1d2c] via-[#b8861b] to-[#9f1d2c] shadow-[0_2px_10px_rgba(159,29,44,0.28)]',
    headerHairlineClass:
      'bg-gradient-to-r from-[#9f1d2c] via-[#c6932b] to-[#9a6b16]',
    soundBtnOffClass: 'border-[#9a6b16]/30 bg-[#f2e8d4] text-[#433728]',
    soundBtnOnClass:
      'border-[#9f1d2c]/55 bg-[#f9efe0] text-[#8a1825] shadow-xs',
    userChipClass: 'border-[#9a6b16]/30 bg-[#efe4ce] text-[#2c2216]',
    logoutBtnClass:
      'border-[#9f1d2c]/45 bg-[#f9eaec] text-[#8a1825] hover:bg-[#9f1d2c] hover:text-white',
    loginBtnClass:
      'bg-gradient-to-r from-[#9f1d2c] to-[#7a1420] text-[#fff9f0] shadow-[0_4px_16px_rgba(159,29,44,0.28)] hover:from-[#b42435] hover:to-[#9f1d2c]',
    popoverClass:
      'border border-[#9a6b16]/30 bg-[#fcf8ef] text-[#1f1810] shadow-[0_20px_50px_rgba(45,32,12,0.2)]',
    mobileDrawerClass: 'border-t border-[#9a6b16]/20 bg-[#fbf6ea]',
    mobileBarClass:
      'border-t border-[#9a6b16]/25 bg-[#fbf6ea]/95 text-[#4a3e30]',
    heroBackdropStyle:
      'bg-[radial-gradient(ellipse_75%_60%_at_50%_40%,rgba(154,107,22,0.16),transparent_72%)]',
    sectionDividerClass: 'border-[#9a6b16]/20',
    surfacePrimaryClass: 'bg-[#f4ecdc] text-[#1f1810]',
    surfaceMutedClass: 'bg-[#ece1cb] text-[#1f1810]',
    cardClass:
      'border-[#9a6b16]/28 bg-[#fcf8ef] text-[#1f1810] shadow-[0_12px_34px_rgba(68,48,18,0.08)]',
    cardAltClass: 'border-[#9a6b16]/20 bg-[#f2e7d2] text-[#1f1810]',
    headingClass: 'text-[#1b140d]',
    bodyTextClass: 'text-[#3d3124]',
    mutedTextClass: 'text-[#655645]',
    accentTextClass: 'text-[#92620f]',
    accentBorderClass: 'border-[#9a6b16]/35',
    primaryCtaClass:
      'bg-gradient-to-r from-[#9f1d2c] via-[#b82738] to-[#8a1825] text-[#fffaf2] shadow-[0_10px_28px_rgba(159,29,44,0.26)] hover:shadow-[0_14px_34px_rgba(159,29,44,0.36)]',
    secondaryCtaClass:
      'border-[#9a6b16]/45 bg-[#faf4e6] text-[#7c510a] hover:border-[#9a6b16] hover:bg-[#f2e6cf]',
    footerClass: 'border-t border-[#9a6b16]/25 bg-[#e9ddc5] text-[#4a3d2e]',
    newsStripClass:
      'border-b border-[#9a6b16]/30 bg-gradient-to-r from-[#efe3cb] via-[#f7eedc] to-[#efe3cb] text-[#241b11]',
    arenaFrameClass:
      'mx-auto max-w-[1440px] sm:p-5 [&>*]:rounded-3xl [&>*]:border [&>*]:border-[#9a6b16]/40 [&>*]:shadow-[0_24px_70px_rgba(52,36,14,0.24)] [&>*]:overflow-hidden',
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald Library',
    tagline: 'Oxford velvet emerald, antique brass & jade',
    isLight: false,
    swatches: ['#051611', '#34d399', '#e2be69'],
    metaThemeColor: '#051611',
    bodyBgHex: '#051611',
    bodyInkHex: '#eef6f1',
    particleRgb: [62, 207, 142],
    particleCoreRgba: 'rgba(226, 190, 105, 0.92)',
    shellClass: 'min-h-screen bg-[#051611] text-[#eef6f1] transition-colors duration-300',
    headerClass: 'sticky top-0 z-40 border-b border-[#34d399]/22 bg-[#061c15]/95 backdrop-blur-md transition-colors duration-300',
    brandClass: 'text-[#e2be69] hover:text-[#6ee7b7]',
    navActiveClass: 'text-[#ffffff]',
    navInactiveClass: 'text-[#a7d7c5]/80 hover:text-white',
    navUnderlineClass:
      'bg-gradient-to-r from-[#10b981] via-[#e2be69] to-[#34d399] shadow-[0_0_12px_rgba(52,211,153,0.65)]',
    headerHairlineClass:
      'bg-gradient-to-r from-[#10b981] via-[#e2be69] to-[#34d399]',
    soundBtnOffClass: 'border-[#34d399]/25 bg-[#09241b] text-[#bfe8d7]',
    soundBtnOnClass:
      'border-[#34d399]/60 bg-[#0b2b20] text-[#6ee7b7] shadow-[0_0_16px_rgba(52,211,153,0.22)]',
    userChipClass: 'border-[#e2be69]/30 bg-[#09241b] text-[#d6efe4]',
    logoutBtnClass:
      'border-[#34d399]/40 bg-[#09241b] text-[#a7f3d0] hover:border-[#6ee7b7] hover:text-white',
    loginBtnClass:
      'bg-gradient-to-r from-[#10b981] to-[#059669] text-[#03140e] font-bold shadow-[0_4px_18px_rgba(16,185,129,0.35)] hover:from-[#34d399] hover:to-[#10b981]',
    popoverClass:
      'border border-[#34d399]/30 bg-[#071f17]/98 text-[#eef6f1] shadow-[0_24px_60px_rgba(0,0,0,0.82)]',
    mobileDrawerClass: 'border-t border-[#34d399]/20 bg-[#061c15]',
    mobileBarClass:
      'border-t border-[#34d399]/22 bg-[#061c15]/95 text-[#bfe8d7]',
    heroBackdropStyle:
      'bg-[radial-gradient(ellipse_70%_55%_at_50%_40%,rgba(52,211,153,0.14),transparent_70%)]',
    sectionDividerClass: 'border-[#34d399]/18',
    surfacePrimaryClass: 'bg-[#051611] text-[#eef6f1]',
    surfaceMutedClass: 'bg-[#071e17] text-[#eef6f1]',
    cardClass: 'border-[#34d399]/25 bg-[#09221a]/95 text-[#eef6f1]',
    cardAltClass: 'border-[#e2be69]/20 bg-[#0a261d]',
    headingClass: 'text-[#f2faf5]',
    bodyTextClass: 'text-[#c9e3d7]',
    mutedTextClass: 'text-[#97bfb0]',
    accentTextClass: 'text-[#e2be69]',
    accentBorderClass: 'border-[#34d399]/35',
    primaryCtaClass:
      'bg-gradient-to-r from-[#d4af37] via-[#f0d386] to-[#34d399] text-[#04140e] shadow-[0_12px_32px_rgba(52,211,153,0.24)] hover:shadow-[0_16px_40px_rgba(52,211,153,0.36)]',
    secondaryCtaClass:
      'border-[#34d399]/40 bg-[#082219]/90 text-[#a7f3d0] hover:border-[#6ee7b7] hover:bg-[#0d3024]',
    footerClass: 'border-t border-[#34d399]/18 bg-[#04110d] text-[#97bfb0]',
    newsStripClass:
      'border-b border-[#34d399]/30 bg-gradient-to-r from-[#072018] via-[#0c261c] to-[#072018] text-[#eef6f1]',
    arenaFrameClass:
      'mx-auto max-w-[1440px] sm:p-5 [&>*]:rounded-3xl [&>*]:border [&>*]:border-[#34d399]/30 [&>*]:shadow-[0_24px_70px_rgba(2,20,14,0.65)] [&>*]:overflow-hidden',
  },
};

export interface ClubThemeContextValue {
  themeId: ClubThemeId;
  theme: ClubThemeTokens;
  setThemeId: (id: ClubThemeId) => void;
}

export const ClubThemeContext = createContext<ClubThemeContextValue>({
  themeId: 'obsidian',
  theme: CLUB_THEMES.obsidian,
  setThemeId: () => {},
});

export function useClubTheme(): ClubThemeContextValue {
  return useContext(ClubThemeContext);
}
