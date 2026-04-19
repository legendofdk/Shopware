type FloatingCartButtonProps = {
  cartItemCount: number;
  onOpenCart: () => void;
};

export function FloatingCartButton({ cartItemCount, onOpenCart }: FloatingCartButtonProps) {
  return (
    <button className="floating-cart-button" onClick={onOpenCart} aria-label="Mở giỏ hàng">
      Giỏ hàng
      <span>{cartItemCount}</span>
    </button>
  );
}
