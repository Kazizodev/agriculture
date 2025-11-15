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
const GeoJSON = dynamic(() => import('react-leaflet').then(mod => mod.GeoJSON), { ssr: false })

interface InteractiveFarmMapProps {
    center?: [number, number]
    zoom?: number
    className?: string
    onGeoJsonChange?: (geoJson: any) => void
    initialGeoJson?: any
}

const InteractiveFarmMap = ({ center = [34.432454, 35.824961], zoom = 15, className = '', onGeoJsonChange, initialGeoJson }: InteractiveFarmMapProps) => {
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

    useEffect(() => {
        let drawControl: any = null
        let editableLayers: any = null

        if (isMounted && mapRef.current) {
            const L = require('leaflet')
            require('leaflet-draw')

            const map = mapRef.current

            // Create a feature group to store editable layers
            editableLayers = new L.FeatureGroup()
            map.addLayer(editableLayers)

            // Load initial GeoJSON if provided
            if (geoJsonData && geoJsonData.features && geoJsonData.features.length > 0) {
                geoJsonData.features.forEach((feature: any) => {
                    const layer = L.geoJSON(feature, {
                        style: {
                            color: '#3B82F6',
                            weight: 3,
                            fillOpacity: 0.3,
                            fillColor: '#3B82F6',
                        },
                    })
                    layer.eachLayer((subLayer: any) => {
                        editableLayers.addLayer(subLayer)
                    })
                })
            }

            // Add drawing controls
            drawControl = new L.Control.Draw({
                position: 'topright',
                draw: {
                    polygon: {
                        shapeOptions: {
                            color: '#3B82F6',
                            weight: 3,
                            fillOpacity: 0.3,
                            fillColor: '#3B82F6',
                        },
                        allowIntersection: false,
                        drawError: {
                            color: '#e74c3c',
                            message: '<strong>Error:</strong> Shape edges cannot cross!',
                        },
                        showArea: true,
                        metric: true,
                    },
                    rectangle: {
                        shapeOptions: {
                            color: '#3B82F6',
                            weight: 3,
                            fillOpacity: 0.3,
                            fillColor: '#3B82F6',
                        },
                        showArea: true,
                        metric: true,
                    },
                    circle: {
                        shapeOptions: {
                            color: '#3B82F6',
                            weight: 3,
                            fillOpacity: 0.3,
                            fillColor: '#3B82F6',
                        },
                        showRadius: true,
                        metric: true,
                    },
                    marker: false,
                    polyline: false,
                    circlemarker: false,
                },
                edit: {
                    featureGroup: editableLayers,
                    remove: true,
                    edit: {
                        selectedPathOptions: {
                            maintainColor: true,
                            opacity: 0.6,
                            weight: 4,
                            dashArray: '10, 10',
                            fill: true,
                            fillOpacity: 0.1,
                        },
                    },
                },
            })
            map.addControl(drawControl)

            // Event handlers
            const updateGeoJson = () => {
                const geoJson = editableLayers.toGeoJSON()
                setGeoJsonData(geoJson)
                if (onGeoJsonChange) {
                    onGeoJsonChange(geoJson)
                }
            }

            // Handle drawing events
            map.on(L.Draw.Event.CREATED, (event: any) => {
                const layer = event.layer

                // Style the newly created layer
                if (layer.setStyle) {
                    layer.setStyle({
                        color: '#3B82F6',
                        weight: 3,
                        fillOpacity: 0.3,
                        fillColor: '#3B82F6',
                    })
                }

                editableLayers.addLayer(layer)
                updateGeoJson()
            })

            // Handle editing events
            map.on(L.Draw.Event.EDITED, (event: any) => {
                updateGeoJson()
            })

            // Handle deletion events
            map.on(L.Draw.Event.DELETED, (event: any) => {
                updateGeoJson()
            })

            // Store references
            featureGroupRef.current = editableLayers
        }

        // Cleanup function
        return () => {
            if (mapRef.current && drawControl) {
                try {
                    mapRef.current.removeControl(drawControl)
                } catch (error) {
                    console.log('Draw control already removed')
                }
            }
            if (mapRef.current && editableLayers) {
                try {
                    mapRef.current.removeLayer(editableLayers)
                } catch (error) {
                    console.log('Editable layers already removed')
                }
            }
        }
    }, [isMounted, geoJsonData, onGeoJsonChange])

    const MapEvents = () => {
        const map = require('react-leaflet').useMap()

        useEffect(() => {
            mapRef.current = map
        }, [map])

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
        <div className={`size-full ${className}`}>
            <MapContainer center={center} zoom={zoom} scrollWheelZoom={true} className="size-full min-h-[400px] rounded-lg">
                <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <FeatureGroup ref={featureGroupRef}></FeatureGroup>
                <MapEvents />
            </MapContainer>
            {/* Instructions for users */}
            <div className="absolute top-2 left-2 z-1000 max-w-xs rounded-lg bg-white/90 p-3 text-sm shadow-lg backdrop-blur-sm">
                <div className="mb-1 font-semibold text-gray-800">Drawing Instructions:</div>
                <div className="space-y-1 text-gray-600">
                    <div>• Use toolbar (top-right) to draw shapes</div>
                    <div>• Click "Edit" to modify existing shapes</div>
                    <div>• Click "Delete" to remove shapes</div>
                    <div>• Draw multiple areas for complex farms</div>
                </div>
            </div>
        </div>
    )
}

export default InteractiveFarmMap
