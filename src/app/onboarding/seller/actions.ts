'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function submitSellerProfile(formData: FormData) {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { error: 'Usuário não autenticado.' }
    }

    const fullName = formData.get('fullName') as string
    const brandName = formData.get('brandName') as string
    const niche = formData.get('niche') as string
    const experience = parseInt(formData.get('experience') as string)
    const portfolioLink = formData.get('portfolio') as string
    const description = formData.get('description') as string

    // 1. Atualizar Profile Base
    const { error: profileError } = await supabase.from('profiles').update({
        role: 'seller',
        full_name: fullName,
        username: brandName, // Usamos brand name como username público opcionalmente
        is_creator: true
    }).eq('id', user.id)

    if (profileError) {
        console.error("Erro ao atualizar profile:", profileError)
        return { error: 'Falha ao atualizar dados fundamentais da conta.' }
    }

    // 2. Criar Seller Profile
    const { error: sellerError } = await supabase.from('seller_profiles').upsert({
        id: user.id,
        brand_name: brandName,
        niche: niche,
        ai_experience: experience,
        portfolio_link: portfolioLink || null,
        description: description
    })

    if (sellerError) {
        console.error("Erro ao criar seller_profile:", sellerError)
        return { error: 'Falha ao processar detalhes de criador.' }
    }

    // Success
    redirect('/onboarding/success?type=seller')
}
