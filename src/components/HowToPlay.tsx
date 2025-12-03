import { gameInfo } from "../constant";

export default function HowToPlay({ setIsOpenCB }: { setIsOpenCB: () => void }) {
    return (
        <div className="relative z-10">
            <h3 className="capitalize text-3xl font-bold text-center mb-2">
                How to play
            </h3>

            <div className="space-y-3 text-sm text-white/80 pt-2 font-serif">
                {gameInfo.map((info, i) => (

                    <div
                        key={i}
                        className="flex items-center gap-3">
                        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-sm font-bold text-black ${info.className} ${info.boxShadow} `}>
                            {info.letter}
                        </span>
                        <p>
                            <span className="font-semibold">{info.color}</span> {info.desc1} <span className="font-semibold">{info.desc2}</span>.
                        </p>
                    </div>
                ))}
            </div>

            <p className="text-xs   text-white/50 py-2 capitalize">
                Keep an eye on the colors, use logic, and crack the riddle in as few
                guesses as possible.
            </p>

            <div className="flex gap-2">

                <button
                    onClick={setIsOpenCB}
                    className="text-[#7CFF93] hover:opacity-90 transition-opacity text-whtie font-semibold w-full py-2 rounded border border-dashed"
                >
                    Understood!
                </button>
            </div>
        </div>
    )
}