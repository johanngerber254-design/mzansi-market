'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

export default function ProductPage() {
  const params = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<any>(null)
  const [creator, setCreator] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [buyerEmail, setBuyerEmail] = useState('')
  const [buyerName, setBuyerName] = useState('')

  useEffect(() => {
    loadProduct()
  }, [])

  const loadProduct = async () => {
    const { data: product } = await supabase
      .from('products')
      .select(`
        *,
        profiles:creator_id (username, avatar_url, bio)
      `)
      .eq('slug', params.slug)
      .eq('status', 'published')
      .single()

    if (product) {
      setProduct(product)
      setCreator(product.profiles)
    }
    setLoading(false)
  }

  const handleBuyNow = async () => {
    if (!buyerEmail || !buyerName) {
      alert('Please enter your name and email')
      return
    }

    // Create pending sale record
    const { data: sale, error } = await supabase
      .from('sales')
      .insert({
        product_id: product.id,
        creator_id: product.creator_id,
        buyer_email: buyerEmail,
        buyer_name: buyerName,
        amount: product.price,
        platform_fee: product.price * 0.07,
        creator_earnings: product.price * 0.93,
        payment_provider: 'payfast',
        payment_status: 'pending'
      })
      .select()
      .single()

    if (error) {
      alert('Error creating order: ' + error.message)
      return
    }

    // Redirect to PayFast
    const payfastUrl = process.env.NEXT_PUBLIC_PAYFAST_MODE === 'live' 
      ? 'https://www.payfast.co.za/eng/process'
      : 'https://sandbox.payfast.co.za/eng/process'

    const merchantId = process.env.NEXT_PUBLIC_PAYFAST_MERCHANT_ID
    const merchantKey = process.env.NEXT_PUBLIC_PAYFAST_MERCHANT_KEY
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

    const payfastData = {
      merchant_id: merchantId,
      merchant_key: merchantKey,
      return_url: `${siteUrl}/payment/success?sale_id=${sale.id}`,
      cancel_url: `${siteUrl}/payment/cancel`,
      notify_url: `${siteUrl}/api/payfast/notify`,
      name_first: buyerName.split(' ')[0],
      email_address: buyerEmail,
      m_payment_id: sale.id,
      amount: product.price.toFixed(2),
      item_name: product.title,
      item_description: product.short_description || product.description.substring(0, 100)
    }

    // Create form and submit
    const form = document.createElement('form')
    form.method = 'POST'
    form.action = payfastUrl

    Object.keys(payfastData).forEach(key => {
      const input = document.createElement('input')
      input.type = 'hidden'
      input.name = key
      input.value = payfastData[key as keyof typeof payfastData]
      form.appendChild(input)
    })

    document.body.appendChild(form)
    form.submit()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link href="/marketplace" className="text-orange-600 hover:underline">
            Back to marketplace
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/marketplace" className="text-orange-600 hover:underline">
            ← Back to Marketplace
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {product.cover_image_url && (
            <img 
              src={product.cover_image_url}
              alt={product.title}
              className="w-full h-64 object-cover"
            />
          )}

          <div className="p-8">
            <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
            
            <div className="flex items-center gap-4 mb-6 text-gray-600">
              <span>by {creator?.username || 'Creator'}</span>
              <span>•</span>
              <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
                {product.category}
              </span>
            </div>

            <div className="prose max-w-none mb-8">
              <p className="text-gray-700 whitespace-pre-wrap">{product.description}</p>
            </div>

            <div className="border-t pt-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Price</div>
                  <div className="text-4xl font-bold text-orange-600">
                    R{product.price.toFixed(2)}
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {product.total_sales} sales
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold mb-4">Buy this product</h3>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Name</label>
                    <input
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Your Email</label>
                    <input
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <button
                  onClick={handleBuyNow}
                  className="w-full bg-orange-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-orange-700"
                >
                  Buy Now - R{product.price.toFixed(2)}
                </button>

                <p className="text-xs text-gray-500 mt-4 text-center">
                  Secure payment powered by PayFast. You'll receive download link via email.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}