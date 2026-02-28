import UserLayout from "@/component/ui/layout/UserLayout";
import React from "react";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <UserLayout>{children}</UserLayout>
    </>
  );
}
