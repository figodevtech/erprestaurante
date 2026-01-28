"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { ReelMenuItem, type MenuItem } from "@/components/menu/reel-menu-item";
import { DetailsSheet } from "@/components/menu/details-sheet";

// Mock data - substitua por dados reais da API ou backend
const menuItems: MenuItem[] = [
  {
    id: "1",
    nome: "Filé Mignon ao Molho Madeira",
    descricao:
      "Suculento filé mignon grelhado, acompanhado de molho madeira artesanal e batatas rústicas",
    preco: 89.9,
    tags: ["🔥 Mais pedido", "🥩 Carnes"],
    likes: 2453,
    shares: 342,
    saves: 891,
    // Substitua por URLs reais de vídeo do seu servidor/CDN
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    posterUrl: "https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80",
    ingredientes: ["Filé Mignon", "Molho Madeira", "Batatas", "Alecrim", "Manteiga"],
    alergicos: ["Lactose"],
    opcoes: [
      { tipo: "Ponto da carne", valores: ["Mal passado", "Ao ponto", "Bem passado"] },
      { tipo: "Tamanho", valores: ["200g", "300g", "400g"] },
    ],
  },
  {
    id: "2",
    nome: "Salmão Grelhado com Legumes",
    descricao:
      "Salmão fresco grelhado na perfeição, servido com legumes da estação e molho de ervas",
    preco: 79.9,
    tags: ["🌱 Saudável", "🐟 Frutos do Mar"],
    likes: 1876,
    shares: 256,
    saves: 743,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    posterUrl: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
    ingredientes: ["Salmão", "Abobrinha", "Cenoura", "Aspargos", "Limão", "Ervas finas"],
    alergicos: ["Peixe"],
    opcoes: [
      { tipo: "Preparo", valores: ["Grelhado", "Assado", "Selado"] },
      { tipo: "Acompanhamento", valores: ["Legumes", "Arroz", "Purê"] },
    ],
  },
  {
    id: "3",
    nome: "Risoto de Cogumelos Selvagens",
    descricao:
      "Cremoso risoto italiano com mix de cogumelos selvagens, parmesão e trufa negra",
    preco: 65.9,
    tags: ["🌱 Vegetariano", "⭐ Chef's Choice"],
    likes: 1543,
    shares: 198,
    saves: 621,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    posterUrl: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80",
    ingredientes: ["Arroz Arbóreo", "Cogumelos", "Parmesão", "Trufa", "Vinho Branco", "Cebola"],
    alergicos: ["Lactose", "Glúten"],
    opcoes: [
      { tipo: "Tamanho", valores: ["Individual", "Para compartilhar"] },
      { tipo: "Extra", valores: ["+Trufa", "+Parmesão", "+Cogumelos"] },
    ],
  },
  {
    id: "4",
    nome: "Hambúrguer Artesanal Premium",
    descricao:
      "Blend especial de carnes nobres, queijo cheddar maturado, bacon crocante e molho secreto",
    preco: 49.9,
    tags: ["🔥 Mais pedido", "🍔 Burgers"],
    likes: 3241,
    shares: 521,
    saves: 1102,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    posterUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    ingredientes: ["Blend de carnes", "Cheddar", "Bacon", "Alface", "Tomate", "Pão brioche"],
    alergicos: ["Lactose", "Glúten"],
    opcoes: [
      { tipo: "Ponto", valores: ["Mal passado", "Ao ponto", "Bem passado"] },
      { tipo: "Extras", valores: ["+Bacon", "+Queijo", "+Ovo"] },
    ],
  },
  {
    id: "5",
    nome: "Tiramisù Tradicional",
    descricao:
      "Clássico italiano com camadas de biscoito champagne, café expresso e creme de mascarpone",
    preco: 32.9,
    tags: ["🍰 Sobremesa", "☕ Café"],
    likes: 1987,
    shares: 312,
    saves: 876,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    posterUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80",
    ingredientes: ["Mascarpone", "Café", "Biscoito", "Cacau", "Ovos", "Açúcar"],
    alergicos: ["Lactose", "Glúten", "Ovos"],
    opcoes: [
      { tipo: "Tamanho", valores: ["Individual", "Para 2"] },
      { tipo: "Café", valores: ["Normal", "Descafeinado"] },
    ],
  },
  {
    id: "6",
    nome: "Tacos de Carnitas",
    descricao:
      "Autênticos tacos mexicanos com carne de porco desfiada, cebola roxa, coentro e limão",
    preco: 42.9,
    tags: ["🌶️ Picante", "🇲🇽 Mexicano"],
    likes: 1654,
    shares: 234,
    saves: 567,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    posterUrl: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80",
    ingredientes: ["Porco", "Tortilha", "Cebola roxa", "Coentro", "Limão", "Pico de gallo"],
    alergicos: ["Glúten"],
    opcoes: [
      { tipo: "Quantidade", valores: ["3 unidades", "5 unidades"] },
      { tipo: "Pimenta", valores: ["Suave", "Médio", "Forte"] },
    ],
  },
  {
    id: "7",
    nome: "Bowl Poké de Atum",
    descricao:
      "Fresh bowl havaiano com atum fresco, arroz de sushi, edamame, manga e molho ponzu",
    preco: 54.9,
    tags: ["🌱 Saudável", "🍣 Japonês"],
    likes: 2109,
    shares: 298,
    saves: 934,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    posterUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    ingredientes: ["Atum", "Arroz", "Edamame", "Manga", "Abacate", "Gergelim"],
    alergicos: ["Peixe", "Soja"],
    opcoes: [
      { tipo: "Base", valores: ["Arroz", "Salada", "Mix"] },
      { tipo: "Proteína extra", valores: ["+Atum", "+Salmão", "+Camarão"] },
    ],
  },
  {
    id: "8",
    nome: "Pizza Margherita Napolitana",
    descricao:
      "Pizza artesanal com molho de tomate San Marzano, mozzarella de búfala e manjericão fresco",
    preco: 59.9,
    tags: ["🍕 Pizza", "🇮🇹 Italiano"],
    likes: 2876,
    shares: 412,
    saves: 1243,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    posterUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
    ingredientes: ["Massa artesanal", "Tomate San Marzano", "Mozzarella de búfala", "Manjericão", "Azeite"],
    alergicos: ["Lactose", "Glúten"],
    opcoes: [
      { tipo: "Tamanho", valores: ["Individual", "Média", "Grande"] },
      { tipo: "Borda", valores: ["Tradicional", "Recheada"] },
    ],
  },
];

export default function MenuReelsPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [likedItems, setLikedItems] = useState<Set<string>>(new Set());
  const [savedItems, setSavedItems] = useState<Set<string>>(new Set());

  // IntersectionObserver para detectar item ativo
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(index)) {
              setActiveIndex(index);
            }
          }
        });
      },
      {
        root: container,
        threshold: 0.6,
      }
    );

    const items = container.querySelectorAll("[data-index]");
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  // Prefetch do próximo vídeo
  useEffect(() => {
    const nextIndex = activeIndex + 1;
    if (nextIndex < menuItems.length) {
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = menuItems[nextIndex].videoUrl;
      link.as = "video";
      document.head.appendChild(link);

      return () => {
        document.head.removeChild(link);
      };
    }
  }, [activeIndex]);

  const handleLike = useCallback((id: string) => {
    setLikedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
    // TODO: Integrar com backend para persistir like
  }, []);

  const handleSave = useCallback((id: string) => {
    setSavedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
    // TODO: Integrar com backend para persistir save
  }, []);

  const handleShare = useCallback((id: string) => {
    const item = menuItems.find((i) => i.id === id);
    if (item && navigator.share) {
      navigator.share({
        title: item.nome,
        text: item.descricao,
        url: window.location.href,
      });
    }
    // TODO: Fallback para navegadores sem suporte
  }, []);

  const handleOpenDetails = useCallback((item: MenuItem) => {
    setSelectedItem(item);
    setModalOpen(true);
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  // Determina quais itens são "nearby" para virtualização leve
  const isNearby = (index: number) => {
    return Math.abs(index - activeIndex) <= 1;
  };

  return (
    <main className="h-[100svh] w-full overflow-hidden bg-black">
      <div
        ref={containerRef}
        className="h-full w-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
        style={{ scrollBehavior: "smooth" }}
      >
        {menuItems.map((item, index) => (
          <div key={item.id} data-index={index}>
            <ReelMenuItem
              item={item}
              isActive={index === activeIndex}
              isNearby={isNearby(index)}
              isMuted={isMuted}
              modalOpen={modalOpen}
              onLike={handleLike}
              onSave={handleSave}
              onShare={handleShare}
              onOpenDetails={() => handleOpenDetails(item)}
              onToggleMute={handleToggleMute}
              isLiked={likedItems.has(item.id)}
              isSaved={savedItems.has(item.id)}
            />
          </div>
        ))}
      </div>

      {/* Details Bottom Sheet */}
      <DetailsSheet
        item={selectedItem}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />

      {/* Hide scrollbar CSS */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </main>
  );
}
