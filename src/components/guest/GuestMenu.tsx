import { useState } from 'react';
import { Category } from '@/types';
import { useApp } from '@/context/AppContext';
import { WelcomeScreen } from './WelcomeScreen';
import { CategoryFilter } from './CategoryFilter';
import { MenuItem } from './MenuItem';
import { CartDrawer } from './CartDrawer';
import { OrderTracking } from './OrderTracking';
import { Utensils, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ClocheIcon } from '@/components/icons/ClocheIcon';

type GuestView = 'welcome' | 'menu' | 'tracking';

export function GuestMenu() {
  const { state } = useApp();
  const [view, setView] = useState<GuestView>(state.currentRoomNumber ? 'menu' : 'welcome');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');

  const filteredItems = state.menuItems.filter(
    (item) => selectedCategory === 'all' || item.category === selectedCategory
  );

  if (view === 'welcome') {
    return <WelcomeScreen onViewMenu={() => setView('menu')} />;
  }

  if (view === 'tracking' && state.activeOrder) {
    return (
      <OrderTracking
        order={state.activeOrder}
        onBackToMenu={() => setView('menu')}
      />
    );
  }

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => setView('welcome')} className="mr-2">
              <Home className="w-5 h-5" />
            </Button>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center">
              <Utensils className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold text-foreground">Grand Hotel</h1>
              <p className="text-xs text-muted-foreground">Room {state.currentRoomNumber}</p>
            </div>
          </div>

          {/* Tracking Icon */}
          {state.activeOrder && state.activeOrder.status !== 'delivered' && (
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 animate-pulse"
              onClick={() => setView('tracking')}
            >
              <ClocheIcon className="w-5 h-5" />
            </Button>
          )}
        </div>

        {/* Category Filter */}
        <div className="px-4">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>
      </header>

      {/* Menu Grid */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <MenuItem item={item} />
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No items available in this category</p>
          </div>
        )}
      </main>

      {/* Cart Drawer */}
      <CartDrawer onOrderPlaced={() => setView('tracking')} />
    </div>
  );
}
