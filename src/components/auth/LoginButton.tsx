'use client'

import { createClient } from '@/utils/supabase/client'
import { LogIn } from 'lucide-react'
import { useState } from 'react'

export default function LoginButton() {
    const [loading, setLoading] = useState(false)
    const supabase = createClient()

    const handleLogin = async () => {
        setLoading(true)
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            })
            if (error) throw error
        } catch (error) {
            console.error('Error logging in:', error)
            alert('Error logging in with Google')
        } finally {
            setLoading(false)
        }
    }

    return (
        <button
            onClick={handleLogin}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 font-semibold text-white transition-all bg-primary rounded-xl hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
        >
            {loading ? (
                <div className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin" />
            ) : (
                <LogIn size={20} />
            )}
            Sign in with Google
        </button>
    )
}
