import { withAuth } from "next-auth/middleware";
import { usePathname } from "next/navigation";
import { NextResponse } from "next/server";
import path from "path";

export default withAuth( 
    function middleware() {
        return NextResponse.next();
    },
    {
        callback: {
        authorized: ({ req, token }) =>
        {
        const { pathname } = req.nextUrl;
        
        // Allow access if the user is an admin
        if (pathname.startsWith('/api/auth') || (pathname === "/login") ||( pathname==="/register")) {
            return true;

            if(pathname ==="/" || pathname.startsWith("/api/videos") )
            {
                return true;
            }
            return !!token;
        }
            
        },
    }
});
export const config = {
  matcher: [
     '/((?!api|_next/static|_next/image|favicon.ico).*)'],

};

