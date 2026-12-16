export function cx(...classes: Array<string | false | null | undefined>) { return classes.filter(Boolean).join(" "); }

export function absoluteContact() {
  return {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "marketing@accordexpo.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "+91 88608 44476",
    address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS?.trim() || "34, Top Floor, Masihgarh, Sukhdev Vihar, New Delhi 110025, India",
  };
}
