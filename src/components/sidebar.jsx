import { Link } from "react-router-dom";

export default function Sidebar()
{
    return(
        <div className="w-64 bg-slate-600 text-white h-screen p-4">
            <h1>My App</h1>
            <nav className="flex flex-col space-y-3">
                <Link to="/" className="hover:bg-gray-700 p-2 rounded">Home</Link>
                 <Link to="check" className="hover:bg-gray-700 p-2 rounded">CHECK mE</Link>
                  <Link to="cha" className="hover:bg-gray-700 p-2 rounded">Character 1</Link>
                   <Link to="subcha" className="hover:bg-gray-700 p-2 rounded">SUB Character</Link>
                    <Link to="about" className="hover:bg-gray-700 p-2 rounded">ABOUT ME ... ABOUT US</Link>
            </nav>
        </div>
    );
}