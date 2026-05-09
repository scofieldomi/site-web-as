declare module 'react-simple-maps' {
  import type { ReactNode, MouseEvent } from 'react'

  export interface GeographiesChildrenProps {
    geographies: {
      rsmKey: string
      properties: Record<string, string>
      [key: string]: unknown
    }[]
  }

  export interface GeographyProps {
    geography: GeographiesChildrenProps['geographies'][0]
    style?: {
      default?: React.CSSProperties
      hover?: React.CSSProperties
      pressed?: React.CSSProperties
    }
    onMouseEnter?: (event: MouseEvent<SVGPathElement>) => void
    onMouseLeave?: (event: MouseEvent<SVGPathElement>) => void
    onClick?: (event: MouseEvent<SVGPathElement>) => void
    [key: string]: unknown
  }

  export interface MarkerProps {
    coordinates: [number, number]
    children?: ReactNode
    [key: string]: unknown
  }

  export interface GeographiesProps {
    geography: string | object
    children: (props: GeographiesChildrenProps) => ReactNode
    [key: string]: unknown
  }

  export interface ComposableMapProps {
    projection?: string
    projectionConfig?: {
      scale?: number
      center?: [number, number]
      rotate?: [number, number, number]
    }
    style?: React.CSSProperties
    width?: number
    height?: number
    children?: ReactNode
    [key: string]: unknown
  }

  export interface ZoomableGroupProps {
    zoom?: number
    minZoom?: number
    maxZoom?: number
    center?: [number, number]
    children?: ReactNode
    [key: string]: unknown
  }

  export const ComposableMap: React.ComponentType<ComposableMapProps>
  export const Geographies: React.ComponentType<GeographiesProps>
  export const Geography: React.ComponentType<GeographyProps>
  export const Marker: React.ComponentType<MarkerProps>
  export const ZoomableGroup: React.ComponentType<ZoomableGroupProps>
}
