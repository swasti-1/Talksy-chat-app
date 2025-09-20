"use client"
import { MessageSquarePlus } from "lucide-react";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

function CreateChatButton() {
    const router = useRouter();

    const createNewChat = async()=>{
        router.push(`/chat/abc`);
    }
    return (
        <Button onClick={createNewChat}
            size="icon"
            className="size-10 cursor-pointer hover:!text-gray-400 transition-colors"  // 48px square button
        >
            <MessageSquarePlus className="size-8 " /> {/* 32px icon */}
        </Button>


    )
}

export default CreateChatButton
