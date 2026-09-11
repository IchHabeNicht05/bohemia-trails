import { TOURS } from "@/lib/data";
import HomeClient from "@/components/HomeClient";

export default function Home() {
  return <HomeClient tours={TOURS} />;
}