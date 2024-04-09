import { Link } from 'react-router-dom'
import React, { useState } from 'react'
import { realisationSection } from '../constants/routes'

const VerticalLine = () => <div className="w-[.5px] h-full bg-slate-500 dark:bg-white/30" />
const HorizontalLine = () => <div className="h-[.5px] bg-slate-500 dark:bg-white/30 mt-20 shadow-[0px_0px_12px_white]" />

const Footer = () => {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())
  console.log(realisationSection.length)
  return (
    <footer className="pt-28 pb-20 mx-auto text-center">
      <div className='flex lg:flex-row max-w-2xl flex-col gap-1 mx-auto'>
        {realisationSection.routes.map((route, i) => (
          <div key={i} className='flex w-full flex-row mx-auto'>
            <div className="space-y-2 mx-auto">
              <h3 className="font-semibold mb-3">{route.title}</h3>
              {route.links.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  rel="nofollow"
                  className="block text-sm text-slate-300 hover:text-slate-100 hover:underline"
                  aria-label={link.aria}
                >
                  {link.text}
                </Link>
              ))}
            </div>
            {i < realisationSection.routes.length - 1 && <VerticalLine />}
          </div>
        ))}
      </div>
      <div className="max-w-7xl mx-auto">
        <HorizontalLine />
        <p className="mt-4 text-lg">Fermeture Sans Souci &copy; {currentYear}</p>
        <span className='text-slate-300 text-xs '>Tout droit réservé</span>
      </div>
    </footer>
  )
}

export default Footer
