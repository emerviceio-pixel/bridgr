import { useEffect } from 'react'

/** Sets title, description, canonical URL and robots policy for a route. */
export default function usePageMeta(title, description, { canonical, robots = 'index, follow' } = {}) {
  useEffect(() => {
    document.title = title

    if (description) {
      let descriptionTag = document.querySelector('meta[name="description"]')
      if (!descriptionTag) {
        descriptionTag = document.createElement('meta')
        descriptionTag.setAttribute('name', 'description')
        document.head.appendChild(descriptionTag)
      }
      descriptionTag.setAttribute('content', description)
    }

    let robotsTag = document.querySelector('meta[name="robots"]')
    if (!robotsTag) {
      robotsTag = document.createElement('meta')
      robotsTag.setAttribute('name', 'robots')
      document.head.appendChild(robotsTag)
    }
    robotsTag.setAttribute('content', robots)

    let canonicalTag = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      if (!canonicalTag) {
        canonicalTag = document.createElement('link')
        canonicalTag.setAttribute('rel', 'canonical')
        document.head.appendChild(canonicalTag)
      }
      canonicalTag.setAttribute('href', canonical)
    } else if (canonicalTag) {
      canonicalTag.remove()
    }
  }, [title, description, canonical, robots])
}
