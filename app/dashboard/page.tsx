'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [products, setProducts] = useState<any[]>([])
  const router = useRouter()

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        router.push('/login')
        return
      }

      setUser(session.user)

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single()

      setProfile(profile)

      const { data: products } = await supabase
        .from('products')
        .select('*')
        .eq('creator_id', session.user.id)
        .order('created_at', { ascending: false })

      setProducts(products || [])
    } catch (error) {
      console.error('Auth error:', error)
      router.push('/login')
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-600">Mzansi Market</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">
            Welcome, {profile?.username}!
          </h2>
          <p className="text-gray-600">
            Total Sales: R{profile?.total_sales?.toFixed(2) || '0.00'}
          </p>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold">Your Products</h3>
          <a
            href="/dashboard/products/new"
            className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
          >
            New Product
          </a>
        </div>

        {products.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <p className="text-gray-500 mb-4">
              You have not created any products yet
            </p>
            <a
              href="/dashboard/products/new"
              className="text-orange-600 hover:underline"
            >
              Create your first product
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow p-6">
                <h4 className="font-semibold text-lg mb-2">{product.title}</h4>
                <p className="text-gray-600 text-sm mb-4">
                  R{product.price.toFixed(2)}
                </p>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{product.total_sales} sales</span>
                  <span className={
                    product.status === 'published' 
                      ? 'bg-green-100 text-green-800 px-2 py-1 rounded' 
                      : 'bg-gray-100 text-gray-800 px-2 py-1 rounded'
                  }>
                    {product.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard