import WorkCity from "@/components/work/WorkCity";
import "./work.css";

export const metadata = {
  title: "ELXR Creative | Explore our work",
  description: "Explore ELXR’s New York rooftops and ask for work selected for your brand.",
  alternates: { canonical: "/work" },
  robots: { index: false, follow: true },
};

export default function WorkPage() {
  return <WorkCity />;
}
