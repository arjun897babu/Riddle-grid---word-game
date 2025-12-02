import { AnimatePresence, motion } from "motion/react";
import type { IModal } from "../constant";

export default function Modal({ isOpen, setIsOpenCB }: IModal) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={setIsOpenCB}
                    className="bg-slate-900/20 backdrop-blur p-8 fixed inset-0 z-50 grid place-items-center overflow-y-scroll cursor-pointer"
                >
                    <motion.div
                        initial={{ scale: 0, rotate: "12.5deg" }}
                        animate={{ scale: 1, rotate: "0deg" }}
                        exit={{ scale: 0, rotate: "0deg" }}
                        onClick={(e) => e.stopPropagation()}
                        className=" text-[#7CFF93] p-6 rounded-lg w-full max-w-lg shadow-xl cursor-default relative overflow-hidden border border-dashed"
                    >
                        <div className="relative z-10">

                            <h3 className="capitalize text-3xl font-bold text-center mb-2">
                                How to play
                            </h3>

                            <div className="space-y-3 text-sm text-white/80 pt-2">
                                <div className="flex items-center gap-3">
                                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm font-bold text-black bg-[#00E676] shadow-[0_0_12px_#00E676]">
                                        T
                                    </span>
                                    <p>
                                        <span className="font-semibold">Green</span> means the letter is in the
                                        word and in the <span className="font-semibold">correct spot</span>.
                                    </p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm font-bold text-black bg-[#FFD400]">
                                        T
                                    </span>
                                    <p>
                                        <span className="font-semibold">Yellow</span> means the letter is in
                                        the word but in the <span className="font-semibold">wrong spot</span>.
                                    </p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm font-bold text-white/30 bg-white/30">
                                        T
                                    </span>
                                    <p>
                                        <span className="font-semibold">Dark</span> means the letter is
                                        <span className="font-semibold"> not in the word</span> at all.
                                    </p>
                                </div>
                            </div>

                            <p className="text-xs   text-white/50 py-2 capitalize">
                                Keep an eye on the colors, use logic, and crack the riddle in as few
                                guesses as possible.
                            </p>

                            <div className="flex gap-2">
                                <button
                                    onClick={setIsOpenCB}
                                    className="bg-transparent hover:bg-white/10 transition-colors text-white border border-dashed font-semibold w-full py-2 rounded"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={setIsOpenCB}
                                    className="text-[#7CFF93] hover:opacity-90 transition-opacity text-whtie font-semibold w-full py-2 rounded border border-dashed"
                                >
                                    Understood!
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}