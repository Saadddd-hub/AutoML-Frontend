export default function Alert({ children }: { children: React.ReactNode }) {
  return (
    <div role="alert" className="mt-5 rounded-md border border-danger/60 bg-danger/10 px-4 py-3 text-sm text-danger">
      {children}
    </div>
  );
}
