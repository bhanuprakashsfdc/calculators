import { useEffect } from 'react'

function setTag(name, content) {
  if (!content) return
  let tag = document.head.querySelector(`meta[name="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setProperty(property, content) {
  if (!content) return
  let tag = document.head.querySelector(`meta[property="${property}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('property', property)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setCanonical(url) {
  if (!url) return
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', url)
}

export default function Meta({ title, description, canonical, ogTitle, ogDescription, image = '/og-image.svg' }) {
  useEffect(() => {
    if (title) document.title = title
    setTag('description', description)
    setCanonical(canonical)
    setProperty('og:title', ogTitle || title)
    setProperty('og:description', ogDescription || description)
    setProperty('og:url', canonical)
    setProperty('og:image', image)
    setTag('twitter:card', 'summary')
    setTag('twitter:title', ogTitle || title)
    setTag('twitter:description', ogDescription || description)
    setTag('twitter:image', image)
  }, [title, description, canonical, ogTitle, ogDescription])
  return null
}