'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function submitPrompt(formData: FormData) {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Ensure user has a profile record first (might be missing if just signed up)
    const { data: profile } = await supabase.from('profiles').select('id').eq('id', user.id).single()

    if (!profile) {
        // Auto-create basic profile if it missing
        await supabase.from('profiles').insert({
            id: user.id,
            username: user.email?.split('@')[0] || 'User',
            is_creator: true
        })
    } else {
        // update to creator if not already
        await supabase.from('profiles').update({ is_creator: true }).eq('id', user.id)
    }

    const promptData = {
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        price: parseFloat(formData.get('price') as string),
        ai_model: formData.get('ai_model') as string,
        content: formData.get('content') as string,
        creator_id: user.id
    }

    const { error } = await supabase.from('prompts').insert(promptData)

    if (error) {
        console.error("Error inserting prompt", error)
        redirect('/error') // Simplified error handling
    }

    revalidatePath('/marketplace')
    redirect('/marketplace')
}
