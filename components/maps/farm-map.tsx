'use client'
import 'leaflet/dist/leaflet.css'
import dynamic from 'next/dynamic'
import { Loader2 } from 'lucide-react'
import { useEffect, useState } from 'react'

// Dynamically import Leaflet to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false })
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false })
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false })

interface FarmMapProps {
    center?: [number, number]
    zoom?: number
    className?: string
}

const FarmMap = ({ center = [34.432454, 35.824961], zoom = 20, className = '' }: FarmMapProps) => {
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)

        // Fix for default marker icon in react-leaflet
        if (typeof window !== 'undefined') {
            const L = require('leaflet')
            const icon = L.icon({
                iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
                shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
                iconSize: [25, 41],
                iconAnchor: [12, 41],
                popupAnchor: [1, -34],
                shadowSize: [41, 41],
            })
            L.Marker.prototype.options.icon = icon
        }
    }, [])

    if (!isMounted) {
        return (
            <div className={`size-full ${className} bg-muted flex min-h-[40dvh] items-center justify-center rounded-lg`}>
                <Loader2 className="size-12 animate-spin" />
            </div>
        )
    }

    return (
        <div className={`size-full ${className}`}>
            <MapContainer center={center} zoom={zoom} scrollWheelZoom={true} className="size-full min-h-[40dvh] rounded-lg">
                <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={center}>
                    <Popup>
                        Farm Location <br /> Coordinates: {center[0]}, {center[1]}
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    )
}

export default FarmMap
