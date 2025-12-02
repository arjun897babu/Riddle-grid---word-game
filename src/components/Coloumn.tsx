import { motion } from "motion/react";
import { corners, cornerVarients, wordLength, type IColoumn } from "../constant";

export default function Coloumn({ guesse = '', isFinal, word }: IColoumn) {
    const square = [];

    for (let i = 0; i < wordLength; i++) {
        const char = guesse[i]
        let className = '';
        if (isFinal) {
            if (char === word[i]) {
                className += ' bg-[#7CFF93]'
            } else if (word.includes(char)) {
                className += ' bg-[#FFE341] '
            } else {
                className += ' bg-white/30'
            }
        }

        square.push(
            <motion.div
                key={i}
                whileHover="hover"
                initial="initial"
                className={`relative flex justify-center items-center font-sans text-4xl text-white font-bold uppercase border border-white/20   h-20 w-20 rounded-xs ${className}`}
            >
                {char}

                {corners.map(corner => (
                    <motion.span
                        key={corner.key}
                        variants={cornerVarients}
                        className={`absolute h-2.5 w-2.5 border-[#7CFF93] ${corner.className}`}
                    />
                ))}

            </motion.div>
        )
    }

    return (
        <>
            <div className="flex gap-2">
                {square}
            </div>
        </>
    )
}