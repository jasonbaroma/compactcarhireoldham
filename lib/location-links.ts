import { slugifyLocation } from "@/lib/utils"

export const mainLocationLink = {
  label: "Oldham",
  href: "/",
}

const LOCATION_NAMES = [
  "Chadderton",
  "Royton",
  "Failsworth",
  "Ashton-under-Lyne",
  "Saddleworth",
  "Middleton",
  "Rochdale",
  "Manchester",
] as const

export const nearbyLocationLinks = LOCATION_NAMES.map((label, index) => ({
  index: index + 1,
  label,
  href: `/${slugifyLocation(label)}`,
}))

export function buildLocationLinks(currentLocationLabel?: string) {
  return [mainLocationLink, ...getNearbyLocationLinks(currentLocationLabel)]
}

export function getNearbyLocationLinks(currentLocationLabel?: string) {
  const currentSlug = currentLocationLabel
    ? slugifyLocation(currentLocationLabel)
    : ""

  return nearbyLocationLinks.filter(
    (location) => location.href !== `/${currentSlug}`,
  )
}

export const locationSlugEntries = LOCATION_NAMES.map((label, index) => ({
  index: index + 1,
  label,
  slug: slugifyLocation(label),
}))

