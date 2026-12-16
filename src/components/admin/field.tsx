export const Field = ({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) => (
  <label className="grid gap-1.5"><span className="t-small">{label}</span>{children}{hint && <span className="t-data">{hint}</span>}</label>
);
export const Notice = ({ children }: { children: React.ReactNode }) => <p role="status" className="panel p-4 text-sm">{children}</p>;
