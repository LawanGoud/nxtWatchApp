import {Link} from 'react-router-dom'
import {MdPlaylistAdd} from 'react-icons/md'
import styled from 'styled-components'

import NxtWatchContext from '../../context/NxtWatchContext'
import Header from '../Header'
import Sidebar from '../Sidebar'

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

const SavedContainer = styled.div`
  min-height: 100%;
  background-color: ${({isDark}) => (isDark ? '#0f0f0f' : '#f9f9f9')};
`

const SavedVideos = () => (
  <NxtWatchContext.Consumer>
    {({isDarkTheme, savedVideosList}) => (
      <PageLayout>
        <Header />
        <ContentRow>
          <Sidebar />
          <MainArea isDark={isDarkTheme}>
            <SavedContainer data-testid="savedVideos" isDark={isDarkTheme}>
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
                  <MdPlaylistAdd />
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
                  Saved Videos
                </h1>
              </div>

              {savedVideosList.length === 0 ? (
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
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    alt="no saved videos"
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
                    No saved videos found
                  </h1>
                  <p
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: 15,
                      color: isDarkTheme ? '#94a3b8' : '#616e7c',
                      margin: 0,
                    }}
                  >Save your videos by clicking a button</p>
                </div>
              ) : (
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
                  {savedVideosList.map(v => (
                    <li key={v.id}>
                      <Link
                        to={`/videos/${v.id}`}
                        style={{textDecoration: 'none', display: 'flex', gap: 20}}
                      >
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
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </SavedContainer>
          </MainArea>
        </ContentRow>
      </PageLayout>
    )}
  </NxtWatchContext.Consumer>
)

export default SavedVideos
