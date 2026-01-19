import { Dialog, DialogPanel, DialogBackdrop } from "@headlessui/react";
import { FC, useRef } from "react";
import { cn } from "@/lib/utils";
import { CircleX } from "lucide-react";

interface IVideoDialogProps {
  isOpen: boolean;
  onClose: () => void;
  videoSrc: string;
  videoPosterSrc: string;
  fullScreen?: boolean;
}

export const VideoDialog: FC<IVideoDialogProps> = (props) => {
  const {
    onClose,
    isOpen,
    fullScreen = true,
    videoSrc,
    videoPosterSrc,
  } = props;

  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <Dialog
      open={isOpen}
      as="div"
      className="relative z-[99999] focus:outline-none"
      onClose={onClose}
    >
      <DialogBackdrop className="fixed inset-0 bg-black/30" />
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex items-center justify-center">
          <DialogPanel
            transition
            className={
              "w-full relative -z-0 bg-black/45 backdrop-blur-0 duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0"
            }
          >
            <div
              className={cn(
                "w-full relative h-full flex items-center justify-center",
                {
                  " px-4 max-w-5xl mx-auto h-screen": !fullScreen,
                }
              )}
            >
              {fullScreen && (
                <div
                  className={cn("absolute z-40 left-4 top-4 cursor-pointer")}
                  onClick={onClose}
                >
                  <CircleX className="size-8 text-white" />
                </div>
              )}
              <div className={cn("z-10 relative")}>
                {!fullScreen && (
                  <div
                    className={cn("absolute z-40 left-4 top-4 cursor-pointer")}
                    onClick={onClose}
                  >
                    <CircleX className="size-8 text-white" />
                  </div>
                )}
                <video
                  ref={videoRef}
                  poster={videoPosterSrc}
                  className={cn("w-screen h-screen object-cover", {
                    "h-fit aspect-[480/320] rounded-xl": !fullScreen,
                  })}
                  autoPlay={isOpen}
                  muted={!isOpen}
                  controls
                >
                  <source src={videoSrc} type="video/MP4" />
                </video>
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};
