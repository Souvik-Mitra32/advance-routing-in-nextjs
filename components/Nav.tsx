import Link from "next/link"

export function Nav() {
  return (
    <nav>
      <ul
        style={{
          listStyle: "none",
          padding: "0",
          display: "flex",
          gap: "1rem",
        }}
      >
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/login">Login</Link>
        </li>
        <li>
          <Link href="/team">Team</Link>
        </li>
        <li>
          <Link href="/team/nested">Team Nested</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
        <li>
          <Link href="/posts">Post</Link>
        </li>
        <li>
          <Link href="/posts/1">Post 1</Link>
        </li>
      </ul>
    </nav>
  )
}
