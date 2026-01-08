import { useState, useEffect } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { Scissors, Ruler, Shirt, Star, MapPin, Phone, Mail, Clock, ArrowRight, HomeIcon, MessageCircle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";

export default function Home() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);

  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="font-display text-2xl md:text-3xl font-bold tracking-tight text-white">
            RAHMAN <span className="text-primary font-normal italic">Tailor</span>
          </div>
          <div className="hidden md:flex gap-8 items-center text-sm uppercase tracking-widest font-medium text-muted-foreground">
            <button onClick={() => scrollToSection('about')} className="hover:text-primary transition-colors">About</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-primary transition-colors">Services</button>
            <button onClick={() => scrollToSection('gallery')} className="hover:text-primary transition-colors">Gallery</button>
            <Button 
              onClick={() => scrollToSection('contact')}
              variant="outline" 
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-none uppercase tracking-widest px-6"
            >
              Book Now
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Man adjusting bespoke suit cuff */}
          <img 
            src="https://pixabay.com/get/g9eed0b6626d54514461cb654bc3bc85a41997450f34ea7b574dcb52c3b7b6320f7be25c52ffc7f3818f62ac1129bbb18034d4aa17b49d70f05ae671efb62f2ee_1280.jpg"
            alt="Tailor working on fabric" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90" />
        </div>

        <motion.div 
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-primary text-sm md:text-base tracking-[0.3em] uppercase font-bold mb-4 block"
          >
            Est. 1985
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-display text-white mb-8 leading-tight"
          >
            Bespoke Tailoring<br />
            <span className="italic font-light text-white/80">for the</span> Modern Gentleman
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button 
              onClick={() => scrollToSection('contact')}
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-sm uppercase tracking-widest"
            >
              Start Your Journey
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
        </motion.div>
      </header>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 px-6 relative bg-card">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute top-0 left-0 w-full h-full border border-primary/20 translate-x-4 translate-y-4 z-0" />
            {/* Elegant tailor shop interior or fabric details */}
            <img 
              src="https://pixabay.com/get/g0a7eb9bc450a39def9414c0371fc59c229b0dc2d31a18e42ecae3423c057cb672543034374162e57a70a6b83875645f900817d5a147a162bddf038bae0340bbb_1280.jpg"
              alt="Master Tailor" 
              className="relative z-10 w-full aspect-[4/5] object-cover grayscale contrast-125"
            />
          </motion.div>
          
          <div>
            <SectionHeading 
              title="The Art of Perfection" 
              subtitle="Our Heritage"
              centered={false}
            />
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-6 text-lg text-muted-foreground leading-relaxed"
            >
              <p>
                For over three decades, Rahman Tailor has been synonymous with the finest bespoke tailoring. 
                We believe that a suit is not just clothing; it is a statement of character, a mark of distinction, 
                and a second skin that should fit flawlessly.
              </p>
              <p>
                Our master tailors combine traditional Savile Row techniques with modern aesthetics to create 
                garments that are timeless yet contemporary. Every stitch is placed with precision, every fabric 
                selected for its superior drape and longevity.
              </p>
              <div className="pt-8 grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-3xl font-display text-primary mb-2">35+</h4>
                  <p className="text-sm uppercase tracking-wider">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-3xl font-display text-primary mb-2">5000+</h4>
                  <p className="text-sm uppercase tracking-wider">Suits Crafted</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-background relative">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Our Craftsmanship" 
            subtitle="Services"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<Ruler className="w-10 h-10" />}
              title="Bespoke Suits"
              description="Fully canvassed suits created from scratch to your exact measurements and posture."
              delay={0.1}
            />
            <ServiceCard 
              icon={<Scissors className="w-10 h-10" />}
              title="Master Alterations"
              description="Precision adjustments to revitalize your existing wardrobe with a perfect fit."
              delay={0.2}
            />
            <ServiceCard 
              icon={<Star className="w-10 h-10" />}
              title="Wedding Attire"
              description="Exceptional grooming for your special day. Tuxedos, morning suits, and groomsmen coordination."
              delay={0.3}
            />
            <ServiceCard 
              icon={<Shirt className="w-10 h-10" />}
              title="Custom Shirts"
              description="Hand-cut shirts featuring premium cottons, personalized collars, and monogramming."
              delay={0.4}
            />
            <ServiceCard 
              icon={<HomeIcon className="w-10 h-10" />}
              title="Home Visit Service"
              description="Experience the luxury of bespoke tailoring in the comfort of your home or office."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* Showcase / Gallery Section */}
      <section id="gallery" className="py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="Sartorial Excellence" 
            subtitle="Gallery"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
            {/* Gallery Image 1 - Suit Texture */}
            <GalleryItem 
              src="https://iili.io/feAD2cv.png" 
              alt="Bespoke Suit Detail"
              className="lg:col-span-1"
            />
            {/* Gallery Image 2 - Man in Suit */}
            <GalleryItem 
              src="https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=800&auto=format&fit=crop" 
              alt="Wedding Suit"
              className="lg:col-span-2"
            />
            {/* Gallery Image 3 - Men Sherwani */}
            <GalleryItem 
              src="https://iili.io/feR9o3g.png" 
              alt="Men Sherwani"
              className="lg:col-span-2"
            />
            {/* Gallery Image 4 - Ties/Accessories */}
            <GalleryItem 
              src="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&auto=format&fit=crop" 
              alt="Accessories"
              className="lg:col-span-1"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        {/* Dark fabric texture background */}
        <div className="absolute inset-0 z-0 bg-primary/10">
          <img 
            src="https://pixabay.com/get/gfd22658ca158abd19d1ea69dffa1ae1d3d2fc3e225b8f36e514b604541209d66f9efbfe920b2b48b8875f5fbe4aafa534579e36622fe9a73ed3b749b7b8e3afb_1280.jpg" 
            alt="Fabric Texture" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-display mb-8">
            "Clothes mean nothing until someone lives in them."
          </h2>
          <p className="text-xl text-muted-foreground mb-10 italic font-display">
            — Marc Jacobs
          </p>
          <Button 
            onClick={() => scrollToSection('contact')}
            size="lg" 
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-10 py-6 uppercase tracking-widest rounded-sm backdrop-blur-sm"
          >
            Create Your Masterpiece
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-background relative border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <SectionHeading 
                title="Visit Our Workshop" 
                subtitle="Contact"
                centered={false}
              />
              
              <div className="space-y-8 mt-12">
                <ContactInfo 
                  icon={<MapPin className="w-6 h-6 text-primary" />}
                  title="Address"
                  content={
                    <>
                      Shaheen Bagh, Jasola Village<br />
                      New Delhi, 110025, India
                    </>
                  }
                />
                <ContactInfo 
                  icon={<Phone className="w-6 h-6 text-primary" />}
                  title="Phone"
                  content="+91 9431286478"
                />
                <ContactInfo 
                  icon={<Mail className="w-6 h-6 text-primary" />}
                  title="Email"
                  content="rahmansons33@gmail.com"
                />
                <ContactInfo 
                  icon={<Clock className="w-6 h-6 text-primary" />}
                  title="Opening Hours"
                  content={
                    <>
                      Mon - Fri: 9:00 AM - 7:00 PM<br />
                      Saturday: 10:00 AM - 5:00 PM<br />
                      Sunday: By Appointment Only
                    </>
                  }
                />
              </div>
            </div>
            
            <div className="relative">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-12 border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          <div className="font-display text-2xl font-bold tracking-tight text-white">
            RAHMAN <span className="text-primary font-normal italic">Tailor</span>
          </div>
          <div className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Rahman Tailor. All rights reserved.
          </div>
          <div className="flex justify-center md:justify-end gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
            <a href="#" className="hover:text-primary transition-colors">Facebook</a>
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
          </div>
        </div>
      </footer>

      {/* Floating Buttons Container */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-4">
        {/* WhatsApp Button */}
        <a 
          href="https://wa.me/919431286478"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95 flex items-center justify-center group"
          aria-label="Chat on WhatsApp"
          data-testid="link-whatsapp-floating"
        >
          <SiWhatsapp className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out whitespace-nowrap font-medium tracking-wide uppercase text-sm">
            WhatsApp
          </span>
        </a>

        {/* Floating Call Button */}
        <a 
          href="tel:+919431286478"
          className="bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95 flex items-center justify-center group"
          aria-label="Call Us"
          data-testid="link-call-floating"
        >
          <Phone className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out whitespace-nowrap font-medium tracking-wide uppercase text-sm">
            Call Now
          </span>
        </a>
      </div>
    </div>
  );
}

function ServiceCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="bg-card/50 p-8 border border-white/5 hover:border-primary/40 transition-colors group"
    >
      <div className="mb-6 text-muted-foreground group-hover:text-primary transition-colors duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-display text-white mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm">
        {description}
      </p>
    </motion.div>
  );
}

function GalleryItem({ src, alt, className }: { src: string, alt: string, className?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative overflow-hidden group ${className}`}
    >
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <span className="text-white font-display text-lg tracking-widest uppercase border-b border-primary pb-1">
          {alt}
        </span>
      </div>
    </motion.div>
  );
}

function ContactInfo({ icon, title, content }: { icon: React.ReactNode, title: string, content: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <div className="p-3 bg-white/5 rounded-full">
        {icon}
      </div>
      <div>
        <h4 className="text-lg font-display text-white mb-1">{title}</h4>
        <div className="text-muted-foreground leading-relaxed">
          {content}
        </div>
      </div>
    </div>
  );
}
