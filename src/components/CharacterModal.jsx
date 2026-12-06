export default function CharacterModal({character, setIsOpen})
{
    return(
        <>
            <div className="CharacterModal" onClick={() => setIsOpen(false)}>
               {<h3>{character.name}</h3>}
                {character.films.length > 0 && (
                    <ol>
                        Films: 
                        {character.films.map((movie, index) => (
                            <li key = {index}>{movie}</li>
                        ))}
                    </ol>
                )}
                {character.tvShows.length > 0 && (
                    <ol>
                        TV Shows:
                        {character.tvShows.map((show, index) => (
                            <li key = {index}>{show}</li>
                        ))}
                    </ol>
                )}
                {character.videoGames.length > 0 && (
                    <ol>
                        Video Games:
                        {character.videoGames.map((game, index) => (
                            <li key = {index}>{game}</li>
                        ))}
                    </ol>
                )}
            </div>
        </>
    );
};