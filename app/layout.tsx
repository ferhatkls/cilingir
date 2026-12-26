import "@fontsource-variable/manrope/index.css";
import "./style.css";
import { Frame, meta } from "../content/site";
export const metadata = meta;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <Frame>{children}</Frame>
      </body>
    </html>
  );
}
