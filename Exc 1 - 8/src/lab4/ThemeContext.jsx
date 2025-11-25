import { createContext, useContext, useMemo, useState } from 'react'

export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
})

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () =>
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light')),
    }),
    [theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}

export function ThemeConsumerDemo() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className={`theme-demo theme-${theme}`}>
      <p>Chủ đề: {theme}</p>
      <button type="button" onClick={toggleTheme}>
        Đổi chủ đề
      </button>
    </div>
  )
}
