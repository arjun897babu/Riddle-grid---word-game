
import { useEffect, useState } from "react";
import Coloumn from "./Coloumn";
import { wordLength, words } from "../constant";
import { keyWordREGEX } from "../helper";
import Modal from "./modal/Modal";
import GameOver from "./GameOver";

export default function Rows() {

    const [word] = useState(() => words[Math.floor(Math.random() * words.length)].toLowerCase());

    const [guesses, setGuesses] = useState(Array(6).fill(null));

    const [currentGuesses, setCurrentGuesses] = useState('');
    const [gameOver, setGameOver] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [isWin, setIsWin] = useState(false);



    useEffect(() => {
        const typeHandler = (event: globalThis.KeyboardEvent) => {
            if (gameOver) return;

            const key = event.key;

            if (key === "Enter") {
                if (currentGuesses.length !== wordLength) return;

                setGuesses(prev => {
                    const next = [...prev];
                    const index = next.findIndex(val => val == null);

                    if (index === -1) return prev;

                    next[index] = currentGuesses;


                    if (word === currentGuesses) { //player won
                        setIsWin(true);
                        setGameOver(true);
                        setIsOpen(true);
                    } else if (index === guesses.length - 1) { // zero attempt left - game over
                        setIsWin(false);
                        setGameOver(true);
                        setIsOpen(true);
                    }

                    return next;
                });

                setCurrentGuesses("");
                return;
            }

            if (key === "Backspace") {
                setCurrentGuesses(prev => prev.slice(0, -1));
                return;
            }

            if (currentGuesses.length >= wordLength) return;
            if (!keyWordREGEX.test(key)) return;

            setCurrentGuesses(prev => prev + key);
        };

        window.addEventListener("keydown", typeHandler);
        return () => {
            window.removeEventListener("keydown", typeHandler);
        };
    }, [currentGuesses, word, gameOver]);



    const columnRender = (guess: string | null, index: number) => {
        const isCurrentGuess = index === guesses.findIndex(val => val == null)
        const letter = isCurrentGuess ? currentGuesses : guess
        return (
            <Coloumn
                key={index}
                guesse={letter ?? ''}
                isFinal={!isCurrentGuess && guess !== null}
                word={word}
            />
        )
    }


    return (
        <div className="flex flex-col gap-2 ">
            {
                guesses.map((guess, i) => (
                    columnRender(guess, i)
                ))
            }

            {
                gameOver &&
                <Modal
                    isOpen={isOpen}
                >
                    <GameOver
                        attempts={guesses.filter(Boolean).length}
                        isWin={isWin}
                        word={word}
                    />
                </Modal>


            }
        </div>
    )
}