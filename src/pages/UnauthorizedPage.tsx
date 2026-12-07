import { Link } from "react-router-dom";

export default function UnauthorizedPage() {
  return (
    <div className="flex h-11/12 flex-col items-center justify-center gap-8">
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
        <h1 className="text-center text-6xl font-semibold">403</h1>
        <p className="text-center text-foreground">Unauthorized</p>
      </div>

      <p className="max-w-md text-center text-sm text-muted-foreground">
        You do not have permission to access this page.
      </p>

      <Link
        to="/"
        className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
      >
        Return Home
      </Link>
    </div>
  );
}
