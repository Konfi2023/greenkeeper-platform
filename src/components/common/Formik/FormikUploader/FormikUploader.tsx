import { IUploaderProps, Uploader } from "@/components/kit/Uploader";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useField, useFormikContext } from "formik";
import { FC, useCallback, useRef, useState } from "react";
import { DropzoneOptions } from "react-dropzone";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { Button } from "@/components/ui/button";
import { Cropper, CropperRef } from "react-advanced-cropper";
import "react-advanced-cropper/dist/style.css";

interface IFormikUploaderProps extends DropzoneOptions {
  name: string;
  accept?: IUploaderProps["accept"];
  multiple?: boolean;
  label?: string;
  containerClassName?: string;
  loading?: boolean;
  cropper?: boolean;
  onCrop?: (files: File[]) => void;
  cropperAspectRatio?: number;
  cropperGrid?: boolean;
}

export const FormikUploader: FC<IFormikUploaderProps> = (props) => {
  const {
    name,
    accept,
    label,
    onDrop,
    multiple,
    containerClassName,
    loading,
    cropper,
    onCrop,
    cropperAspectRatio,
    cropperGrid,
    ...otherProps
  } = props;

  const [field, meta] = useField(name);
  const { setFieldValue } = useFormikContext();
  const hasError = Boolean(meta && meta.error);

  const [isCropOpen, setIsCropOpen] = useState(false);
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const cropperRef = useRef<CropperRef | null>(null);

  const handleOnDrop = useCallback(
    (files: File[]) => {
      const singleFile = files[0];
      if (singleFile) {
        if (cropper) {
          const src = URL.createObjectURL(singleFile);
          setOriginalFile(singleFile);
          setCropSrc(src);
          setIsCropOpen(true);
        } else {
          if (multiple) {
            setFieldValue(name, [
              ...field.value,
              Object.assign(singleFile, {
                preview: URL.createObjectURL(singleFile),
              }),
            ]);
          } else {
            setFieldValue(
              name,
              Object.assign(singleFile, {
                preview: URL.createObjectURL(singleFile),
              })
            );
          }
        }
      }
    },
    [field.value, setFieldValue]
  );

  async function handleApplyCrop() {
    if (!cropperRef.current || !originalFile) return;
    const canvas = cropperRef.current.getCanvas({
      maxWidth: 2048,
      maxHeight: 2048,
    });
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas?.toBlob(resolve, originalFile.type || "image/png", 0.92)
    );
    if (!blob) return;
    const croppedFile = new File([blob], originalFile.name, {
      type: blob.type,
    });
    const preview = URL.createObjectURL(blob);
    const value = Object.assign(croppedFile, { preview });
    if (onCrop) {
      onCrop([croppedFile]);
    } else if (onDrop) {
      (onDrop as any)([croppedFile]);
    } else {
      if (multiple) {
        setFieldValue(name, [...field.value, value]);
      } else {
        setFieldValue(name, value);
      }
    }
    setIsCropOpen(false);
    setCropSrc(null);
    setOriginalFile(null);
  }

  function handleCancelCrop() {
    setIsCropOpen(false);
    setCropSrc(null);
    setOriginalFile(null);
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-2 relative rounded-xl overflow-hidden",
        containerClassName
      )}
    >
      {label && (
        <Label className="text-sm font-normal text-accent-foreground">
          {label}
        </Label>
      )}
      <Uploader
        onDrop={cropper ? handleOnDrop : onDrop ?? handleOnDrop}
        accept={accept}
        className={cn("w-full z-0", { "border-2 border-error": hasError })}
        loading={loading}
        {...otherProps}
      />
      <Dialog
        open={isCropOpen}
        onClose={handleCancelCrop}
        className="relative z-50"
      >
        <DialogBackdrop className="fixed inset-0 bg-black/40" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel className="w-full max-w-[520px] bg-white rounded-xl p-4 flex flex-col gap-4">
            <div className="w-full">
              {cropSrc && (
                <Cropper
                  ref={cropperRef}
                  src={cropSrc}
                  className="h-[360px] bg-slate-200 rounded"
                  stencilProps={{
                    aspectRatio: cropperAspectRatio ?? 9 / 16,
                    grid: cropperGrid ?? true,
                  }}
                  imageRestriction={"stencil" as any}
                />
              )}
            </div>
            <div className="w-full flex items-center justify-end gap-2">
              <Button variant={"outline"} onClick={handleCancelCrop}>
                Cancel
              </Button>
              <Button onClick={handleApplyCrop}>Crop</Button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </div>
  );
};
