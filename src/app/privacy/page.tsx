'use client'

import { Shield, Lock, Eye, FileText, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-black text-white py-24">
      <div className="max-w-4xl mx-auto px-4">
        <Link href="/">
          <Button variant="ghost" className="text-[#D4AF37] hover:text-[#D4AF37]/80 hover:bg-[#D4AF37]/10 mb-8">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-[#D4AF37]/20 rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-[#D4AF37]" />
          </div>
          <h1 className="text-4xl font-bold font-space">Privacy Policy</h1>
        </div>

        <div className="space-y-12 text-white/70 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#D4AF37]" /> 1. Overview
            </h2>
            <p>
              Direla Bakgatla Trading Projects (PTY) LTD (DB) is committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal information when you visit our website or use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Eye className="w-5 h-5 text-[#D4AF37]" /> 2. Data Collection & Analytics
            </h2>
            <p className="mb-4">
              We use <strong>Matomo</strong> (formerly Piwik), an open-source web analytics tool, to understand how visitors interact with our site. This helps us improve our services.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>IP addresses are anonymized before storage.</li>
              <li>No data is disclosed to third parties.</li>
              <li>You can opt-out via your browser cookie settings.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#D4AF37]" /> 3. Personal Information We Collect
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#111] p-6 rounded-xl border border-[#D4AF37]/10">
                <h3 className="text-white font-bold mb-2">Contact Forms</h3>
                <p className="text-sm">We store your name, email, and message to respond to your inquiries.</p>
              </div>
              <div className="bg-[#111] p-6 rounded-xl border border-[#D4AF37]/10">
                <h3 className="text-white font-bold mb-2">Server Logs</h3>
                <p className="text-sm">Technical data like browser type, OS, and request time are logged for security and optimization.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Your Rights</h2>
            <p className="mb-4">Under GDPR and relevant local laws, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access and receive a copy of your stored personal data.</li>
              <li>Request correction or deletion of your data.</li>
              <li>Object to data processing and request data portability.</li>
              <li>File a complaint with regulatory authorities.</li>
            </ul>
          </section>

          <section className="bg-[#D4AF37]/10 p-8 rounded-2xl border border-[#D4AF37]/30">
            <h2 className="text-xl font-bold text-white mb-2">Contact for Data Privacy</h2>
            <p className="text-sm">
              If you have any questions regarding your data, please contact us at:<br />
              <span className="text-[#D4AF37] font-semibold">info@direlabakgatla.co.za</span>
            </p>
          </section>
        </div>

        <div className="mt-12 pt-12 border-t border-white/10 text-sm text-white/40">
          Last updated: March 2026 | Direla Bakgatla Trading Projects (PTY) LTD
        </div>
      </div>
    </main>
  )
}
