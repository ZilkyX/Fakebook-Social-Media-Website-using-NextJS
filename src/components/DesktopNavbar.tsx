"use client";

import { BellIcon, HomeIcon, UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import ModeToggle from "./ModeToggle";
import { getNotifications } from "@/actions/notification.action";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Badge } from "./ui/badge";

type Notifications = Awaited<ReturnType<typeof getNotifications>>;
type Notification = Notifications[number];

function DesktopNavbar() {
  const { user } = useUser();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const pathname = usePathname();

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const data = await getNotifications();
        if (!data) return [];
        setNotifications(data);
      } catch (error) {
        console.error("Failed to load notifications", error);
      }
    };

    fetchNotifications();
  }, [pathname]); // <-- to refetch when the route changes

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="hidden md:flex items-center space-x-4">
      <ModeToggle />

      <Button variant="ghost" className="flex items-center gap-2" asChild>
        <Link href="/">
          <HomeIcon className="w-4 h-4" />
          <span className="hidden lg:inline">Home</span>
        </Link>
      </Button>

      {user ? (
        <>
          <Button variant="ghost" className="relative" asChild>
            <Link href="/notifications" className="flex items-center gap-2">
              <BellIcon className="w-4 h-4" />
              <span className="hidden lg:inline">Notifications</span>
              {unreadCount > 0 && (
                <Badge
                  className="absolute -top-1 -right-1 h-5 min-w-5 rounded-full px-1 font-mono tabular-nums items-center justify-center"
                  variant={"destructive"}
                >
                  {unreadCount}
                </Badge>
              )}
            </Link>
          </Button>

          <Button variant="ghost" className="flex items-center gap-2" asChild>
            <Link
              href={`/profile/${
                user.username ??
                user.emailAddresses[0].emailAddress.split("@")[0]
              }`}
            >
              <UserIcon className="w-4 h-4" />
              <span className="hidden lg:inline">Profile</span>
            </Link>
          </Button>

          <UserButton />
        </>
      ) : (
        <SignInButton mode="modal">
          <Button variant="default">Sign In</Button>
        </SignInButton>
      )}
    </div>
  );
}

export default DesktopNavbar;
