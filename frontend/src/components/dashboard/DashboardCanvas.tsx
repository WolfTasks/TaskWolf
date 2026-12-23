import React from 'react'
import ReactGridLayout, { useContainerWidth, type Layout } from 'react-grid-layout'
import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'
import { WidgetData } from '@/hooks/useProjectDashboard'

interface Props {
  widgets: WidgetData[]
  editMode: boolean
  onLayoutChange: (layout: Array<{ widgetId: string; gridX: number; gridY: number; gridW: number; gridH: number }>) => void
  renderWidget: (widget: WidgetData) => React.ReactNode
}

export function DashboardCanvas({ widgets, editMode, onLayoutChange, renderWidget }: Props) {
  const { width, containerRef, mounted } = useContainerWidth()

  const layout: Layout = widgets.map(w => ({
    i: w.id,
    x: w.gridX,
    y: w.gridY,
    w: w.gridW,
    h: w.gridH,
  }))

  const handleLayoutChange = (newLayout: Layout) => {
    const items = newLayout.map(item => ({
      widgetId: item.i,
      gridX: item.x,
      gridY: item.y,
      gridW: item.w,
      gridH: item.h,
    }))
    onLayoutChange(items)
  }

  return (
    <div ref={containerRef}>
      {mounted && (
        <ReactGridLayout
          className="layout"
          width={width}
          layout={layout}
          gridConfig={{ cols: 12, rowHeight: 60 }}
          dragConfig={{ enabled: editMode, handle: '.drag-handle' }}
          resizeConfig={{ enabled: editMode }}
          onLayoutChange={handleLayoutChange}
        >
          {widgets.map(w => (
            <div key={w.id}>
              {renderWidget(w)}
            </div>
          ))}
        </ReactGridLayout>
      )}
    </div>
  )
}
