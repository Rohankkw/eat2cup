import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';

export interface BagItem {
  key: string;
  title: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onChangeQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onChangeQty,
  onRemove,
  onClear,
}: BagDrawerProps) {
  const [placedNote, setPlacedNote] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (items.length > 0 && placedNote) {
      setPlacedNote(null);
    }
  }, [items.length, placedNote]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleDemoOrder = () => {
    const summary = `${totalCount} pack${totalCount === 1 ? '' : 's'} ($${subtotal})`;
    onClear();
    setPlacedNote(`Sample bag locked (${summary}) — frontend prototype only, no charge made.`);
  };

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <aside
        className="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your Eat2Cup Sample Bag"
      >
        <div className="drawer-header">
          <h2 className="drawer-title tabular">Sample Bag ({totalCount})</h2>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close bag"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="bag-empty">
              <h3>Your bag is empty.</h3>
              <p>Pick a waffled cup flavor and size from the counter or add a mixed sample box.</p>
            </div>
          ) : (
            items.map((item) => (
              <div className="bag-row" key={item.key}>
                <img src={item.image} alt={item.title} />
                <div className="bag-row-info">
                  <div className="bag-row-title">{item.title}</div>
                  <div className="bag-row-meta">{item.subtitle}</div>
                  <div className="qty-controls">
                    <button
                      type="button"
                      onClick={() => onChangeQty(item.key, -1)}
                      aria-label={`Decrease quantity for ${item.title}`}
                    >
                      <Minus size={14} strokeWidth={2.5} />
                    </button>
                    <span className="tabular">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onChangeQty(item.key, 1)}
                      aria-label={`Increase quantity for ${item.title}`}
                    >
                      <Plus size={14} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
                <div>
                  <div className="bag-row-price tabular">${item.unitPrice * item.quantity}</div>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => onRemove(item.key)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div className="subtotal-line">
            <span>Demo Subtotal</span>
            <strong className="tabular">${subtotal}</strong>
          </div>
          <button
            type="button"
            className="checkout-btn"
            disabled={items.length === 0}
            style={{ opacity: items.length === 0 ? 0.45 : 1 }}
            onClick={handleDemoOrder}
          >
            Confirm Local Sample Bag
          </button>
          {placedNote && <div className="demo-confirm">{placedNote}</div>}
        </div>
      </aside>
    </>
  );
}
