import './globals.css';

export const metadata = {
  title: 'BlinkEat',
  description: 'AI-driven food shopping assistant',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
