import { createContext, useState,useEffect } from "react"
import { getMe } from "./services/auth.api"

// eslint-disable-next-line no-unused-vars
export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getAndSetUser = async () => {
      try {
        const data = await getMe()
        if(data?.user) {
          setUser(data.user)
        }
      } catch(err) {
        setUser(null)
      } finally {
        setLoading(false)   // ← finally mein rakho
      }
    }
    getAndSetUser()
  }, [])
  return (
    <AuthContext.Provider value={{ user, setUser, loading, setLoading }}>
      {children}
    </AuthContext.Provider>
  )
}  