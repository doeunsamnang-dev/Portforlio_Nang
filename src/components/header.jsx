import { Link } from "react-router-dom";

function Menu_page() {
  return (
    <div className="header">
      <h1 className="Name">Doeun Samnang</h1>

      <ul className="menu">
        <li className="menu_lish">
          <Link to="/">Home</Link>
        </li>

        <li className="menu_lish">
          <Link to="/skill">Skill</Link>
        </li>

        <li className="menu_lish">
          <Link to="/project">Project</Link>
        </li>

        <li className="menu_lish">
          <Link to="/experience">Experience</Link>
        </li>
      </ul>

      <a
        href="https://t.me/somnang_Doeun"
        target="_blank"
        rel="noopener noreferrer">
        <h4 className="Talk_btn">Let's Talk</h4>
      </a>
    </div>
  );
}

export default Menu_page;
