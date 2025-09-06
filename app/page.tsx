import Link from "next/link";
import Image from "next/image";
import Onboarding from "./components/Onboarding";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Navigation removed; global Navigation in layout */}

      {/* Onboarding for signed-in users */}
      <div className="py-6">
        <Onboarding />
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
            Connect Farmers with
            <span className="text-green-600"> Buyers</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Sokoshamba bridges the gap between smallholder farmers and buyers in Kenya. 
            Sell your produce directly or buy fresh, local products.
          </p>
          <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
            <div className="rounded-md shadow">
              <Link
                href="/listings"
                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 md:py-4 md:text-lg md:px-10"
              >
                Browse Listings
              </Link>
            </div>
            <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
              <Link
                href="/auth/register"
                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-green-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-green-600 font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to trade
            </p>
          </div>

          <div className="mt-10">
            <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
              <div className="relative">
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white">
                  
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">For Farmers</p>
                <p className="mt-2 ml-16 text-base text-gray-500">
                  List your produce, set your prices, and connect directly with buyers. 
                  No middlemen, better profits.
                </p>
              </div>

              <div className="relative">
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white">
                  
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">For Buyers</p>
                <p className="mt-2 ml-16 text-base text-gray-500">
                  Browse fresh produce from local farmers. Quality guaranteed, 
                  fair prices, direct from farm to table.
                </p>
              </div>

              <div className="relative">
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white">
                  
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">M-Pesa Integration</p>
                <p className="mt-2 ml-16 text-base text-gray-500">
                  Secure payments through M-Pesa. Fast, reliable, and trusted 
                  by millions of Kenyans.
                </p>
              </div>

              <div className="relative">
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white">
                  
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Mobile First</p>
                <p className="mt-2 ml-16 text-base text-gray-500">
                  Designed for mobile users. Works on any device, anywhere in Kenya.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-green-700">
        <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            <span className="block">Ready to get started?</span>
            <span className="block">Join Sokoshamba today.</span>
          </h2>
          <p className="mt-4 text-lg leading-6 text-green-200">
            Whether you're a farmer looking to sell or a buyer looking for fresh produce, 
            we're here to help you connect.
          </p>
          <Link
            href="/auth/register"
            className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-green-600 bg-white hover:bg-green-50 sm:w-auto"
          >
            Get started
          </Link>
        </div>
      </div>
    </div>
  );
}
