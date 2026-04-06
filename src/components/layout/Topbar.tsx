"use client";

import { Search, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, DropdownMenuGroup } from "@/components/ui/dropdown-menu";
import { LogOut, Settings, User } from "lucide-react";
import { logout } from "@/app/(auth)/login/actions";
import { useStore } from "@/lib/store";
import { useEffect, useState } from "react";
import Link from "next/link";

export function Topbar() {
  const [mounted, setMounted] = useState(false);
  const { profile, notifications } = useStore();
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="h-16 flex items-center justify-between px-8 bg-background border-b z-10 w-full">
      {/* Search Bar */}
      <div className="flex-1 max-w-md relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input 
          type="search" 
          placeholder="Search..." 
          className="w-full pl-9 bg-gray-50/50 border-gray-200/60 rounded-full h-10 focus-visible:ring-primary/20"
        />
      </div>

      {/* Right End: Actions & Profile */}
      <div className="flex items-center gap-4">
        {/* Notifications (minimalist action) */}
        <Link href="/notifications">
          <Button variant="ghost" size="icon" className="relative rounded-full text-foreground/70 hover:bg-gray-100/80 hover:text-foreground">
            <Bell className="w-5 h-5" />
            {mounted && unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            )}
          </Button>
        </Link>

        {/* Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-3 ml-2 border-l pl-4 border-gray-200/60 outline-none hover:bg-slate-50 px-2 py-1.5 rounded-lg transition-colors">
            <Avatar className="w-8 h-8 border border-gray-100">
              <AvatarImage src={"https://randomuser.me/api/portraits/men/32.jpg"} alt="Profile Admin" />
              <AvatarFallback>{mounted ? profile.fullName.charAt(0) : "A"}</AvatarFallback>
            </Avatar>
            <div className="hidden md:flex flex-col text-sm text-left">
              <span className="font-semibold leading-tight text-foreground">Lloyd</span>
              <span className="text-xs text-muted-foreground leading-tight">Admin</span>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 mt-2">
            <DropdownMenuGroup>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <Link href="/settings/profile">
                <DropdownMenuItem className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
              </Link>
              <Link href="/settings/preferences">
                <DropdownMenuItem className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
              </Link>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50" onClick={() => logout()}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
