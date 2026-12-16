// Shared Tailwind utilities. Plain marker classes are used by ScrollEffects and nested variants.
export const btn =
  "inline-flex items-center justify-center gap-[.6rem] min-h-[42px] rounded-[7px] px-[15px] py-[9px] border font-extrabold text-[12px] tracking-[.02em] transition-all duration-220 ease-[ease] cursor-pointer disabled:opacity-65 disabled:cursor-wait [&_svg]:transition-transform [&_svg]:duration-200 motion-safe:hover:[&_svg]:[transform:translate(3px,-2px)]";
export const btnDark = "bg-ink text-white border-transparent hover:bg-ocean";
export const btnPrimary =
  "bg-brand text-[#111] border-transparent hover:bg-[#ff8d36] motion-safe:hover:-translate-y-0.5";
export const card =
  "group flex flex-col min-h-full border border-line bg-white overflow-hidden rounded-[10px] [transition:transform_.35s_cubic-bezier(.22,1,.36,1),box-shadow_.35s_ease,border-color_.35s_ease] motion-safe:hover:[transform:translateY(-7px)] hover:shadow-card hover:border-transparent";
export const cardCopy =
  "flex flex-1 flex-col items-start p-[15px] [&_h3]:mt-[.65rem] [&_h3]:mb-[.7rem] [&_p]:text-muted [&_p]:text-[.91rem] [&_p]:flex-1 [&_.link-arrow]:mt-4 [&_.link-arrow]:text-[.82rem]";
export const cardGrid =
  "grid grid-cols-3 tablet:grid-cols-2 phone:grid-cols-1 gap-[14px]";
export const cardIndex = "text-brand text-[.72rem] font-black tracking-[.12em]";
export const cardMedia =
  "relative w-full shrink-0 aspect-[2.3/1] overflow-hidden bg-mist";
export const contactCard =
  "contact-card flex gap-[1.15rem] rounded-[10px] p-4 border border-line bg-white transition-all duration-300 ease-[ease] motion-safe:hover:[transform:translateY(-5px)] hover:border-transparent hover:shadow-card [&>svg]:flex-none [&>svg]:size-[26px] [&>svg]:text-brand [&_span]:flex [&_span]:min-w-0 [&_span]:flex-col [&_small]:text-ocean [&_small]:text-[.7rem] [&_small]:font-black [&_small]:tracking-[.13em] [&_small]:uppercase [&_strong]:mt-[.8rem] [&_strong]:text-[1rem] [&_strong]:leading-[1.55] [&_strong]:wrap-anywhere [&_em]:mt-auto [&_em]:pt-[10px] [&_em]:text-muted [&_em]:text-[.82rem] [&_em]:not-italic";
export const darkSection =
  "relative overflow-hidden bg-navy text-white before:absolute before:size-[520px] before:rounded-full before:border before:border-white/8 before:-left-[190px] before:-top-[240px] before:shadow-[0_0_0_90px_rgba(255,255,255,.025),0_0_0_180px_rgba(255,255,255,.015)] before:pointer-events-none [&_.eyebrow]:text-[#ffb77c] [&_.lede]:text-[#bcc8d5] [&_.process-step]:border-white/18 [&_.plain-grid]:border-white/18 [&_.plain-card]:border-white/18 [&_.plain-card_p]:text-[#b8c6d4] [&_.process-step_p]:text-[#b8c6d4]";
export const detailImage =
  "detail-image relative aspect-[2.6/1] phone:aspect-video mt-4 rounded-[12px] overflow-hidden";
export const eyebrow =
  "eyebrow flex items-center gap-[.7rem] mb-3 text-ocean text-[10px] font-extrabold tracking-[.12em] uppercase before:w-9 before:h-[2px] before:bg-brand";
export const field =
  "flex flex-col gap-[.45rem] [&_label]:text-[.8rem] [&_label]:font-extrabold [&_[aria-invalid=true]]:border-[#b42318] [&_[aria-invalid=true]]:shadow-[0_0_0_1px_#b42318]";
export const footerColumn =
  "[&_h3]:text-[.76rem] [&_h3]:uppercase [&_h3]:tracking-[.14em] [&_h3]:text-[#ffad6c] [&_a]:block [&_a]:text-[#c6d1db] [&_a]:py-[.28rem] [&_a]:text-[.9rem] [&_a:hover]:text-white";
export const formStatus = "p-4 bg-mist border-l-[3px] border-ocean";
export const lede =
  "lede text-[clamp(14px,1.3vw,16px)] leading-[1.65] text-[#425267]";
export const linkArrow =
  "link-arrow inline-flex items-center gap-2 text-ocean font-extrabold hover:text-brand [&_svg]:transition-transform [&_svg]:duration-200 motion-safe:hover:[&_svg]:[transform:translate(3px,-2px)]";
export const narrow =
  "mx-auto w-[min(820px,100%_-_48px)] phone:w-[calc(100%_-_32px)]";
export const numberList =
  "[counter-reset:item] [&_li]:[counter-increment:item] [&_li]:grid [&_li]:grid-cols-[55px_1fr] [&_li]:py-[1.3rem] [&_li]:border-b [&_li]:border-line [&_li]:before:content-['0'_counter(item)] [&_li]:before:text-brand [&_li]:before:text-[.75rem] [&_li]:before:font-extrabold";
export const pageHero =
  "page-hero bg-cream py-8 border-b border-line [&_h1]:max-w-[1000px] phone:[&_h1]:leading-[1.02] [&_.lede]:max-w-[760px]";
export const plainCard =
  "plain-card p-4 border-r border-b border-line phone:border-r-0 [&_p]:text-muted [&_p]:text-[13px]";
export const plainGrid =
  "plain-grid grid grid-cols-[repeat(3,1fr)] phone:grid-cols-1 border-t border-line mt-5";
export const processGrid =
  "grid grid-cols-4 tablet:grid-cols-2 compact:grid-cols-1 mt-5 border-t border-line";
export const processStep =
  "process-step p-4 phone:p-[10px] border-r border-line phone:border-r-0 [&_p]:text-muted [&_p]:text-[13px]";
export const prose =
  "[&_h2]:mt-10 [&_h3]:mt-8 [&_p]:text-[#3f5062] [&_li]:text-[#3f5062] [&_ul]:pl-[1.2rem] [&_ol]:pl-[1.2rem]";
export const shell =
  "shell mx-auto w-[min(1160px,100%_-_48px)] phone:w-[calc(100%_-_32px)]";
export const split =
  "split grid grid-cols-[1fr_1fr] phone:grid-cols-1 gap-[clamp(18px,4vw,48px)] items-start";
export const stepNum = "block text-brand text-[.75rem] font-black mb-3";
