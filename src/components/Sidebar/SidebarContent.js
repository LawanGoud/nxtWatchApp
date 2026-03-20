import {Link, useLocation} from 'react-router-dom'
import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {MdPlaylistAdd} from 'react-icons/md'
import styled from 'styled-components'

import NxtWatchContext from '../../context/NxtWatchContext'

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  flex: 1;
  padding: 16px 0;
`

const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`

const NavItem = styled.li`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 24px;
  cursor: pointer;
`

const NavText = styled.p`
  font-family: 'Roboto', sans-serif;
  font-size: 15px;
  font-weight: ${({active}) => (active ? '600' : '400')};
  color: ${({isDark, active}) => {
    if (active) return isDark ? '#ffffff' : '#1e293b'
    return isDark ? '#909090' : '#606060'
  }};
  margin: 0;
`

const SocialSection = styled.div`
  padding: 24px;
`

const SocialTitle = styled.p`
  font-family: 'Roboto', sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  margin: 0 0 16px;
`

const SocialIcons = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
`

const SocialImg = styled.img`
  width: 32px;
  height: 32px;
`

const ContactText = styled.p`
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#475569')};
  line-height: 1.6;
  margin: 0;
  font-weight: 500;
`

const getIconColor = (isActive, isDark) => {
  if (isActive) return '#ff0b37'
  return isDark ? '#909090' : '#606060'
}

const NAV_LINKS = [
  {path: '/', label: 'Home', Icon: AiFillHome},
  {path: '/trending', label: 'Trending', Icon: HiFire},
  {path: '/gaming', label: 'Gaming', Icon: SiYoutubegaming},
  {path: '/saved-videos', label: 'Saved videos', Icon: MdPlaylistAdd},
]

const SidebarContent = ({onClose}) => {
  const location = useLocation()

  return (
    <NxtWatchContext.Consumer>
      {({isDarkTheme}) => (
        <Wrapper>
          <NavList>
            {NAV_LINKS.map(({path, label, Icon}) => {
              const isActive = location.pathname === path
              return (
                <NavItem key={path}>
                  <Link
                    to={path}
                    style={{
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      width: '100%',
                    }}
                    onClick={onClose}
                  >
                    <Icon
                      style={{
                        fontSize: 20,
                        color: getIconColor(isActive, isDarkTheme),
                      }}
                    />
                    <NavText isDark={isDarkTheme} active={isActive}>
                      {label}
                    </NavText>
                  </Link>
                </NavItem>
              )
            })}
          </NavList>

          <SocialSection>
            <SocialTitle isDark={isDarkTheme}>CONTACT US</SocialTitle>
            <SocialIcons>
              <SocialImg
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
              />
              <SocialImg
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
              />
              <SocialImg
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linked in logo"
              />
            </SocialIcons>
            <ContactText isDark={isDarkTheme}>
              Enjoy! Now to see your channels and recommendations!
            </ContactText>
          </SocialSection>
        </Wrapper>
      )}
    </NxtWatchContext.Consumer>
  )
}

export default SidebarContent
