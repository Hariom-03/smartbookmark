'use client'

import { createClient } from '@/utils/supabase/client'
import { Bookmark } from '@/types/bookmark'
import { Trash2, ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function BookmarkList({ initialBookmarks, userId }: { initialBookmarks: Bookmark[], userId: string }) {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks)
    const supabase = createClient()

    useEffect(() => {
        // Listen for changes in the bookmarks table
        const channel = supabase
            .channel('bookmarks-realtime')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'bookmarks',
                    filter: `user_id=eq.${userId}`
                },
                (payload) => {
                    if (payload.eventType === 'INSERT') {
                        setBookmarks((current) => [payload.new as Bookmark, ...current])
                    } else if (payload.eventType === 'DELETE') {
                        setBookmarks((current) => current.filter((b) => b.id !== payload.old.id))
                    }
                }
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [supabase, userId])

    const deleteBookmark = async (id: string) => {
        try {
            const { error } = await supabase.from('bookmarks').delete().eq('id', id)
            if (error) throw error
        } catch (error) {
            console.error('Error deleting bookmark:', error)
            alert('Error deleting bookmark')
        }
    }

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-bold">Your Bookmarks ({bookmarks.length})</h2>
            <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                    {bookmarks.map((bookmark) => (
                        <motion.div
                            key={bookmark.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            layout
                            className="group relative p-6 space-y-3 glass rounded-2xl shadow-md hover:shadow-xl transition-all"
                        >
                            <div className="flex justify-between items-start gap-4">
                                <h3 className="font-bold text-lg line-clamp-1">{bookmark.title}</h3>
                                <div className="flex gap-2">
                                    <a
                                        href={bookmark.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2 text-muted-foreground hover:text-primary transition-colors hover:bg-primary/10 rounded-lg"
                                    >
                                        <ExternalLink size={18} />
                                    </a>
                                    <button
                                        onClick={() => deleteBookmark(bookmark.id)}
                                        className="p-2 text-muted-foreground hover:text-destructive transition-colors hover:bg-destructive/10 rounded-lg"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                            <p className="text-sm opacity-60 line-clamp-1 break-all">{bookmark.url}</p>
                        </motion.div>
                    ))}
                </AnimatePresence>
                {bookmarks.length === 0 && (
                    <div className="col-span-full py-12 text-center opacity-50 glass rounded-2xl border-dashed">
                        No bookmarks yet. Add your first one above!
                    </div>
                )}
            </div>
        </div>
    )
}
