import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import Image from "next/image";

function UserAvatar({
    name,image,className}:{
        name?:string |null;
        image?:string |null;
        className?:string;
    
}) {
    return (
        <Avatar className={cn("bg-white text-black ", className)}>
            {
                image && (
                    <Image 
                    src = {image}
                    alt={name ||"User name"}
                    width={50}
                    height={50}
                    className = "rounded-full"/>
                )}
            <AvatarFallback className=" avatar-fallback text-lg">
                {name?.split(" ").map((n)=>n[0]).join("")}
            </AvatarFallback>
        </Avatar>
    )
}

export default UserAvatar