import type { Block } from '../types'

/** Role catalogue used by the smart filter on the Roles and Industries hubs (EN). "On request" roles link to booking. */
export const ROLE_FILTER_EN: Extract<Block, { type: 'filtercards' }>['items'] = [
  { title: 'Registered nurses', text: 'B2 tested, clinical scenario, recognition handled.', tag: 'Healthcare', to: 'role-nurses', icon: 'nurse' },
  { title: 'Care assistants', text: 'Practical care assessment, local rules checked.', tag: 'Healthcare', to: 'role-care-assistants', icon: 'care' },
  { title: 'Specialist nurses', text: 'ICU, operating theatre, paediatrics. On request.', tag: 'Healthcare', to: 'book', icon: 'healthcare' },
  { title: 'Chefs & cooks', text: 'Recorded cooking test assessed by a chef.', tag: 'Hospitality', to: 'role-chefs', icon: 'chef' },
  { title: 'Kitchen assistants', text: 'Prep, dishwashing and kitchen support. On request.', tag: 'Hospitality', to: 'book', icon: 'hospitality' },
  { title: 'Truck drivers (CE)', text: 'Driving assessment, licence conversion, Code 95.', tag: 'Logistics', to: 'role-truck-drivers', icon: 'truck' },
  { title: 'Bus drivers (D)', text: 'For public and private operators. On request.', tag: 'Logistics', to: 'book', icon: 'logistics' },
  { title: 'Warehouse & forklift', text: 'Operatives with safety training. On request.', tag: 'Logistics', to: 'book', icon: 'logistics' },
  { title: 'Electricians', text: 'Trade test, local authorisation planned.', tag: 'Skilled trades', to: 'role-electricians', icon: 'electric' },
  { title: 'Welders', text: 'Welding test, ISO 9606 certificates checked.', tag: 'Skilled trades', to: 'role-welders', icon: 'weld' },
  { title: 'CNC & mechatronics', text: 'Industrial mechanics and technicians. On request.', tag: 'Skilled trades', to: 'book', icon: 'trades' },
]

export const MARKETS = {
  en: ['Germany', 'Austria', 'Switzerland', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Estonia', 'Latvia', 'Lithuania'],
  de: ['Deutschland', 'Österreich', 'Schweiz', 'Schweden', 'Norwegen', 'Dänemark', 'Finnland', 'Estland', 'Lettland', 'Litauen'],
  sv: ['Tyskland', 'Österrike', 'Schweiz', 'Sverige', 'Norge', 'Danmark', 'Finland', 'Estland', 'Lettland', 'Litauen'],
}
