import { redirect } from "next/navigation";

export default function NotFound() {
  redirect("/"); // Redirects to the root (home) page
}
