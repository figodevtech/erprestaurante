"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Plus, AlertTriangle, Leaf, UtensilsCrossed } from "lucide-react";
import type { MenuItem } from "./reel-menu-item";

interface DetailsSheetProps {
  item: MenuItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DetailsSheet({ item, open, onOpenChange }: DetailsSheetProps) {
  if (!item) return null;

  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="h-[85vh] rounded-t-3xl bg-card text-card-foreground"
      >
        <SheetHeader className="text-left">
          <div className="flex flex-wrap gap-2 mb-2">
            {item.tags.map((tag, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-xs"
              >
                {tag}
              </Badge>
            ))}
          </div>
          <SheetTitle className="text-2xl font-bold">{item.nome}</SheetTitle>
          <SheetDescription className="text-base">
            {item.descricao}
          </SheetDescription>
          <p className="text-2xl font-bold text-foreground mt-2">
            {formatPrice(item.preco)}
          </p>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4 space-y-6">
          {/* Ingredientes */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <UtensilsCrossed className="w-5 h-5 text-muted-foreground" />
              <h3 className="font-semibold text-lg">Ingredientes</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {item.ingredientes.map((ingrediente, index) => (
                <Badge key={index} variant="outline" className="text-sm py-1 px-3">
                  {ingrediente}
                </Badge>
              ))}
            </div>
          </section>

          <Separator />

          {/* Alergênicos */}
          {item.alergicos.length > 0 && (
            <>
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                  <h3 className="font-semibold text-lg">Alergênicos</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.alergicos.map((alergico, index) => (
                    <Badge
                      key={index}
                      variant="destructive"
                      className="text-sm py-1 px-3"
                    >
                      {alergico}
                    </Badge>
                  ))}
                </div>
              </section>
              <Separator />
            </>
          )}

          {/* Variações/Opções */}
          {item.opcoes.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-3">
                <Leaf className="w-5 h-5 text-muted-foreground" />
                <h3 className="font-semibold text-lg">Variações</h3>
              </div>
              <div className="space-y-4">
                {item.opcoes.map((opcao, index) => (
                  <div key={index}>
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      {opcao.tipo}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {opcao.valores.map((valor, vIndex) => (
                        <Button
                          key={vIndex}
                          variant="outline"
                          size="sm"
                          className="text-sm bg-transparent"
                        >
                          {valor}
                        </Button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <SheetFooter className="border-t pt-4">
          <Button
            className="w-full font-semibold text-base py-6"
            size="lg"
            aria-label={`Adicionar ${item.nome} ao pedido`}
          >
            <Plus className="w-5 h-5 mr-2" />
            Adicionar ao pedido - {formatPrice(item.preco)}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
