import { Link } from 'react-router-dom';
import { MdMovie } from "react-icons/md";
import './header.scss'

const Header = () => {
    return (
        <div className='header'>
            <h1 className='logo'><MdMovie /></h1>
                <div id='nav'>
                    <nav>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/drama">Drama</Link></li>
                            <li><Link to="/comedy">Comedy</Link></li>
                        </ul>
                    </nav>
                </div>              
        </div>
    );
};

export default Header;