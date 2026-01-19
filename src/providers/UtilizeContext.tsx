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
export interface IUtilizeStates {
  basket: IBasket[];
  setBasket: Dispatch<SetStateAction<IBasket[]>>;
}

const initialStates: IUtilizeStates = {
  basket: [],
  setBasket: () => {},
};

export const UtilizeContext = createContext(initialStates);

export const UtilizeContextProvider: FC<PropsWithChildren> = (props) => {
  const { children } = props;

  const [basket, setBasket] = useState<IBasket[]>([]);

  useEffect(() => {
    setBasket([]);
  }, []);

  return (
    <UtilizeContext.Provider value={{ basket, setBasket }}>
      {children}
    </UtilizeContext.Provider>
  );
};
