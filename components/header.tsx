import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/guardian-wallet-logo.png" alt="Guardian Wallet" width={32} height={32} className="rounded-lg" />
          <span className="text-lg font-semibold hidden md:inline">Guardian Wallet</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#features"
            className="text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            Features
          </Link>
          <Link
            href="#how-it-works"
            className="text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            How it works
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            Pricing
          </Link>
          <Link
            href="#support"
            className="text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            Support
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button size="sm" className="bg-primary hover:bg-primary/90 font-semibold" asChild>
            <Link href="/dashboard">Download</Link>
          </Button>
          <Button size="sm" variant="outline" className="border-none text-white hover:bg-white/10" asChild>
            <Link href="/dashboard">Sign In</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
