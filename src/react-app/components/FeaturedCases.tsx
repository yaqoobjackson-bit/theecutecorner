import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/react-app/components/ui/button';
import { Card } from '@/react-app/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/react-app/components/ui/select';
import { phoneModels } from '@/react-app/data/phone-models';
import { loadPreDesignedCases, subscribePreDesignedCases } from '@/react-app/lib/preDesignedCasesStore';

const WHATSAPP_NUMBER = '27615102889';
const ITEMS_PER_PAGE = 8;

const formatZAR = (amount: number) =>
  new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    maximumFractionDigits: 2
  }).format(amount);

export default function FeaturedCases() {
  const [selectedDesigns, setSelectedDesigns] = useState<Record<string, { quantity: number; brand?: string; modelId?: string }>>({});
  const [availableCases, setAvailableCases] = useState(() => loadPreDesignedCases());
  const listRef = useRef<HTMLDivElement | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    return subscribePreDesignedCases(() => setAvailableCases(loadPreDesignedCases()));
  }, []);

  const phoneBrands = useMemo(() => Array.from(new Set(phoneModels.map((model) => model.brand))), []);

  const selectedItems = useMemo(
    () =>
      availableCases
        .filter((item) => (selectedDesigns[item.id]?.quantity || 0) > 0)
        .map((item) => ({
          ...item,
          quantity: selectedDesigns[item.id]?.quantity ?? 0,
          brand: selectedDesigns[item.id]?.brand,
          modelId: selectedDesigns[item.id]?.modelId
        })),
    [selectedDesigns, availableCases]
  );

  const totalPages = Math.ceil(availableCases.length / ITEMS_PER_PAGE);
  const currentCases = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return availableCases.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage, availableCases]);
  const scrollToListTop = () => {
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalQuantity = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.quantity, 0),
    [selectedItems]
  );
  const totalAmount = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [selectedItems]
  );

  const canOrder = selectedItems.length > 0 && selectedItems.every((item) => item.brand && item.modelId);

  const addDesign = (designId: string) => {
    setSelectedDesigns((prev) => {
      const current = prev[designId] || { quantity: 0 };
      return { ...prev, [designId]: { ...current, quantity: current.quantity + 1 } };
    });
  };

  const decreaseDesign = (designId: string) => {
    setSelectedDesigns((prev) => {
      const current = prev[designId];
      if (!current) return prev;
      if (current.quantity <= 1) {
        const next = { ...prev };
        delete next[designId];
        return next;
      }
      return { ...prev, [designId]: { ...current, quantity: current.quantity - 1 } };
    });
  };

  const removeDesign = (designId: string) => {
    setSelectedDesigns((prev) => {
      const next = { ...prev };
      delete next[designId];
      return next;
    });
  };

  const updateItemBrand = (designId: string, brand: string) => {
    setSelectedDesigns((prev) => {
      const current = prev[designId] || { quantity: 0 };
      return {
        ...prev,
        [designId]: { ...current, brand, modelId: '' }
      };
    });
  };

  const updateItemModel = (designId: string, modelId: string) => {
    setSelectedDesigns((prev) => {
      const current = prev[designId] || { quantity: 0 };
      return {
        ...prev,
        [designId]: { ...current, modelId }
      };
    });
  };

  const buildAbsoluteImageUrl = (relativeUrl: string) =>
    typeof window !== 'undefined' ? `${window.location.origin}${relativeUrl}` : relativeUrl;

  const handleWhatsAppOrder = () => {
    if (!selectedItems.length) return;

    const lines = selectedItems.map((item) => {
      const model = phoneModels.find((model) => model.id === item.modelId);
      return `- ${item.name} x${item.quantity} (${formatZAR(item.price)} each) = ${formatZAR(
        item.price * item.quantity
      )} | Brand: ${item.brand || 'N/A'} | Model: ${model?.displayName || 'N/A'} | Image: ${buildAbsoluteImageUrl(
        item.imageUrl
      )}`;
    });

    const message =
      `Hi Cute Corner,\n\nI would like to order these pre-designed covers:\n\n` +
      `${lines.join('\n')}\n\n` +
      `Total Quantity: ${totalQuantity}\n` +
      `Total Price: ${formatZAR(totalAmount)}\n\n` +
      `Please confirm availability.`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="featured" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            Pre-Designed Cases
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mb-4">
            Add multiple designs, set quantity, then choose iPhone or Samsung model
          </p>
          <Button variant="outline" className="rounded-full" asChild>
            <a href="/customize">
              Upload Your Own
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </Button>
        </div>

        <div
          ref={listRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center"
        >
          {currentCases.map((caseItem) => {
            const qty = selectedDesigns[caseItem.id]?.quantity ?? 0;
            const isSelected = qty > 0;

            return (
              <div key={caseItem.id} className="group w-full max-w-[178px] sm:max-w-[188px]">
                <div className="glass rounded-2xl overflow-hidden shadow-glass hover:shadow-glass-lg transition-all duration-300 hover:scale-[1.02]">
                  <div className="aspect-[9/16] relative overflow-hidden">
                    <img
                      src={caseItem.imageUrl}
                      alt={caseItem.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold mb-1 text-sm">{caseItem.name}</h3>
                    <p className="text-xs text-muted-foreground mb-1">{caseItem.category}</p>
                    <p className="text-accent font-bold mb-2 text-sm">{formatZAR(caseItem.price)}</p>

                    {!isSelected ? (
                      <Button size="sm" className="w-full h-8 text-xs" variant="outline" onClick={() => addDesign(caseItem.id)}>
                        Add Design
                      </Button>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => decreaseDesign(caseItem.id)}>
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="text-xs font-medium inline-flex items-center">
                          <Check className="w-3 h-3 mr-1 text-accent" />
                          Qty {qty}
                        </span>
                        <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => addDesign(caseItem.id)}>
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                    {isSelected && (
                      <p className="mt-2 text-[10px] text-muted-foreground">
                        You currently have {qty} of this design in your order.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            className="px-4 py-2 rounded-full border border-border/70 bg-muted text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed"
            onClick={() => {
              const nextPage = Math.max(1, currentPage - 1);
              setCurrentPage(nextPage);
              if (nextPage !== currentPage) scrollToListTop();
            }}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => {
            const pageNumber = index + 1;
            const isActive = pageNumber === currentPage;
            return (
              <button
                key={`page-${pageNumber}`}
                type="button"
                className={`h-9 w-9 rounded-full border text-sm font-semibold transition ${isActive ? 'bg-foreground text-background border-foreground' : 'bg-background text-muted-foreground border-border/60'}`}
                onClick={() => {
                  setCurrentPage(pageNumber);
                  if (!isActive) scrollToListTop();
                }}
              >
                {pageNumber}
              </button>
            );
          })}

          <button
            type="button"
            className="px-4 py-2 rounded-full border border-border/70 bg-muted text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed"
            onClick={() => {
              const nextPage = Math.min(totalPages, currentPage + 1);
              setCurrentPage(nextPage);
              if (nextPage !== currentPage) scrollToListTop();
            }}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>

        <Card className="glass p-5 md:p-6 shadow-glass-lg mt-8">
          <h3 className="text-xl font-bold mb-2">Order Pre-Designed Covers</h3>
          <p className="text-sm text-muted-foreground mb-5">
            Review selected designs, adjust quantity, and choose your phone model
          </p>

        <p className="text-sm text-muted-foreground mb-5">
          Assign the phone brand and model to each cover you are ordering so we print for the correct handset.
        </p>

          <div className="mt-5 rounded-2xl bg-background/50 border border-border/50 p-4 space-y-3">
            {selectedItems.length === 0 ? (
              <p className="text-sm text-muted-foreground">No designs selected yet.</p>
            ) : (
              selectedItems.map((item) => (
                <div key={item.id} className="space-y-3 border-b border-border/30 pb-3">
                  <div className="flex items-center justify-between gap-3">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-12 w-12 rounded-lg object-cover border border-border/50"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{formatZAR(item.price)} each</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => decreaseDesign(item.id)}>
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="text-sm min-w-6 text-center">{item.quantity}</span>
                      <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => addDesign(item.id)}>
                        <Plus className="w-3 h-3" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => removeDesign(item.id)}>
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground block mb-1">Brand</label>
                      <Select
                        value={item.brand ?? ''}
                        onValueChange={(value) => updateItemBrand(item.id, value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose brand" />
                        </SelectTrigger>
                        <SelectContent>
                          {phoneBrands.map((brand) => (
                            <SelectItem key={`${item.id}-${brand}`} value={brand}>
                              {brand}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-muted-foreground block mb-1">Model</label>
                      <Select
                        value={item.modelId ?? ''}
                        onValueChange={(value) => updateItemModel(item.id, value)}
                        disabled={!item.brand}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose model" />
                        </SelectTrigger>
                        <SelectContent>
                          {phoneModels
                            .filter((model) => model.brand === item.brand)
                            .map((model) => (
                              <SelectItem key={`${item.id}-${model.id}`} value={model.id}>
                                {model.displayName}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-4 text-sm space-y-1">
            <p>
              <span className="text-muted-foreground">Total Quantity:</span> {totalQuantity}
            </p>
            <p className="font-semibold">
              <span className="text-muted-foreground font-normal">Total Price:</span> {formatZAR(totalAmount)}
            </p>
          </div>

          <Button className="mt-5 w-full md:w-auto" size="lg" disabled={!canOrder} onClick={handleWhatsAppOrder}>
            Order Selected Designs
          </Button>
        </Card>

        <div className="text-center mt-10">
          <p className="text-muted-foreground mb-4">
            Can't find what you're looking for?
          </p>
          <Button size="lg" className="rounded-full shadow-lg" asChild>
            <a href="/customize">Create Your Custom Case</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
