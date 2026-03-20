import {Component} from 'react'
import Cookies from 'js-cookie'
import {AiOutlineSearch, AiOutlineClose} from 'react-icons/ai'
import {Link} from 'react-router-dom'
import styled from 'styled-components'

import NxtWatchContext from '../../context/NxtWatchContext'
import Header from '../Header'
import Sidebar from '../Sidebar'

const STATUS = {
  INITIAL: 'INITIAL',
  LOADING: 'LOADING',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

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
  background-color: ${({isDark}) => (isDark ? '#181818' : '#f9f9f9')};
`

const HomeContainer = styled.div`
  min-height: 100%;
  background-color: ${({isDark}) => (isDark ? '#181818' : '#f9f9f9')};
`

const Banner = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  background-position: center;
  padding: 32px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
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

class Home extends Component {
  state = {
    videosList: [],
    searchInput: '',
    status: STATUS.LOADING,
    showBanner: true,
  }

  componentDidMount() {
    this.fetchVideos()
  }

  fetchVideos = async () => {
    this.setState({status: STATUS.LOADING})
    const {searchInput} = this.state
    const token = Cookies.get('jwt_token')

    try {
      const response = await fetch(
        `https://apis.ccbp.in/videos/all?search=${searchInput}`,
        {headers: {Authorization: `Bearer ${token}`}},
      )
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
    const {videosList, searchInput, status, showBanner} = this.state

    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme}) => (
          <PageLayout>
            <Header />
            <ContentRow>
              <Sidebar />
              <MainArea isDark={isDarkTheme}>
                <HomeContainer data-testid="home" isDark={isDarkTheme}>
                  {showBanner && (
                    <Banner data-testid="banner">
                      <div>
                        <img
                          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                          alt="nxt watch logo"
                          style={{width: 140, display: 'block', marginBottom: 16}}
                        />
                        <p
                          style={{
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: 18,
                            color: '#231f20',
                            margin: '0 0 20px',
                            maxWidth: 360,
                          }}
                        >
                          Buy Nxt Watch Premium prepaid plans with UPI
                        </p>
                        <button
                          type="button"
                          style={{
                            border: '2px solid #231f20',
                            color: '#231f20',
                            background: 'transparent',
                            borderRadius: 4,
                            padding: '10px 24px',
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: 15,
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          GET IT NOW
                        </button>
                      </div>
                      <button
                        type="button"
                        data-testid="close"
                        onClick={() => this.setState({showBanner: false})}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: 22,
                          color: '#231f20',
                          padding: 4,
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <AiOutlineClose />
                      </button>
                    </Banner>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      margin: '24px 24px 16px',
                      maxWidth: 600,
                    }}
                  >
                    <input
                      type="search"
                      placeholder="Search"
                      value={searchInput}
                      onChange={e =>
                        this.setState({searchInput: e.target.value})
                      }
                      onKeyPress={e =>
                        e.key === 'Enter' && this.fetchVideos()
                      }
                      style={{
                        flex: 1,
                        padding: '10px 16px',
                        border: `1px solid ${isDarkTheme ? '#383838' : '#d7dfe9'}`,
                        borderRight: 'none',
                        background: isDarkTheme ? '#181818' : '#ffffff',
                        color: isDarkTheme ? '#ffffff' : '#1e293b',
                        fontFamily: 'Roboto, sans-serif',
                        fontSize: 15,
                        outline: 'none',
                        borderRadius: '4px 0 0 4px',
                      }}
                    />
                    <button
                      type="button"
                      data-testid="searchButton"
                      onClick={this.fetchVideos}
                      style={{
                        padding: '10px 20px',
                        border: `1px solid ${isDarkTheme ? '#383838' : '#d7dfe9'}`,
                        background: isDarkTheme ? '#383838' : '#f1f5f9',
                        color: isDarkTheme ? '#ffffff' : '#475569',
                        cursor: 'pointer',
                        fontSize: 18,
                        display: 'flex',
                        alignItems: 'center',
                        borderRadius: '0 4px 4px 0',
                      }}
                    >
                      <AiOutlineSearch />
                    </button>
                  </div>

                  {status === STATUS.LOADING && (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        minHeight: '50vh',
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
                        minHeight: '50vh',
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
                        We are having some trouble to complete your request.
                        Please try again.
                      </p>
                      <RetryBtn onClick={this.fetchVideos}>Retry</RetryBtn>
                    </div>
                  )}

                  {status === STATUS.SUCCESS && videosList.length === 0 && (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '50vh',
                        textAlign: 'center',
                        padding: 24,
                      }}
                    >
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                        alt="no videos"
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
                        No Search results found
                      </h1>
                      <p
                        style={{
                          fontFamily: 'Roboto, sans-serif',
                          fontSize: 15,
                          color: isDarkTheme ? '#94a3b8' : '#616e7c',
                          marginBottom: 24,
                        }}
                      >
                        Try different key words or remove search filter
                      </p>
                      <RetryBtn onClick={this.fetchVideos}>Retry</RetryBtn>
                    </div>
                  )}

                  {status === STATUS.SUCCESS && videosList.length > 0 && (
                    <ul
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 20,
                        padding: '16px 24px',
                        listStyle: 'none',
                        margin: 0,
                      }}
                    >
                      {videosList.map(video => (
                        <li
                          key={video.id}
                          style={{
                            width: 'calc(33.33% - 14px)',
                          }}
                        >
                          <Link
                            to={`/videos/${video.id}`}
                            style={{textDecoration: 'none'}}
                          >
                            <img
                              src={video.thumbnail_url}
                              alt="video thumbnail"
                              style={{
                                width: '100%',
                                borderRadius: 8,
                                marginBottom: 12,
                                display: 'block',
                              }}
                            />
                            <div style={{display: 'flex', gap: 12}}>
                              <img
                                src={video.channel.profile_image_url}
                                alt="channel logo"
                                style={{
                                  width: 40,
                                  height: 40,
                                  borderRadius: '50%',
                                  flexShrink: 0,
                                }}
                              />
                              <div>
                                <p
                                  style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 14,
                                    fontWeight: 500,
                                    color: isDarkTheme ? '#ffffff' : '#1e293b',
                                    margin: '0 0 4px',
                                  }}
                                >
                                  {video.title}
                                </p>
                                <p
                                  style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 13,
                                    color: isDarkTheme ? '#94a3b8' : '#616e7c',
                                    margin: '0 0 2px',
                                  }}
                                >
                                  {video.channel.name}
                                </p>
                                <p
                                  style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 13,
                                    color: isDarkTheme ? '#94a3b8' : '#616e7c',
                                    margin: '0 0 2px',
                                  }}
                                >
                                  {video.view_count}
                                </p>
                                <p
                                  style={{
                                    fontFamily: 'Roboto, sans-serif',
                                    fontSize: 13,
                                    color: isDarkTheme ? '#94a3b8' : '#616e7c',
                                    margin: 0,
                                  }}
                                >
                                  {video.published_at}
                                </p>
                              </div>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </HomeContainer>
              </MainArea>
            </ContentRow>
          </PageLayout>
        )}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Home
