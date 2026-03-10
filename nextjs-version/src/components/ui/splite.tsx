"use client";
'use client'

import { Suspense, lazy } from 'react'
import { useLoading } from '@/contexts/LoadingContext'

const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const { setSplineReady } = useLoading()

  return (
    <Suspense 
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <span className="loader"></span>
        </div>
      }
    >
      <Spline
        scene={scene}
        className={className}
        onLoad={() => setSplineReady(true)}
        onError={() => setSplineReady(true)}
      />
    </Suspense>
  )
}

