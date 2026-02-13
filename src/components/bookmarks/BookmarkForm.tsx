'use client'

import { createClient } from '@/utils/supabase/client'
import { Plus } from 'lucide-react'
import { useState } from 'react'

export default function BookmarkForm({ userId }: { userId: string }) {
    const [url, setUrl] = useState('')
    const [title, setTitle] = useState('')
    const [loading, setLoading] = useState(false)
    const supabase = createClient()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!url || !title) return

        setLoading(true)
        try {
            const { error } = await supabase.from('bookmarks').insert([
                {
                    url,
                    title,
                    user_id: userId,
                },
            ])
            if (error) throw error
            setUrl('')
            setTitle('')
        } catch (error) {
            console.error('Error adding bookmark:', error)
            alert('Error adding bookmark')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="p-6 space-y-4 glass rounded-2xl shadow-xl">
            <h2 className="text-xl font-bold">Add New Bookmark</h2>
            <div className="space-y-2">
                <label htmlFor="title" className="block text-sm font-medium opacity-70">
                    Title
                </label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="My Awesome Website"
                    className="w-full px-4 py-2 border rounded-xl bg-background border-border focus:ring-2 focus:ring-primary outline-none transition-all"
                    required
                />
            </div>
            <div className="space-y-2">
                <label htmlFor="url" className="block text-sm font-medium opacity-70">
                    URL
                </label>
                <input
                    id="url"
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full px-4 py-2 border rounded-xl bg-background border-border focus:ring-2 focus:ring-primary outline-none transition-all"
                    required
                />
            </div>
            <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white transition-all bg-primary rounded-xl hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
            >
                {loading ? (
                    <div className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin" />
                ) : (
                    <Plus size={20} />
                )}
                Add Bookmark
            </button>
        </form>
    )
}
