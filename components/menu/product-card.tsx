'use client';

import { Clock, Plus, Minus } from 'lucide-react';
import { MenuItem } from '@/lib/menu-data';
import { useState } from 'react';

interface ProductCardProps {
  item: MenuItem;
  onProductClick: (item: MenuItem) => void;
}

export function ProductCard({ item, onProductClick }: ProductCardProps) {
  const [quantity, setQuantity] = useState(0);

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuantity(q => q + 1);
  };

  const handleRemoveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuantity(q => (q > 0 ? q - 1 : 0));
  };

  return (
    <div
      onClick={() => onProductClick(item)}
      className="group cursor-pointer rounded-lg border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {item.badge && (
          <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
            {item.badge}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Name */}
        <h3 className="font-semibold text-foreground text-base line-clamp-2">{item.name}</h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>

        {/* Prep Time */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>{item.prepTime} mins</span>
        </div>

        {/* Tags */}
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {item.tags.map(tag => (
              <span
                key={tag}
                className={`text-xs px-2 py-1 rounded-full ${
                  tag === 'veg'
                    ? 'bg-success/10 text-success'
                    : tag === 'non-veg'
                    ? 'bg-destructive/10 text-destructive'
                    : tag === 'spicy'
                    ? 'bg-warning/10 text-warning'
                    : 'bg-info/10 text-info'
                }`}
              >
                {tag.charAt(0).toUpperCase() + tag.slice(1)}
              </span>
            ))}
          </div>
        )}

        {/* Price and Quantity */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-lg font-bold text-primary">Rs.{item.price}</span>
          <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
            <button
              onClick={handleRemoveClick}
              className="p-1 hover:bg-background rounded transition-colors"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center text-sm font-medium">{quantity}</span>
            <button
              onClick={handleAddClick}
              className="p-1 hover:bg-background rounded transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
