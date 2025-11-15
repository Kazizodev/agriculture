'use client'
import 'leaflet/dist/leaflet.css'
import 'leaflet-draw/dist/leaflet.draw.css'
import dynamic from 'next/dynamic'
import { Loader2 } from 'lucide-react'
import { useEffect, useState, useRef } from 'react'

// Dynamically import Leaflet to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false })
const FeatureGroup = dynamic(() => import('react-leaflet').then(mod => mod.FeatureGroup), { ssr: false })

interface DrawableFarmMapProps {
    center?: [number, number]
    zoom?: number
    className?: string
    onGeoJsonChange?: (geoJson: any) => void
    initialGeoJson?: any
    readOnly?: boolean
}

const DrawableFarmMap = ({ 
    center = [34.432454, 35.824961], 
    zoom = 15, 
    className = '',
    onGeoJsonChange,
    initialGeoJson,
    readOnly = false
}: DrawableFarmMapProps) => {
    const [isMounted, setIsMounted] = useState(false)
    const [geoJsonData, setGeoJsonData] = useState<any>(null)
    const featureGroupRef = useRef<any>(null)
    const mapRef = useRef<any>(null)

    useEffect(() => {
        setIsMounted(true)

        // Fix for default marker icon in react-leaflet
        if (typeof window !== 'undefined') {
            const L = require('leaflet')
            
            // Fix default marker icon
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

    // Initialize geoJsonData with initialGeoJson
    useEffect(() => {
        if (initialGeoJson) {
            setGeoJsonData(initialGeoJson)
        }
    }, [initialGeoJson])

    // Initialize draw controls and layers once the react-leaflet map is available.
    const MapInitializer = () => {
        const map = require('react-leaflet').useMap()

        useEffect(() => {
            mapRef.current = map

            // ensure correct sizing if container was hidden
            setTimeout(() => { try { map.invalidateSize() } catch (e) {} }, 200)

            const L = require('leaflet')
            require('leaflet-draw')

            const editableLayers = new L.FeatureGroup()
            map.addLayer(editableLayers)

            const loadGeoJSONToLayer = (data: any) => {
                if (!data || !data.features) return
                data.features.forEach((feature: any) => {
                    const layer = L.geoJSON(feature, {
                        style: {
                            color: '#3B82F6',
                            weight: 3,
                            fillOpacity: 0.3,
                            fillColor: '#3B82F6'
                        }
                    })
                    layer.eachLayer((subLayer: any) => editableLayers.addLayer(subLayer))
                })
            }

            // load either current state or initial prop
            loadGeoJSONToLayer(geoJsonData || initialGeoJson)

            let drawControl: any = null

            const updateGeoJson = () => {
                try {
                    const geoJson = editableLayers.toGeoJSON()
                    setGeoJsonData(geoJson)
                    if (onGeoJsonChange) onGeoJsonChange(geoJson)
                } catch (e) {}
            }

            if (!readOnly) {
                drawControl = new L.Control.Draw({
                    position: 'topright',
                    draw: {
                        polygon: { shapeOptions: { color: '#3B82F6', weight: 3, fillOpacity: 0.3, fillColor: '#3B82F6' }, allowIntersection: false, showArea: true },
                        rectangle: true,
                        circle: false,
                        marker: false,
                        polyline: false,
                        circlemarker: false
                    },
                    edit: { featureGroup: editableLayers, remove: true }
                })

                map.addControl(drawControl)

                const onCreated = (e: any) => { const layer = e.layer; if (layer.setStyle) layer.setStyle({ color: '#3B82F6', weight: 3, fillOpacity: 0.3, fillColor: '#3B82F6' }); editableLayers.addLayer(layer); updateGeoJson() }
                const onEdited = () => updateGeoJson()
                const onDeleted = () => updateGeoJson()

                map.on(L.Draw.Event.CREATED, onCreated)
                map.on(L.Draw.Event.EDITED, onEdited)
                map.on(L.Draw.Event.DELETED, onDeleted)

                ;(map as any)._dfm_handlers = { onCreated, onEdited, onDeleted }
            }

            featureGroupRef.current = editableLayers

            // watch container size so map toolbar renders when layout changes
            const resizeObserver = new ResizeObserver(() => { try { map.invalidateSize() } catch (e) {} })
            if ((map as any)._container) resizeObserver.observe((map as any)._container)

            return () => {
                try { if ((map as any)._dfm_handlers) { const h = (map as any)._dfm_handlers; const L = require('leaflet'); map.off(L.Draw.Event.CREATED, h.onCreated); map.off(L.Draw.Event.EDITED, h.onEdited); map.off(L.Draw.Event.DELETED, h.onDeleted); delete (map as any)._dfm_handlers } } catch (e) {}
                try { if (drawControl) map.removeControl(drawControl) } catch (e) {}
                try { map.removeLayer(editableLayers) } catch (e) {}
                try { resizeObserver.disconnect() } catch (e) {}
            }
        }, [map, geoJsonData, initialGeoJson, onGeoJsonChange, readOnly])

        return null
    }

    if (!isMounted) {
        return (
            <div className={`size-full ${className} bg-muted flex min-h-[400px] items-center justify-center rounded-lg`}>
                <Loader2 className="size-12 animate-spin" />
            </div>
        )
    }

    return (
        <div className={`relative size-full ${className}`}>
            <MapContainer 
                center={center} 
                zoom={zoom} 
                scrollWheelZoom={true} 
                className="size-full min-h-[400px] rounded-lg"
            >
                <TileLayer 
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' 
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
                />
                <FeatureGroup ref={featureGroupRef}>
                </FeatureGroup>
                <MapInitializer />
            </MapContainer>
            
            {!readOnly && (
                <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg text-sm max-w-xs z-1000 border">
                    <div className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        Farm Area Drawing
                    </div>
                    <div className="text-gray-600 space-y-1 text-xs">
                        <div>• Use the toolbar (top-right) to draw shapes</div>
                        <div>• Click the ✏️ edit button to modify shapes</div>
                        <div>• Click the 🗑️ delete button to remove shapes</div>
                        <div>• You can draw multiple areas for your farm</div>
                    </div>
                </div>
            )}

            {readOnly && geoJsonData && geoJsonData.features && geoJsonData.features.length > 0 && (
                <div className="absolute top-2 left-2 bg-green-100/95 backdrop-blur-sm rounded-lg p-2 shadow-lg text-sm z-1000 border border-green-200">
                    <div className="font-semibold text-green-800 flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        Farm Area Preview
                    </div>
                </div>
            )}
        </div>
    )
}

export default DrawableFarmMap