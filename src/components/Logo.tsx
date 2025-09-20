import React from "react"
import Link from "next/link"
import { AspectRatio } from "./ui/aspect-ratio"
import Image from "next/image"
import LogoImg from "@/images/logos/logo-M.png" // import the image

function Logo() {
  return (
    <Link href="/" prefetch={false} className="overflow-hidden">
      <div className="flex items-center w-36 z-50 ">
        <AspectRatio ratio={14 / 9} className="flex items-center justify-center">
          <Image
            priority
            src={LogoImg}
            alt="Logo"
            className="rounded-full "
          />
        </AspectRatio>
      </div>
    </Link>
  )
}

export default Logo
