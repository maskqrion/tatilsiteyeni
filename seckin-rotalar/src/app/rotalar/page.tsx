// src/app/rotalar/page.tsx
import RouteCard from "@/components/RouteCard";
import { prisma } from "@/lib/prisma";

// Veritabanından her seferinde taze veri çek (cache'leme)
export const dynamic = "force-dynamic";

export default async function RotalarPage() {
  const routes = await prisma.rotalar.findMany({
    orderBy: { id: "desc" },
  });

  return (
    <main className="bg-background-light dark:bg-background-dark min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-primary dark:text-secondary mb-6">
            Tüm Rotalarımız
          </h1>
          <p className="font-inter text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Türkiye&apos;nin en özel köşelerinde, her detayı titizlikle düşünülmüş rotalarımızla hikayenizi yazmaya başlayın.
          </p>
          <div className="w-24 h-1 bg-primary dark:bg-secondary mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {routes.map((route) => (
            <RouteCard
              key={route.id}
              title={route.ad}
              location={route.bolge ?? ""}
              price={route.fiyat ?? ""}
              imageUrl={route.resim || "/placeholder.jpg"}
            />
          ))}
        </div>
      </div>
    </main>
  );
}