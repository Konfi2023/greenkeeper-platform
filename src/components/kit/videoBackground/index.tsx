import React, {useState, useEffect, useRef} from 'react';
import styles from '@/styles/components/VideoBackground.module.css'

const VideoBackground = ({src}: { src: string }) => {
    const videoRef = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        if (videoRef && videoRef.current) {
            const handlePlay = () => {
                videoRef.current?.play();
            }
            setTimeout(handlePlay, 1000); // Delay video play slightly
        }

        // TODO: Cleanup on unmount
    }, [videoRef]);

    return (
        <div className={[styles.videoContainer, "absolute z-10 w-auto min-w-full min-h-full max-w-none bg-video"].join(" ")}>
            <video
                className={styles.video}
                muted
                loop
                playsInline
                ref={videoRef}
            >
                <source src={src} type="video/mp4"/>
                Your browser does not support the video tag.
            </video>
        </div>
    );
};

export default VideoBackground;
