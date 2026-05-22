import RouteDetailClient from './RouteDetailClient';
import { notFound } from 'next/navigation';

const MOCK_ROUTES_DATA: Record<string, any> = {
  'peribacalari-arasinda-gun-dogumu': {
    title: 'Peribacaları Arasında Gün Doğumu',
    location: 'Kapadokya, Nevşehir',
    price: '1.200€',
    imageUrl: 'https://images.unsplash.com/photo-1541167760496-1628856ab752?q=80&w=1000&auto=format&fit=crop',
    description: 'Kapadokya\'nın büyüleyici vadilerinde, güneşin ilk ışıklarıyla birlikte sıcak hava balonlarının dansına tanıklık edin. Mağara otellerde konaklama, özel yer altı şehri turları ve gurme şarap tadımlarıyla unutulmaz bir Anadolu serüveni sizi bekliyor.'
  },
  'oludenizin-turkuaz-sularinda-yat-keyfi': {
    title: 'Ölüdeniz\'in Turkuaz Sularında Yat Keyfi',
    location: 'Fethiye, Muğla',
    price: '2.500€',
    imageUrl: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=1000&auto=format&fit=crop',
    description: 'Akdeniz\'in en saf maviliklerinde, size özel lüks yatımızla keşfe çıkın. Kelebekler Vadisi\'nden gizli koylara uzanan bu rotada, denizin üzerinde yıldızların altında uyuma ve taze deniz mahsullerinden oluşan özel menülerin tadını çıkarma şansı bulacaksınız.'
  },
  'mezopotamya-gunesi-ve-tarihin-izleri': {
    title: 'Mezopotamya Güneşi ve Tarihin İzleri',
    location: 'Artuklu, Mardin',
    price: '950€',
    imageUrl: 'https://images.unsplash.com/photo-1627845775266-4122d26f2122?q=80&w=1000&auto=format&fit=crop',
    description: 'Tarihin taşlarla yazıldığı Mardin\'in dar sokaklarında zaman yolculuğuna hazır olun. Mezopotamya ovasına bakan eski konaklarda konaklama, Göbeklitepe ziyareti ve baharat kokulu çarşılarda kadim kültürün izlerini süreceğiniz mistik bir yolculuk.'
  }
};

type Params = Promise<{ slug: string }>;

export default async function RoutePage({ params }: { params: Params }) {
  const { slug } = await params;
  const routeData = MOCK_ROUTES_DATA[slug];

  if (!routeData) {
    notFound();
  }

  return <RouteDetailClient routeData={routeData} />;
}
