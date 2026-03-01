import { useState } from 'react'

export function TwitterFollowCard({ formatUserName, userName, name, isFollowing }) {
    const initial = userName.charAt(0).toUpperCase()
    const localAvatar = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23646cff'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-size='50' fill='white'>${initial}</text></svg>`

    const [following, setFollowing] = useState(isFollowing)

    const text = following ? "Siguiendo" : "Seguir"

    const handleClick = () => { setFollowing(!following) }

    const buttonClassName = following
        ? 'tw-followCard-button is-following'
        : 'tw-followCard-button'

    return (
        <article className='tw-followCard'>
            <header className='tw-followCard-header'>
                <img
                    className='tw-followCard-avatar'
                    alt='El avatar de cdg'
                    src={localAvatar}
                />
                <div className='tw-followCard-info'>
                    <strong>{name}</strong>
                    <span className='tw-followCard-infoUserName'>
                        {formatUserName(userName)}
                    </span>
                </div>
            </header>

            <aside>
                <button className={buttonClassName} onClick={handleClick}>
                    <span className='tw-followCard-text'>{text}</span>
                    <span className='tw-followCard-stopFollow'>Dejar de seguir</span>
                </button>
            </aside>
        </article>
    );
}