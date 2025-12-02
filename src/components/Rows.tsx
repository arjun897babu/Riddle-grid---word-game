
import { useEffect, useState } from "react";
import Coloumn from "./Coloumn";
import { wordLength, words } from "../constant";
import { keyWordREGEX } from "../helper";

export default function Rows() {

    const [word] = useState(() => words[Math.floor(Math.random() * words.length)].toLowerCase());

    const [guesses, setGuesses] = useState(Array(6).fill(null));

    const [currentGuesses, setCurrentGuesses] = useState('');
    const [gameOver, setGameOver] = useState(false)



    useEffect(() => {
        const typeHandler = (event: globalThis.KeyboardEvent) => {

            const key = event.key

            if (key == 'Enter') {
                if (currentGuesses.length !== wordLength) return
                const isGameOver = word === currentGuesses;

                if (isGameOver) {
                    setGameOver(true);
                }

                setGuesses(prev => {
                    const next = [...prev];
                    const index = next.findIndex(val => val == null);
                    if (index !== -1) {
                        next[index] = currentGuesses;
                    }
                    return next;
                });

                setCurrentGuesses("");
                return;

            } else if (key == 'Backspace') {
                setCurrentGuesses((prev) => prev.slice(0, -1));
                return
            }

            if (currentGuesses.length >= wordLength) return;

            if (!keyWordREGEX.test(key)) return

            setCurrentGuesses((prev) => prev + key);
        };

        window.addEventListener('keydown', typeHandler)

        return () => {
            window.removeEventListener('keydown', typeHandler)
        }


    }, [currentGuesses, word, gameOver, guesses])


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
        </div>
    )
}