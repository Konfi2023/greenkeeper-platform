import { FC, useContext } from "react";
import { ChargeContext } from "@/providers/ChargeContext";
import { useLocalization } from "@/hooks/useLocalization";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import { IProduct } from "@/types/products.types";

interface ChargeCartProps {
  onSubmit: () => void;
  loading: boolean;
  gftPrice: number;
  isUserGerman: boolean;
}

export const ChargeCart: FC<ChargeCartProps> = ({ onSubmit, loading, gftPrice, isUserGerman }) => {
  const { t } = useLocalization();
  const { basket, setBasket } = useContext(ChargeContext);

  // Berechnungen
  const totalGFT = basket.reduce((sum, item) => sum + item.gft, 0);
  const netPrice = totalGFT * gftPrice;
  const vat = isUserGerman ? netPrice * 0.19 : 0;
  const totalPrice = netPrice + vat;

  const removeFromCart = (productId: string) => {
    setBasket(prev => prev.filter(item => item.product._id !== productId));
  };

  if (basket.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-center sticky top-24">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
          <ShoppingCart className="w-8 h-8" />
        </div>
        <h3 className="text-gk-dark font-bold mb-2">{t("cart_title")}</h3>
        <p className="text-slate-400 text-sm">{t("cart_empty")}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-clean sticky top-24 flex flex-col gap-6">
      <h3 className="text-xl font-extrabold text-gk-dark flex items-center gap-2">
        <ShoppingCart className="w-5 h-5 text-gk-primary" />
        {t("cart_title")}
      </h3>

      {/* Item Liste */}
      <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-1">
        {basket.map(({ product, gft }) => (
          <div key={product._id} className="flex justify-between items-start text-sm border-b border-slate-50 pb-3 last:border-0">
            <div>
              <span className="font-bold text-gk-dark block">{product.name}</span>
              <span className="text-slate-500 text-xs">{gft} GFT × {gftPrice.toFixed(2)}€</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold text-gk-primary">{(gft * gftPrice).toFixed(2)}€</span>
              <button onClick={() => removeFromCart(product._id)} className="text-slate-300 hover:text-red-500 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summen */}
      <div className="bg-slate-50 p-4 rounded-xl flex flex-col gap-2 text-sm">
        <div className="flex justify-between text-slate-500">
          <span>{t("cart_total_gft")}</span>
          <span>{totalGFT} GFT</span>
        </div>
        <div className="flex justify-between text-slate-500">
          <span>{t("cart_net")}</span>
          <span>{netPrice.toFixed(2)} €</span>
        </div>
        {isUserGerman && (
          <div className="flex justify-between text-slate-500">
            <span>{t("cart_vat")}</span>
            <span>{vat.toFixed(2)} €</span>
          </div>
        )}
        <div className="h-px bg-slate-200 my-1" />
        <div className="flex justify-between font-extrabold text-lg text-gk-dark">
          <span>{t("cart_total_price")}</span>
          <span>{totalPrice.toFixed(2)} €</span>
        </div>
      </div>

      <Button onClick={onSubmit} disabled={loading} className="w-full bg-gk-dark hover:bg-gk-dark/90 text-white py-6 text-lg shadow-lg">
        {loading ? "Laden..." : t("cart_checkout")} <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </div>
  );
};