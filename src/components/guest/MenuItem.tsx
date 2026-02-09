// import { MenuItem as MenuItemType } from '@/types';
// import { Card } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Plus, Minus, Check } from 'lucide-react';
// import { useState } from 'react';
// import { useApp } from '@/context/AppContext';

// interface MenuItemProps {
//   item: MenuItemType;
// }

// export function MenuItem({ item }: MenuItemProps) {
//   const { dispatch, state } = useApp();
//   const [quantity, setQuantity] = useState(1);
//   const [isAdded, setIsAdded] = useState(false);

//   const cartItem = state.cart.find((ci) => ci.menuItem.id === item.id);

//   const handleAddToCart = () => {
//     dispatch({
//       type: 'ADD_TO_CART',
//       payload: { menuItem: item, quantity },
//     });
//     setIsAdded(true);
//     setTimeout(() => setIsAdded(false), 1500);
//     setQuantity(1);
//   };

//   return (
//     <Card className="glass-card overflow-hidden group hover:border-primary/30 transition-all duration-300">
//       {/* Image */}
//       <div className="relative h-48 overflow-hidden">
//         <img
//           src={item.image}
//           alt={item.name}
//           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//         />
//         {!item.available && (
//           <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
//             <span className="text-muted-foreground font-medium">Currently Unavailable</span>
//           </div>
//         )}
//         {cartItem && (
//           <div className="absolute top-3 right-3 bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm">
//             {cartItem.quantity}
//           </div>
//         )}
//       </div>

//       {/* Content */}
//       <div className="p-4 space-y-3">
//         <div className="flex justify-between items-start gap-2">
//           <h3 className="font-serif text-lg font-semibold text-foreground leading-tight">
//             {item.name}
//           </h3>
//           <span className="text-primary font-bold text-lg whitespace-nowrap">
//             ${item.price}
//           </span>
//         </div>

//         <p className="text-muted-foreground text-sm line-clamp-2">
//           {item.description}
//         </p>

//         {item.available && (
//           <div className="flex items-center gap-3 pt-2">
//             {/* Quantity selector */}
//             <div className="flex items-center gap-2 bg-secondary rounded-lg p-1">
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="h-8 w-8 rounded-md"
//                 onClick={() => setQuantity(Math.max(1, quantity - 1))}
//               >
//                 <Minus className="w-4 h-4" />
//               </Button>
//               <span className="w-8 text-center font-medium">{quantity}</span>
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="h-8 w-8 rounded-md"
//                 onClick={() => setQuantity(quantity + 1)}
//               >
//                 <Plus className="w-4 h-4" />
//               </Button>
//             </div>

//             {/* Add to cart button */}
//             <Button
//               onClick={handleAddToCart}
//               className={`flex-1 transition-all duration-300 ${
//                 isAdded
//                   ? 'bg-green-600 hover:bg-green-600'
//                   : 'bg-primary hover:bg-primary/90'
//               }`}
//             >
//               {isAdded ? (
//                 <>
//                   <Check className="w-4 h-4 mr-1" />
//                   Added
//                 </>
//               ) : (
//                 <>
//                   <Plus className="w-4 h-4 mr-1" />
//                   Add
//                 </>
//               )}
//             </Button>
//           </div>
//         )}
//       </div>
//     </Card>
//   );
// }



import { MenuItem as MenuItemType } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Minus, Check } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/context/AppContext";

interface MenuItemProps {
  item: MenuItemType;
}

export function MenuItem({ item }: MenuItemProps) {
  const { dispatch, state } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const cartItem = state.cart.find((ci) => ci.menuItem.id === item.id);

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_TO_CART",
      payload: { menuItem: item, quantity },
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
    setQuantity(1);
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-none shadow-md bg-white rounded-2xl overflow-hidden cursor-pointer h-full flex flex-col">
      {/* Image Container - Aspect Video for Rectangle */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Discount Badge */}
        <div className="absolute bottom-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wide shadow-sm">
          50% OFF up to ₹100
        </div>

        {!item.available && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] z-10 flex items-center justify-center">
            <span className="text-muted-foreground font-bold px-4 py-2 bg-white rounded-full shadow-sm text-sm border border-border/50">
              Unavailable
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        {/* Row 1: Name & Rating */}
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-bold text-lg text-foreground leading-tight truncate flex-1" title={item.name}>
            {item.name}
          </h3>
          <div className="flex items-center gap-1 bg-green-700 text-white px-1.5 py-0.5 rounded-[4px] shadow-sm">
            <span className="text-xs font-bold">4.2</span>
            <span className="text-[8px] pb-0.5">★</span>
          </div>
        </div>

        {/* Row 2: Cuisine/Desc & Price */}
        <div className="flex justify-between items-start gap-4">
          <p className="text-muted-foreground text-xs line-clamp-1 flex-1" title={item.description}>
            {item.category} • {item.description}
          </p>
          <div className="flex flex-col items-end">
            <span className="text-foreground font-bold text-sm">₹{item.price}</span>
            <span className="text-[10px] text-muted-foreground line-through">₹{Math.round(item.price * 1.4)}</span>
          </div>
        </div>

        <div className="my-1 border-t border-dashed border-border/60" />

        {/* Row 3: Actions & Meta */}
        <div className="flex items-center justify-between mt-auto pt-1">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <div className="w-3 h-3 rounded-full border border-current flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500/50 current-color" />
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wider">30 MINS</span>
          </div>

          {isAdded || (cartItem && cartItem.quantity > 0) ? (
            <div className="flex items-center gap-2 bg-pink-50 rounded-lg p-1 border border-pink-100 shadow-sm">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-md hover:bg-white text-pink-600 hover:text-pink-700"
                onClick={() => {
                  if (cartItem && cartItem.quantity === 1) {
                    dispatch({ type: 'REMOVE_FROM_CART', payload: item.id });
                  } else {
                    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { itemId: item.id, quantity: (cartItem?.quantity || quantity) - 1 } });
                  }
                }}
              >
                <Minus className="w-3.5 h-3.5" />
              </Button>
              <span className="w-4 text-center font-bold text-sm text-pink-600">{cartItem?.quantity || quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-md hover:bg-white text-pink-600 hover:text-pink-700"
                onClick={() => {
                  if (!cartItem) handleAddToCart();
                  else dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { itemId: item.id, quantity: cartItem.quantity + 1 } });
                }}
              >
                <Plus className="w-3.5 h-3.5" />
              </Button>
            </div>
          ) : (
            <Button
              onClick={handleAddToCart}
              variant="outline"
              size="sm"
              className="h-8 px-6 border-pink-200 bg-white text-pink-500 hover:bg-pink-50 hover:text-pink-600 hover:border-pink-300 font-bold text-xs rounded-lg uppercase tracking-wide shadow-sm transition-all"
            >
              ADD
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
