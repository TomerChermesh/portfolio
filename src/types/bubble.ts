import React from 'react'
import type { View } from '../App'

export type BubbleConfig = {
  id: string
  icon: React.ReactNode
  label?: string
  onClick?: () => void
  preview?: BubblePreview
}

export type BubblePreview = {
  url: string
  // Static image for sites that refuse to be embedded in an iframe (GitHub, or our own apps that send frame-ancestors 'none')
  image?: string
}

export type BubbleGraphProps = {
  bubbles: BubbleConfig[]
  toChangeCenterIcon: boolean
  initialCenterIcon?: React.ReactNode
  // Shown under the graph on touch screens, e.g. that a first tap previews and a second tap opens
  touchHint?: string
}

export type HomeBubbleGraphProps = {
  onChangeView: (view: View) => void
}