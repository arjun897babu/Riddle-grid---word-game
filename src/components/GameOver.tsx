import type { IGameOver } from "../constant";

export default function GameOver({ attempts, isWin, word }: IGameOver) {
    return (
        <div className="relative z-10 flex flex-col justify-center items-center gap-3 font-serif">

            <h3 className="text-3xl font-bold uppercase tracking-wide">
                {isWin ? "Congratulations!" : " Game Over"}
            </h3>

            <p className="text-sm opacity-80">
                {isWin
                    ? `You guessed the word in ${attempts} attempts.`
                    : "Better luck next time!"}
            </p>

            {!isWin && (
                <div className="rounded border border-dashed px-4 py-2 text-lg font-mono tracking-widest">
                    Correct Word:{" "}
                    <span className="font-bold text-[#7CFF93]">{word.toUpperCase()}</span>
                </div>
            )}

            <div className="flex gap-2">

                <button
                    onClick={() => window.location.reload()}
                    className="text-[#7CFF93] hover:opacity-90 transition-opacity text-whtie font-semibold w-full p-3 rounded border border-dashed"
                >
                    Restart the Game
                </button>
            </div>
        </div>
    )
}