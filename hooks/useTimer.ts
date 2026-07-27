import { useEffect, useRef, useState } from 'react';

interface UseTimerProps {
    duration?: number;
    onComplete?: () => void;
}

export const useTimer = ({ duration = 60, onComplete }: UseTimerProps = {}) => {
    const [timeLeft, setTimeLeft] = useState(duration);
    const [isRunning, setIsRunning] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    
    // Store callback in ref so we don't trigger interval restarts when parent component re-renders
    const onCompleteRef = useRef(onComplete);
    useEffect(() => {
        onCompleteRef.current = onComplete;
    }, [onComplete]);

    const start = () => {
        setIsRunning(true);
        setIsComplete(false);
        setTimeLeft(duration);
    };

    const pause = () => {
        setIsRunning(false);
    };

    const reset = () => {
        setIsRunning(false);
        setTimeLeft(duration);
        setIsComplete(false);
    };

    useEffect(() => {
        if (!isRunning) return;

        const interval = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    setIsRunning(false);
                    setIsComplete(true);
                    onCompleteRef.current?.();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isRunning]);

    const getTimerColor = (colors: any) => {
        const percentage = timeLeft / duration;
        if (percentage > 0.5) return colors.primary;
        if (percentage > 0.25) return colors.warning || colors.tokens?.bodaYellow;
        return colors.danger || colors.tokens?.signalRed;
    };

    return {
        timeLeft,
        isRunning,
        isComplete,
        start,
        pause,
        reset,
        getTimerColor,
        formattedTime: `${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, '0')}`,
    };
};
