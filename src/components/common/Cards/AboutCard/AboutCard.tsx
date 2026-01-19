import { useLocalization } from "@/hooks/useLocalization";
import Image from "next/image";
import { FC } from "react";

interface IAboutCardProps {
  data: {
    icon: string;
    title: string;
    description: string;
  };
}
export const AboutCard: FC<IAboutCardProps> = (props) => {
  const { data } = props;
  const { description, icon, title } = data;

  const { t } = useLocalization();

  return (
    <div className="w-full max-w-[275px] px-3 py-6 rounded border border-primary max-tablet:max-w-full hover:bg-primary-lightest">
      <div className="w-full flex flex-col items-center gap-2">
        <div className="w-12 aspect-square rounded bg-primary flex items-center justify-center">
          <Image
            src={`/assets/icon/about/${icon}.svg`}
            alt={title}
            width={32}
            height={32}
            className="w-7 h-auto"
          />
        </div>

        <h3 className="text-md font-bold text-black max-tablet:text-sm">
          {t(title)}
        </h3>

        <p className="text-xs font-normal text-center text-black leading-5 max-tablet:text-xs max-tablet:text-center">
          {t(description)}
        </p>
      </div>
    </div>
  );
};
