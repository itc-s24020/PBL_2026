export const metadata = {
  title: "TravelCraft",
  description: "旅行計画を管理するアプリ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
