import { Link } from "react-router-dom";

export default function Header() {

    return (
        <>
            <div className="row">
                <div className="col">
                    <Link to="/">Home</Link>
                </div>
                <div className="col">
                    <Link to="/about">About</Link>
                </div>
                <div className="col">
                    <Link to="/contact">Contact</Link>
                </div>
            </div>
        </>
    )
}