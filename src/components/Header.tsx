import { motion } from "motion/react"
import { buttonVariants } from "../constant"
import { useState } from "react"
import Modal from "./modal/Modal"
import HowToPlay from "./HowToPlay";
export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const setIsOpenCB = () => setIsOpen((prev) => !prev);
    return (
        <>

            <div className="relative flex items-center justify-center   mb-20 bg-white/10 rounded-sm px-6 py-3">
                <h1 className="text-6xl text-[#7CFF93] uppercase font-serif select-none">
                    Riddle Grid
                </h1>

                <motion.button
                    variants={buttonVariants}
                    initial="initial"
                    whileHover="hover"
                    whileTap="tap"
                    onClick={setIsOpenCB}
                    className="absolute right-6 cursor-pointer border border-dashed border-[#7CFF93] bg-transparent  px-4 py-2 text-sm font-medium uppercase tracking-widest text-[#7CFF93]"
                >
                    how to play
                </motion.button>
            </div>

            {
                isOpen &&
                <Modal
                    isOpen={isOpen}
                >
                    <HowToPlay setIsOpenCB={setIsOpenCB} />
                </Modal>
            }
        </>
    )
}