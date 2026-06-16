import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found">
      <h1 className="not-found-code">404</h1>
      <p className="not-found-msg">
        SIGNAL LOST · 信号丢失 · 页面未找到
      </p>
      <Link href="/" className="not-found-link">
        &#x2190; RETURN TO ARCHIVE
      </Link>
    </div>
  );
}
