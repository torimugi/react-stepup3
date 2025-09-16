import { Link } from "react-router-dom";

const Header = () => {
    return (
        <header className="bg-amber-600 text-white flex justify-center p-4 text-xl">
            <nav className="flex space-x-4">
                <Link to="/">Home</Link>
                <Link to="/users">USERS</Link>
            </nav>
        </header>
    );
};

export default Header;
