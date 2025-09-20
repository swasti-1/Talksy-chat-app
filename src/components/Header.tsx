import React from "react";
import Logo from "./Logo";
import { DarkModeToggle } from "./DarkModeToggle";
import UserButton from "./UserButton";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth";
import Link from "next/link";
import { MessagesSquareIcon } from "lucide-react";
import CreateChatButton from "./CreateChatButton";

async function Header() {
  const session = await getServerSession(authOptions);
  
  return (
    <header className="sticky top-0 z-50 transition-colors">
      <nav className="flex flex-col sm:flex-row items-center justify-between p-3 pl-2 max-w-5xl mx-auto w-full">
        {/* Left: Logo */}
        <Logo />

        {/* Right: Theme toggle */}
        <div className="flex items-center justify-end space-x-4">
          {
            session ?(
              <>
                <Link href={'/chat'} prefetch= {false}>
                <MessagesSquareIcon className=" size-[30px] cursor-pointer hover:!text-gray-400 transition-colors" />
                </Link>
                <CreateChatButton/>
              </>
            ):(
              <Link href='/pricing' className="hover:!text-gray-400 transition-colors">Pricing
              </Link>
            )
          }
          <DarkModeToggle />
          <UserButton session={session}/>
        </div>
      </nav>
    </header>
  );
}

export default Header;
