import { CloudUpload } from "lucide-react";
import { FC } from "react";
import { DropzoneOptions } from "react-dropzone";

interface IUploaderBlockContentProps {
  acceptedFiles: DropzoneOptions["accept"];
}

export const UploaderBlockContent: FC<IUploaderBlockContentProps> = (props) => {
  const { acceptedFiles } = props;

  return (
    <div
      className={
        "flex h-full w-full flex-col items-center justify-center gap-2"
      }
    >
      <CloudUpload className={"size-6 text-secondary"} />

      <p className={"text-sm font-medium text-black"}>
        Drag your file(s) or <span className={"text-secondary"}>browse</span>
      </p>

      <p className={"text-sm font-normal text-accent-foreground"}>
        {Object.values(acceptedFiles!).join(", ")}
      </p>
    </div>
  );
};
