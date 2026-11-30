
"use client"
import { ThemeToggle } from "@/components/theme-toggle"
import { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Captions,
  Clock3,
  Combine,
  Eraser,
  FileText,
  Menu,
  X,
} from "lucide-react"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

const tools = [
  {
    title: "Subtitle Timing Shifter",
    description: "Sync subtitles by adjusting timestamps.",
    href: "/",
    icon: Clock3,
  },
  {
    title: "Subtitle Merger",
    description: "Combine multiple subtitle files.",
    href: "/",
    icon: Combine,
  },
  {
    title: "Subtitle Cleaner",
    description: "Clean and fix subtitle formatting.",
    href: "/",
    icon: Eraser,
  },
  {
    title: "SRT & VTT Converter",
    description: "Convert between subtitle formats.",
    href: "/",
    icon: FileText,
  },
]

const resources = [
  { title: "How it works", href: "/how-it-works" },
  { title: "FAQ", href: "/faq" },
  { title: "About SrtSync", href: "/about" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const closeMobileMenu = () => setMobileOpen(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md">

      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-8">

        {/* Brand */}
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="flex w-fit shrink-0 items-center gap-2.5"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Captions className="size-6" />
          </span>

          <span className="text-2xl font-bold tracking-tight">
            Srt<span className="text-indigo-600">Sync</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center justify-center md:flex">
          <NavigationMenu>
            <NavigationMenuList className="gap-3 lg:gap-5">

              {/* Tools */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="h-12 bg-transparent px-5 text-base font-semibold hover:bg-accent">
                  Tools
                </NavigationMenuTrigger>

                <NavigationMenuContent>
                  <ul className="grid w-[min(440px,calc(100vw-2rem))] gap-1 p-3">
                    {tools.map((tool) => {
                      const Icon = tool.icon

                      return (
                        <li key={tool.title}>
                          <NavigationMenuLink
                            render={<Link href={tool.href} />}
                            className="flex items-start gap-3 rounded-lg p-3"
                          >
                            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600">
                              <Icon className="size-5" />
                            </span>

                            <span className="flex flex-col gap-1">
                              <span className="text-base font-semibold">
                                {tool.title}
                              </span>

                              <span className="text-sm text-muted-foreground">
                                {tool.description}
                              </span>
                            </span>
                          </NavigationMenuLink>
                        </li>
                      )
                    })}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Resources */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="h-12 bg-transparent px-5 text-base font-semibold hover:bg-accent">
                  Resources
                </NavigationMenuTrigger>

                <NavigationMenuContent>
                  <ul className="grid w-[240px] gap-1 p-2">
                    {resources.map((item) => (
                      <li key={item.title}>
                        <NavigationMenuLink
                          render={<Link href={item.href} />}
                          className="px-4 py-3 text-base"
                        >
                          {item.title}
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* About */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<Link href="/about" />}
                  className="flex h-12 items-center px-5 text-base font-semibold"
                >
                  About
                </NavigationMenuLink>
              </NavigationMenuItem>

            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 justify-self-end md:flex">
  <ThemeToggle />

  <Link
    href="/"
    className="inline-flex h-12 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-base font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md"
  >
    Start shifting
    <ArrowRight className="size-5" />
  </Link>
</div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="col-start-3 inline-flex size-11 items-center justify-center justify-self-end rounded-lg border transition-colors hover:bg-accent md:hidden"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? (
            <X className="size-6" />
          ) : (
            <Menu className="size-6" />
          )}
        </button>

      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          className="border-t bg-background md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">

            <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Subtitle Tools
            </p>

            {tools.map((tool) => {
              const Icon = tool.icon

              return (
                <Link
                  key={tool.title}
                  href={tool.href}
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-accent"
                >
                  <Icon className="size-5 text-indigo-600" />

                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold">
                      {tool.title}
                    </span>

                    <span className="text-xs text-muted-foreground">
                      {tool.description}
                    </span>
                  </span>
                </Link>
              )
            })}

            <div className="my-3 border-t" />

            <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Resources
            </p>

            {resources.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                onClick={closeMobileMenu}
                className="rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-accent"
              >
                {item.title}
              </Link>
            ))}

            <Link
              href="/"
              onClick={closeMobileMenu}
              className="mt-3 flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 text-base font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Start shifting
              <ArrowRight className="size-5" />
            </Link>

          </div>
        </nav>
      )}

    </header>
  )
}
