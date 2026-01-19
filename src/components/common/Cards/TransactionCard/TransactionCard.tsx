import { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocalization } from "@/hooks/useLocalization";
import { getDate } from "@/utils/dateFormat";
import { getMedia, useProductListQuery } from "@/redux/api-slices/api";
import { Skeleton } from "@/components/kit/Skeleton";
import { IUser } from "@/types/user.types";
import { 
  ArrowDownLeft, 
  ArrowUpRight, 
  ChevronRight, 
  Leaf 
} from "lucide-react";

interface IProducts {
  _id: string;
  name: string;
  image: any;
}

interface ITransactionCardProps {
  data: {
    _id: string;
    createdAt: string;
    type: number; // 1 = charge | 2 = compensation
    virtualGFT: number;
    virtualGFTs: { [productID: string]: number };
    user: IUser;
    byAdmin: boolean;
    buyPayment?: {
      paidAmount: number;
    };
  };
}

interface IData extends IProducts {
  gft: number;
}

export const TransactionCard: FC<ITransactionCardProps> = (props) => {
  const { data } = props;
  // Hier holen wir 'byAdmin' aus den Daten
  const { virtualGFT, virtualGFTs, type, _id, createdAt, buyPayment, byAdmin } = data;
  const { t } = useLocalization();

  const { data: productsData, isLoading: isLoadingProducts } = useProductListQuery({});

  const isChargeType = type === 1;
  const gftPrice = productsData?.gftPrice || 0;

  // Preisberechnung
  function handlePrice() {
    // KORREKTUR: Hier muss 'byAdmin' stehen, nicht 'isByAdmin'
    if (byAdmin) return t("admin_donation");
    
    if (isChargeType) {
      return `${(buyPayment?.paidAmount || 0).toFixed(2)} €`;
    }
    // Bei Kompensation zeigen wir den theoretischen Wert
    return `${(virtualGFT * gftPrice).toFixed(2)} €`;
  }

  // Produkte mappen
  const _products: IData[] =
    virtualGFTs && Object.keys(virtualGFTs).length > 0 && productsData?.products
      ? Object.entries(virtualGFTs).map(([id, amount]) => {
          const product = productsData.products.find((p: any) => p._id === id);
          return {
            _id: id,
            name: product?.name || "Unbekanntes Projekt",
            image: product?.image,
            gft: amount,
          };
        })
      : [];

  if (isLoadingProducts || !data) {
    return <Skeleton height={"80px"} className="rounded-2xl" />;
  }

  return (
    <Link
      href={`/dashboard/transactions/${_id}/${type === 1 ? "charge" : "burn"}`}
      className="group block w-full bg-white hover:bg-slate-50 border border-slate-100 rounded-2xl p-4 transition-all duration-200 shadow-sm hover:shadow-md"
    >
      <div className="flex items-center gap-4">
        
        {/* ICON (Links) */}
        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
            isChargeType 
            ? "bg-green-100 text-green-600" 
            : "bg-orange-50 text-orange-600"
        }`}>
            {isChargeType ? <ArrowDownLeft className="w-6 h-6" /> : <ArrowUpRight className="w-6 h-6" />}
        </div>

        {/* MITTE: Inhalt & Datum */}
        <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
                <h4 className="font-bold text-gk-dark truncate pr-2">
                    {isChargeType ? t("transactions_card_charge") : t("transactions_card_compensation")}
                </h4>
                {/* Mobile Preis Anzeige */}
                <span className="md:hidden font-bold text-sm text-slate-900">
                    {isChargeType ? "+" : "-"}{virtualGFT} GFT
                </span>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4 text-sm text-slate-500">
                <span>{getDate(new Date(createdAt), "dot")}</span>
                
                {/* Kleine Vorschau der Projekte */}
                <div className="flex items-center gap-2 overflow-hidden">
                    {_products.slice(0, 3).map((p) => (
                        <div key={p._id} className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-full text-xs whitespace-nowrap">
                            {p.image?.hash ? (
                                <Image src={getMedia(p.image.hash)} width={16} height={16} className="rounded-full w-4 h-4 object-cover" alt="" />
                            ) : <Leaf className="w-3 h-3" />}
                            <span className="truncate max-w-[100px]">{p.name}</span>
                        </div>
                    ))}
                    {_products.length > 3 && (
                        <span className="text-xs">+{_products.length - 3}</span>
                    )}
                </div>
            </div>
        </div>

        {/* RECHTS: Beträge (Desktop) */}
        <div className="hidden md:flex flex-col items-end text-right min-w-[120px]">
            <span className={`text-lg font-extrabold ${isChargeType ? "text-green-600" : "text-gk-dark"}`}>
                {isChargeType ? "+" : "-"}{virtualGFT} GFT
            </span>
            <span className="text-sm font-medium text-slate-400">
                {handlePrice()}
            </span>
        </div>

        {/* PFEIL */}
        <div className="text-slate-300 group-hover:text-gk-primary transition-colors">
            <ChevronRight className="w-5 h-5" />
        </div>

      </div>
    </Link>
  );
};