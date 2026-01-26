export interface StateData {
  id: string
  name: string
  capital: string
  abbreviation: string
}

export const northeastStates: StateData[] = [
  { id: "CT", name: "Connecticut", capital: "Hartford", abbreviation: "CT" },
  { id: "DE", name: "Delaware", capital: "Dover", abbreviation: "DE" },
  { id: "ME", name: "Maine", capital: "Augusta", abbreviation: "ME" },
  { id: "MD", name: "Maryland", capital: "Annapolis", abbreviation: "MD" },
  { id: "MA", name: "Massachusetts", capital: "Boston", abbreviation: "MA" },
  { id: "NH", name: "New Hampshire", capital: "Concord", abbreviation: "NH" },
  { id: "NJ", name: "New Jersey", capital: "Trenton", abbreviation: "NJ" },
  { id: "NY", name: "New York", capital: "Albany", abbreviation: "NY" },
  { id: "PA", name: "Pennsylvania", capital: "Harrisburg", abbreviation: "PA" },
  { id: "RI", name: "Rhode Island", capital: "Providence", abbreviation: "RI" },
  { id: "VT", name: "Vermont", capital: "Montpelier", abbreviation: "VT" },
]

export const southeastStates: StateData[] = [
  { id: "AL", name: "Alabama", capital: "Montgomery", abbreviation: "AL" },
  { id: "AR", name: "Arkansas", capital: "Little Rock", abbreviation: "AR" },
<<<<<<< HEAD
  { id: "FL", name: "Florida", capital: "Tallahassee", abbreviation: "FL" },
  { id: "GA", name: "Georgia", capital: "Atlanta", abbreviation: "GA" },
  { id: "KY", name: "Kentucky", capital: "Frankfort", abbreviation: "KY" },
  { id: "LA", name: "Louisiana", capital: "Baton Rouge", abbreviation: "LA" },
  { id: "MS", name: "Mississippi", capital: "Jackson", abbreviation: "MS" },
  { id: "NC", name: "North Carolina", capital: "Raleigh", abbreviation: "NC" },
  { id: "SC", name: "South Carolina", capital: "Columbia", abbreviation: "SC" },
=======
  { id: "GA", name: "Georgia", capital: "Atlanta", abbreviation: "GA" },
  { id: "FL", name: "Florida", capital: "Tallahassee", abbreviation: "FL" },
  { id: "KY", name: "Kentucky", capital: "Frankfort", abbreviation: "KY" },
  { id: "MS", name: "Mississippi", capital: "Jackson", abbreviation: "MS" },
  { id: "NC", name: "North Carolina", capital: "Raleigh", abbreviation: "NC" },
  { id: "SC", name: "South Carolina", capital: "Columbia", abbreviation: "SC" },
  { id: "LA", name: "Louisiana", capital: "Baton Rouge", abbreviation: "LA" },
>>>>>>> 7f05eb05192d5dbec1884939cc81e1327a9875de
  { id: "TN", name: "Tennessee", capital: "Nashville", abbreviation: "TN" },
  { id: "VA", name: "Virginia", capital: "Richmond", abbreviation: "VA" },
  { id: "WV", name: "West Virginia", capital: "Charleston", abbreviation: "WV" },
]

export const getStatesByRegion = (region: string): StateData[] => {
  switch (region) {
    case "northeast":
      return northeastStates
    case "southeast":
      return southeastStates
    default:
      return []
  }
}