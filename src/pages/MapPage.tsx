import { LocateFixed } from 'lucide-react'
import { useState } from 'react'
import { usePosts } from '../entities/post/queries'
import { MapView } from '../features/geo/MapView'
type Position = { latitude: number; longitude: number }
export function MapPage() {
  const { data: posts = [], isLoading } = usePosts()
  const [position, setPosition] = useState<Position | null>(null)
  const [geoError, setGeoError] = useState<string | null>(null)
  const locate = () => {
    if (!navigator.geolocation) {
      setGeoError('Геолокация не поддерживается браузером.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setPosition({ latitude: coords.latitude, longitude: coords.longitude })
        setGeoError(null)
      },
      () =>
        setGeoError('Не удалось определить место. Разрешите доступ или выберите район вручную.'),
      { enableHighAccuracy: false, timeout: 10_000 }
    )
  }
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-[#4d7764]">Рядом с вами</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Карта</h1>
        </div>
        <button
          onClick={locate}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-medium ring-1 ring-[#dfe6dc]"
        >
          <LocateFixed size={17} />
          Моё место
        </button>
      </div>
      <p className="mt-3 text-sm text-[#68756d]">
        Метки показывают примерную область, а не точный адрес.
      </p>
      {geoError && (
        <p className="mt-3 rounded-xl bg-[#fff2ef] px-4 py-3 text-sm text-[#92483c]">{geoError}</p>
      )}
      <div className="mt-6">
        {isLoading ? (
          <div className="min-h-[62vh] animate-pulse rounded-3xl bg-[#e9ede6]" />
        ) : (
          <MapView
            posts={posts.filter((post) => post.status === 'active')}
            userPosition={position}
          />
        )}
      </div>
    </section>
  )
}
