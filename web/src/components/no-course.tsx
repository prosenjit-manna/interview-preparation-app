/** Shown when the database is still empty. */
export function NoCourse() {
  return (
    <p role="alert" className="rounded-md bg-flag-soft px-4 py-3">
      The database has no questions yet. Run <code>npm run seed</code> in the <code>web</code> folder, then reload this
      page.
    </p>
  );
}
