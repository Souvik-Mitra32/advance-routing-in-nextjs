export default function TestLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <h1>Test Layout</h1>
      {children}
    </>
  )
}
