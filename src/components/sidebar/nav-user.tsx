import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { HelpCircle, LogOut, User } from "lucide-react";
import clsx from "clsx";
import { DropdownModeToggle } from "../bits/custom-theme-togglers";
import { logout } from "@/services/user/utils";

export function NavUser({
  user,
  showDetails = false,
}: {
  user: {
    name: string;
    email: string;
    role: string;
    avatar: string | null;
  };
  showDetails?: boolean;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={clsx(
            "transition-all",
            showDetails
              ? "w-full h-12 justify-start px-2"
              : "h-10 w-10 p-0 rounded-xl flex items-center justify-center" // perfectly centered icon button
          )}
        >
          <Avatar className="h-8 w-8 rounded-lg">
            <AvatarImage src={user.avatar || ""} alt={user.name} />
            <AvatarFallback className="rounded-lg">CN</AvatarFallback>
          </Avatar>

          {showDetails && (
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{user.name}</span>
              <span className="text-muted-foreground truncate text-xs">
                {user.role}
              </span>
            </div>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="min-w-56 rounded-lg"
        side="bottom"
        align="end"
        sideOffset={4}
      >
        {/* Header inside dropdown */}
        <DropdownMenuLabel className="p-0 font-normal">
          {!showDetails && (
            <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={user.avatar || ""} alt={user.name} />
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>
              <div className="grid text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="text-muted-foreground truncate text-xs">
                  {user.email}
                </span>
              </div>
            </div>
          )}
        </DropdownMenuLabel>

        {!showDetails && <DropdownMenuSeparator />}

        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User />
            Your Account
          </DropdownMenuItem>
          <DropdownModeToggle />
          <DropdownMenuItem>
            <HelpCircle />
            Contact Support
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <form action={logout}>
          <DropdownMenuItem asChild>
            <button className="w-full" type="submit">
              <LogOut className="text-destructive" />
              <span className="text-destructive">Log out</span>
            </button>
          </DropdownMenuItem>
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
