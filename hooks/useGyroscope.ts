import { Accelerometer } from 'expo-sensors';
import { useEffect, useRef, useState } from 'react';

interface UseGyroscopeProps {
    threshold?: number;
    neutralThreshold?: number;
    pollingInterval?: number;
}

export const useGyroscope = ({
    threshold = 0.55,
    neutralThreshold = 0.25,
    pollingInterval = 100,
}: UseGyroscopeProps = {}) => {
    const [isTiltedDown, setIsTiltedDown] = useState(false);
    const [isTiltedUp, setIsTiltedUp] = useState(false);
    const [pitch, setPitch] = useState(0);
    const [subscription, setSubscription] = useState<any>(null);

    const hasTriggeredRef = useRef(false);

    useEffect(() => {
        Accelerometer.setUpdateInterval(pollingInterval);

        const sub = Accelerometer.addListener((data) => {
            const { z } = data;
            // z represents the acceleration perpendicular to the screen.
            // - z close to 0: phone is vertical (looking straight ahead)
            // - z > threshold: phone screen is tilted up towards the sky (Skip)
            // - z < -threshold: phone screen is tilted down towards the ground (Guess)
            
            // Map pitch for the visual line indicator in UI (tilt visualizer)
            // We multiply z * 90 to approximate degree tilt
            setPitch(z * 90);

            // Neutral zone reset: if the user brings the phone back close to vertical
            if (Math.abs(z) < neutralThreshold) {
                hasTriggeredRef.current = false;
                setIsTiltedDown(false);
                setIsTiltedUp(false);
            }

            // Only trigger if we are not locked/cooldown state
            if (!hasTriggeredRef.current) {
                if (z > threshold) {
                    hasTriggeredRef.current = true;
                    setIsTiltedUp(true);
                    setIsTiltedDown(false);
                } else if (z < -threshold) {
                    hasTriggeredRef.current = true;
                    setIsTiltedDown(true);
                    setIsTiltedUp(false);
                }
            }
        });

        setSubscription(sub);

        return () => {
            if (sub) {
                sub.remove();
            }
        };
    }, [threshold, neutralThreshold, pollingInterval]);

    return {
        isTiltedDown,
        isTiltedUp,
        isLocked: hasTriggeredRef.current,
        pitch,
        resetTilt: () => {
            hasTriggeredRef.current = false;
            setIsTiltedDown(false);
            setIsTiltedUp(false);
        }
    };
};