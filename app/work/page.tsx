import WorkCity from "@/components/work/WorkCity";
import "./work.css";

const title = "ELXR Creative | Explore our work";
const description = "Explore ELXR’s New York rooftops and ask for work selected for your brand.";
const images = [{ url: "/elxr-share.png", width: 1200, height: 630, alt: "ELXR Creative | New York & New Jersey" }];

export const metadata = {
  title,
  description,
  openGraph: { title, description, images, type: "website", url: "/work", siteName: "ELXR Creative" },
  twitter: { title, description, images, card: "summary_large_image" },
  alternates: { canonical: "/work" },
  robots: { index: false, follow: true },
};

export default function WorkPage() {
  return <WorkCity />;
}
