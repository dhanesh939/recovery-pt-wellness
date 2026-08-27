import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recovery PT & Wellness — Version 2",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Version2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="v2">{children}</div>;
}
