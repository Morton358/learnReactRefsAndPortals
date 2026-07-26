import { useState, useRef } from "react";
import ResultModal from './ResultModal';

export default function TimerChallenge({ title, targetTime }) {
    const timer = useRef();
    const dialogRef = useRef();

    const [timerExpired, setTimerExpired] = useState(false);
    const [timerStarted, setTimerStarted] = useState(false);
    const [timerStopped, setTimerStopped] = useState(false);

    const handleStartChallenge = () => {
        timer.current = setTimeout(() => {
            setTimerExpired(true);
            dialogRef.current.showModal();
        }, targetTime * 1000);
        setTimerStarted(true);
    };

    const handleStopChallenge = () => {
        clearTimeout(timer.current);
        setTimerStopped(true);
    };
    return (
        <>
            <ResultModal ref={dialogRef} result="lost" targetTime={targetTime} />
            <section className="challenge" id="timer-challenge">
                <h2>{title}</h2>
                <p className="challenge-time">
                    {targetTime} second{targetTime > 1 ? "s" : ""}
                </p>

                <p>
                    <button onClick={timerStarted ? handleStopChallenge : handleStartChallenge}>
                        {timerStarted ? "Stop" : "Start"} Challenge
                    </button>
                </p>
                <p className={timerStarted && !timerExpired && !timerStopped ? "active" : undefined}>
                    {timerStarted ? (timerExpired ? "Timer expired" : timerStopped ? "Timer stopped" : "Time is running...") : "Timer not started"}
                </p>
            </section>
        </>

    );
}