'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Compass, LogOut, User } from 'lucide-react';
import React from 'react';

const navLinks = [
  { href: '/home', label: 'Home' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/mentors', label: 'Find a Mentor' },
  { href: '/q-and-a', label: 'Q&A' },
];

const authenticatedRoutes = ['/home', '/dashboard', '/profile', '/mentors', '/q-and-a'];

function HeaderContent() {
    const pathname = usePathname();
    const router = useRouter();

    const isAuthenticated = authenticatedRoutes.some((route) =>
        pathname.startsWith(route)
    );

    const handleLogout = () => {
        // In a real app, you would clear the user's session here.
        router.push('/sign-in');
    };

    const desktopNavLinks = isAuthenticated ? (
        <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map(({ href, label }) => (
                <Link
                    key={label}
                    href={href}
                    className="transition-colors hover:text-primary-foreground/80 text-primary-foreground/60"
                >
                    {label}
                </Link>
            ))}
        </nav>
    ) : null;
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-primary text-primary-foreground">
            <div className="container flex h-14 items-center">
                <div className="mr-4 hidden md:flex">
                    <Link
                        href={isAuthenticated ? '/home' : '/sign-in'}
                        className="mr-6 flex items-center space-x-2"
                    >
                        <Compass className="h-6 w-6" />
                        <span className="hidden font-bold sm:inline-block">
                            CareerCompass AI
                        </span>
                    </Link>
                    {desktopNavLinks}
                </div>

                {/* Mobile Nav */}
                <div className="flex items-center md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="hover:bg-primary/50"
                            >
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Toggle Menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            side="left"
                            className="bg-primary text-primary-foreground"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <Link
                                    href={isAuthenticated ? '/home' : '/sign-in'}
                                    className="flex items-center space-x-2"
                                >
                                    <Compass className="h-6 w-6" />
                                    <span className="font-bold">CareerCompass AI</span>
                                </Link>
                                {isAuthenticated && (
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => router.push('/profile')}
                                            className="hover:bg-primary/50"
                                        >
                                            <User className="h-5 w-5" />
                                            <span className="sr-only">Profile</span>
                                        </Button>
                                    </div>
                                )}
                            </div>
                            <div className="flex flex-col space-y-3">
                                {isAuthenticated ? (
                                    <>
                                        {navLinks.map(({ href, label }) => (
                                            <Link
                                                key={label}
                                                href={href}
                                                className="text-primary-foreground/70 hover:text-primary-foreground"
                                            >
                                                {label}
                                            </Link>
                                        ))}
                                        <Link
                                            href='/profile'
                                            className="text-primary-foreground/70 hover:text-primary-foreground"
                                        >
                                            Profile
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/sign-in"
                                            className="text-primary-foreground/70 hover:text-primary-foreground"
                                        >
                                            Sign In
                                        </Link>
                                        <Link
                                            href="/sign-up"
                                            className="text-primary-foreground/70 hover:text-primary-foreground"
                                        >
                                            Sign Up
                                        </Link>
                                    </>
                                )}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>

                <div className="flex flex-1 items-center justify-center md:hidden">
                    <Link
                        href={isAuthenticated ? '/home' : '/sign-in'}
                        className="flex items-center space-x-2"
                    >
                        <Compass className="h-6 w-6" />
                        <span className="font-bold">CareerCompass AI</span>
                    </Link>
                </div>


                <div className="flex items-center justify-end space-x-2">
                    {isAuthenticated ? (
                        <div className="hidden md:flex items-center gap-2">
                            <Button variant="ghost" asChild className="hover:bg-primary/50">
                                <Link href="/profile">Profile</Link>
                            </Button>
                            <Button
                                onClick={handleLogout}
                                variant="secondary"
                            >
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <div className="hidden md:flex items-center gap-2">
                            <Button variant="ghost" asChild className="hover:bg-primary/50">
                                <Link href="/sign-in">Sign In</Link>
                            </Button>
                            <Button asChild variant="secondary">
                                <Link href="/sign-up">Sign Up</Link>
                            </Button>
                        </div>
                    )}

                    {isAuthenticated && (
                        <div className="flex md:hidden">
                             <Button
                                variant="ghost"
                                size="icon"
                                onClick={handleLogout}
                                className="hover:bg-primary/50"
                            >
                                <LogOut className="h-5 w-5" />
                                <span className="sr-only">Logout</span>
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}


export function Header() {
    return (
        <React.Suspense fallback={<header className="sticky top-0 z-50 w-full border-b bg-primary text-primary-foreground"><div className="container flex h-14 items-center"></div></header>}>
            <HeaderContent />
        </React.Suspense>
    )
}