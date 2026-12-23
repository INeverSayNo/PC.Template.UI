declare module 'mapvgl' {
  export interface GeometryData {
    geometry: {
      type: 'LineString' | 'Point'
      coordinates: number[] | number[][]
    }
    properties?: Record<string, unknown>
  }

  export class View {
    constructor(options: { map: BMapGL.Map })
    addLayer(layer: unknown): void
    removeLayer(layer: unknown): void
    removeAllLayers(): void
    destroy(): void
  }

  export class FlyLineLayer {
    constructor(options?: Record<string, unknown>)
    setData(data: GeometryData[]): void
  }

  export class LineLayer {
    constructor(options?: Record<string, unknown>)
    setData(data: GeometryData[]): void
    clear(): void
  }

  export class PointLayer {
    constructor(options?: Record<string, unknown>)
    setData(data: GeometryData[]): void
  }

  export class TextLayer {
    constructor(options?: Record<string, unknown>)
    setData(data: GeometryData[]): void
  }

  const mapvgl: {
    View: typeof View
    FlyLineLayer: typeof FlyLineLayer
    LineLayer: typeof LineLayer
    PointLayer: typeof PointLayer
    TextLayer: typeof TextLayer
  }
  export default mapvgl
}
