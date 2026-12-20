'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function submitBuyerProfile(formData: FormData) {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { error: 'Usuário não autenticado.' }
    }

    const fullName = formData.get('fullName') as string
    const professionalArea = formData.get('area') as string
    const objective = formData.get('objective') as string

    // 1. Atualizar Profile
    const { error: profileError } = await supabase.from('profiles').update({
        role: 'buyer',
        full_name: fullName
    }).eq('id', user.id)

    if (profileError) {
        console.error("Erro ao atualizar profile:", profileError)
        return { error: 'Falha ao atualizar dados de conta fundamental.' }
    }

    // 2. Criar Buyer Profile
    const { error: buyerError } = await supabase.from('buyer_profiles').upsert({
        id: user.id,
        professional_area: professionalArea,
        objective: objective
    })

    if (buyerError) {
        console.error("Erro ao criar buyer_profile:", buyerError)
        return { error: 'Falha ao processar detalhes de comprador.' }
    }

    // Success, redirect to success animation page
    redirect('/onboarding/success?type=buyer')
}
