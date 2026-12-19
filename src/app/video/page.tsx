import { GeistSans } from "geist/font/sans";
import Cinema from "./Cinema";
import "./video.css";

export const metadata = { title: "Videos | Nikhil Devisetty" };

export default function VideoPage() {
  return (
    <div className={GeistSans.className}>
      <Cinema />
    </div>
  );
}
