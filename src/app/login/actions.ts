'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function login(formData: FormData) {
    const supabase = await createClient()

    const data = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
    }

    const { data: authData, error } = await supabase.auth.signInWithPassword(data)

    if (error) {
        return { error: error.message }
    }

    // Check role
    let redirectTo = '/choose-role'
    if (authData?.user) {
        const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', authData.user.id)
            .single()

        if (profile?.role === 'buyer') redirectTo = '/buyer-home'
        else if (profile?.role === 'seller') redirectTo = '/seller-home'
    }

    revalidatePath('/', 'layout')
    redirect(redirectTo)
}

export async function signup(formData: FormData) {
    const supabase = await createClient()

    const data = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
    }

    const intent = formData.get('intent') as string | null

    const { data: authData, error } = await supabase.auth.signUp(data)

    if (error) {
        return { error: error.message }
    }

    // Ensure a basic profile exists on signup to prevent foreign key errors later
    if (authData?.user) {
        // We do insert ignore essentially, or just upsert since it's the first time
        const { error: profileError } = await supabase.from('profiles').upsert({
            id: authData.user.id,
            username: data.email.split('@')[0],
            /* role is left null purposely so they hit onboarding */
        })
        if (profileError) {
            console.error("Profile creation error on signup:", profileError)
        }
    }

    revalidatePath('/', 'layout')

    if (intent === 'buyer') {
        redirect('/onboarding/buyer')
    } else if (intent === 'seller') {
        redirect('/onboarding/seller')
    } else {
        redirect('/choose-role')
    }
}
