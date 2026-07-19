"use client"

import { MapPin, Phone, Mail, Clock, MessageCircle, Send, ArrowUpRight, Globe, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { motion } from "framer-motion"

const contactInfo = [
  { 
    icon: MapPin, 
    title: "Global Headquarters", 
    desc: "BLDG. NO. 56/72, ASMA BLDG., OFFICE NO. 5, 1st FLOOR, DURGADEVI STREET, MUMBAI - 400004",
    link: "https://goo.gl/maps/xyz" 
  },
  { 
    icon: Phone, 
    title: "Technical Support", 
    desc: "+91 22 6639 4496",
    link: "tel:+912266394496"
  },
  { 
    icon: Mail, 
    title: "Sales Inquiries", 
    desc: "kartikmetal923@gmail.com",
    link: "mailto:kartikmetal923@gmail.com"
  },
  { 
    icon: Clock, 
    title: "Operational Hours", 
    desc: "Mon - Sat: 09:00 - 19:00 IST",
    link: "#"
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FBFBFC]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#111827] pt-32 pb-48 text-white lg:pt-48 lg:pb-64">
        <img
          src="/contact-hero.webp"
          alt="Connect with Kartik Metal Alloys"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
        <div className="absolute inset-0 opacity-20 industrial-grid" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#111827]" />
        
        <div className="relative z-10 mx-auto max-w-[1320px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Connect With Us</p>
            <h1 className="font-heading text-5xl font-black leading-[1.1] sm:text-7xl lg:text-8xl tracking-tight">
              Let's Talk <span className="text-primary italic">Engineering.</span>
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-white/60 md:text-xl font-medium max-w-2xl">
              Connect with our technical consultants for project quotations, material specifications, and global logistics support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Grid Section */}
      <section className="relative z-20 -mt-32 pb-24">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, i) => (
                <motion.a
                  key={i}
                  href={info.link}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex items-center gap-6 p-8 rounded-[2rem] bg-white border border-black/5 premium-shadow transition-all hover:-translate-y-1"
                >
                  <div className="size-14 rounded-2xl bg-neutral-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <info.icon className="size-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-black/30 mb-1">{info.title}</h3>
                    <p className="text-sm font-bold text-[#111827] leading-relaxed">{info.desc}</p>
                  </div>
                  <ArrowUpRight className="size-5 text-black/10 group-hover:text-primary transition-colors" />
                </motion.a>
              ))}

              {/* Trust Badge */}
              <div className="rounded-[2rem] bg-[#111827] p-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 industrial-grid opacity-10" />
                <div className="relative z-10 flex items-center gap-6">
                  <div className="size-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary">
                    <ShieldCheck className="size-8" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">ISO 9001:2015 Registered</p>
                    <p className="text-xs text-white/40">Verified Quality Systems</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="rounded-[3rem] bg-white border border-black/5 p-8 lg:p-16 premium-shadow">
              <div className="mb-12">
                <h2 className="font-heading text-3xl font-black text-[#111827] mb-4">Send an Inquiry</h2>
                <p className="text-muted-foreground font-medium">Complete the form below and our technical team will respond within 24 hours.</p>
              </div>

              <form className="space-y-8">
                <div className="grid gap-8 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 ml-1">Full Name</label>
                    <Input className="h-14 rounded-2xl bg-neutral-50 border-none focus:ring-2 focus:ring-primary/20 text-sm font-bold" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 ml-1">Email Address</label>
                    <Input className="h-14 rounded-2xl bg-neutral-50 border-none focus:ring-2 focus:ring-primary/20 text-sm font-bold" placeholder="john@company.com" />
                  </div>
                </div>
                
                <div className="grid gap-8 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 ml-1">Phone Number</label>
                    <Input className="h-14 rounded-2xl bg-neutral-50 border-none focus:ring-2 focus:ring-primary/20 text-sm font-bold" placeholder="+91 00000 00000" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 ml-1">Subject</label>
                    <Input className="h-14 rounded-2xl bg-neutral-50 border-none focus:ring-2 focus:ring-primary/20 text-sm font-bold" placeholder="Technical Quote" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-black/40 ml-1">Message / Specifications</label>
                  <Textarea className="min-h-[160px] rounded-[2rem] bg-neutral-50 border-none focus:ring-2 focus:ring-primary/20 text-sm font-bold p-6" placeholder="Describe your requirements (Grade, Quantity, Size)..." />
                </div>

                <Button className="w-full h-16 rounded-full bg-primary hover:bg-[#11632F] text-[13px] font-bold uppercase tracking-widest shadow-xl shadow-primary/20">
                  <Send className="size-4 mr-2" /> Send Inquiry
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-white border-t border-black/5">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-black text-[#111827] mb-4">Our Location</h2>
            <p className="text-lg text-muted-foreground font-medium">Visit our headquarters in the heart of Mumbai's industrial district.</p>
          </div>
          
          <div className="h-[500px] w-full rounded-[3rem] overflow-hidden border border-black/5 shadow-2xl grayscale contrast-[1.1] hover:grayscale-0 transition-all duration-1000">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.8123456789!2d72.82!3d18.96!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDU3JzM2LjAiTiA3MsKwNDknMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890123" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
            />
          </div>
        </div>
      </section>
    </div>
  )
}