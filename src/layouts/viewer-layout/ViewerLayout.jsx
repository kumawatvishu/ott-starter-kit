import {
  Button,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@nextui-org/react";
import { Link, Outlet } from "react-router-dom";
import { AuthUserPopover } from "../../components/AuthUserPopover";
import { Logo } from "../../components/Logo";
export const ViewerLayout = () => {
  return (
    <>
      <div>
        <Navbar>
          <NavbarBrand>
            <Logo />
          </NavbarBrand>
          <NavbarContent className=" sm:flex gap-4" justify="center">
            <NavbarItem>
              <Link color="foreground" href="#">
                Home
              </Link>
            </NavbarItem>
            <NavbarItem isActive>
              <Link href="#" aria-current="page">
                TV Shows
              </Link>
            </NavbarItem>
            <NavbarItem>
              <Link color="foreground" href="#">
                Movies
              </Link>
            </NavbarItem>
          </NavbarContent>
          <NavbarContent justify="end">
            <NavbarItem className=" lg:flex">
              <AuthUserPopover />
            </NavbarItem>
          </NavbarContent>
        </Navbar>
      </div>
      <div>
        <Outlet />
      </div>
      <div>footer</div>
    </>
  );
};
