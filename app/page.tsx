import { redirect } from "next/navigation";
import { PAGE_PATH } from "@/lib/constants";

export default function HomePage() {
  redirect(PAGE_PATH);
}
