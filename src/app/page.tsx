import { createClient } from '@/utils/supabase/server'
import LoginButton from '@/components/auth/LoginButton'
import Navbar from '@/components/layout/Navbar'
import BookmarkForm from '@/components/bookmarks/BookmarkForm'
import BookmarkList from '@/components/bookmarks/BookmarkList'
import { Bookmark } from '@/types/bookmark'

export default async function Home() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  let bookmarks: Bookmark[] = []

  if (user) {
    const { data } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false })

    bookmarks = data as Bookmark[] || []
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar user={user} />

      <main className="container mx-auto px-4 pt-24 pb-12">
        {!user ? (
          <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8 animate-in">
            <div className="space-y-4 max-w-2xl px-4">
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter">
                Keep your <span className="text-primary italic">digital life</span> organized.
              </h1>
              <p className="text-xl opacity-60">
                A simple, powerful, and real-time bookmark manager built for developers and researchers.
              </p>
            </div>
            <LoginButton />
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] max-w-7xl mx-auto">
            <div className="space-y-8 sticky top-24 self-start">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="opacity-60 text-sm">Welcome back! Manage your bookmarks here.</p>
              </div>
              <BookmarkForm userId={user.id} />
            </div>

            <div className="animate-in delay-150">
              <BookmarkList initialBookmarks={bookmarks} userId={user.id} />
            </div>
          </div>
        )}
      </main>

      <footer className="py-8 border-t glass mt-auto">
        <div className="container mx-auto px-4 text-center opacity-40 text-sm">
          &copy; {new Date().getFullYear()} Smart Marks. Built with Next.js, Supabase & Love.
        </div>
      </footer>
    </div>
  )
}
