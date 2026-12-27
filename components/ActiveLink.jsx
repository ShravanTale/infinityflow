"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function ActiveLinkInner({
  href,
  className = "",
  activeClassName = "",
  children,
}) {
  const pathname = usePathname();

  const isActive =
    href === "/"
      ? pathname === "/"
      : href === "/personas"
        ? pathname === "/personas" || pathname.startsWith("/persona/")
        : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={`${className} ${isActive ? activeClassName : ""}`}
    >
      {children}
    </Link>
  );
}

export default function ActiveLink(props) {
  return (
    <Suspense
      fallback={
        <Link href={props.href} className={props.className}>
          {props.children}
        </Link>
      }
    >
      <ActiveLinkInner {...props} />
    </Suspense>
  );
}