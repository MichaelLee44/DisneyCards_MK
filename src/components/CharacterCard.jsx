import { useState } from "react";
import CharacterModal from "./CharacterModal";

export default function CharacterCard({character})
{
    const [isOpen, setIsOpen] = useState(false);

    return(
        <>
            <div className="CharacterCard" onClick={() => {setIsOpen(true), console.log("Card Clicked")}}>
                <h1>{character.name}</h1>
                <img src = {character.imageUrl} alt = {`Picture of ${character.name}`}></img>
            </div>

            {isOpen&& (
                <CharacterModal 
                character = {character} 
                isOpen={isOpen} 
                setIsOpen={setIsOpen}/>
            )}
        </>
    ); 
};