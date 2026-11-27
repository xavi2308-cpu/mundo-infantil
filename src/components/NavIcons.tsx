import type { FC } from 'react'

interface NavIconProps {
  active?: boolean
  size?: number
}

// 1. Icono Inicio (Casa)
export const NavHouseIcon: FC<NavIconProps> = ({ active = false, size = 26 }) => {
  if (active) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Techo blanco */}
        <path
          d="M16 3L3 14.5C2.4 15 2.8 16 3.6 16H6V27C6 27.6 6.4 28 7 28H12V20C12 19.4 12.4 19 13 19H19C19.6 19 20 19.4 20 20V28H25C25.6 28 26 27.6 26 27V16H28.4C29.2 16 29.6 15 29 14.5L16 3Z"
          fill="#FFFFFF"
        />
        {/* Puerta con tono cian suave para contraste */}
        <path
          d="M13 21C13 20.4 13.4 20 14 20H18C18.6 20 19 20.4 19 21V28H13V21Z"
          fill="#38bdf8"
        />
      </svg>
    )
  }

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Techo azul */}
      <path
        d="M16 3L3 14.5C2.4 15 2.8 16 3.6 16H6V27C6 27.6 6.4 28 7 28H12V20C12 19.4 12.4 19 13 19H19C19.6 19 20 19.4 20 20V28H25C25.6 28 26 27.6 26 27V16H28.4C29.2 16 29.6 15 29 14.5L16 3Z"
        fill="#0284c7"
      />
      {/* Puerta cian */}
      <path
        d="M13 21C13 20.4 13.4 20 14 20H18C18.6 20 19 20.4 19 21V28H13V21Z"
        fill="#38bdf8"
      />
    </svg>
  )
}

// 2. Icono Juegos (Gamepad Morado)
export const NavGamesIcon: FC<NavIconProps> = ({ active = false, size = 26 }) => {
  if (active) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M26.5 10H5.5C3.6 10 2 11.6 2 13.5L3 22C3.3 24.2 5.1 26 7.3 26C8.7 26 10 25.1 10.6 23.8L12.5 19H19.5L21.4 23.8C22 25.1 23.3 26 24.7 26C26.9 26 28.7 24.2 29 22L30 13.5C3 11.6 28.4 10 26.5 10Z"
          fill="#FFFFFF"
        />
        {/* Botones y D-Pad en azul suave para destacar */}
        <circle cx="8" cy="15" r="1.5" fill="#0284c7" />
        <circle cx="23" cy="14" r="1.2" fill="#0284c7" />
        <circle cx="25" cy="16" r="1.2" fill="#0284c7" />
        <circle cx="21" cy="16" r="1.2" fill="#0284c7" />
        <circle cx="23" cy="18" r="1.2" fill="#0284c7" />
      </svg>
    )
  }

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Cuerpo Gamepad Morado */}
      <path
        d="M26.5 10H5.5C3.6 10 2 11.6 2 13.5L3 22C3.3 24.2 5.1 26 7.3 26C8.7 26 10 25.1 10.6 23.8L12.5 19H19.5L21.4 23.8C22 25.1 23.3 26 24.7 26C26.9 26 28.7 24.2 29 22L30 13.5C3 11.6 28.4 10 26.5 10Z"
        fill="url(#gamepadGrad)"
      />
      {/* D-Pad blanco */}
      <path
        d="M7 14H9V16H7V14ZM6 14.5H10V15.5H6V14.5ZM8 13V17H8V13Z"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Botones de colores */}
      <circle cx="24" cy="13.5" r="1.3" fill="#facc15" />
      <circle cx="26" cy="15.5" r="1.3" fill="#f43f5e" />
      <circle cx="22" cy="15.5" r="1.3" fill="#38bdf8" />
      <circle cx="24" cy="17.5" r="1.3" fill="#4ade80" />
      <defs>
        <linearGradient id="gamepadGrad" x1="16" y1="10" x2="16" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a855f7" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// 3. Icono Mis Logros (Trofeo Dorado)
export const NavTrophyIcon: FC<NavIconProps> = ({ active = false, size = 26 }) => {
  if (active) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M24 6H25C26.7 6 28 7.3 28 9V10C28 12.2 26.2 14 24 14V14.5C24 17.5 21.6 20 18.6 20H17.5V23H20C20.6 23 21 23.4 21 24V26C21 26.6 20.6 27 20 27H12C11.4 27 11 26.6 11 26V24C11 23.4 11.4 23 12 23H14.5V20H13.4C10.4 20 8 17.5 8 14.5V14C5.8 14 4 12.2 4 10V9C4 7.3 5.3 6 7 6H8V6C8 5.4 8.4 5 9 5H23C23.6 5 24 5.4 24 6ZM6 9V10C6 11.1 6.9 12 8 12V8H7C6.4 8 6 8.4 6 9ZM26 9C26 8.4 25.6 8 25 8H24V12C25.1 12 26 11.1 26 10V9Z"
          fill="#FFFFFF"
        />
        {/* Detalle estrella en copa */}
        <polygon points="16,9 17.2,12.5 20.8,12.5 17.9,14.6 19,18 16,16 13,18 14.1,14.6 11.2,12.5 14.8,12.5" fill="#38bdf8" />
      </svg>
    )
  }

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Copa Dorada con Asas */}
      <path
        d="M24 6H25C26.7 6 28 7.3 28 9V10C28 12.2 26.2 14 24 14V14.5C24 17.5 21.6 20 18.6 20H17.5V23H20C20.6 23 21 23.4 21 24V26C21 26.6 20.6 27 20 27H12C11.4 27 11 26.6 11 26V24C11 23.4 11.4 23 12 23H14.5V20H13.4C10.4 20 8 17.5 8 14.5V14C5.8 14 4 12.2 4 10V9C4 7.3 5.3 6 7 6H8V6C8 5.4 8.4 5 9 5H23C23.6 5 24 5.4 24 6ZM6 9V10C6 11.1 6.9 12 8 12V8H7C6.4 8 6 8.4 6 9ZM26 9C26 8.4 25.6 8 25 8H24V12C25.1 12 26 11.1 26 10V9Z"
        fill="url(#trophyGrad)"
      />
      {/* Estrella brillante dentro de la copa */}
      <polygon points="16,8.5 17.2,11.8 20.8,11.8 17.9,13.8 19,17.2 16,15.2 13,17.2 14.1,13.8 11.2,11.8 14.8,11.8" fill="#FFFFFF" />
      <defs>
        <linearGradient id="trophyGrad" x1="16" y1="5" x2="16" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fbbf24" />
          <stop offset="0.7" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#ea580c" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// 4. Icono Mi Progreso (Gráfica de 3 Barras Cian / Turquesa)
export const NavChartIcon: FC<NavIconProps> = ({ active = false, size = 26 }) => {
  if (active) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="16" width="5.5" height="11" rx="2.75" fill="#FFFFFF" />
        <rect x="13.25" y="10" width="5.5" height="17" rx="2.75" fill="#FFFFFF" />
        <rect x="20.5" y="5" width="5.5" height="22" rx="2.75" fill="#FFFFFF" />
      </svg>
    )
  }

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="16" width="5.5" height="11" rx="2.75" fill="url(#barGrad1)" />
      <rect x="13.25" y="10" width="5.5" height="17" rx="2.75" fill="url(#barGrad2)" />
      <rect x="20.5" y="5" width="5.5" height="22" rx="2.75" fill="url(#barGrad3)" />
      <defs>
        <linearGradient id="barGrad1" x1="8.75" y1="16" x2="8.75" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#06b6d4" />
        </linearGradient>
        <linearGradient id="barGrad2" x1="16" y1="10" x2="16" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" />
          <stop offset="1" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="barGrad3" x1="23.25" y1="5" x2="23.25" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60a5fa" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// 5. Icono Configuración (Engranaje Azul con Dientes Redondeados)
export const NavGearIcon: FC<NavIconProps> = ({ active = false, size = 26 }) => {
  if (active) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M13.8 3.5C14.3 2.6 15.3 2 16.3 2H17.7C18.7 2 19.7 2.6 20.2 3.5L20.8 4.7C21.1 5.3 21.7 5.7 22.4 5.8L23.7 6.1C24.7 6.3 25.5 7.1 25.8 8.1L26.3 9.4C26.5 10.1 27 10.6 27.7 10.8L29 11.2C30 11.5 30.7 12.4 30.8 13.5L30.9 14.9C31 15.9 30.5 16.9 29.7 17.5L28.6 18.2C28.1 18.6 27.8 19.2 27.8 19.9L28 21.3C28.1 22.3 27.6 23.3 26.7 23.8L25.5 24.5C24.9 24.8 24.5 25.4 24.4 26.1L24.2 27.5C24.1 28.5 23.3 29.3 22.3 29.6L20.9 30C20.2 30.2 19.6 30.7 19.3 31.4L18.7 32.6C18.2 33.5 17.2 34.1 16.2 34.1H14.8C13.8 34.1 12.8 33.5 12.3 32.6L11.7 31.4C11.4 30.7 10.8 30.3 10.1 30.2L8.8 29.9C7.8 29.7 7 28.9 6.7 27.9L6.2 26.6C6 25.9 5.5 25.4 4.8 25.2L3.5 24.8C2.5 24.5 1.8 23.6 1.7 22.5L1.6 21.1C1.5 20.1 2 19.1 2.8 18.5L3.9 17.8C4.4 17.4 4.7 16.8 4.7 16.1L4.5 14.7C4.4 13.7 4.9 12.7 5.8 12.2L7 11.5C7.6 11.2 8 10.6 8.1 9.9L8.3 8.5C8.4 7.5 9.2 6.7 10.2 6.4L11.6 6C12.3 5.8 12.9 5.3 13.2 4.6L13.8 3.5ZM16 11C13.2 11 11 13.2 11 16C11 18.8 13.2 21 16 21C18.8 21 21 18.8 21 16C21 13.2 18.8 11 16 11Z"
          fill="#FFFFFF"
          transform="scale(0.85) translate(2, 2)"
        />
      </svg>
    )
  }

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.8 3.5C14.3 2.6 15.3 2 16.3 2H17.7C18.7 2 19.7 2.6 20.2 3.5L20.8 4.7C21.1 5.3 21.7 5.7 22.4 5.8L23.7 6.1C24.7 6.3 25.5 7.1 25.8 8.1L26.3 9.4C26.5 10.1 27 10.6 27.7 10.8L29 11.2C30 11.5 30.7 12.4 30.8 13.5L30.9 14.9C31 15.9 30.5 16.9 29.7 17.5L28.6 18.2C28.1 18.6 27.8 19.2 27.8 19.9L28 21.3C28.1 22.3 27.6 23.3 26.7 23.8L25.5 24.5C24.9 24.8 24.5 25.4 24.4 26.1L24.2 27.5C24.1 28.5 23.3 29.3 22.3 29.6L20.9 30C20.2 30.2 19.6 30.7 19.3 31.4L18.7 32.6C18.2 33.5 17.2 34.1 16.2 34.1H14.8C13.8 34.1 12.8 33.5 12.3 32.6L11.7 31.4C11.4 30.7 10.8 30.3 10.1 30.2L8.8 29.9C7.8 29.7 7 28.9 6.7 27.9L6.2 26.6C6 25.9 5.5 25.4 4.8 25.2L3.5 24.8C2.5 24.5 1.8 23.6 1.7 22.5L1.6 21.1C1.5 20.1 2 19.1 2.8 18.5L3.9 17.8C4.4 17.4 4.7 16.8 4.7 16.1L4.5 14.7C4.4 13.7 4.9 12.7 5.8 12.2L7 11.5C7.6 11.2 8 10.6 8.1 9.9L8.3 8.5C8.4 7.5 9.2 6.7 10.2 6.4L11.6 6C12.3 5.8 12.9 5.3 13.2 4.6L13.8 3.5ZM16 11C13.2 11 11 13.2 11 16C11 18.8 13.2 21 16 21C18.8 21 21 18.8 21 16C21 13.2 18.8 11 16 11Z"
        fill="url(#gearGrad)"
        transform="scale(0.85) translate(2, 2)"
      />
      <defs>
        <linearGradient id="gearGrad" x1="16" y1="2" x2="16" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" />
          <stop offset="1" stopColor="#0284c7" />
        </linearGradient>
      </defs>
    </svg>
  )
}
