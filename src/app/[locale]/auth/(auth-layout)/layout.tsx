"use client";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="container section-margin">
      <div className="element-center mx-auto max-w-130 px-6 pt-6 pb-8 rounded-xl bg-background shadow-2xl">
        <div className="w-full max-w-120">{children}</div>
      </div>
    </section>
  );
}
