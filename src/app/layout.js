import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { Cormorant_Garamond } from "next/font/google";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"], // choose the weights you’ll use
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // choose weights you’ll use
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Reya Rider",
  description: "Bike rentals and tours",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable}`}
      >
        <header
          className="relative h-[600px] bg-cover bg-center"
          style={{ backgroundImage: "url('/images/header-bg.jpg')" }}
        >
          <div className="absolute inset-0 bg-black opacity-50 pointer-events-none"></div>

          {/* Content wrapper */}
          <div className="relative z-10 px-6 md:px-28 pt-5 text-white">
            {/* Logo and Nav */}
            <div className="border border-white h-20 flex items-center justify-between p-5 rounded-lg  bg-[#D7D7D775]">
              {/* logo */}
              <Link href="/home" className="flex items-center">
                <Image
                  src="/images/logo_Reya.png"
                  alt="RÉYA Logo"
                  width={90} // adjust size
                  height={120}
                  priority
                  className="object-contain"
                />
              </Link>
              <nav className="hidden md:flex gap-7 items-center  ">
                <Link
                  href="/home"
                  className="hover:text-blue-400 font-semibold"
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="hover:text-blue-400 font-semibold"
                >
                  About Us
                </Link>
                <Link
                  href="/investors"
                  className="hover:text-blue-400 font-semibold"
                >
                  Investors
                </Link>
                <Link
                  href="/driver"
                  className="hover:text-blue-400 font-semibold"
                >
                  Drivers
                </Link>
                <Link
                  href="/safety"
                  className="hover:text-blue-400 font-semibold"
                >
                  Safety
                </Link>
                <Link
                  href="/contact"
                  className="hover:text-blue-400 font-semibold"
                >
                  Contact
                </Link>
                <Link
                  href="/login"
                  className="px-6 py-2 bg-[#6B2D4C] text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 font-semibold"
                >
                  Log In
                </Link>
              </nav>
            </div>

            {/* Hero Content */}
            <div className="flex flex-col gap-4 mt-20 ">
              <h1
                className={`${cormorant.className} text-4xl md:text-6xl font-semibold leading-tight`}
              >
                Luxury Rides <br />
                For Women, by Women
              </h1>

              <p className={`${poppins.className} text-lg md:text-xl`}>
                Safety. Elegance. Empowerment — every journey, <br />
                redefined.
              </p>

              {/*  Buttons */}
              <div className="flex flex-wrap gap-4 mt-6">
                {/* Invest in Reya */}
                <Link
                  href="/invest"
                  className="px-6 py-3 bg-[#EEC02A]  border border-[#D4AF37]  border-2 text-black font-semibold rounded-lg 
               hover:bg-[#d4a92f] transition-colors duration-300"
                >
                  Invest in RÉYA
                </Link>

                {/* Join the Waitlist */}
                <Link
                  href="/waitlist"
                  className="px-6 py-3 bg-[#6B2D4C] border border-[#D4AF37] border-2 text-white font-semibold rounded-lg 
               hover:bg-[#7a552d] transition-colors duration-300"
                >
                  Join the Waitlist
                </Link>

                {/* App Coming Soon */}
                <Link
                  href="#"
                  className="px-6 py-3 border border-[#7d6b30]  border border-[#D4AF37] border-2 text-[#7d6b30] font-semibold rounded-lg 
               hover:bg-[#7d6b30] hover:text-white transition-colors duration-300"
                >
                  App Coming Soon
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="px-8">{children}</main>

        {/* Footer */}
        <footer className=" border border-black h-100 px-5">
          <div className="f-container  flex gap-20 px-12 py-8  border border-black ">
            <div>
              <Link href="/home" className="flex items-center">
                <Image
                  src="/images/logo_Reya.png"
                  alt="RÉYA Logo"
                  width={90} // adjust size
                  height={120}
                  priority
                  className="object-contain"
                />
              </Link>
              <p>Subscribe</p>
              <p>
                Join our newsletter for updates on features and special offers.
              </p>
              <form className="flex gap-3  ">
                <input
                  type="text"
                  placeholder="Enter your email"
                  className="border border-black py-2 px-2"
                />
                <button
                  type="submit"
                  className="bg-[#FFD241] text-white px-2 rounded-md font-semibold"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-sm">
                By subscribing, you agree to our Privacy Policy and consent to
                receive updates.
              </p>
            </div>

            <div className="flex  ml-16 border border-black ">
              <div>Quick Links</div>
              <div>Follow Us</div>
              <div>Newsletter</div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
