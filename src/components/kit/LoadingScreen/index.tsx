import Image from "next/image";
import { FC } from "react";

interface ILoadingScreenProps {
  bg?: string;
}

export const LoadingScreen: FC<ILoadingScreenProps> = (props) => {
  const {} = props;
  return (
    <div
      className={
        "w-full h-full flex flex-col items-center justify-center fixed inset-0 m-auto bg-bg"
      }
    >
      <Image
        src={"/assets/green-keeper-logo.svg"}
        alt={"greenkeeper"}
        width={40}
        height={40}
        className={"w-[80px] h-[80px] animate-pulse"}
      />
    </div>
  );
};
