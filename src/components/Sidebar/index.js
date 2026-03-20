import styled from 'styled-components'
import NxtWatchContext from '../../context/NxtWatchContext'
import SidebarContent from './SidebarContent'

const SidebarWrapper = styled.aside`
  width: 240px;
  min-height: calc(100vh - 64px);
  background-color: ${({isDark}) => (isDark ? '#212121' : '#ffffff')};
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 64px;
  align-self: flex-start;
  flex-shrink: 0;

  @media (max-width: 767px) {
    display: none;
  }
`

const Sidebar = () => (
  <NxtWatchContext.Consumer>
    {({isDarkTheme}) => (
      <SidebarWrapper isDark={isDarkTheme}>
        <SidebarContent />
      </SidebarWrapper>
    )}
  </NxtWatchContext.Consumer>
)

export default Sidebar
