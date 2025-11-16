'use client'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default function PaymentSuccess() {
  const searchParams = useSearchParams()
  const [sale, setSale] = useState<any>(null)
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSale()
  }, [])

  const loadSale = async () => {
    const saleId = searchParams.get('sale_id')
    
    if (!saleId) {
      setLoading(false)
      return
    }

    const { data: sale } = await supabase
      .from('sales')
      .select('*, products(*)')
      .eq('id', saleId)
      .single()

    if (sale) {
      setSale(sale)
      setProduct(sale.products)
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p>Processing your payment...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg text-center">
        <div className="text-6xl mb-4">✅</div>
        <h1 className="text-3xl font-bold mb-4">Payment Successful!</h1>
        
        {product && (
          <>
            <p className="text-gray-600 mb-6">
              Thank you for purchasing <strong>{product.title}</strong>
            </p>
            
            <div className="bg-orange-50 p-4 rounded-lg mb-6">
              <p className="text-sm text-gray-700">
                Download link has been sent to <strong>{sale?.buyer_email}</strong>
              </p>
            </div>

            {sale?.payment_status === 'completed' && sale?.download_url && (
              <a
                href={sale.download_url}
                className="block w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 mb-4"
              >
                Download Now
              </a>
            )}
          </>
        )}

        <Link
          href="/marketplace"
          className="block text-orange-600 hover:underline"
        >
          Back to Marketplace
        </Link>
      </div>
    </div>
  )
}