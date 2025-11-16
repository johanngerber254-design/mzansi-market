import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-600">Mzansi Market</h1>
          <div className="space-x-4">
            <Link href="/login" className="px-4 py-2 text-gray-700 hover:text-orange-600">
              Login
            </Link>
            <Link href="/signup" className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl font-bold mb-6 text-gray-900">
          Where SA Creators Win
        </h2>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Sell your digital products in ZAR. No forex fees. No hassles. 
          Just you, your work, and your people.
        </p>
        
        <div className="flex justify-center gap-4">
          <Link 
            href="/signup"
            className="px-8 py-4 bg-orange-600 text-white text-lg font-semibold rounded-lg hover:bg-orange-700"
          >
            Start Selling
          </Link>
          <Link 
            href="/marketplace"
            className="px-8 py-4 bg-white text-orange-600 text-lg font-semibold rounded-lg border-2 border-orange-600 hover:bg-orange-50"
          >
            Browse Products
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow">
            <div className="text-4xl mb-4">🇿🇦</div>
            <h3 className="text-xl font-semibold mb-2">Local Payments</h3>
            <p className="text-gray-600">EFT, PayFast, card payments - all in ZAR</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">Keep More Money</h3>
            <p className="text-gray-600">Only 7% commission vs international platforms 10%+</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2">Launch in Minutes</h3>
            <p className="text-gray-600">Upload, set price, start earning</p>
          </div>
        </div>
      </main>
    </div>
  )
}