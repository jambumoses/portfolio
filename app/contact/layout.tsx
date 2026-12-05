import type { Metadata } from "next";

const description =
  "Get in touch with Jambu Moses, senior software engineer in Kampala, Uganda, for full-time roles, contracts and freelance software projects.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact/" },
  openGraph: {
    url: "/contact/",
    title: "Contact | Jambu Moses",
    description,
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
