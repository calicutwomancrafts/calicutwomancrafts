"use client"

import type React from "react"
import { useEffect, useState } from "react"
import AOS from "aos"
import "aos/dist/aos.css" // Import AOS styles

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Heart,
  Users,
  Target,
  Eye,
  AlertTriangle,
  CheckCircle,
  ShoppingBag,
  Globe,
  Store,
  Building,
  Leaf,
  Award,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ArrowUp,
} from "lucide-react"
import Image from "next/image"

const smoothScrollTo = (elementId: string) => {
  const element = document.getElementById(elementId)
  if (element) {
    const headerOffset = 80 // Account for sticky header height
    const elementPosition = element.offsetTop
    const offsetPosition = elementPosition - headerOffset

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    })
  }
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
}

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  const handleMobileNavClick = (elementId: string) => {
    smoothScrollTo(elementId)
    setIsMobileMenuOpen(false) // Close mobile menu after navigation
  }

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800, // Animation duration
      once: true, // Whether animation should happen only once - while scrolling down
      offset: 50, // Offset (in px) from the top of the screen to trigger animation
    })
    AOS.refresh() // Recalculate positions on component mount/update
  }, [])

  // Show/hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Navigation Header */}
      <nav className="bg-white shadow-md sticky top-0 z-50 border-b backdrop-blur-sm bg-white/95">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center" data-aos="fade-right">
              <h1 className="text-xl font-bold text-orange-800">WHICS</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block" data-aos="fade-left">
              <div className="ml-10 flex items-baseline space-x-8">
                <button
                  onClick={() => smoothScrollTo("about")}
                  className="text-gray-700 hover:text-orange-600 px-3 py-2 text-sm font-medium transition-all duration-300 hover:scale-105"
                >
                  About
                </button>
                <button
                  onClick={() => smoothScrollTo("mission")}
                  className="text-gray-700 hover:text-orange-600 px-3 py-2 text-sm font-medium transition-all duration-300 hover:scale-105"
                >
                  Mission
                </button>
                <button
                  onClick={() => smoothScrollTo("products")}
                  className="text-gray-700 hover:text-orange-600 px-3 py-2 text-sm font-medium transition-all duration-300 hover:scale-105"
                >
                  Products
                </button>
                <button
                  onClick={() => smoothScrollTo("strategy")}
                  className="text-gray-700 hover:text-orange-600 px-3 py-2 text-sm font-medium transition-all duration-300 hover:scale-105"
                >
                  Strategy
                </button>
                <button
                  onClick={() => smoothScrollTo("contact")}
                  className="text-gray-700 hover:text-orange-600 px-3 py-2 text-sm font-medium transition-all duration-300 hover:scale-105"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-700 hover:text-orange-600 p-2 transition-all duration-300 hover:scale-110"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 bg-white/95 backdrop-blur-sm">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button
                  onClick={() => handleMobileNavClick("about")}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-md transition-all duration-300"
                >
                  About
                </button>
                <button
                  onClick={() => handleMobileNavClick("mission")}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-md transition-all duration-300"
                >
                  Mission
                </button>
                <button
                  onClick={() => handleMobileNavClick("products")}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-md transition-all duration-300"
                >
                  Products
                </button>
                <button
                  onClick={() => handleMobileNavClick("strategy")}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-md transition-all duration-300"
                >
                  Strategy
                </button>
                <button
                  onClick={() => handleMobileNavClick("contact")}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-md transition-all duration-300"
                >
                  Contact
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Banner Section */}
      <section className="relative bg-gradient-to-r from-orange-600 via-red-500 to-pink-500 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" data-aos="fade-up">
             CALICUT WOMEN HANDICRAFTS
            </h1>
            <h2
              className="text-2xl md:text-4xl font-semibold mb-4 text-orange-100"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              INDUSTRIAL CO-OPERATIVE SOCIETY
            </h2>
            <p
              className="text-xl md:text-2xl italic font-medium mb-8 text-orange-200"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              "By Women, For the World."
            </p>
            <p
              className="text-lg md:text-xl mb-10 max-w-3xl mx-auto leading-relaxed text-orange-100"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              Empowering women through traditional handicrafts, preserving culture, and creating sustainable livelihoods
              in Kerala. Every piece tells a story of skill, tradition, and women's empowerment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="800">
              <button
                onClick={() => smoothScrollTo("products")}
                className="bg-white text-orange-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-orange-50 transition-all duration-300 shadow-lg hover:scale-105 hover:shadow-xl"
              >
                Explore Our Products
              </button>
              <button
                onClick={() => smoothScrollTo("about")}
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300 hover:scale-105"
              >
                Learn Our Story
              </button>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white opacity-20 rounded-full animate-pulse"></div>
        <div
          className="absolute bottom-10 right-10 w-16 h-16 border-2 border-white opacity-20 rounded-full animate-pulse"
          style={{ animationDelay: "1s" } as React.CSSProperties}
        ></div>
        <div
          className="absolute top-1/2 left-5 w-12 h-12 border-2 border-white opacity-15 rounded-full animate-pulse"
          style={{ animationDelay: "2s" } as React.CSSProperties}
        ></div>
        <div
          className="absolute top-20 right-1/4 w-8 h-8 border-2 border-white opacity-25 rounded-full animate-pulse"
          style={{ animationDelay: "0.5s" } as React.CSSProperties}
        ></div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 bg-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-orange-100 rounded-full opacity-50 animate-pulse"></div>
        <div
          className="absolute bottom-10 left-10 w-24 h-24 bg-red-100 rounded-full opacity-40 animate-pulse"
          style={{ animationDelay: "1s" } as React.CSSProperties}
        ></div>

        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 text-gray-800" data-aos="fade-up">
              About Us
            </h2>
            <p
              className="text-center text-orange-600 mb-12 text-lg font-medium"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Empowering Women Through Traditional Crafts
            </p>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Content Side */}
              <div className="space-y-6">
                <div
                  className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg border-l-4 border-orange-500"
                  data-aos="fade-right"
                >
                  <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5 text-orange-600" />
                    Who We Are
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Calicut Women’s Handricrafts Industrial Cop-op Society is a
                    special group fully run by women from Calicut. All the workers
                    here are women. We work as an Industrial Cop-op Society
                    under the Kerala Co-operative societies Act.
                  </p>
                </div>

                <div
                  className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-lg border-l-4 border-green-500"
                  data-aos="fade-right"
                  data-aos-delay="200"
                >
                  <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Target className="h-5 w-5 text-green-600" />
                    Our Purpose
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                   Our goal is to help
                  local women by providing jobs and also coaching them useful
                  skills.
                  We make beautiful traditional handicrafts that people can use
                  and enjoy. Packaged Drinking Water ‘ the incoming project to
                  provide jobs to women . we are also planning to introduced
                  sodium batteries. 
                  </p>
                </div>

                <div
                  className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border-l-4 border-purple-500"
                  data-aos="fade-right"
                  data-aos-delay="400"
                >
                  <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Heart className="h-5 w-5 text-purple-600" />
                    Our Impact
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    We also protect our culture and make sure
                    our art lives on. This is a safe and happy place where women
                    can improve their living conditions and succeed together
                  </p>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-3 gap-4 mt-8" data-aos="fade-up" data-aos-delay="600">
                  <div className="text-center p-4 bg-orange-100 rounded-lg hover:scale-105 transition-transform duration-300">
                    <div className="text-2xl font-bold text-orange-600">50+</div>
                    <div className="text-sm text-gray-600">Women Employed</div>
                  </div>
                  <div className="text-center p-4 bg-green-100 rounded-lg hover:scale-105 transition-transform duration-300">
                    <div className="text-2xl font-bold text-green-600">15+</div>
                    <div className="text-sm text-gray-600">Years Experience</div>
                  </div>
                  <div className="text-center p-4 bg-purple-100 rounded-lg hover:scale-105 transition-transform duration-300">
                    <div className="text-2xl font-bold text-purple-600">1000+</div>
                    <div className="text-sm text-gray-600">Products Created</div>
                  </div>
                </div>
              </div>

              {/* Image Side */}
              <div className="relative" data-aos="fade-left">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500">
                  <Image
                    width={100}
                    height={100}
                    src="/images/about.webp"
                    alt="Women artisans working on traditional handicrafts"
                    className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Floating cards */}
                <div
                  className="absolute -top-6 -right-6 bg-white p-4 rounded-lg shadow-lg border border-orange-200 hover:scale-110 transition-transform duration-300"
                  data-aos="zoom-in"
                  data-aos-delay="800"
                >
                  <div className="flex items-center gap-2">
                    <Award className="h-6 w-6 text-orange-600" />
                    <div>
                      <div className="font-semibold text-gray-800">Government</div>
                      <div className="text-sm text-gray-600">Certified</div>
                    </div>
                  </div>
                </div>

                <div
                  className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg border border-green-200 hover:scale-110 transition-transform duration-300"
                  data-aos="zoom-in"
                  data-aos-delay="1000"
                >
                  <div className="flex items-center gap-2">
                    <Leaf className="h-6 w-6 text-green-600" />
                    <div>
                      <div className="font-semibold text-gray-800">100% Eco</div>
                      <div className="text-sm text-gray-600">Friendly</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 text-center" data-aos="fade-up" data-aos-delay="400">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-8 rounded-2xl hover:shadow-2xl transition-shadow duration-500">
                <h3 className="text-2xl font-bold mb-4">Join Our Mission</h3>
                <p className="text-orange-100 mb-6 max-w-2xl mx-auto">
                  Be part of our journey to empower women and preserve traditional crafts. Every purchase supports a
                  woman's livelihood and keeps our cultural heritage alive.
                </p>
                <button
                  onClick={() => smoothScrollTo("contact")}
                  className="bg-white text-orange-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-orange-50 transition-all duration-300 shadow-lg hover:scale-105 hover:shadow-xl"
                >
                  Get In Touch
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission" className="py-16 bg-orange-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card
              className="border-orange-200 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105"
              data-aos="fade-right"
            >
              <CardHeader className="bg-orange-100">
                <CardTitle className="flex items-center gap-2 text-orange-800">
                  <Target className="h-6 w-6" />
                  Mission
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700">
                  To create jobs for women using their talent in handicrafts. We train, support, and help women earn
                  money while keeping our traditional art safe for the future.
                </p>
              </CardContent>
            </Card>

            <Card
              className="border-orange-200 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105"
              data-aos="fade-left"
              data-aos-delay="200"
            >
              <CardHeader className="bg-orange-100">
                <CardTitle className="flex items-center gap-2 text-orange-800">
                  <Eye className="h-6 w-6" />
                  Vision
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700">
                  To make every woman strong by giving her work, skills, and support. We want to keep our beautiful
                  handicraft culture alive and help families grow happily together.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Problems */}
              <div data-aos="fade-right">
                <h3 className="text-2xl font-bold mb-6 text-red-700 flex items-center gap-2">
                  <AlertTriangle className="h-6 w-6" />
                  Problems
                </h3>
                <div className="space-y-6">
                  <div
                    className="border-l-4 border-red-300 pl-4 hover:bg-red-50 transition-colors duration-300 p-4 rounded-r-lg"
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    <h4 className="font-semibold text-gray-800 mb-2">Lack of Jobs for Women</h4>
                    <p className="text-gray-600">
                      Many local women have skills but no proper job. They need safe workplaces to earn money and
                      support their families.
                    </p>
                  </div>
                  <div
                    className="border-l-4 border-red-300 pl-4 hover:bg-red-50 transition-colors duration-300 p-4 rounded-r-lg"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    <h4 className="font-semibold text-gray-800 mb-2">Low Confidence Among Women</h4>
                    <p className="text-gray-600">
                      Many women don't feel confident or strong enough to work. They need training and support to
                      believe in themselves.
                    </p>
                  </div>
                  <div
                    className="border-l-4 border-red-300 pl-4 hover:bg-red-50 transition-colors duration-300 p-4 rounded-r-lg"
                    data-aos="fade-up"
                    data-aos-delay="600"
                  >
                    <h4 className="font-semibold text-gray-800 mb-2">Need for Local Skill Development</h4>
                    <p className="text-gray-600">
                      Skilled women often leave their hometown for work. We must create local jobs so talent stays and
                      grows here.
                    </p>
                  </div>
                </div>
              </div>

              {/* Solutions */}
              <div data-aos="fade-left">
                <h3 className="text-2xl font-bold mb-6 text-green-700 flex items-center gap-2">
                  <CheckCircle className="h-6 w-6" />
                  Solutions
                </h3>
                <div className="space-y-6">
                  <div
                    className="border-l-4 border-green-300 pl-4 hover:bg-green-50 transition-colors duration-300 p-4 rounded-r-lg"
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    <h4 className="font-semibold text-gray-800 mb-2">Giving Jobs to Women Locally</h4>
                    <p className="text-gray-600">
                      We give women safe jobs near home, so they earn money, feel proud, and help their families every
                      day.
                    </p>
                  </div>
                  <div
                    className="border-l-4 border-green-300 pl-4 hover:bg-green-50 transition-colors duration-300 p-4 rounded-r-lg"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    <h4 className="font-semibold text-gray-800 mb-2">Saving Our Traditional Craft</h4>
                    <p className="text-gray-600">
                      We teach and make traditional handicrafts, so our old art stays alive and more people love
                      handmade products.
                    </p>
                  </div>
                  <div
                    className="border-l-4 border-green-300 pl-4 hover:bg-green-50 transition-colors duration-300 p-4 rounded-r-lg"
                    data-aos="fade-up"
                    data-aos-delay="600"
                  >
                    <h4 className="font-semibold text-gray-800 mb-2">Building Confidence Through Training</h4>
                    <p className="text-gray-600">
                      We train women with care and love, helping them grow, learn new skills, and feel strong and
                      confident to work.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SWOT Analysis */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800" data-aos="fade-up">
              SWOT Analysis
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card
                className="border-green-200 bg-green-50 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="flip-left"
              >
                <CardHeader>
                  <CardTitle className="text-green-800">Strengths</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-green-700">
                    All-women team creating beautiful handmade crafts with full government support, giving safe jobs to
                    local women.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="border-red-200 bg-red-50 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="flip-left"
                data-aos-delay="200"
              >
                <CardHeader>
                  <CardTitle className="text-red-800">Weaknesses</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-red-700">
                    Still not known in many places, and has less money for big advertisements or online marketing.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="border-blue-200 bg-blue-50 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="flip-left"
                data-aos-delay="400"
              >
                <CardHeader>
                  <CardTitle className="text-blue-800">Opportunities</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-blue-700">
                    More people now love eco-friendly and handmade products, which gives us a big chance to grow and
                    sell more.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="border-orange-200 bg-orange-50 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="flip-left"
                data-aos-delay="600"
              >
                <CardHeader>
                  <CardTitle className="text-orange-800">Threats</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-orange-700">
                    Machine-made items are cheaper and faster, which can make it hard to sell handmade crafts easily.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Marketing Strategy */}
      <section id="strategy" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800" data-aos="fade-up">
              Marketing Strategy
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Offline Strategy */}
              <Card
                className="border-purple-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="fade-right"
              >
                <CardHeader className="bg-purple-100">
                  <CardTitle className="text-purple-800">Offline Strategy</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="hover:bg-purple-50 p-3 rounded-lg transition-colors duration-300">
                      <h4 className="font-semibold text-gray-800 mb-2">Local Exhibitions & Melas</h4>
                      <p className="text-gray-600 text-sm">
                        We show and sell our crafts at fairs and events where many people come to buy local handmade
                        items.
                      </p>
                    </div>
                    <div className="hover:bg-purple-50 p-3 rounded-lg transition-colors duration-300">
                      <h4 className="font-semibold text-gray-800 mb-2">Tie-up with Handicraft Stores</h4>
                      <p className="text-gray-600 text-sm">
                        We partner with shops that sell handmade goods so our products can reach more customers easily.
                      </p>
                    </div>
                    <div className="hover:bg-purple-50 p-3 rounded-lg transition-colors duration-300">
                      <h4 className="font-semibold text-gray-800 mb-2">Community Outreach Programs</h4>
                      <p className="text-gray-600 text-sm">
                        We visit schools and groups to show our work, spread awareness, and grow local interest in
                        handicrafts.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Online Strategy */}
              <Card
                className="border-blue-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="fade-left"
                data-aos-delay="200"
              >
                <CardHeader className="bg-blue-100">
                  <CardTitle className="text-blue-800">Online Strategy</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="hover:bg-blue-50 p-3 rounded-lg transition-colors duration-300">
                      <h4 className="font-semibold text-gray-800 mb-2">Social Media Promotion</h4>
                      <p className="text-gray-600 text-sm">
                        We post pictures and videos of our products on Facebook and Instagram to get more people to see
                        and buy.
                      </p>
                    </div>
                    <div className="hover:bg-blue-50 p-3 rounded-lg transition-colors duration-300">
                      <h4 className="font-semibold text-gray-800 mb-2">Online Marketplaces</h4>
                      <p className="text-gray-600 text-sm">
                        We sell our crafts on websites like Amazon, Flipkart, and other craft-selling platforms to reach
                        customers everywhere.
                      </p>
                    </div>
                    <div className="hover:bg-blue-50 p-3 rounded-lg transition-colors duration-300">
                      <h4 className="font-semibold text-gray-800 mb-2">Own Website Store</h4>
                      <p className="text-gray-600 text-sm">
                        We create our own website where customers can see our story, explore products, and place orders
                        easily.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Target Market */}
      <section className="py-16 bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-orange-200 to-pink-200 rounded-full opacity-20 -translate-x-32 -translate-y-32 animate-pulse"></div>
        <div
          className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-br from-purple-200 to-blue-200 rounded-full opacity-20 translate-x-24 translate-y-24 animate-pulse"
          style={{ animationDelay: "1s" } as React.CSSProperties}
        ></div>

        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16" data-aos="fade-up">
              <h2 className="text-4xl font-bold mb-4 text-gray-800">Our Target Market</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We serve diverse customers who value authentic, handmade crafts and support women empowerment
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* B2C Section */}
              <div className="relative" data-aos="fade-right">
                <div className="bg-white rounded-3xl p-8 shadow-2xl border border-pink-100 relative overflow-hidden hover:shadow-3xl transition-shadow duration-500">
                  {/* Background pattern */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full opacity-50 translate-x-16 -translate-y-16 animate-pulse"></div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-4 rounded-2xl">
                        <Users className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800">Individual Customers</h3>
                        <p className="text-pink-600 font-medium">B2C Market</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 mb-6">
                      {/* Customer personas */}
                      <div
                        className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-xl border border-pink-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                        data-aos="zoom-in"
                        data-aos-delay="200"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-pink-500 p-2 rounded-lg">
                            <Heart className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">Handicraft Lovers</h4>
                            <p className="text-sm text-gray-600">Passionate about authentic, traditional crafts</p>
                          </div>
                        </div>
                      </div>

                      <div
                        className="bg-gradient-to-r from-green-50 to-teal-50 p-4 rounded-xl border border-green-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                        data-aos="zoom-in"
                        data-aos-delay="400"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-green-500 p-2 rounded-lg">
                            <Leaf className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">Eco-Conscious Buyers</h4>
                            <p className="text-sm text-gray-600">
                              Prefer sustainable, environmentally friendly products
                            </p>
                          </div>
                        </div>
                      </div>

                      <div
                        className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                        data-aos="zoom-in"
                        data-aos-delay="600"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-blue-500 p-2 rounded-lg">
                            <Globe className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">Tourists & Travelers</h4>
                            <p className="text-sm text-gray-600">Seeking authentic local souvenirs and memories</p>
                          </div>
                        </div>
                      </div>

                      <div
                        className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-xl border border-orange-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                        data-aos="zoom-in"
                        data-aos-delay="800"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-orange-500 p-2 rounded-lg">
                            <ShoppingBag className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">Gift Buyers</h4>
                            <p className="text-sm text-gray-600">Looking for unique, meaningful gifts</p>
                          </div>
                        </div>
                      </div>

                      <div
                        className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                        data-aos="zoom-in"
                        data-aos-delay="1000"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-purple-500 p-2 rounded-lg">
                            <Award className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">Home Decorators</h4>
                            <p className="text-sm text-gray-600">Enhancing spaces with traditional art pieces</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stats for B2C */}
                    {/* <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-4 rounded-xl text-white hover:scale-105 transition-transform duration-300">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold">70%</div>
                          <div className="text-sm opacity-90">Individual Sales</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">5K+</div>
                          <div className="text-sm opacity-90">Happy Customers</div>
                        </div>
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>

              {/* B2B Section */}
              <div className="relative" data-aos="fade-left" data-aos-delay="200">
                <div className="bg-white rounded-3xl p-8 shadow-2xl border border-indigo-100 relative overflow-hidden hover:shadow-3xl transition-shadow duration-500">
                  {/* Background pattern */}
                  <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-full opacity-50 -translate-x-16 -translate-y-16 animate-pulse"></div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="bg-gradient-to-r from-indigo-500 to-blue-500 p-4 rounded-2xl">
                        <Building className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800">Business Customers</h3>
                        <p className="text-indigo-600 font-medium">B2B Market</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 mb-6">
                      {/* Business segments */}
                      <div
                        className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-xl border border-indigo-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                        data-aos="zoom-in"
                        data-aos-delay="400"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-indigo-500 p-2 rounded-lg">
                            <Store className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">Handicraft Retail Stores</h4>
                            <p className="text-sm text-gray-600">Specialty stores selling traditional crafts</p>
                          </div>
                        </div>
                      </div>

                      <div
                        className="bg-gradient-to-r from-teal-50 to-cyan-50 p-4 rounded-xl border border-teal-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                        data-aos="zoom-in"
                        data-aos-delay="600"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-teal-500 p-2 rounded-lg">
                            <Building className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">Hotels & Resorts</h4>
                            <p className="text-sm text-gray-600">Hospitality businesses showcasing local culture</p>
                          </div>
                        </div>
                      </div>

                      <div
                        className="bg-gradient-to-r from-emerald-50 to-green-50 p-4 rounded-xl border border-emerald-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                        data-aos="zoom-in"
                        data-aos-delay="800"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-emerald-500 p-2 rounded-lg">
                            <ShoppingBag className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">Corporate Gift Suppliers</h4>
                            <p className="text-sm text-gray-600">Companies providing unique corporate gifts</p>
                          </div>
                        </div>
                      </div>

                      <div
                        className="bg-gradient-to-r from-violet-50 to-purple-50 p-4 rounded-xl border border-violet-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                        data-aos="zoom-in"
                        data-aos-delay="1000"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-violet-500 p-2 rounded-lg">
                            <Users className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">Event Planners</h4>
                            <p className="text-sm text-gray-600">Creating authentic cultural experiences</p>
                          </div>
                        </div>
                      </div>

                      <div
                        className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-xl border border-cyan-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
                        data-aos="zoom-in"
                        data-aos-delay="1200"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-cyan-500 p-2 rounded-lg">
                            <Globe className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">Online Marketplaces</h4>
                            <p className="text-sm text-gray-600">E-commerce platforms featuring handmade goods</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stats for B2B */}
                    {/* <div className="bg-gradient-to-r from-indigo-500 to-blue-500 p-4 rounded-xl text-white hover:scale-105 transition-transform duration-300">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold">30%</div>
                          <div className="text-sm opacity-90">Business Sales</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">200+</div>
                          <div className="text-sm opacity-90">Business Partners</div>
                        </div>
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>

            {/* Market Insights */}
            <div className="mt-16" data-aos="fade-up" data-aos-delay="400">
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-500">
                <h3 className="text-2xl font-bold text-center mb-8 text-gray-800">Market Insights</h3>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center" data-aos="zoom-in" data-aos-delay="600">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                      <Target className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-semibold text-gray-800 mb-2">Growing Demand</h4>
                    <p className="text-gray-600 text-sm">
                      Increasing interest in authentic, handmade products across all market segments
                    </p>
                  </div>
                  <div className="text-center" data-aos="zoom-in" data-aos-delay="800">
                    <div className="bg-gradient-to-r from-green-500 to-teal-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                      <Heart className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-semibold text-gray-800 mb-2">Social Impact</h4>
                    <p className="text-gray-600 text-sm">
                      Customers value products that support women empowerment and social causes
                    </p>
                  </div>
                  <div className="text-center" data-aos="zoom-in" data-aos-delay="1000">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                      <Award className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-semibold text-gray-800 mb-2">Quality Focus</h4>
                    <p className="text-gray-600 text-sm">
                      Premium positioning attracts customers willing to pay for authentic craftsmanship
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Selling Points */}
      <section id="products" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800" data-aos="fade-up">
              Unique Selling Points
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card
                className="text-center border-orange-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="zoom-in"
              >
                <CardHeader>
                  <Users className="h-12 w-12 mx-auto text-orange-600 mb-2" />
                  <CardTitle className="text-orange-800">Fully Women-Run</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    Only women work and manage everything, giving them confidence, strength, and safe jobs near their
                    homes.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="text-center border-red-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="zoom-in"
                data-aos-delay="200"
              >
                <CardHeader>
                  <Heart className="h-12 w-12 mx-auto text-red-600 mb-2" />
                  <CardTitle className="text-red-800">Handmade with Love</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    We make each product by hand using traditional skills, making every piece unique, special, and full
                    of culture.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="text-center border-green-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="zoom-in"
                data-aos-delay="400"
              >
                <CardHeader>
                  <Leaf className="h-12 w-12 mx-auto text-green-600 mb-2" />
                  <CardTitle className="text-green-800">Eco-Friendly Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    All our crafts are made using natural and safe materials that are good for people and the planet.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="text-center border-blue-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="zoom-in"
                data-aos-delay="600"
              >
                <CardHeader>
                  <Award className="h-12 w-12 mx-auto text-blue-600 mb-2" />
                  <CardTitle className="text-blue-800">Government Supported</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    We work under the Kerala Government, giving us strong support, trust, and more chances to grow.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Revenue Model */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800" data-aos="fade-up">
              Revenue Model
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card
                className="border-purple-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="fade-up"
              >
                <CardHeader className="bg-purple-100">
                  <CardTitle className="text-purple-800 flex items-center gap-2">
                    <Store className="h-5 w-5" />
                    Product Sales
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-gray-600 text-sm">
                    We sell our handmade products at local exhibitions, melas, and handicraft shops.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="border-blue-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <CardHeader className="bg-blue-100">
                  <CardTitle className="text-blue-800 flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Online Sales
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-gray-600 text-sm">
                    We earn by selling our crafts on websites like Amazon, Flipkart, and our own online store.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="border-green-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <CardHeader className="bg-green-100">
                  <CardTitle className="text-green-800 flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5" />
                    Bulk Orders
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-gray-600 text-sm">
                    Big shops, hotels, and companies buy many products at once for resale or gifting.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="border-orange-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="fade-up"
                data-aos-delay="600"
              >
                <CardHeader className="bg-orange-100">
                  <CardTitle className="text-orange-800 flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Government Projects
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-gray-600 text-sm">
                    We join government programs and work with official stores or projects for steady income.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Scale-up Plans */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800" data-aos="fade-up">
              Aim to Scale Up
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card
                className="border-teal-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="fade-right"
              >
                <CardHeader>
                  <CardTitle className="text-teal-800 flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Train More Women Locally
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    We want to train more women in nearby areas so they can learn skills, earn money, and become strong
                    and independent.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="border-purple-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="fade-left"
              >
                <CardHeader>
                  <CardTitle className="text-purple-800 flex items-center gap-2">
                    <Store className="h-5 w-5" />
                    Open More Sales Centers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    We aim to open more shops and centers in different cities, so more people can see and buy our
                    handmade products easily.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="border-blue-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="fade-right"
                data-aos-delay="200"
              >
                <CardHeader>
                  <CardTitle className="text-blue-800 flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Grow Online Presence
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    We plan to improve our website and social media to reach more people online and sell products across
                    India and other countries.
                  </p>
                </CardContent>
              </Card>

              <Card
                className="border-green-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="fade-left"
                data-aos-delay="200"
              >
                <CardHeader>
                  <CardTitle className="text-green-800 flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    Partner with Big Businesses
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    We want to work with large hotels, stores, and gift companies so they buy in bulk and help us grow
                    faster together.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Key Person & Contact */}
      <section id="contact" className="py-16 bg-orange-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800" data-aos="fade-up">
              Key Person & Contact
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card
                className="border-orange-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="fade-right"
              >
                <CardHeader className="bg-orange-200">
                  <CardTitle className="text-orange-800">Key Person</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="text-center flex flex-col items-center">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Vanaja Unni</h3>
                    <p className="text-lg text-orange-700 font-medium">(President)</p>
                    <Image
                    src={'/images/vanaja.png'}
                    width={100}
                    height={100}
                    alt="key person of the company"
                    className="mt-3 rounded-sm"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card
                className="border-orange-200 hover:shadow-xl transition-all duration-500 hover:scale-105"
                data-aos="fade-left"
                data-aos-delay="200"
              >
                <CardHeader className="bg-orange-200">
                  <CardTitle className="text-orange-800">Contact Us</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 hover:bg-orange-50 p-2 rounded-lg transition-colors duration-300">
                      <Phone className="h-5 w-5 text-orange-600" />
                      <span className="text-gray-700">+91 9447542268</span>
                    </div>
                    <div className="flex items-center gap-3 hover:bg-orange-50 p-2 rounded-lg transition-colors duration-300">
                      <Mail className="h-5 w-5 text-orange-600" />
                      <span className="text-gray-700">calicutwomencrafts@gmail.com</span>
                    </div>
                    <div className="flex items-start gap-3 hover:bg-orange-50 p-2 rounded-lg transition-colors duration-300">
                      <MapPin className="h-5 w-5 text-orange-600 mt-1" />
                      <div className="text-gray-700">
                        <p>Industrial Development Plot,</p>
                        <p>Puthyanadi, Kozhikhode,</p>
                        <p>Exhibition Road, Pin- 673005, Kerala</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-orange-800 text-white py-8">
        <div className="container mx-auto px-4 text-center" data-aos="fade-up">
          <h3 className="text-2xl font-bold mb-4">THANK YOU</h3>
          <p className="text-orange-200">Women Handicrafts Industrial Co-operative Society</p>
          <p className="text-orange-300 text-sm mt-2">"By Women, For the World."</p>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-orange-600 hover:bg-orange-700 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50"
          aria-label="Scroll to top"
          data-aos="zoom-in"
        >
          <ArrowUp className="h-6 w-6" />
        </button>
      )}
    </div>
  )
}
