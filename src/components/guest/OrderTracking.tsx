import { Order, OrderStatus } from '@/types';
import { Button } from '@/components/ui/button';
import { Check, Clock, ChefHat, Truck, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OrderTrackingProps {
  order: Order;
  onBackToMenu: () => void;
}

const statusSteps: { status: OrderStatus; label: string; icon: React.ReactNode }[] = [
  { status: 'new', label: 'Order in Process', icon: <Check className="w-5 h-5" /> },
  { status: 'preparing', label: 'Preparing Food', icon: <ChefHat className="w-5 h-5" /> },
  { status: 'ready', label: 'Ready for Delivery', icon: <Clock className="w-5 h-5" /> },
  { status: 'delivered', label: 'Order Delivered', icon: <Truck className="w-5 h-5" /> },
];

function getStatusIndex(status: OrderStatus): number {
  return statusSteps.findIndex((s) => s.status === status);
}

export function OrderTracking({ order, onBackToMenu }: OrderTrackingProps) {
  const currentIndex = getStatusIndex(order.status);

  return (
    <div className="min-h-screen flex flex-col px-6 py-8">
      {/* Header */}
      <div className="text-center mb-8 animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
          <Check className="w-8 h-8 text-green-500" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-foreground mb-2">
          Order Confirmed!
        </h1>
        <p className="text-muted-foreground">
          Order #{order.id}
        </p>
      </div>

      {/* Estimated Time */}
      <div className="glass-card p-6 mb-8 text-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <p className="text-muted-foreground mb-1">Estimated Delivery</p>
        <p className="text-3xl font-bold text-primary">
          {order.estimatedDelivery} minutes
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Room {order.roomNumber}
        </p>
      </div>

      {/* Status Tracker */}
      <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="relative">
          {statusSteps.map((step, index) => {
            const isCompleted = index <= currentIndex;
            const isCurrent = index === currentIndex;

            return (
              <div key={step.status} className="flex items-start gap-4 mb-6 last:mb-0">
                {/* Icon */}
                <div
                  className={cn(
                    'relative z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500',
                    isCompleted
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-muted-foreground',
                    isCurrent && 'pulse-gold'
                  )}
                >
                  {step.icon}
                </div>

                {/* Line */}
                {index < statusSteps.length - 1 && (
                  <div
                    className={cn(
                      'absolute left-6 top-12 w-0.5 h-6 -translate-x-1/2 transition-all duration-500',
                      index < currentIndex ? 'bg-primary' : 'bg-border'
                    )}
                  />
                )}

                {/* Label */}
                <div className="flex-1 pt-3">
                  <p
                    className={cn(
                      'font-medium transition-colors',
                      isCompleted ? 'text-foreground' : 'text-muted-foreground'
                    )}
                  >
                    {step.label}
                  </p>
                  {isCurrent && (
                    <p className="text-sm text-primary animate-pulse">In progress...</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Summary */}
      <div className="glass-card p-4 mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <h3 className="font-semibold mb-3 text-foreground">Order Summary</h3>
        <div className="space-y-2">
          {order.items.map((item) => (
            <div key={item.menuItem.id} className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                {item.quantity}x {item.menuItem.name}
              </span>
              <span className="text-foreground">₹{(item.menuItem.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t border-border pt-2 mt-2 flex justify-between font-semibold">
            <span>Total</span>
            <span className="text-primary">₹{order.total.toFixed(2)}</span>
          </div>
        </div>
        {order.specialRequests && (
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">Special Requests:</p>
            <p className="text-sm text-foreground">{order.specialRequests}</p>
          </div>
        )}
      </div>

      {/* Back to Menu */}
      <Button
        variant="outline"
        onClick={onBackToMenu}
        className="mt-auto"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Order More
      </Button>
    </div>
  );
}
