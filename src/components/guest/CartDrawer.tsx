import { useState } from 'react';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ShoppingCart, Plus, Minus, Trash2, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface CartDrawerProps {
  onOrderPlaced: () => void;
}

export function CartDrawer({ onOrderPlaced }: CartDrawerProps) {
  const { state, dispatch, cartTotal, cartItemCount } = useApp();
  const [specialRequests, setSpecialRequests] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handlePlaceOrder = () => {
    // Direct order placement using stored guest details
    dispatch({ type: 'PLACE_ORDER', payload: { specialRequests } });
    setSpecialRequests('');
    setIsOpen(false);
    onOrderPlaced();
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { itemId, quantity: newQuantity } });
  };

  const removeItem = (itemId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: itemId });
  };

  if (cartItemCount === 0) return null;

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent z-30">
          <Button className="w-full btn-premium py-6 text-lg rounded-2xl flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-primary-foreground/20 rounded-full p-2">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <span>{cartItemCount} {cartItemCount === 1 ? 'item' : 'items'}</span>
            </div>
            <span className="font-bold">₹{cartTotal.toFixed(2)}</span>
          </Button>
        </div>
      </DrawerTrigger>

      <DrawerContent className="max-h-[90vh]">
        <DrawerHeader className="border-b border-border pb-4">
          <div className="flex items-center justify-between">
            <DrawerTitle className="font-serif text-2xl">Your Order</DrawerTitle>
            <DrawerClose asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <X className="w-5 h-5" />
              </Button>
            </DrawerClose>
          </div>
          <div className="text-left">
            <p className="text-muted-foreground">Room {state.currentRoomNumber}</p>
            <p className="text-xs text-muted-foreground">{state.guestName}</p>
          </div>
        </DrawerHeader>

        <div className="overflow-y-auto flex-1 p-4 space-y-4 max-h-[40vh]">
          {state.cart.map((item) => (
            <div
              key={item.menuItem.id}
              className="flex gap-4 p-3 rounded-xl bg-secondary/50"
            >
              <img
                src={item.menuItem.image}
                alt={item.menuItem.name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-foreground truncate">{item.menuItem.name}</h4>
                <p className="text-primary font-semibold">₹{item.menuItem.price}</p>

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 rounded-full"
                      onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-6 text-center font-medium">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 rounded-full"
                      onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-destructive hover:text-destructive"
                    onClick={() => removeItem(item.menuItem.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-border space-y-4">
          <Textarea
            placeholder="Any special requests or dietary requirements?"
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            className="bg-secondary/50 border-border resize-none"
            rows={2}
          />

          <div className="flex justify-between items-center text-lg">
            <span className="text-muted-foreground">Total</span>
            <span className="font-bold text-2xl text-primary">₹{cartTotal.toFixed(2)}</span>
          </div>
        </div>

        <DrawerFooter className="pt-0">
          <Button
            onClick={handlePlaceOrder}
            className="btn-premium py-6 text-lg rounded-xl"
          >
            Place Order
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
