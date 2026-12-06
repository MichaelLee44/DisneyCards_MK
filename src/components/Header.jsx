import '../App.css'

export default function Header(props)
{
    return(
        <>
            <header>
                <h1>{props.title}</h1>
                <h3>{props.subtitle}</h3>
            </header>
        </>
    );
};