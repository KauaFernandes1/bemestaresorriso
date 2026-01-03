import { NavLink } from "react-router-dom";

type NavLinkItemsProps = {
  hideMobileMenu?: () => void;
};

type NavItem = {
  link: string;
  name: string;
};

const navItemsList: NavItem[] = [

];

const NavLinkItems = ({ hideMobileMenu }: NavLinkItemsProps) => {
  return (
    <>
      {navItemsList.map(({ link, name }) => (
        <NavLink
          to={link}
          key={name}
          onClick={hideMobileMenu}
          className={({ isActive }) =>
            isActive ? "nav-link-active" : "nav-link"
          }
        >
          {name}
        </NavLink>
      ))}
    </>
  );
};

export default NavLinkItems;
