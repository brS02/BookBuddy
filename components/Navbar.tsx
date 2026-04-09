'use client'

import { SignInButton, SignUpButton, Show, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link"
import Image from "next/image"
import React from 'react'
import {usePathname} from "next/navigation";
import {cn} from "@/lib/utils";

const navItems = [
  { label: "Library", href: "/" },
  { label: "Add New", href: "/books/new" }
]

const Navbar = () => {
  const pathName = usePathname();
  const { user } = useUser();
  return (
    <header className="w-full fixed z-50 bg-('--bg-primary') text-('--text-primary')">
      <div className="wrapper navbar-height py-4 flex justify-between items-center">
        <Link href="/" className="flex gap-0.5 items-center">
          <Image src="/assets/logo.png" alt="BookBuddy" width={42} height={26}/>
          <span className="logo-text">BookBuddy</span>
        </Link>

        <nav className="w-fit flex gap-7.5 items-center">
          {navItems.map(({ label, href }) => {
            const isActive = pathName == href || (href !== '/' && pathName.startsWith(href));

            return (
              <Link href={href} key = {label}
                className={cn('nav-link-base',isActive ? 'nav-link-active': 'text-black hover:opacity-70')}>
                {label}
              </Link>
            )
          })}

          <div className="flex gap-7.5 items-center">
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button className="nav-link-base text-black hover:opacity-70 cursor-pointer">Sign In</button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="bg-black text-white px-4 py-2 rounded-md hover:opacity-80 cursor-pointer">Sign Up</button>
              </SignUpButton>
            </Show>

            <Show when="signed-in">
              <div className="nav-user-link">
                <UserButton />
                {user?.firstName && (
                  <Link
                    href="/subscriptions"
                    className="nav-user-name">
                      {user.firstName}
                  </Link>
                )}
              </div>
            </Show>
          </div>
        </nav>
      </div>
    </header>
  )
}
export default Navbar
