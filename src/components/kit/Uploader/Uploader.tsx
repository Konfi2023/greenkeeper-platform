import { UploaderBlockContent } from "./UploaderBlockContent";
import { DropzoneOptions, useDropzone } from "react-dropzone";
import { FC } from "react";
import { cn } from "@/lib/utils";
import { Loader } from "lucide-react";

export interface IUploaderProps extends DropzoneOptions {
  className?: string;
  loading?: boolean;
}
export const MAX_SIZE = 10485760;

export const Uploader: FC<IUploaderProps> = (props) => {
  const { accept, className, loading, maxSize, ...otherProps } = props;

  const DEFAULT_ACCEPTED_IMAGES: IUploaderProps["accept"] = {
    "image/*": [".png"],
  };

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragReject,
    fileRejections,
  } = useDropzone({
    multiple: false,
    maxSize: maxSize || MAX_SIZE,
    accept: {
      ...(accept ? accept : DEFAULT_ACCEPTED_IMAGES),
    },
    ...otherProps,
  });

  return (
    <div className={"h-fit w-full"}>
      <div
        className={cn(
          "h-40 w-80 cursor-pointer rounded-xl border border-dashed border-secondary transition-all duration-200 hover:bg-secondary-light relative overflow-hidden",
          className,
          {
            "bg-secondary-light": isDragActive,
            "bg-red-200": fileRejections.length > 0,
            // ...((isDragReject || error) && {
          }
        )}
        {...getRootProps()}
      >
        {loading && (
          <div className="absolute inset-0 m-auto bg-black/40 flex items-center justify-center cursor-not-allowed">
            <Loader className="size-9 animate-spin" color="#ffffff" />
          </div>
        )}
        <input {...getInputProps()} />
        <UploaderBlockContent
          acceptedFiles={accept || DEFAULT_ACCEPTED_IMAGES}
        />
      </div>
      <div className={"my-2"}>
        <p
          className={"text-sm font-normal text-accent-foreground"}
        >{`Only support ${Object.values(
          accept || DEFAULT_ACCEPTED_IMAGES
        )?.join(", ")} - Max-size : ${MAX_SIZE / 1024 / 1024} Mb`}</p>
      </div>
    </div>
  );
};
