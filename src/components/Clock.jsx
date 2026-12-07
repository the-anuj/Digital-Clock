import { useEffect, useState } from 'react'

const Clock = () => {
    const [time, setTime] = useState(null);
    const [color, setColor] = useState(false);

    useEffect(() => {
        let timer;
        const syncTime = async () => {
            try {
                const response = await fetch(
                    "https://timeapi.io/api/Time/current/zone?timeZone=Asia/Kolkata"
                );

                const data = await response.json();

                const totalSeconds =
                    data.hour * 3600 +
                    data.minute * 60 +
                    data.seconds;

                setTime(totalSeconds);
            } catch (error) {
                console.error("API Error:", error);
            }
        };

        // First API synchronization
        syncTime();

        // Update UI every second
        timer = setInterval(() => {
            setTime((prev) =>
                prev === null ? null : (prev + 1) % 86400
            );
            setColor((prev)=>!prev);
        }, 1000);

        // Re-sync with API every 5 minutes
        const syncInterval = setInterval(syncTime, 5 * 60 * 1000);

        return () => {
            clearInterval(timer);
            clearInterval(syncInterval);
        };

    }, []);


    const hours = time === null ? "--" : String(Math.floor(time / 3600) % 24).padStart(2, "0");

    const minutes = time === null ? "--" : String(Math.floor(time / 60) % 60).padStart(2, "0");

    const seconds = time === null ? "--" : String(time % 60).padStart(2, "0");

    return (
        <div className='font-bold  flex gap-10 justify-center items-center w-full h-dvh bg-mist-800'>
            <div className='bg-black text-amber-50 w-90 min-h-70 rounded-2xl tracking-widest text-9xl items-center justify-center flex'>{hours}</div>
            <div className='flex flex-col gap-10'>
                <div style={{ backgroundColor: color ? "oklch(14.8% 0.004 228.8)" : "#fff" }} className='dot text-amber-50 w-10 min-h-10 rounded-2xl'></div>
                <div style={{ backgroundColor: color ? "oklch(14.8% 0.004 228.8)" : "#fff" }} className='dot bg-white text-amber-50 w-10 min-h-10 rounded-2xl'></div>
            </div>
            <div className='bg-black text-amber-50 w-90 min-h-70 rounded-2xl text-9xl tracking-widest items-center justify-center flex'>{minutes}</div>
            <div className='flex flex-col gap-10'>
                <div style={{ backgroundColor: color ? "oklch(14.8% 0.004 228.8)" : "#fff" }} className='dot bg-white text-amber-50 w-10 min-h-10 rounded-2xl'></div>
                <div style={{ backgroundColor: color ? "oklch(14.8% 0.004 228.8)" : "#fff" }} className='dot bg-white text-amber-50 w-10 min-h-10 rounded-2xl'></div>
            </div>
            <div className='bg-black text-amber-50 w-90 min-h-70 rounded-2xl text-9xl tracking-widest items-center justify-center flex'>{seconds}</div>
        </div>
    )
}

export default Clock