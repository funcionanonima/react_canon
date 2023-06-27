import './App.css'

import { TwitterFollowCard } from './TwitterFollowCard.jsx'

function App() {

  const formatUserName = (userName) => `@${userName}`
  return (
    <section className="App">
      <TwitterFollowCard formatUserName={formatUserName} isFollowing={true} userName='CDG' name='cdg' />
      <TwitterFollowCard formatUserName={formatUserName} isFollowing={true} userName='IG' name='Ismael Gaviria' />
      <TwitterFollowCard formatUserName={formatUserName} userName='VG' name='Victoria Gaviria' />
      <TwitterFollowCard formatUserName={formatUserName} isFollowing={false} userName='DO' name='Dayhanna Alberta' />
    </section>
  )
}

export default App
