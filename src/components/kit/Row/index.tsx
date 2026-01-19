import React from "react";

export const Row = ({
  children,
  classNames,
}: {
  children: any;
  classNames?: string;
}) => (
  <div
    className={`max-w-[1170px] w-100 px-[16px] mx-auto ${classNames} max-tablet:max-w-100 max-tablet:px-[16px]`}
  >
    {children}
  </div>
);
