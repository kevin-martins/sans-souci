import { Link } from 'react-router-dom'
import React, { useState } from 'react'

const VerticalLine = () => <div className="w-0.5 bg-slate-500 dark:bg-white/30" />

const HorizontalLine = () => <div className="h-[1px] bg-slate-500 dark:bg-white/30 mt-20" />

const Footer = () => {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())
  return (
    <footer className="pt-28 pb-20 mx-auto">
      <div className='flex lg:flex-row flex-col gap-12 max-w-6xl mx-auto'>
        <div className="mx-auto">
          <h3 className="font-semibold">Maison connectée</h3>
          <ul className='mt-3 space-y-2'>
            <li>
              <Link to="/" rel="nofollow" className="block text-sm text-slate-400 hover:text-slate-300" aria-label="Découvrir les systèmes domotiques">Solutions domotiques</Link>
            </li>
            <li>
              <Link to="/" rel="nofollow" className="block text-sm text-slate-400 hover:text-slate-300" aria-label="Découvrir les digicodes">Digicodes</Link>
            </li>
            <li>
              <Link to="/" rel="nofollow" className="block text-sm text-slate-400 hover:text-slate-300" aria-label="Découvrir les alarmes">Alarmes</Link>
            </li>
          </ul>
        </div>
        <div className="mx-auto">
          <h3 className="font-semibold">Motorisations</h3>
          <ul className='mt-3 space-y-2'>
            <li>
              <Link href="#" rel="nofollow" className="block text-sm text-slate-400 hover:text-slate-300" aria-label="Découvrir les volets roulants solaires">Volet Roulant Solaire</Link>
            </li>
            <li>
              <Link href="#" rel="nofollow" className="block text-sm text-slate-400 hover:text-slate-300" aria-label="Découvrir les portes de garages">Porte de Garages</Link>
            </li>
            <li>
              <Link href="#" rel="nofollow" className="block text-sm text-slate-400 hover:text-slate-300" aria-label="Découvrir les volets roulants">Volet Roulants</Link>
            </li>
            <li>
              <Link href="#" rel="nofollow" className="block text-sm text-slate-400 hover:text-slate-300" aria-label="Découvrir les pergolas">Pergolas</Link>
            </li>
            <li>
              <Link href="#" rel="nofollow" className="block text-sm text-slate-400 hover:text-slate-300" aria-label="Découvrir les stores">Stores</Link>
            </li>
          </ul>
        </div>
        <div className="mx-auto">
          <h3 className="font-semibold">Fermetures</h3>
          <ul className='mt-3 space-y-2'>
            <li>
              <Link href="#" rel="nofollow" className="block text-sm text-slate-400 hover:text-slate-300" aria-label="Découvrir les vitrines">Porte d'Entrée</Link>
            </li>
            <li>
              <Link href="#" rel="nofollow" className="block text-sm text-slate-400 hover:text-slate-300" aria-label="Découvrir les fenêtres">Fenêtres</Link>
            </li>
            <li>
              <Link href="#" rel="nofollow" className="block text-sm text-slate-400 hover:text-slate-300" aria-label="Découvrir les vitrines">Vitrines</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto">
        <HorizontalLine />
        <p className="text-center mt-4 text-lg">Copyright &copy; {currentYear} - Fermeture Sans Souci</p>
      </div>
    </footer>
  )
}

export default Footer
