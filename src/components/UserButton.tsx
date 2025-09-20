"use client"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import UserAvatar from "./UserAvatar"
import { Session } from "next-auth"
import { Button } from "./ui/button"
import { signIn, signOut } from "next-auth/react"

function UserButton({session}:{session:Session |null}) {
    if(!session)return(
        <Button variant= {"outline"} onClick={()=>signIn()} className="hover:bg-indigo-600 cursor-pointer">
            Sign In
        </Button>
    )
    return(
    session &&(
        <DropdownMenu>
            <DropdownMenuTrigger>
                <UserAvatar name = {session.user?.name} image ={session.user?.image}/>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>{session.user?.name}</DropdownMenuLabel>
                <DropdownMenuSeparator className="h-p[1px] bg-gray-300 dark:bg-gray-400 my-1" />
                <DropdownMenuItem onClick={()=>signOut()}>Sign Out</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
)
}

export default UserButton
