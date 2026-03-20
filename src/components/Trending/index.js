import {Component} from 'react'
import Cookies from 'js-cookie'
import {HiFire} from 'react-icons/hi'
import {Link} from 'react-router-dom'
import styled from 'styled-components'

import NxtWatchContext from '../../context/NxtWatchContext'
import Header from '../Header'
import Sidebar from '../Sidebar'

const STATUS = {LOADING: 'LOADING', SUCCESS: 'SUCCESS', FAILURE: 'FAILURE'}

const PageLayout = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`

const ContentRow = styled.div`
  display: flex;
  flex: 1;
`

const MainArea = styled.div`
  flex: 1;
  background-color: ${({isDark}) => (isDark ? '#0f0f0f' : '#f9f9f9')};
`

const TrendingContainer = styled.div`
  min-height: 100%;
  background-color: ${({isDark}) => (isDark ? '#0f0f0f' : '#f9f9f9')};
`

const RetryBtn = styled.button`
  background: #4f46e5;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 12px 32px;
  font-family: 'Roboto', sans-serif;
  font-size: 15px;
  cursor: pointer;
`

class Trending extends Component {
  state = {videosList: [], status: STATUS.LOADING}

  componentDidMount() {
    this.fetchTrending()
  }

  fetchTrending = async () => {
    this.setState({status: STATUS.LOADING})
    const token = Cookies.get('jwt_token')
    try {
      const response = await fetch('https://apis.ccbp.in/videos/trending', {
        headers: {Authorization: `Bearer ${token}`},
      })
      if (response.ok) {
        const data = await response.json()
        const videos = data.videos || []
        this.setState({videosList: videos, status: STATUS.SUCCESS})
      } else {
        this.setState({status: STATUS.FAILURE})
      }
    } catch {
      this.setState({status: STATUS.FAILURE})
    }
  }

  render() {
    const {videosList, status} = this.state

    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme}) => (
          <PageLayout>
            <Header />
            <ContentRow>
              <Sidebar />
              <MainArea isDark={isDarkTheme}>
                <TrendingContainer data-testid="trending" isDark={isDarkTheme}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      padding: '24px 32px',
                      backgroundColor: isDarkTheme ? '#181818' : '#f1f5f9',
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: isDarkTheme ? '#0f0f0f' : '#e2e8f0',
                        borderRadius: '50%',
                        width: 52,
                        height: 52,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 28,
                        color: '#ff0b37',
                        flexShrink: 0,
                      }}
                    >
                      <HiFire />
                    </div>
                    <h1
                      style={{
                        fontFamily: 'Roboto, sans-serif',
                        fontSize: 26,
                        fontWeight: 700,
                        color: isDarkTheme ? '#ffffff' : '#1e293b',
                        margin: 0,
                      }}
                    >
                      Trending
                    </h1>
                  </div>

                  {status === STATUS.LOADING && (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        minHeight: '60vh',
                      }}
                    >
                      <div className="loader-container" data-testid="loader">
                        <div style={{width: 50, height: 50}} />
                      </div>
                    </div>
                  )}

                  {status === STATUS.FAILURE && (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '60vh',
                        textAlign: 'center',
                        padding: 24,
                      }}
                    >
                      <img
                        src={
                          isDarkTheme
                            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
                        }
                        alt="failure view"
                        style={{width: 280, marginBottom: 24}}
                      />
                      <h1
                        style={{
                          fontFamily: 'Roboto, sans-serif',
                          fontSize: 22,
                          color: isDarkTheme ? '#ffffff' : '#1e293b',
                          marginBottom: 12,
                        }}
                      >
                        Oops! Something Went Wrong
                      </h1>
                      <p
                        style={{
                          fontFamily: 'Roboto, sans-serif',
                          fontSize: 15,
                          color: isDarkTheme ? '#94a3b8' : '#616e7c',
                          marginBottom: 24,
                        }}
                      >
                        We are having some trouble. Please try again.
                      </p>
                      <RetryBtn onClick={this.fetchTrending}>Retry</RetryBtn>
                    </div>
                  )}

                  {status === STATUS.SUCCESS && (
                    <ul
                      style={{
                        listStyle: 'none',
                        padding: '16px 24px',
                        margin: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 20,
                      }}
                    >
                      {videosList.map(v => (
                        <li key={v.id}>
                          <Link
                            to={`/videos/${v.id}`}
                            style={{textDecoration: 'none'}}
                          >
                            <div style={{display: 'flex', gap: 20}}>
                              <img
                                src={v.thumbnail_url}
                                alt="video thumbnail"
                                style={{
                                  width: 280,
                                  borderRadius: 8,
                                  objectFit: 'cover',
                                  flexShrink: 0,
                                }}
                              />
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  justifyContent: 'center',
                                  gap: 6,
                                }}
                              >
                                <p
                                  style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 16,
                                    fontWeight: 500,
                                    color: isDarkTheme ? '#ffffff' : '#1e293b',
                                    margin: 0,
                                  }}
                                >
                                  {v.title}
                                </p>
                                <p
                                  style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 13,
                                    color: isDarkTheme ? '#94a3b8' : '#616e7c',
                                    margin: 0,
                                  }}
                                >
                                  {v.channel.name}
                                </p>
                                <p
                                  style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 13,
                                    color: isDarkTheme ? '#94a3b8' : '#616e7c',
                                    margin: 0,
                                  }}
                                >
                                  {v.view_count}
                                </p>
                                <p
                                  style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 13,
                                    color: isDarkTheme ? '#94a3b8' : '#616e7c',
                                    margin: 0,
                                  }}
                                >
                                  {v.published_at}
                                </p>
                              </div>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </TrendingContainer>
              </MainArea>
            </ContentRow>
          </PageLayout>
        )}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Trending
