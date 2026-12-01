import { useMemo, useState } from 'react'
import Header from './components/Header'
import AboutMe from './components/AboutMe'
import StatsBar from './components/StatsBar'
import AddProfileForm from './components/AddProfileForm'
import SearchFilter from './components/SearchFilter'
import ProfileList from './components/ProfileList'
import ContactModal from './components/ContactModal'
import Footer from './components/Footer'
import initialProfiles from './data/profiles'

function App() {
  const [profiles, setProfiles] = useState(initialProfiles)
  const [searchQuery, setSearchQuery] = useState('')
  const [availabilityFilter, setAvailabilityFilter] = useState('all')
  const [roleFilter, setRoleFilter] = useState('all')
  const [selectedProfile, setSelectedProfile] = useState(null)

  const roles = useMemo(
    () => Array.from(new Set(profiles.map((p) => p.role))),
    [profiles]
  )

  const filteredProfiles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return profiles.filter((profile) => {
      const isAvailable = profile.isAvailable ?? true
      if (availabilityFilter === 'available' && !isAvailable) return false
      if (roleFilter !== 'all' && profile.role !== roleFilter) return false

      if (!query) return true
      const matchesName = profile.name.toLowerCase().includes(query)
      const matchesRole = profile.role.toLowerCase().includes(query)
      const matchesSkill = (profile.skills || []).some((skill) =>
        skill.toLowerCase().includes(query)
      )
      return matchesName || matchesRole || matchesSkill
    })
  }, [profiles, searchQuery, availabilityFilter, roleFilter])

  const handleContact = (name) => {
    const found = profiles.find((p) => p.name === name)
    if (found) setSelectedProfile(found)
  }

  const handleAddProfile = (newProfile) => {
    setProfiles((prev) => [newProfile, ...prev])
  }

  return (
    <>
      <Header />
      <AboutMe />
      <StatsBar profiles={profiles} />
      <AddProfileForm onAddProfile={handleAddProfile} />
      <SearchFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        availabilityFilter={availabilityFilter}
        onAvailabilityChange={setAvailabilityFilter}
        roleFilter={roleFilter}
        onRoleChange={setRoleFilter}
        roles={roles}
        resultCount={filteredProfiles.length}
      />
      <ProfileList profiles={filteredProfiles} onContact={handleContact} />
      <Footer />
      <ContactModal
        profile={selectedProfile}
        onClose={() => setSelectedProfile(null)}
      />
    </>
  )
}

export default App
