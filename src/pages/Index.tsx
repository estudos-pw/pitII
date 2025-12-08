import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { CupcakeGrid } from '@/components/cupcake/CupcakeGrid';
import { Cupcake } from '@/lib/pocketbase';
import pb from '@/lib/pocketbase';
import { Sparkles } from 'lucide-react';

// Mock data for demo purposes when PocketBase is not connected
const mockCupcakes: Cupcake[] = [
  {
    id: '1',
    name: 'Red Velvet Deluxe',
    description: 'Clássico cupcake red velvet com cobertura cremosa de cream cheese',
    price: 12.90,
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=400&h=400&fit=crop',
    category: 'Especiais',
    available: true,
    created: '',
    updated: '',
  },
  {
    id: '2',
    name: 'Chocolate Intenso',
    description: 'Massa de chocolate belga com ganache meio amargo',
    price: 11.50,
    image: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=400&h=400&fit=crop',
    category: 'Chocolate',
    available: true,
    created: '',
    updated: '',
  },
  {
    id: '3',
    name: 'Morango com Chantilly',
    description: 'Massa de baunilha com pedaços de morango e chantilly fresco',
    price: 13.90,
    image: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400&h=400&fit=crop',
    category: 'Frutas',
    available: true,
    created: '',
    updated: '',
  },
  {
    id: '4',
    name: 'Limão Siciliano',
    description: 'Cupcake cítrico com cobertura de merengue italiano',
    price: 12.50,
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=400&h=400&fit=crop',
    category: 'Frutas',
    available: true,
    created: '',
    updated: '',
  },
  {
    id: '5',
    name: 'Nutella Dreams',
    description: 'Recheado com Nutella e coberto com avelãs caramelizadas',
    price: 14.90,
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400&h=400&fit=crop',
    category: 'Chocolate',
    available: true,
    created: '',
    updated: '',
  },
  {
    id: '6',
    name: 'Vegano de Cenoura',
    description: 'Sem ingredientes de origem animal, com especiarias e nozes',
    price: 15.90,
    image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=400&h=400&fit=crop',
    category: 'Vegano',
    available: true,
    created: '',
    updated: '',
  },
  {
    id: '7',
    name: 'Caramelo Salgado',
    description: 'Cobertura de caramelo com flor de sal e toffee',
    price: 13.50,
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=400&fit=crop',
    category: 'Especiais',
    available: true,
    created: '',
    updated: '',
  },
  {
    id: '8',
    name: 'Pistache Premium',
    description: 'Massa com pistache real e cobertura de buttercream',
    price: 16.90,
    image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400&h=400&fit=crop',
    category: 'Especiais',
    available: true,
    created: '',
    updated: '',
  },
];

const Index = () => {
  const [cupcakes, setCupcakes] = useState<Cupcake[]>(mockCupcakes);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCupcakes = async () => {
      try {
        const records = await pb.collection('cupcakes').getList<Cupcake>(1, 50, {
          filter: 'available = true',
          sort: '-created',
        });
        setCupcakes(records.items);
      } catch (error) {
        console.log("🚀 ~ fetchCupcakes ~ error:", error)
        // Use mock data if PocketBase is not available
        console.log('Using mock data - PocketBase not connected');
        setCupcakes(mockCupcakes);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCupcakes();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-bounce-subtle mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            Feitos com amor, todos os dias
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground md:text-6xl">
            Cupcakes <span className="text-primary">Artesanais</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Descubra nossa seleção de cupcakes feitos à mão com os melhores ingredientes.
            Cada mordida é uma experiência única de sabor.
          </p>
        </div>
      </section>

      {/* Catalog Section */}
      <main className="container mx-auto px-4 pb-16">
        <CupcakeGrid cupcakes={cupcakes} isLoading={isLoading} />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Kup. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
