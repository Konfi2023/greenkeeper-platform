import { IProduct } from "@/types/products.types";
import {
  Dispatch,
  FC,
  PropsWithChildren,
  SetStateAction,
  createContext,
  useEffect,
  useState,
} from "react";

interface IBasket {
  gft: number;
  product: IProduct;
}
export interface IChargeStates {
  basket: IBasket[];
  setBasket: Dispatch<SetStateAction<IBasket[]>>;
}

const initialStates: IChargeStates = {
  basket: [],
  setBasket: () => {},
};

export const ChargeContext = createContext(initialStates);

export const ChargeContextProvider: FC<PropsWithChildren> = (props) => {
  const { children } = props;

  const [basket, setBasket] = useState<IBasket[]>([]);

  useEffect(() => {
    setBasket([]);
  }, []);

  return (
    <ChargeContext.Provider
      value={{
        basket,
        setBasket,
      }}
    >
      {children}
    </ChargeContext.Provider>
  );
};
