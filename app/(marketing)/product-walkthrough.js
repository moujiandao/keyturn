'use client'

import { useEffect, useRef } from 'react'
import { setupWalkthrough } from '@/lib/marketing/walkthrough.mjs'
import styles from './walkthrough.module.css'

export default function ProductWalkthrough({ board = false, label }) {
  const ref = useRef(null)

  useEffect(() => setupWalkthrough(ref.current, board, window), [board])

  return (
    <video ref={ref} className={board ? `${styles.preview} ${styles.board}` : styles.preview} muted playsInline loop disablePictureInPicture disableRemotePlayback
      aria-label={label} />
  )
}
