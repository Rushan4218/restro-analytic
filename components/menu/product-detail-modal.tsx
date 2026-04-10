'use client';

import { X, Clock, Flame, Leaf } from 'lucide-react';
import { MenuItem } from '@/lib/menu-data';
import { useState } from 'react';

interface ProductDetailModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetailModal({ item, isOpen, onClose }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !item) return null;

  const isVeg = item.tags.includes('veg');

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
        <div
          className="bg-card rounded-2xl w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 flex items-center justify-between p-4 border-b border-border bg-card rounded-t-2xl">
            <h2 className="text-xl font-bold text-foreground">{item.name}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-4 sm:p-6 space-y-6">
            {/* Image */}
            <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              {item.badge && (
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                  {item.badge}
                </div>
              )}
              {isVeg && (
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-success/90 text-success-foreground px-3 py-1 rounded-full">
                  <Leaf className="h-4 w-4" />
                  <span className="text-sm font-medium">Vegetarian</span>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <p className="text-muted-foreground text-base">{item.description}</p>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-muted rounded-lg text-center">
                <Clock className="h-5 w-5 mx-auto mb-2 text-primary" />
                <p className="text-sm text-muted-foreground">Prep Time</p>
                <p className="font-semibold text-foreground">{item.prepTime} mins</p>
              </div>

              <div className="p-4 bg-muted rounded-lg text-center">
                <Flame className="h-5 w-5 mx-auto mb-2 text-destructive" />
                <p className="text-sm text-muted-foreground">Price</p>
                <p className="font-semibold text-primary text-lg">Rs.{item.price}</p>
              </div>

              <div className="p-4 bg-muted rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Category</p>
                <p className="font-semibold text-foreground capitalize">{item.category.replace('-', ' ')}</p>
              </div>
            </div>

            {/* Ingredients */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Ingredients</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {item.ingredients.map((ingredient, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 bg-muted rounded-lg"
                  >
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-sm text-foreground">{ingredient}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags */}
            {item.tags.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map(tag => (
                    <span
                      key={tag}
                      className={`px-4 py-2 rounded-full text-sm font-medium ${
                        tag === 'veg'
                          ? 'bg-success/15 text-success'
                          : tag === 'non-veg'
                          ? 'bg-destructive/15 text-destructive'
                          : tag === 'spicy'
                          ? 'bg-warning/15 text-warning'
                          : tag === 'popular'
                          ? 'bg-primary/15 text-primary'
                          : 'bg-info/15 text-info'
                      }`}
                    >
                      {tag.charAt(0).toUpperCase() + tag.slice(1).replace('-', ' ')}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart */}
            <div className="flex gap-4 pt-4 border-t border-border sticky bottom-0 bg-card">
              <div className="flex items-center gap-3 bg-muted rounded-lg p-2">
                <button
                  onClick={() => setQuantity(q => (q > 1 ? q - 1 : 1))}
                  className="p-2 hover:bg-background rounded transition-colors"
                >
                  <span className="text-lg">−</span>
                </button>
                <span className="w-8 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-2 hover:bg-background rounded transition-colors"
                >
                  <span className="text-lg">+</span>
                </button>
              </div>
              <button className="flex-1 bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary/90 transition-colors">
                Add to Cart (Rs.{item.price * quantity})
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
