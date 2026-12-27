export default function NewsletterLayout({ children }: { children: React.ReactNode }) {
  return (
    <main style={{ background: '#111111', minHeight: '100vh' }}>
      {children}
    </main>
  );
}
