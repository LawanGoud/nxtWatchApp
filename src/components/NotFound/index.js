import {Link} from 'react-router-dom'
import styled from 'styled-components'
import NxtWatchContext from '../../context/NxtWatchContext'
import Header from '../Header'

const PageLayout = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`

const Container = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 24px;
  background-color: ${({isDark}) => (isDark ? '#0f0f0f' : '#f9f9f9')};
`

const NotFoundImg = styled.img`
  width: 360px;
  margin-bottom: 24px;
  max-width: 90%;
`

const Heading = styled.h1`
  font-family: 'Roboto', sans-serif;
  font-size: 28px;
  font-weight: 700;
  color: ${({isDark}) => (isDark ? '#ffffff' : '#1e293b')};
  margin-bottom: 12px;
`

const SubText = styled.p`
  font-family: 'Roboto', sans-serif;
  font-size: 16px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#616e7c')};
  margin-bottom: 24px;
`

const HomeLink = styled(Link)`
  background: #4f46e5;
  color: #ffffff;
  text-decoration: none;
  border-radius: 6px;
  padding: 12px 32px;
  font-family: 'Roboto', sans-serif;
  font-size: 15px;
`

const NotFound = () => (
  <NxtWatchContext.Consumer>
    {({isDarkTheme}) => (
      <PageLayout>
        <Header />
        <Container isDark={isDarkTheme}>
          <NotFoundImg
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png"
            alt="not found"
          />
          <Heading isDark={isDarkTheme}>Page Not Found</Heading>
          <SubText isDark={isDarkTheme}>
            we are sorry, the page you requested could not be found.
          </SubText>
          <HomeLink to="/">Go to Home</HomeLink>
        </Container>
      </PageLayout>
    )}
  </NxtWatchContext.Consumer>
)

export default NotFound
