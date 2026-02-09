import { useApp } from '@/context/AppContext';
import { Order, OrderStatus } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ChefHat,
  Clock,
  Truck,
  Check,
  Printer,
  ArrowRight,
  UtensilsCrossed,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const statusConfig: Record<OrderStatus, { label: string; icon: React.ReactNode; className: string; next?: OrderStatus }> = {
  new: {
    label: 'New Order',
    icon: <Clock className="w-4 h-4" />,
    className: 'status-new',
    next: 'preparing',
  },
  preparing: {
    label: 'Preparing',
    icon: <ChefHat className="w-4 h-4" />,
    className: 'status-preparing',
    next: 'ready',
  },
  ready: {
    label: 'Ready',
    icon: <Check className="w-4 h-4" />,
    className: 'status-ready',
    next: 'delivered',
  },
  delivered: {
    label: 'Delivered',
    icon: <Truck className="w-4 h-4" />,
    className: 'status-delivered',
  },
};

function OrderCard({ order }: { order: Order }) {
  const { dispatch } = useApp();
  const config = statusConfig[order.status];

  const handleAdvanceStatus = () => {
    if (config.next) {
      dispatch({
        type: 'UPDATE_ORDER_STATUS',
        payload: { orderId: order.id, status: config.next },
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Card
      className={cn(
        'glass-card transition-all duration-300',
        order.status === 'new' && 'pulse-gold border-yellow-500/50'
      )}
    >
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl font-bold text-primary">#{order.roomNumber}</span>
              <Badge className={cn('border', config.className)}>
                {config.icon}
                <span className="ml-1">{config.label}</span>
              </Badge>
            </div>
            <div className="text-xs text-muted-foreground">
              <p>{format(new Date(order.createdAt), 'HH:mm')} • Order {order.id}</p>
              <p>{order.guestName} • {order.contactNumber}</p>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="space-y-2 mb-4">
          {order.items.map((item) => (
            <div
              key={item.menuItem.id}
              className="flex justify-between items-center text-sm"
            >
              <span className="text-foreground">
                <span className="font-bold text-primary">{item.quantity}×</span>{' '}
                {item.menuItem.name}
              </span>
            </div>
          ))}
        </div>

        {/* Special Requests */}
        {order.specialRequests && (
          <div className="bg-secondary/50 rounded-lg p-3 mb-4">
            <p className="text-xs text-muted-foreground mb-1">Special Requests:</p>
            <p className="text-sm text-foreground">{order.specialRequests}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrint}
            className="flex-1 no-print"
          >
            <Printer className="w-4 h-4 mr-1" />
            Print
          </Button>
          {config.next && (
            <Button
              size="sm"
              onClick={handleAdvanceStatus}
              className="flex-1 bg-primary hover:bg-primary/90 no-print"
            >
              {config.next === 'preparing' && 'Start Preparing'}
              {config.next === 'ready' && 'Mark Ready'}
              {config.next === 'delivered' && 'Out for Delivery'}
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          )}
        </div>

        {/* Print Version */}
        <div className="print-only print-order hidden">
          <h2>Room #{order.roomNumber}</h2>
          <p>Order: {order.id}</p>
          <p>Time: {format(new Date(order.createdAt), 'HH:mm dd/MM/yyyy')}</p>
          <hr />
          {order.items.map((item) => (
            <div key={item.menuItem.id} className="print-item">
              <span>{item.quantity}× {item.menuItem.name}</span>
            </div>
          ))}
          {order.specialRequests && (
            <>
              <hr />
              <p><strong>Notes:</strong> {order.specialRequests}</p>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function KitchenDisplay() {
  const { state } = useApp();

  // Filter and sort orders (newest first, exclude delivered)
  const activeOrders = state.orders
    .filter((o) => o.status !== 'delivered')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const newOrders = activeOrders.filter((o) => o.status === 'new');
  const preparingOrders = activeOrders.filter((o) => o.status === 'preparing');
  const readyOrders = activeOrders.filter((o) => o.status === 'ready');

  return (
    <div className="min-h-screen bg-background no-print">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold text-foreground">Kitchen Display</h1>
              <p className="text-xs text-muted-foreground">
                {activeOrders.length} active orders
              </p>
            </div>
          </div>

          <nav className="flex gap-2 w-full md:w-auto justify-end">
            <Link to="/?room=101">
              <Button variant="outline" size="sm">Guest View</Button>
            </Link>
            <Link to="/admin">
              <Button variant="outline" size="sm">Admin</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {activeOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
              <ChefHat className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">No Active Orders</h2>
            <p className="text-muted-foreground">New orders will appear here automatically</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* New Orders */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse" />
                <h2 className="font-semibold text-foreground">New ({newOrders.length})</h2>
              </div>
              <div className="space-y-4">
                {newOrders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            </div>

            {/* Preparing */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <h2 className="font-semibold text-foreground">Preparing ({preparingOrders.length})</h2>
              </div>
              <div className="space-y-4">
                {preparingOrders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            </div>

            {/* Ready */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <h2 className="font-semibold text-foreground">Ready ({readyOrders.length})</h2>
              </div>
              <div className="space-y-4">
                {readyOrders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
