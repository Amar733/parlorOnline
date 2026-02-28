"use client";

import Link from "next/link";
import { getTopbarData, getNavbarData } from "@/lib/api";
import { setTopbarData } from "@/hooks/use-topbar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Mail, MapPin, X, User, LogOut, ExternalLink, ChevronDown, CreditCard, Calendar, ArrowRight } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Logo } from "@/components/logo";
import { useVariant } from "../variant-provider";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Skeleton } from "../ui/skeleton";
import { useBookAppointment } from "@/hooks/use-book-appointment";
import { trackEvent } from "@/lib/gtm";
import { LoginPopup } from "@/components/login-popup";
import { SignupPopup } from "@/components/signup-popup";
import type { TopbarData, NavbarItem } from "@/lib/types";

const getButtonIcon = (text: string) => {
  const lower = text.toLowerCase();
  if (lower.includes("appointment") || lower.includes("book") || lower.includes("schedule") || lower.includes("meeting")) return <Calendar className="ml-2 h-4 w-4" />;
  if (lower.includes("call") || lower.includes("phone")) return <Phone className="ml-2 h-4 w-4" />;
  if (lower.includes("email") || lower.includes("mail")) return <Mail className="ml-2 h-4 w-4" />;
  return <ArrowRight className="ml-2 h-4 w-4" />;
};

function V1Header({ navLinks, topbarData, logoData, companyName, buttonText }: { navLinks: NavbarItem[], topbarData: TopbarData, logoData?: any, companyName?: string, buttonText?: string }) {
  const pathname = usePathname();
  const { openModal } = useBookAppointment();
  const [user, setUser] = useState<any>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  
  useEffect(() => {
    try {
      const userData = localStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData).user);
      }
    } catch (error) {
      console.error('Failed to parse user data:', error);
      localStorage.removeItem('user');
    }
  }, []);
  
  return (
    <>
    <header className="sticky top-0 z-50 w-full">
      <div className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-[3rem] sm:h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Logo logoData={logoData} companyName={companyName} />
          <nav className="hidden md:flex">
            <ul className="flex items-center space-x-6 text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.link}
                    className="text-foreground/60 transition-colors hover:text-foreground/80"
                  >
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

        <div className="flex items-center justify-end space-x-2">
          <ThemeSwitcher />
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="hidden sm:flex items-center gap-2 px-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{user.name}</span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link href="/subscription" className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4" />
                    My Plans
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => {
                    localStorage.removeItem('user');
                    window.location.reload();
                  }}
                  className="text-destructive focus:text-destructive"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            pathname === '/pricing' && (
            <Button variant="outline" size="sm" className="hidden sm:inline-flex" onClick={() => setShowLoginModal(true)}>
              Login
            </Button>
            )
          )}
          {buttonText && buttonText.trim() && (
            <Button onClick={() => { trackEvent.buttonClick(buttonText, 'header_primary_v1'); openModal(); }} className="hidden sm:inline-flex" variant="default">
              {buttonText}
              {getButtonIcon(buttonText)}
            </Button>
          )}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden h-8 w-8">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] p-0 flex flex-col">
              <SheetHeader className="p-4 border-b bg-gradient-to-r from-primary/5 to-secondary/5">
                <div className="flex items-center justify-between">
                  <Logo logoData={logoData} companyName={companyName} />
                </div>
                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              </SheetHeader>
              
              {user && (
                <div className="p-4 border-b bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email || 'Welcome back!'}</p>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex flex-col flex-1">
                <nav className="flex-1 py-4">
                  <ul className="space-y-1 px-4">
                    {navLinks.map((link) => (
                      <li key={link.id}>
                        <Link
                          href={link.link}
                          onClick={() => setSheetOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-foreground/80 transition-all hover:text-foreground hover:bg-accent rounded-lg group"
                        >
                          <ExternalLink className="h-4 w-4 opacity-60 group-hover:opacity-100" />
                          {link.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="px-4 mt-6">
                    <div className="h-px bg-border" />
                  </div>
                  
                  <div className="px-4 mt-4">
                    {user ? (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => {
                          localStorage.removeItem('user');
                          window.location.reload();
                        }}
                        className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </Button>
                    ) : (
                        pathname === '/pricing' && (
                        <Button variant="ghost" size="sm" className="w-full justify-start gap-3" onClick={() => { setSheetOpen(false); setShowLoginModal(true); }}>
                          <User className="h-4 w-4" />
                          Login
                        </Button>
                        )
                    )}
                  </div>
                </nav>
                
                {buttonText && buttonText.trim() && (
                  <div className="p-4 border-t bg-muted/30">
                    <Button 
                      onClick={() => { openModal(); setSheetOpen(false); }} 
                      className="w-full" 
                      size="lg"
                    >
                      {buttonText}
              {getButtonIcon(buttonText)}
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
        </div>
      </div>
    </header>

    <LoginPopup 
      isOpen={showLoginModal} 
      onClose={() => setShowLoginModal(false)}
      onSwitchToSignup={() => {
        setShowLoginModal(false);
        setShowSignupModal(true);
      }}
    />
    <SignupPopup 
      isOpen={showSignupModal} 
      onClose={() => setShowSignupModal(false)}
      onSwitchToLogin={() => {
        setShowSignupModal(false);
        setShowLoginModal(true);
      }}
    />
    </>
  );
}

function V2Header({ navLinks, topbarData, logoData, companyName, buttonText, headerSticky, topbarSticky }: { navLinks: NavbarItem[], topbarData: TopbarData, logoData?: any, companyName?: string, buttonText?: string, headerSticky?: boolean, topbarSticky?: boolean }) {
  const pathname = usePathname();
  const { openModal } = useBookAppointment();
  const [user, setUser] = useState<any>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  
  useEffect(() => {
    try {
      const userData = localStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData).user);
      }
    } catch (error) {
      console.error('Failed to parse user data:', error);
      localStorage.removeItem('user');
    }
  }, []);
  
  return (
    <>
    <div className={`bg-primary text-primary-foreground px-4 sm:px-6 ${topbarSticky ? 'sticky top-0 z-50' : ''}`}>
      <div className="container mx-auto flex h-9 sm:h-10 justify-between items-center text-sm sm:text-xs">
         <div className="flex items-center gap-1.5">
            <Phone className="h-4 w-4 md:h-4 md:w-4" />
            <button onClick={(e) => {
              e.preventDefault();
              trackEvent.phoneClick(topbarData.phone, 'header_topbar_v2');
              setTimeout(() => window.location.href = `tel:${topbarData.phone}`, 100);
            }} className="text-sm sm:text-xs cursor-pointer bg-transparent border-0">{topbarData.phone}</button>
          </div>
          <div className="flex items-center gap-4">
              {buttonText && buttonText.trim() && (
                <Button onClick={openModal} size="sm" className="md:hidden h-7 text-xs px-2 flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {buttonText}
                </Button>
              )}
              <button onClick={(e) => {
                e.preventDefault();
                trackEvent.emailClick(topbarData.email, 'header_topbar_v2');
                setTimeout(() => window.location.href = `mailto:${topbarData.email}`, 100);
              }} className="hidden md:flex items-center gap-1.5 cursor-pointer bg-transparent border-0">
                <Mail className="h-4 w-4" />
                <span>{topbarData.email}</span>
              </button>
          </div>
      </div>
    </div>
    <header className={`w-full border-b bg-background/95 backdrop-blur-sm ${headerSticky ? (topbarSticky ? 'sticky top-9 sm:top-10 z-40' : 'sticky top-0 z-50') : ''}`}>
      <div className="container mx-auto flex h-[3rem] sm:h-16 items-center justify-between px-4 sm:px-6">
        <Logo logoData={logoData} companyName={companyName} />
        <nav className="hidden md:flex">
              <ul className="flex items-center gap-6 text-sm">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.link}
                      className="font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

        <div className="flex items-center gap-2">
            <ThemeSwitcher />
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="hidden sm:flex items-center gap-2 px-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium">{user.name}</span>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link href="/subscription" className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      My Plans
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={() => {
                      localStorage.removeItem('user');
                      window.location.reload();
                    }}
                    className="text-destructive focus:text-destructive"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              pathname === '/pricing' && (
              <Button variant="outline" size="sm" className="hidden sm:inline-flex" onClick={() => setShowLoginModal(true)}>
                Login
              </Button>
              )
            )}
            {buttonText && buttonText.trim() && (
              <Button onClick={openModal} className="hidden sm:inline-flex">
                {buttonText}
              {getButtonIcon(buttonText)}
              </Button>
            )}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden h-8 w-8">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-[320px] p-0 flex flex-col">
                <SheetHeader className="p-4 border-b bg-gradient-to-r from-primary/5 to-secondary/5">
                  <div className="flex items-center justify-between">
                    <Logo logoData={logoData} companyName={companyName} />
                  </div>
                  <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                </SheetHeader>
                
                {user && (
                  <div className="p-4 border-b bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email || 'Welcome back!'}</p>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="flex flex-col flex-1">
                  <nav className="flex-1 py-4">
                    <ul className="space-y-1 px-4">
                      {navLinks.map((link) => (
                        <li key={link.id}>
                          <Link
                            href={link.link}
                            onClick={() => setSheetOpen(false)}
                            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-foreground/80 transition-all hover:text-foreground hover:bg-accent rounded-lg group"
                          >
                            <ExternalLink className="h-4 w-4 opacity-60 group-hover:opacity-100" />
                            {link.text}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="px-4 mt-6">
                      <div className="h-px bg-border" />
                    </div>
                    
                    <div className="px-4 mt-4 space-y-2">
                      {user ? (
                        <>
                          <Link href="/subscription" onClick={() => setSheetOpen(false)}>
                            <Button variant="ghost" size="sm" className="w-full justify-start gap-3">
                              <CreditCard className="h-4 w-4" />
                              My Plans
                            </Button>
                          </Link>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => {
                              localStorage.removeItem('user');
                              window.location.reload();
                            }}
                            className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <LogOut className="h-4 w-4" />
                            Logout
                          </Button>
                        </>
                      ) : (
                        <Button variant="ghost" size="sm" className="w-full justify-start gap-3" onClick={() => { setSheetOpen(false); setShowLoginModal(true); }}>
                          <User className="h-4 w-4" />
                          Login
                        </Button>
                      )}
                    </div>
                  </nav>
                  
                  {buttonText && buttonText.trim() && (
                    <div className="p-4 border-t bg-muted/30">
                      <Button 
                        onClick={() => { openModal(); setSheetOpen(false); }} 
                        className="w-full" 
                        size="lg"
                      >
                        {buttonText}
              {getButtonIcon(buttonText)}
                        
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

    <LoginPopup 
      isOpen={showLoginModal} 
      onClose={() => setShowLoginModal(false)}
      onSwitchToSignup={() => {
        setShowLoginModal(false);
        setShowSignupModal(true);
      }}
    />
    <SignupPopup 
      isOpen={showSignupModal} 
      onClose={() => setShowSignupModal(false)}
      onSwitchToLogin={() => {
        setShowSignupModal(false);
        setShowLoginModal(true);
      }}
    />
    </>
  );
}

function V3Header({ navLinks, topbarData, logoData, companyName, buttonText, headerSticky, topbarSticky }: { navLinks: NavbarItem[], topbarData: TopbarData, logoData?: any, companyName?: string, buttonText?: string, headerSticky?: boolean, topbarSticky?: boolean }) {
  const pathname = usePathname();
  const { openModal } = useBookAppointment();
  const [user, setUser] = useState<any>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  
  useEffect(() => {
    try {
      const userData = localStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData).user);
      }
    } catch (error) {
      console.error('Failed to parse user data:', error);
      localStorage.removeItem('user');
    }
  }, []);
  
  return (
    <>
    <div className={`bg-gradient-to-r from-primary via-primary/80 to-secondary text-primary-foreground px-4 sm:px-6 ${topbarSticky ? 'sticky top-0 z-50' : ''}`}>
        <div className="container mx-auto flex h-9 sm:h-10 items-center justify-between text-sm sm:text-xs">
          <div className="flex items-center gap-2">
              <button onClick={(e) => {
                e.preventDefault();
                trackEvent.phoneClick(topbarData.phone, 'header_topbar_v3');
                setTimeout(() => window.location.href = `tel:${topbarData.phone}`, 100);
              }} className="flex items-center gap-1.5 text-sm sm:text-xs cursor-pointer bg-transparent border-0">
                <Phone className="h-4 w-4 md:h-4 md:w-4" />
                <span>{topbarData.phone}</span>
              </button>
          </div>
          <div className="flex items-center gap-2">
              {buttonText && buttonText.trim() && (
                <Button onClick={openModal} size="sm" variant="secondary" className="md:hidden h-7 text-xs px-2">
                  {buttonText}
                </Button>
              )}
               <button onClick={(e) => {
                e.preventDefault();
                trackEvent.emailClick(topbarData.email, 'header_topbar_v3');
                setTimeout(() => window.location.href = `mailto:${topbarData.email}`, 100);
              }} className="hidden md:flex items-center gap-2 hover:underline cursor-pointer bg-transparent border-0">
                <Mail className="h-4 w-4" />
                <span>Email: {topbarData.email}</span>
              </button>
          </div>
        </div>
     </div>
    <header className={`w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 ${headerSticky ? (topbarSticky ? 'sticky top-9 sm:top-10 z-40' : 'sticky top-0 z-50') : ''}`}>
      <div className="container mx-auto flex h-16 sm:h-20 items-center justify-between px-4 sm:px-6">
        <Logo className="text-white" logoData={logoData} companyName={companyName} />
        <div className="hidden md:flex items-center gap-8 bg-card/50 backdrop-blur-sm p-3 rounded-full border">
            <nav>
                <ul className="flex items-center gap-6 text-sm font-medium">
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <Link href={link.link} className="text-foreground/80 hover:text-foreground">
                                {link.text}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
        <div className="flex items-center gap-2">
            <div className="text-white">
              <ThemeSwitcher />
            </div>
            {user ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-white hidden sm:inline">Hi, {user.name}</span>
                <Button 
                  variant="secondary" 
                  size="sm" 
                  onClick={() => {
                    localStorage.removeItem('user');
                    window.location.reload();
                  }}
                  className="hidden sm:inline-flex"
                >
                  Logout
                </Button>
              </div>
            ) : (
              pathname === '/pricing' && (
              <Button variant="secondary" size="sm" className="hidden sm:inline-flex" onClick={() => setShowLoginModal(true)}>
                Login
              </Button>
              )
            )}
            {buttonText && buttonText.trim() && (
              <Button onClick={openModal} variant="secondary" className="hidden sm:inline-flex">
                  {buttonText}
              {getButtonIcon(buttonText)}
              </Button>
            )}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden bg-card/50 text-white hover:bg-white/20 hover:text-white">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[320px] p-0 flex flex-col">
              <SheetHeader className="p-4 border-b bg-gradient-to-r from-primary/5 to-secondary/5">
                <div className="flex items-center justify-between">
                  <Logo logoData={logoData} companyName={companyName} />
                </div>
                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              </SheetHeader>
              
              {user && (
                <div className="p-4 border-b bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email || 'Welcome back!'}</p>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex flex-col flex-1">
                <nav className="flex-1 py-4">
                  <ul className="space-y-1 px-4">
                    {navLinks.map((link) => (
                      <li key={link.id}>
                        <Link
                          href={link.link}
                          onClick={() => setSheetOpen(false)}
                          className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-foreground/80 transition-all hover:text-foreground hover:bg-accent rounded-lg group"
                        >
                          <ExternalLink className="h-4 w-4 opacity-60 group-hover:opacity-100" />
                          {link.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="px-4 mt-6">
                    <div className="h-px bg-border" />
                  </div>
                  
                  <div className="px-4 mt-4">
                    {user ? (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => {
                          localStorage.removeItem('user');
                          window.location.reload();
                        }}
                        className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </Button>
                    ) : (
                        <Button variant="ghost" size="sm" className="w-full justify-start gap-3" onClick={() => { setSheetOpen(false); setShowLoginModal(true); }}>
                          <User className="h-4 w-4" />
                          Login
                        </Button>
                    )}
                  </div>
                </nav>
                
                {buttonText && buttonText.trim() && (
                  <div className="p-4 border-t bg-muted/30">
                    <Button 
                      onClick={() => { openModal(); setSheetOpen(false); }} 
                      className="w-full" 
                      size="lg"
                    >
                      {buttonText}
              {getButtonIcon(buttonText)}
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>

    <LoginPopup 
      isOpen={showLoginModal} 
      onClose={() => setShowLoginModal(false)}
      onSwitchToSignup={() => {
        setShowLoginModal(false);
        setShowSignupModal(true);
      }}
    />
    <SignupPopup 
      isOpen={showSignupModal} 
      onClose={() => setShowSignupModal(false)}
      onSwitchToLogin={() => {
        setShowSignupModal(false);
        setShowLoginModal(true);
      }}
    />
    </>
  );
}

function V4Header({ navLinks, topbarData, logoData, companyName, buttonText, headerSticky, topbarSticky }: { navLinks: NavbarItem[], topbarData: TopbarData, logoData?: any, companyName?: string, buttonText?: string, headerSticky?: boolean, topbarSticky?: boolean }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const pathname = usePathname();
  const { openModal } = useBookAppointment();
  const [user, setUser] = useState<any>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  
  useEffect(() => {
    try {
      const userData = localStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData).user);
      }
    } catch (error) {
      console.error('Failed to parse user data:', error);
      localStorage.removeItem('user');
    }
  }, []);
  
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
    <div className={`bg-primary text-primary-foreground ${topbarSticky ? 'sticky top-0 z-50' : ''}`}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex h-10 sm:h-12 items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 md:h-4 md:w-4" />
            <button onClick={(e) => {
              e.preventDefault();
              trackEvent.phoneClick(topbarData.phone, 'header_topbar_v4');
              setTimeout(() => window.location.href = `tel:${topbarData.phone}`, 100);
            }} className="text-sm md:text-sm font-medium hover:underline cursor-pointer bg-transparent border-0">{topbarData.phone}</button>
          </div>
          <div className="flex items-center gap-2">
            {buttonText && buttonText.trim() && (
              <Button onClick={openModal} size="sm" className="md:hidden h-7 text-xs px-2">
                {buttonText}
              </Button>
            )}
            <button onClick={(e) => {
              e.preventDefault();
              trackEvent.emailClick(topbarData.email, 'header_topbar_v4');
              setTimeout(() => window.location.href = `mailto:${topbarData.email}`, 100);
            }} className="hidden lg:flex items-center gap-2 hover:underline cursor-pointer bg-transparent border-0">
              <Mail className="h-4 w-4" />
              <span>{topbarData.email}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
    <header className={`w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b ${headerSticky ? (topbarSticky ? 'sticky top-10 sm:top-12 z-40' : 'sticky top-0 z-50') : ''}`}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex h-[3rem] sm:h-16 items-center justify-between">
          <Logo logoData={logoData} companyName={companyName} />
          
          <nav className="hidden lg:flex">
            <ul className="flex items-center gap-8 text-sm font-medium">
             {navLinks.map((link) => {
                const isActive = pathname === link.link || (link.link !== '/' && pathname.startsWith(link.link));
                return (
                  <li key={link.id}>
                    <Link
                      href={link.link}
                      className={`transition-colors relative group ${
                        isActive 
                          ? 'text-foreground' 
                          : 'text-foreground/70 hover:text-foreground'
                      }`}
                    >
                      {link.text}
                      <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`} />
                    </Link>
                  </li>
                );
              })} 
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground bg-muted px-3 py-2 rounded-full">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>Open Now</span>
            </div>
            <ThemeSwitcher />
            {user ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground hidden sm:inline">Hi, {user.name}</span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => {
                    localStorage.removeItem('user');
                    window.location.reload();
                  }}
                  className="hidden sm:inline-flex"
                >
                  Logout
                </Button>
              </div>
            ) : (
              pathname === '/pricing' && (
              <Button variant="outline" size="sm" className="hidden sm:inline-flex" onClick={() => setShowLoginModal(true)}>
                Login
              </Button>
              )
            )}
            {buttonText && buttonText.trim() && (
              <Button onClick={openModal} className="hidden sm:inline-flex">
                {buttonText}
              {getButtonIcon(buttonText)}
              </Button>
            )}
            
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden h-8 w-8">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-[320px] p-0 flex flex-col">
                <SheetHeader className="p-4 border-b bg-gradient-to-r from-primary/5 to-secondary/5">
                  <div className="flex items-center justify-between">
                    <Logo logoData={logoData} companyName={companyName} />
                  </div>
                  <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                </SheetHeader>
                
                {user && (
                  <div className="p-4 border-b bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email || 'Welcome back!'}</p>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="flex flex-col flex-1">
                  <nav className="flex-1 py-4">
                    <ul className="space-y-1 px-4">
                      {navLinks.map((link) => {
                        const isActive = pathname === link.link || (link.link !== '/' && pathname.startsWith(link.link));
                        return (
                          <li key={link.id}>
                            <Link
                              href={link.link}
                              onClick={() => setSheetOpen(false)}
                              className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded-lg group ${
                                isActive 
                                  ? 'text-foreground bg-accent' 
                                  : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                              }`}
                            >
                              <ExternalLink className="h-4 w-4 opacity-60 group-hover:opacity-100" />
                              {link.text}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    
                    <div className="px-4 mt-6">
                      <div className="h-px bg-border" />
                    </div>
                    
                    <div className="px-4 mt-4">
                      {user ? (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => {
                            localStorage.removeItem('user');
                            window.location.reload();
                          }}
                          className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <LogOut className="h-4 w-4" />
                          Logout
                        </Button>
                      ) : (
                        pathname === '/pricing' && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="w-full justify-start gap-3"
                          onClick={() => { setSheetOpen(false); setShowLoginModal(true); }}
                        >
                          <User className="h-4 w-4" />
                          Login
                        </Button>
                        )
                      )}
                    </div>
                  </nav>
                  
                  <div className="p-4 border-t bg-muted/30 space-y-3">
                    <div className="text-center text-sm text-muted-foreground">
                      <div>{currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                      <div className="font-mono">{currentTime.toLocaleTimeString()}</div>
                    </div>
                    {buttonText && buttonText.trim() && (
                      <Button 
                        onClick={() => { openModal(); setSheetOpen(false); }} 
                        className="w-full" 
                        size="lg"
                      >
                        {buttonText}
              {getButtonIcon(buttonText)}
                      </Button>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>

    <LoginPopup 
      isOpen={showLoginModal} 
      onClose={() => setShowLoginModal(false)}
      onSwitchToSignup={() => {
        setShowLoginModal(false);
        setShowSignupModal(true);
      }}
    />
    <SignupPopup 
      isOpen={showSignupModal} 
      onClose={() => setShowSignupModal(false)}
      onSwitchToLogin={() => {
        setShowSignupModal(false);
        setShowLoginModal(true);
      }}
    />
    </>
  );
}

function HeaderSkeleton() {
    return (
        <header className="sticky top-0 z-50 w-full border-b">
             <div className="bg-muted/50 py-2 px-4 sm:px-6">
                <div className="container mx-auto max-w-7xl">
                    <Skeleton className="h-5 w-full" />
                </div>
             </div>
             <div className="bg-background">
                <div className="container mx-auto flex h-[3rem] sm:h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
                   <Skeleton className="h-8 w-24" />
                    <div className="flex items-center justify-end space-x-2">
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <Skeleton className="h-10 w-24" />
                    </div>
                </div>
            </div>
        </header>
    );
}

export function Header() {
  const { variant } = useVariant();
  const [navLinks, setNavLinks] = useState<NavbarItem[]>([]);
  const [topbarData, setTopbarDataState] = useState<TopbarData | null>(null);
  const [logoData, setLogoData] = useState<any>(null);
  const [companyName, setCompanyName] = useState<string>("");
  const [buttonText, setButtonText] = useState<string>("");
  const [headerSticky, setHeaderSticky] = useState<boolean>(false);
  const [topbarSticky, setTopbarSticky] = useState<boolean>(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const [navbarData, topbarInfo] = await Promise.all([getNavbarData(), getTopbarData()]);
      const data = navbarData.data;
      if ('items' in data && Array.isArray(data.items)) {
        setNavLinks(data.items);
        setLogoData(data.logo);
        setCompanyName(data.companyName || "");
        setButtonText(data.buttonText || "");
        setHeaderSticky(data.sticky || false);
      } else if (Array.isArray(data)) {
        setNavLinks(data as NavbarItem[]);
      }
      const topbar = topbarInfo.data;
      setTopbarData(topbar);
      setTopbarDataState(topbar);
      setTopbarSticky(topbar.sticky || false);
    }
    fetchData();
    setMounted(true);
  }, []);

  if (!mounted || !topbarData) {
    return <HeaderSkeleton />;
  }

  switch (variant) {
    case "v2":
      return <V2Header navLinks={navLinks} topbarData={topbarData} logoData={logoData} companyName={companyName} buttonText={buttonText} headerSticky={headerSticky} topbarSticky={topbarSticky} />;
    case "v3":
      return <V3Header navLinks={navLinks} topbarData={topbarData} logoData={logoData} companyName={companyName} buttonText={buttonText} headerSticky={headerSticky} topbarSticky={topbarSticky} />;
    case "v4":
      return <V4Header navLinks={navLinks} topbarData={topbarData} logoData={logoData} companyName={companyName} buttonText={buttonText} headerSticky={headerSticky} topbarSticky={topbarSticky} />;
    default:
      return <V1Header navLinks={navLinks} topbarData={topbarData} logoData={logoData} companyName={companyName} buttonText={buttonText} />;
  }
}