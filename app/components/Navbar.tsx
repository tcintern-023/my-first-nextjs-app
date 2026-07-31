import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "20px", borderBottom: "1px solid #ccc", color: "inherit" }}>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
    </nav>
  );
}