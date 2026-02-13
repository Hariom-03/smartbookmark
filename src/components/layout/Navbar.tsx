'use client'

import { createClient } from '@/utils/supabase/client'
import { LogOut, Bookmark as BookmarkIcon } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { User } from '@supabase/supabase-js'

export default function Navbar({ user }: { user: User | null }) {
    const supabase = createClient()
    const router = useRouter()

    const handleSignOut = async () => {
        await supabase.auth.signOut()
        router.refresh()
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b glass">
            <div className="container h-full mx-auto flex items-center justify-between px-4">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 flex items-center justify-center bg-primary rounded-xl shadow-lg shadow-primary/30">
                        <BookmarkIcon className="text-white" size={24} />
                    </div>
                    <span className="text-xl font-bold tracking-tight">Smart Marks</span>
                </div>

                {user && (
                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex flex-col items-end">
                            <span className="text-sm font-medium">{user.user_metadata.full_name || 'User'}</span>
                            <span className="text-xs opacity-50">{user.email}</span>
                        </div>
                        {user.user_metadata.avatar_url && (
                            <img
                                src={user.user_metadata.avatar_url}
                                alt="Avatar"
                                className="w-10 h-10 rounded-full border-2 border-primary/20"
                            />
                        )}
                        <button
                            onClick={handleSignOut}
                            className="p-2 text-muted-foreground hover:text-destructive transition-colors hover:bg-destructive/10 rounded-lg"
                            title="Sign Out"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                )}
            </div>
        </nav>
    )
}
