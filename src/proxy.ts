import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {

    console.log("======> Proxy will render Here <======")

    const refresshToken = request.cookies.get('refresh_token'); //value

    console.log(`====> RefreshToken in Proxy: ${refreshToken} <======`)

    if(!refresshToken?.value && request.nextUrl.pathname.startsWith('/dashboard')){
        return NextResponse.redirect(new URL('/login',request.url))
    }

  return NextResponse.next();
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ['/about/:path*','/dashboard/:path*']
}