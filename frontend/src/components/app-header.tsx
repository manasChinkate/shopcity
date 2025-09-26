import { cn } from "@/lib/utils";
import { SidebarTrigger } from "./ui/sidebar";
import { useTheme } from "./theme-provider";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router-dom";

type HeaderProps = {
  className?: string;
};

const Header = ({ className }: HeaderProps) => {
  const { theme, setTheme } = useTheme();
  const { loginWithRedirect, logout, isAuthenticated, user } = useAuth0();
  console.log(user)
  return (
    <div className="flex  w-full h-20 items-center bg-amber-100">
      <Button className="scale-100 dark:scale-0" variant="outline" size="icon">
        <SidebarTrigger />
      </Button>
      <div className={cn("  ", className)}>
        {theme == "light" ? (
          <Button
            onClick={() => setTheme("dark")}
            className="scale-100 dark:scale-0"
            variant="outline"
            size="icon"
          >
            <Sun className="h-[1.2rem] w-[1.2rem]  rotate-0 transition-all  dark:-rotate-90" />

            <span className="sr-only">Toggle theme</span>
          </Button>
        ) : (
          <Button
            onClick={() => setTheme("light")}
            className="scale-0 dark:scale-100"
            variant="outline"
            size="icon"
          >
            <Moon className="absolute h-[1.2rem] w-[1.2rem]  rotate-90 transition-all  dark:rotate-0" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        )}
      </div>
      <Link to="/auth">
       Login
      </Link>
      {/* <Button
        className="scale-100 dark:scale-0"
        variant="outline"
        size="icon"
        onClick={() => loginWithRedirect()}
      >
       
      </Button> */}
    </div>
  );
};

export default Header;
