'use client'
import { useEffect } from 'react'
export default function GuideAnchor() {
  useEffect(() => {
    function openSection() {
      const section = document.getElementById(location.hash.slice(1))
      if (
        section instanceof HTMLDetailsElement &&
        section.closest('.aniaGuide')
      ) {
        section.open = true
        section.scrollIntoView()
      }
    }
    openSection()
    window.addEventListener('hashchange', openSection)
    return () => window.removeEventListener('hashchange', openSection)
  }, [])
  return null
}
