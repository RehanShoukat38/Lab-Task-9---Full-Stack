import styles from './SearchFilter.module.css'

function SearchFilter({
  searchQuery,
  onSearchChange,
  availabilityFilter,
  onAvailabilityChange,
  roleFilter,
  onRoleChange,
  roles,
  resultCount,
}) {
  return (
    <div className={styles.bar}>
      <div className={styles.controls}>
        <input
          type="text"
          className={styles.input}
          placeholder="Search by name or skill..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search developers"
        />

        <select
          className={styles.select}
          value={roleFilter}
          onChange={(e) => onRoleChange(e.target.value)}
          aria-label="Filter by role"
        >
          <option value="all">All Roles</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>

        <div className={styles.toggleGroup} role="group" aria-label="Availability filter">
          <button
            type="button"
            className={`${styles.toggleBtn} ${availabilityFilter === 'all' ? styles.active : ''}`}
            onClick={() => onAvailabilityChange('all')}
          >
            All
          </button>
          <button
            type="button"
            className={`${styles.toggleBtn} ${availabilityFilter === 'available' ? styles.active : ''}`}
            onClick={() => onAvailabilityChange('available')}
          >
            Available
          </button>
        </div>
      </div>

      <p className={styles.count}>
        Showing {resultCount} {resultCount === 1 ? 'developer' : 'developers'}
      </p>
    </div>
  )
}

export default SearchFilter
