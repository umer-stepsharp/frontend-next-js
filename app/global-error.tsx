"use client";

export default function GlobalError(
  { error: _error, reset: _reset }: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <p>Something went wrong!</p>
      </body>
    </html>
  );
}
