/**
 * Calculate the area of a GeoJSON polygon in square meters
 * Uses the shoelace formula for approximate area calculation
 */
export function calculateGeoJSONArea(geoJson: any): number {
    if (!geoJson || !geoJson.features || geoJson.features.length === 0) {
        return 0
    }

    let totalArea = 0

    geoJson.features.forEach((feature: any) => {
        if (feature.geometry.type === 'Polygon') {
            const coords = feature.geometry.coordinates[0]
            totalArea += calculatePolygonArea(coords)
        } else if (feature.geometry.type === 'MultiPolygon') {
            feature.geometry.coordinates.forEach((polygon: any) => {
                const coords = polygon[0]
                totalArea += calculatePolygonArea(coords)
            })
        }
    })

    return Math.abs(totalArea)
}

/**
 * Calculate area of a polygon using the shoelace formula
 * Coordinates should be in [longitude, latitude] format
 */
function calculatePolygonArea(coordinates: [number, number][]): number {
    if (coordinates.length < 3) return 0

    // Convert to projected coordinates (approximate)
    const projectedCoords = coordinates.map(coord => ({
        x: coord[0] * 111320 * Math.cos(coord[1] * Math.PI / 180), // longitude to meters
        y: coord[1] * 110540 // latitude to meters
    }))

    // Shoelace formula
    let area = 0
    const n = projectedCoords.length - 1 // exclude the last point if it's the same as first

    for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        area += projectedCoords[i].x * projectedCoords[j].y
        area -= projectedCoords[j].x * projectedCoords[i].y
    }

    return Math.abs(area) / 2
}

/**
 * Format area in a human-readable format
 */
export function formatArea(areaInSquareMeters: number): string {
    if (areaInSquareMeters < 1000) {
        return `${areaInSquareMeters.toFixed(1)} m²`
    } else if (areaInSquareMeters < 10000) {
        return `${(areaInSquareMeters / 1000).toFixed(2)} km²`
    } else {
        const hectares = areaInSquareMeters / 10000
        if (hectares < 100) {
            return `${hectares.toFixed(2)} hectares`
        } else {
            return `${(areaInSquareMeters / 1000000).toFixed(2)} km²`
        }
    }
}

/**
 * Get the center point of a GeoJSON feature collection
 */
export function getGeoJSONCenter(geoJson: any): [number, number] | null {
    if (!geoJson || !geoJson.features || geoJson.features.length === 0) {
        return null
    }

    let latSum = 0
    let lngSum = 0
    let pointCount = 0

    geoJson.features.forEach((feature: any) => {
        if (feature.geometry.type === 'Polygon') {
            feature.geometry.coordinates[0].forEach((coord: [number, number]) => {
                lngSum += coord[0]
                latSum += coord[1]
                pointCount++
            })
        } else if (feature.geometry.type === 'MultiPolygon') {
            feature.geometry.coordinates.forEach((polygon: any) => {
                polygon[0].forEach((coord: [number, number]) => {
                    lngSum += coord[0]
                    latSum += coord[1]
                    pointCount++
                })
            })
        }
    })

    if (pointCount === 0) return null

    return [latSum / pointCount, lngSum / pointCount]
}