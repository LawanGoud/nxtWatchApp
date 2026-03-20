import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import {FiSun, FiMoon, FiLogOut, FiMenu, FiX} from 'react-icons/fi'
import styled from 'styled-components'

import NxtWatchContext from '../../context/NxtWatchContext'
import SidebarContent from '../Sidebar/SidebarContent'

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  height: 64px;
  background-color: ${({isDark}) => (isDark ? '#212121' : '#ffffff')};
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
`

const LogoImg = styled.img`
  height: 32px;
  cursor: pointer;
`

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`

const IconBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${({isDark}) => (isDark ? '#ffffff' : '#212121')};
  display: flex;
  align-items: center;
  padding: 6px;
  font-size: 22px;
  border-radius: 4px;
`

const HamburgerBtn = styled(IconBtn)`
  @media (min-width: 768px) {
    display: none;
  }
`

const ProfileImg = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  @media (max-width: 767px) {
    display: none;
  }
`

const LogoutBtn = styled.button`
  border: 1.5px solid ${({isDark}) => (isDark ? '#ffffff' : '#3b82f6')};
  background: transparent;
  color: ${({isDark}) => (isDark ? '#ffffff' : '#3b82f6')};
  padding: 6px 20px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  font-family: 'Roboto', sans-serif;
  @media (max-width: 767px) {
    display: none;
  }
`

const MobileLogoutBtn = styled(IconBtn)`
  @media (min-width: 768px) {
    display: none;
  }
`

const PopupOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
`

const PopupCard = styled.div`
  background: ${({isDark}) => (isDark ? '#313131' : '#ffffff')};
  border-radius: 12px;
  padding: 36px 40px;
  width: 340px;
  text-align: center;
`

const PopupMsg = styled.p`
  font-family: 'Roboto', sans-serif;
  font-size: 16px;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  margin-bottom: 28px;
`

const PopupBtns = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
`

const CancelBtn = styled.button`
  border: 1.5px solid #94a3b8;
  background: transparent;
  color: #64748b;
  padding: 8px 24px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  font-family: 'Roboto', sans-serif;
`

const ConfirmBtn = styled.button`
  background: #3b82f6;
  color: #ffffff;
  border: none;
  padding: 8px 24px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  font-family: 'Roboto', sans-serif;
`

const MobileMenuBg = styled.div`
  position: fixed;
  inset: 0;
  background: ${({isDark}) => (isDark ? '#212121' : '#ffffff')};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 200;
`

const CloseMenuBtn = styled.button`
  position: absolute;
  top: 20px;
  right: 24px;
  background: none;
  border: none;
  font-size: 26px;
  cursor: pointer;
  color: ${({isDark}) => (isDark ? '#ffffff' : '#212121')};
  display: flex;
  align-items: center;
`

class Header extends Component {
  state = {showMenu: false}

  onConfirmLogout = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  render() {
    const {showMenu} = this.state

    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme, toggleTheme}) => {
          const logoUrl = isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          return (
            <>
              <Nav isDark={isDarkTheme}>
                <Link to="/">
                  <LogoImg src={logoUrl} alt="website logo" />
                </Link>

                <RightSection>
                  <IconBtn
                    isDark={isDarkTheme}
                    onClick={toggleTheme}
                    data-testid="theme"
                    type="button"
                  >
                    {isDarkTheme ? <FiSun /> : <FiMoon />}
                  </IconBtn>

                  <HamburgerBtn
                    isDark={isDarkTheme}
                    type="button"
                    onClick={() => this.setState({showMenu: true})}
                  >
                    <FiMenu />
                  </HamburgerBtn>

                  <ProfileImg
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                    alt="profile"
                  />

                  <Popup
                    modal
                    trigger={
                      <LogoutBtn isDark={isDarkTheme} type="button">
                        Logout
                      </LogoutBtn>
                    }
                    className="popup-content"
                  >
                    {close => (
                      <PopupOverlay>
                        <PopupCard isDark={isDarkTheme}>
                          <PopupMsg isDark={isDarkTheme}>
                            Are you sure, you want to logout?
                          </PopupMsg>
                          <PopupBtns>
                            <CancelBtn type="button" onClick={close}>
                              Cancel
                            </CancelBtn>
                            <ConfirmBtn
                              type="button"
                              onClick={this.onConfirmLogout}
                            >
                              Confirm
                            </ConfirmBtn>
                          </PopupBtns>
                        </PopupCard>
                      </PopupOverlay>
                    )}
                  </Popup>

                  <Popup
                    modal
                    trigger={
                      <MobileLogoutBtn isDark={isDarkTheme} type="button">
                        <FiLogOut />
                      </MobileLogoutBtn>
                    }
                    className="popup-content"
                  >
                    {close => (
                      <PopupOverlay>
                        <PopupCard isDark={isDarkTheme}>
                          <PopupMsg isDark={isDarkTheme}>
                            Are you sure, you want to logout?
                          </PopupMsg>
                          <PopupBtns>
                            <CancelBtn type="button" onClick={close}>
                              Cancel
                            </CancelBtn>
                            <ConfirmBtn
                              type="button"
                              onClick={this.onConfirmLogout}
                            >
                              Confirm
                            </ConfirmBtn>
                          </PopupBtns>
                        </PopupCard>
                      </PopupOverlay>
                    )}
                  </Popup>
                </RightSection>
              </Nav>

              {showMenu && (
                <MobileMenuBg isDark={isDarkTheme}>
                  <CloseMenuBtn
                    isDark={isDarkTheme}
                    type="button"
                    onClick={() => this.setState({showMenu: false})}
                  >
                    <FiX />
                  </CloseMenuBtn>
                  <SidebarContent
                    onClose={() => this.setState({showMenu: false})}
                  />
                </MobileMenuBg>
              )}
            </>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default withRouter(Header)
