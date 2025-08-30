/*import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Services = () => {
  return (
    <motion.div 
    initial={{ opacity: 0 }} 
    whileInView={{ opacity: 1 }} 
    transition={{ duration: 1 }}
    id="services" className='w-full px-[12%] py-10 scroll-mt-20'>

       <motion.h4 
       initial={{ y: -20, opacity: 0 }} 
       whileInView={{ y: 0, opacity: 1 }} 
       transition={{ delay: 0.3, duration: 0.5 }}
       className='text-center mb-2 text-lg font-Ovo'>
       What I offer</motion.h4>

      <motion.h2 
      initial={{ y: -20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className='text-center text-5xl font-Ovo'>
      My Services</motion.h2>

      <motion.p 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.7, duration: 0.5 }}
      className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
        Luxury Hand Embroiderer, bringing intricate craftsmanship to couture and bridal fashion.</motion.p>

        <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className='grid grid-cols-auto gap-6 my-10'>
            {serviceData.map(({icon, title, description, link}, index)=>(
                <motion.div 
                whileHover={{scale: 1.05}}
                key={index}
                className='border border-gray-400 rounded-lg px-8 py-12 hover:shadow-black cursor-pointer hover:bg-lightHover hover:-translate-y-1 duration-500 dark:hover:bg-darkHover dark:hover:shadow-white'>
                    <Image src={icon} alt='' className='w-10'/>
                    <h3 className='text-lg my-4 text-gray-700 dark:text-white'>{title}</h3>
                    <p className='text-sm text-gray-600 leading-5 dark:text-white/80'>
                        {description}
                    </p>
                    <a href={link} className='flex items-center gap-2 text-sm mt-5'>
                        Read more <Image alt='' src={assets.right_arrow} className='w-4'/>
                    </a>
                </motion.div>
            ))}
        </motion.div>

    </motion.div>
  )
}

export default Services */

"use client"
import React from "react"
import { motion } from "framer-motion"
import { Scissors, Diamond, PenTool, Handshake, Gem } from "lucide-react"

const serviceData = [
  {
    icon: <Gem size={40} strokeWidth={1.5} />,
    title: "Bridal Embroidery",
    description:
      "Bespoke hand embroidery for bridal wear, crafted with intricate beadwork, sequins, and fine detailing.",
    link: "/services/bridal-embroidery",
  },
  {
    icon: <Scissors size={40} strokeWidth={1.5} />,
    title: "Couture & Luxury Fashion",
    description:
      "Exquisite embroidery for couture collections, blending traditional techniques with modern fashion aesthetics.",
    link: "/services/couture-fashion",
  },
  {
    icon: <PenTool size={40} strokeWidth={1.5} />,
    title: "Custom Designs",
    description:
      "Personalized embroidery tailored to your vision, whether for designers, labels, or bespoke clients.",
    link: "/services/custom-designs",
  },
  {
    icon: <Diamond size={40} strokeWidth={1.5} />,
    title: "Surface Ornamentation",
    description:
      "Delicate handwork including zardozi, sequins, and bead embellishments for luxury garments.",
    link: "/services/surface-ornamentation",
  },
  {
    icon: <Handshake size={40} strokeWidth={1.5} />,
    title: "Designer Collaborations",
    description:
      "Partnering with fashion houses and designers to bring embroidery concepts to life in couture collections.",
    link: "/services/designer-collaborations",
  },
]

const Services = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="services"
      className="w-full px-[12%] py-10 scroll-mt-20"
    >
      {/* Section Heading */}
      <motion.h4
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-center mb-2 text-lg font-Ovo"
      >
        What I Offer
      </motion.h4>

      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="text-center text-5xl font-Ovo"
      >
        My Services
      </motion.h2>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo text-gray-600 dark:text-white/80"
      >
        Crafting timeless embroidery that blends tradition with contemporary couture.
      </motion.p>

      {/* Service Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 my-10"
      >
        {serviceData.map(({ icon, title, description, link }, index) => (
          <motion.div
            whileHover={{ scale: 1.05 }}
            key={index}
            className="border border-gray-300 rounded-2xl px-8 py-12 hover:shadow-xl cursor-pointer hover:bg-lightHover hover:-translate-y-1 duration-500 dark:hover:bg-darkHover dark:hover:shadow-white"
          >
            <div className="text-pink-600 dark:text-pink-400">{icon}</div>
            <h3 className="text-lg my-4 text-gray-800 dark:text-white font-semibold">
              {title}
            </h3>
            <p className="text-sm text-gray-600 leading-6 dark:text-white/80">
              {description}
            </p>
            <a
              href={link}
              className="flex items-center gap-2 text-sm mt-5 text-pink-600 hover:underline"
            >
              Read more →
            </a>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default Services

