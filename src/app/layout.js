import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: "Asian Fitness Center | Best Gym in Ruby Kolkata",
  description: "Join Ruby Kolkata's Trusted Fully Air-Conditioned Fitness Center with Expert Trainers. Best Gym near Anandapur, Weight Loss, Zumba, Yoga, and Personal Training.",
  keywords: "Best Gym in Ruby Kolkata, Best Fitness Center in Anandapur, Gym Near Ruby Hospital, Weight Loss Gym Kolkata, Women Friendly Gym Kolkata, Zumba Classes Ruby Kolkata, Yoga Classes Anandapur, Affordable Gym in Kolkata, Personal Training Gym Kolkata",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-brand-black text-brand-white font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
