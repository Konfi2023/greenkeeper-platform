import { ITeam } from "@/types/general.types";
import { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocalization } from "@/hooks/useLocalization";

interface ITeamCardProps {
  member: ITeam;
}
export const TeamCard: FC<ITeamCardProps> = (props) => {
  const { member } = props;
  const { contactInfo, avatar, name, position, items } = member;

  const { t } = useLocalization();

  return (
    <div className={"flex-1 border border-primary bg-bg rounded p-3"}>
      <div className={"w-full h-full flex flex-col p-3 bg-white rounded gap-4"}>
        <Image
          src={`/assets/image/team/${avatar}.png`}
          alt={name}
          width={114}
          height={114}
          className={"size-28 rounded-full mx-auto"}
        />

        <div
          className={
            "w-full rounded bg-[#C8C8C81A] p-4 flex flex-col items-center justify-center"
          }
        >
          <h3
            className={
              "text-xl text-primary-dark font-extrabold max-tablet:text-lg"
            }
          >
            {name}
          </h3>
          <h5 className={"text-md font-bold text-black max-tablet:text-sm"}>
            {t(position)}
          </h5>
        </div>

        <div className={"flex flex-col gap-4 px-8"}>
          {items?.map((item) => (
            <p
              key={item}
              className={
                "text-sm font-bold text-[#2E2E2E] text-center leading-6 max-tablet:text-sm"
              }
            >
              {t(item)}
            </p>
          ))}
        </div>

        {/* {contactInfo && (
          <div
            className={
              "w-full flex flex-col items-center justify-center gap-2 p-4 bg-[#C8C8C81A] rounded"
            }
          >
            {contactInfo?.phoneNumber && (
              <Link
                href={`tel:${contactInfo?.phoneNumber}`}
                className={
                  "text-sm font-bold text-[#CE8451] text-center max-tablet:text-sm"
                }
              >
                {contactInfo?.phoneNumber}
              </Link>
            )}
            {contactInfo?.email && (
              <Link
                href={`mailto:${contactInfo?.email}`}
                className={
                  "text-sm font-bold text-[#CE8451] text-center max-tablet:text-sm"
                }
              >
                {contactInfo?.email}
              </Link>
            )}
          </div>
        )} */}

        <div className={"w-full flex items-center justify-center mt-auto"}>
          <Image
            src={"/assets/green-keeper-logo.svg"}
            alt={"GREENKEEPER-LOGO"}
            width={28}
            height={28}
            className={"size-7 rounded-full"}
            unoptimized
          />
        </div>
      </div>
    </div>
  );
};
