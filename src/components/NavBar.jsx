import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LuMail, LuPhoneCall } from "react-icons/lu";
import { contacts } from '../constants/contacts';
import { AnimatePresence, motion, useScroll } from 'framer-motion';

const underlineVariants = {
  open: {
    transform: 'scaleX(1)'
  },
  close: {
    transform: 'scaleX(0)'
  }
}

const cardVariants = {
  open: {
    opacity: 1,
    transform: 'translateY(0px) translateX(-50%)',
  },
  close: {
    opacity: 0,
    transform: 'translateY(15px) translateX(-50%)',
  }
}

// const mobileNav = () => {
//   <nav class="fixed left-0 top-0 flex h-screen w-full flex-col bg-white" style="transform: none;"><div class="flex items-center justify-between p-6"><div class="flex items-center gap-2"><span class="text-2xl font-bold" style="color: black;">Placeholder</span><svg width="50" height="39" viewBox="0 0 50 39" fill="black" xmlns="http://www.w3.org/2000/svg" class="w-10"><path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" stop-color="black"></path><path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0271H32.7024L23.2064 27.102H17.4224Z" stop-color="black"></path></svg></div><button><svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" class="text-3xl text-neutral-950" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button></div><div class="h-screen overflow-y-scroll bg-neutral-100 p-6"><div class="relative text-neutral-950"><div class="flex w-full cursor-pointer items-center justify-between border-b border-neutral-300 py-6 text-start text-2xl font-semibold"><a href="#">About us</a><div style="transform: rotate(0deg) translateZ(0px);"><svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><polyline points="6 9 12 15 18 9"></polyline></svg></div></div><div class="overflow-hidden" style="height: 0px; margin-bottom: 0px; margin-top: 0px;"><div class="grid h-fit w-full grid-cols-12 shadow-xl lg:h-72 lg:w-[600px] lg:shadow-none xl:w-[750px]"><div class="col-span-12 flex flex-col justify-between bg-neutral-950 p-6 lg:col-span-4"><div><h2 class="mb-2 text-xl font-semibold text-white">About us</h2><p class="mb-6 max-w-xs text-sm text-neutral-400">Placeholder is the world's leading placeholder company.</p></div><a href="#" class="flex items-center gap-1 text-xs text-indigo-300 hover:underline">Learn more <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a></div><div class="col-span-12 grid grid-cols-2 grid-rows-2 gap-3 bg-white p-6 lg:col-span-8"><a href="#" class="rounded border-2 border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-100"><h3 class="mb-1 font-semibold">Features</h3><p class="text-xs">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, quam?</p></a><a href="#" class="rounded border-2 border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-100"><h3 class="mb-1 font-semibold">Testimonials</h3><p class="text-xs">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, quam?</p></a><a href="#" class="rounded border-2 border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-100"><h3 class="mb-1 font-semibold">Press</h3><p class="text-xs">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, quam?</p></a><a href="#" class="rounded border-2 border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-100"><h3 class="mb-1 font-semibold">Blog</h3><p class="text-xs">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, quam?</p></a></div></div></div></div><div class="relative text-neutral-950"><div class="flex w-full cursor-pointer items-center justify-between border-b border-neutral-300 py-6 text-start text-2xl font-semibold"><a href="#">Pricing</a><div style="transform: rotate(0deg) translateZ(0px);"><svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><polyline points="6 9 12 15 18 9"></polyline></svg></div></div><div class="overflow-hidden" style="height: 0px; margin-bottom: 0px; margin-top: 0px;"><div class="w-full bg-white p-6 shadow-none lg:w-[250px] lg:shadow-xl"><div class="grid grid-cols-2 lg:grid-cols-1"><div class="mb-3 space-y-3"><h3 class="font-semibold">For Individuals</h3><a href="#" class="block text-sm hover:underline">Introduction</a><a href="#" class="block text-sm hover:underline">Pay as you go</a></div><div class="mb-6 space-y-3"><h3 class="font-semibold">For Companies</h3><a href="#" class="block text-sm hover:underline">Startups</a><a href="#" class="block text-sm hover:underline">SMBs</a><a href="#" class="block text-sm hover:underline">Enterprise</a></div></div><button class="w-full rounded-lg border-2 border-neutral-950 px-4 py-2 font-semibold transition-colors hover:bg-neutral-950 hover:text-white">Contact sales</button></div></div></div><div class="relative text-neutral-950"><div class="flex w-full cursor-pointer items-center justify-between border-b border-neutral-300 py-6 text-start text-2xl font-semibold"><a href="#">Careers</a><div style="transform: rotate(0deg) translateZ(0px);"><svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><polyline points="6 9 12 15 18 9"></polyline></svg></div></div><div class="overflow-hidden" style="height: 0px; margin-bottom: 0px; margin-top: 0px;"><div class="grid w-full grid-cols-12 shadow-xl lg:w-[750px]"><div class="col-span-12 flex flex-col justify-between bg-indigo-600 p-6 lg:col-span-4"><div class="mb-6"><h2 class="mb-2 text-xl font-semibold text-white">Careers</h2><p class="text-sm text-indigo-100">Placeholder was rated a top place to work by Placeholder.</p></div><a href="#" class="flex items-center gap-1 text-xs text-indigo-200 hover:underline">Careers site <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a></div><div class="col-span-12 grid grid-cols-2 gap-3 bg-white p-6 lg:col-span-8 lg:grid-cols-3"><div class="space-y-3"><h3 class="font-semibold">Business</h3><a href="#" class="block text-sm hover:underline">Marketing</a><a href="#" class="block text-sm hover:underline">Finance</a><a href="#" class="block text-sm hover:underline">Legal</a><a href="#" class="block text-sm hover:underline">Sales</a></div><div class="space-y-3"><h3 class="font-semibold">Engineering</h3><a href="#" class="block text-sm hover:underline">Full stack</a><a href="#" class="block text-sm hover:underline">Dev ops</a><a href="#" class="block text-sm hover:underline">QA</a><a href="#" class="block text-sm hover:underline">Data</a><a href="#" class="block text-sm hover:underline">Machine learning</a><a href="#" class="block text-sm hover:underline">Management</a></div><div class="space-y-3"><h3 class="font-semibold">More</h3><a href="#" class="block text-sm hover:underline">Support</a><a href="#" class="block text-sm hover:underline">Office</a><a href="#" class="block text-sm hover:underline">Other</a></div></div></div></div></div><div class="relative text-neutral-950"><a href="#" class="flex w-full cursor-pointer items-center justify-between border-b border-neutral-300 py-6 text-start text-2xl font-semibold"><span>Documentation</span><svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a></div></div><div class="flex justify-end bg-neutral-950 p-6"><div class="flex items-center gap-3"><button class="flex items-center gap-2 rounded-lg border-2 border-white px-4 py-2 font-semibold text-white transition-colors hover:bg-white hover:text-black"><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 496 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm0 96c48.6 0 88 39.4 88 88s-39.4 88-88 88-88-39.4-88-88 39.4-88 88-88zm0 344c-58.7 0-111.3-26.6-146.5-68.2 18.8-35.4 55.6-59.8 98.5-59.8 2.4 0 4.8.4 7.1 1.1 13 4.2 26.6 6.9 40.9 6.9 14.3 0 28-2.7 40.9-6.9 2.3-.7 4.7-1.1 7.1-1.1 42.9 0 79.7 24.4 98.5 59.8C359.3 421.4 306.7 448 248 448z"></path></svg><span>Sign in</span></button><button class="rounded-lg border-2 border-indigo-300 bg-indigo-300 px-4 py-2 font-semibold text-black transition-colors hover:border-indigo-600 hover:bg-indigo-600 hover:text-white">Schedule a Demo</button></div></div></nav>
// }

const AboutCard = () => {
  return (
    <motion.div
      variants={cardVariants}
      initial='close'
      animate='open'
      exit='close'
      className="absolute left-1/2 top-12 bg-white text-black"
    >
      <div className="absolute -top-6 left-0 right-0 h-6 bg-transparent" />
      <div className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-white" />
      <div className="grid h-fit w-full grid-cols-12 shadow-xl lg:h-72 lg:w-[600px] lg:shadow-none xl:w-[750px]">
        <div className="col-span-12 flex flex-col justify-between bg-neutral-950 p-6 lg:col-span-4">
          <div>
            <h2 className="mb-2 text-xl font-semibold text-white">About us</h2>
            <p className="mb-6 max-w-xs text-sm text-neutral-400">Placeholder is the world's leading placeholder company.</p>
          </div>
        </div>
        <div className="col-span-12 grid grid-cols-2 grid-rows-2 gap-3 bg-white p-6 lg:col-span-8">
          <a href="#" className="rounded border-2 border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-100">
            <h3 className="mb-1 font-semibold">Features</h3>
            <p className="text-xs">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, quam?</p>
          </a>
          <a href="#" className="rounded border-2 border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-100">
            <h3 className="mb-1 font-semibold">Testimonials</h3>
            <p className="text-xs">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, quam?</p>
          </a>
          <a href="#" className="rounded border-2 border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-100">
            <h3 className="mb-1 font-semibold">Press</h3>
            <p className="text-xs">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, quam?</p>
          </a>
          <a href="#" className="rounded border-2 border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-100">
            <h3 className="mb-1 font-semibold">Blog</h3>
            <p className="text-xs">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, quam?</p>
          </a>
        </div>
      </div>
    </motion.div>
  )
}

const RealisationCard = () => (
  <motion.div
    variants={cardVariants}
    initial='close'
    animate='open'
    exit='close'
    className="absolute left-1/2 top-12 -translate-x-1/2 bg-white text-black"
  >
    <div className="absolute -top-6 left-0 right-0 h-6 bg-transparent" />
    <div className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-white" />
    <div className="grid w-full grid-cols-12 shadow-xl lg:w-[750px]">
      <div className="col-span-12 flex flex-col justify-between bg-indigo-600 p-6 lg:col-span-4">
        <div className="mb-6">
          <h2 className="mb-2 text-xl font-semibold text-white">Réalisations</h2>
          <p className="text-sm text-slate-100">Découvrez par vous même le resultat d'un travail bien fait</p>
        </div>
      </div>
      <div className="col-span-12 grid grid-cols-2 gap-3 bg-white p-6 lg:col-span-8 lg:grid-cols-3">
        <section className='group space-y-3'>
          <h3 className="font-semibold group-hover:text-indigo-400">Maison connectée</h3>
          <Link to="/" rel="nofollow" className="block text-sm hover:underline hover:text-indigo-600" aria-label="Découvrir les systèmes domotiques">Solutions domotiques</Link>
          <Link to="/" rel="nofollow" className="block text-sm hover:underline hover:text-indigo-600" aria-label="Découvrir les digicodes">Digicodes</Link>
          <Link to="/" rel="nofollow" className="block text-sm hover:underline hover:text-indigo-600" aria-label="Découvrir les alarmes">Alarmes</Link>
        </section>
        <section className="group space-y-3">
          <h3 className="font-semibold group-hover:text-indigo-400">Motorisations</h3>
          <Link href="#" rel="nofollow" className="block text-sm hover:underline hover:text-indigo-600" aria-label="Découvrir les volets roulants solaires">Volet Roulant Solaire</Link>
          <Link href="#" rel="nofollow" className="block text-sm hover:underline hover:text-indigo-600" aria-label="Découvrir les portes de garages">Porte de Garages</Link>
          <Link href="#" rel="nofollow" className="block text-sm hover:underline hover:text-indigo-600" aria-label="Découvrir les volets roulants">Volet Roulants</Link>
          <Link href="#" rel="nofollow" className="block text-sm hover:underline hover:text-indigo-600" aria-label="Découvrir les pergolas">Pergolas</Link>
          <Link href="#" rel="nofollow" className="block text-sm hover:underline hover:text-indigo-600" aria-label="Découvrir les stores">Stores</Link>
        </section>
        <section className="group space-y-3">
          <h3 className="font-semibold group-hover:text-indigo-400">Fermetures</h3>
          <Link href="#" rel="nofollow" className="block text-sm hover:underline hover:text-indigo-600" aria-label="Découvrir les vitrines">Porte d'Entrée</Link>
          <Link href="#" rel="nofollow" className="block text-sm hover:underline hover:text-indigo-600" aria-label="Découvrir les fenêtres">Fenêtres</Link>
          <Link href="#" rel="nofollow" className="block text-sm hover:underline hover:text-indigo-600" aria-label="Découvrir les vitrines">Vitrines</Link>
        </section>
      </div>
    </div>
  </motion.div>
)

const NavBarElement = ({ navTitle, navLink, JsxCard = null }) => {
  const [onHover, setOnHover] = useState(true)

  const handleHover = () => {
    setOnHover(true)
  }

  const handleLeave = () => {
    setOnHover(false)
  }

  return (
    <motion.div
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
      className="relative h-fit w-fit"
    >
      <Link to={navLink} className="relative">
        {navTitle}
        <motion.span
          variants={underlineVariants}
          animate={onHover ? 'open' : 'close'}
          className="absolute -bottom-2 -left-2 -right-2 h-px origin-left scale-x-0 rounded-full bg-indigo-300 transition-transform duration-300 ease-out"
        />
      </Link>
      {JsxCard !== null &&
        <AnimatePresence>
          {onHover && <JsxCard />}
        </AnimatePresence>
      }
    </motion.div>
  )
}

// 'bg-neutral-950/0 py-6 shadow-non' : 'bg-slate-950 py-3 shadow-xl'
const navVariants = {
  open: {
    backgroundColor: 'rgba(15, 15, 15, 0)',
    paddingY: '6rem'
  },
  close: {
    backgroundColor: 'rgb(15, 15, 15)',
    paddingY: '3rem'
  }
}

const NavBar = () => {
  // const { scrollYProgress } = useScroll()
  const [ok, setOk] = useState(false)
  return (
    <motion.nav
      variants={navVariants}
      animate={ok ? 'open' : 'close'}
      className={`fixed top-0 z-50 w-full px-6 text-white transition-all duration-300 ease-out lg:px-12`}
    >
      <button className='text-white' onClick={() => setOk(prev => !prev)}>change</button>
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-2">
          <Link
            to='/'
            className="text-2xl font-bold text-white"
          >
            Fermeture Sans-Souci
          </Link>
          <svg width="50" height="39" viewBox="0 0 50 39" fill="white" xmlns="http://www.w3.org/2000/svg" className="w-10">
            <path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" stop-color="white" />
            <path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0271H32.7024L23.2064 27.102H17.4224Z" stop-color="white" />
          </svg>
        </div>
        <div className="hidden gap-6 lg:flex">
          <div className="flex items-center gap-6">
            <NavBarElement navTitle='Accueil' navLink='/' />
            <NavBarElement navTitle='A propos' navLink='#' JsxCard={AboutCard} />
            <NavBarElement navTitle='Nos Réalisations' navLink='#' JsxCard={RealisationCard} />
            <NavBarElement navTitle={
              <div className='flex gap-1'>
                <LuPhoneCall className='my-auto' />
                {contacts.tel.value}
              </div>
            } navLink={contacts.tel.to} />
            <NavBarElement navTitle={
              <div className='flex gap-1'>
                <LuMail className='my-auto' />
                Envoyer un e-mail
              </div>
            } navLink={contacts.mail.to} />
          </div>
        </div>
        <div className="block lg:hidden">
          <button className="block text-3xl">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </motion.nav>
  )
}

export default NavBar
