import { useEffect, useRef } from 'react'
import * as maplibregl from 'maplibre-gl'
import type { Post } from '../../entities/post/model'

type Position = { latitude: number; longitude: number }
export function MapView({ posts, userPosition }: { posts: Post[]; userPosition: Position | null }) {
  const container = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  useEffect(() => {
    if (!container.current || mapRef.current) return
    const map = new maplibregl.Map({
      container: container.current,
      style: 'https://demotiles.maplibre.org/style.json',
      center: [37.617, 55.752],
      zoom: 11,
    })
    mapRef.current = map
    posts
      .filter((post) => post.publicLatitude && post.publicLongitude)
      .forEach((post) => {
        const content = document.createElement('div')
        const title = document.createElement('strong')
        title.textContent = post.title
        const reward = document.createElement('div')
        reward.textContent =
          post.rewardType === 'paid'
            ? `${post.rewardAmount} ₽`
            : post.rewardType === 'free'
              ? 'Бесплатно'
              : 'Договоримся'
        content.append(title, reward)
        new maplibregl.Marker({ color: '#245a42' })
          .setLngLat([post.publicLongitude!, post.publicLatitude!])
          .setPopup(new maplibregl.Popup({ offset: 20 }).setDOMContent(content))
          .addTo(map)
      })
    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [posts])
  useEffect(() => {
    if (userPosition)
      mapRef.current?.flyTo({
        center: [userPosition.longitude, userPosition.latitude],
        zoom: 13,
        essential: true,
      })
  }, [userPosition])
  return <div ref={container} className="min-h-[62vh] overflow-hidden rounded-3xl" />
}
