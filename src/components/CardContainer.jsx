import CharacterCard from "./CharacterCard";

export default function CardContainer({ characters })
{
    return(
        <>
            <div className="CardContainer">
                {characters.map((character) => (
                    <CharacterCard 
                    key = {character._id}
                    character={character}/>
                ))}
            </div>
        </>
    );
};