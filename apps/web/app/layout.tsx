export { metadata } from "./metadata";
import "./globals.css";

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en">
      <body className={``}>{children}</body>
    </html>
  );
};

export default RootLayout;
