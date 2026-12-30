import MainProviders from "./providers";

/**
 * Server layout shell. Client islands (toasters, floating buttons) live in providers.
 * RSC page children still stream as Server Components through this slot.
 */
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MainProviders>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>
      {children}
    </MainProviders>
  );
}
