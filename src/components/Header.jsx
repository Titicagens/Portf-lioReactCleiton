import "../style/header.css"

function Header(){
    return(
        <div className="header-container">
        <div className="nav-container">
            <ul className="link-lists">
                <li className="links">
                    <a href="Home">Home</a>
                </li>
                <li>
                    <a href="Home">IN</a>
                </li>
                <li>
                    <a href="Home">Projetos</a>
                </li>
                <li>
                    <a href="Home">Sobre</a>
                </li>
            </ul>
        </div>
        </div>

    )
}

export default Header;