// src/components/FeaturedRoutes.tsx
import RouteCard from "./RouteCard";
import { prisma } from "@/lib/prisma";

export default async function FeaturedRoutes() {
  const routes = await prisma.rotalar.findMany({
    take: 3,
    orderBy: { id: "desc" },
  });

  return (
    <section className="py-24 bg-white dark:bg-background-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary dark:text-secondary mb-4">
            Öne Çıkan Rotalar
          </h2>
          <div className="w-24 h-1 bg-primary dark:bg-secondary mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
    </section>
  );
}