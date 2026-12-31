import type { Metadata } from "next";
import { connection } from "next/server";
import { Nav } from "@/components/nav";
import { activeCourse } from "@/lib/active-course";
import { listCourses } from "@/lib/queries";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Exam practice", template: "%s | Exam practice" },
  description: "Timed practice exams with results and history",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  await connection();
  const active = await activeCourse();
  const courses = listCourses().map(({ id, name }) => ({ id, name }));
  return (
    <html lang="en">
      <body className="min-h-dvh antialiased">
        <Nav courses={courses} active={active?.id ?? ""} />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
