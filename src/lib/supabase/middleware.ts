import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll()
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
                    supabaseResponse = NextResponse.next({
                        request,
                    })
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    )
                },
            },
        }
    )

    const { data: { user } } = await supabase.auth.getUser()

    const url = request.nextUrl.clone()
    const path = url.pathname

    // Define protected routes
    const isAuthPage = path === '/login' || path === '/register'
    const isOnboardingPage = path.startsWith('/onboarding') || path === '/choose-role'
    const isBuyerPage = path.startsWith('/buyer-home')
    const isSellerPage = path.startsWith('/seller-home') || path.startsWith('/sell')

    if (!user) {
        // Unauthenticated
        if (isOnboardingPage || isBuyerPage || isSellerPage) {
            url.pathname = '/login'
            return NextResponse.redirect(url)
        }
    } else {
        // Authenticated

        // Always try to fetch profile to enforce RLS
        // We use admin edge client if needed, or simply user client which respects RLS (user can see their own)
        const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single()

        const role = profile?.role

        // State Machine Enforcement
        if (isAuthPage) {
            // Already logged in, divert from auth pages
            if (role === 'buyer') url.pathname = '/buyer-home'
            else if (role === 'seller') url.pathname = '/seller-home'
            else url.pathname = '/choose-role'
            return NextResponse.redirect(url)
        }

        if (!role) {
            // Authenticated but no profile/role completed
            if (isBuyerPage || isSellerPage) {
                // If they try to bypass to a dashboard, force them to onboarding
                url.pathname = '/choose-role'
                return NextResponse.redirect(url)
            }
        } else if (role === 'buyer') {
            // Authenticated Buyer
            if (isSellerPage || isOnboardingPage) {
                url.pathname = '/buyer-home'
                return NextResponse.redirect(url)
            }
        } else if (role === 'seller') {
            // Authenticated Seller
            if (isBuyerPage || isOnboardingPage) {
                url.pathname = '/seller-home'
                return NextResponse.redirect(url)
            }
        }
    }

    return supabaseResponse
}
