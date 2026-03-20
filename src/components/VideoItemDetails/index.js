import {Component} from 'react'
import Cookies from 'js-cookie'

import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {MdPlaylistAdd} from 'react-icons/md'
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
  overflow-y: auto;
  background-color: ${({isDark}) => (isDark ? '#0f0f0f' : '#f9f9f9')};
`

const DetailsContainer = styled.div`
  min-height: 100%;
  background-color: ${({isDark}) => (isDark ? '#0f0f0f' : '#f9f9f9')};
  padding: 24px;
`

const PlayerWrap = styled.div`
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 16px;
  background: #000;
`

const VideoTitle = styled.p`
  font-family: 'Roboto', sans-serif;
  font-size: 18px;
  font-weight: 500;
  color: ${({isDark}) => (isDark ? '#ffffff' : '#1e293b')};
  margin: 0 0 12px;
  line-height: 1.5;
`

const MetaRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${({isDark}) => (isDark ? '#383838' : '#e2e8f0')};
  margin-bottom: 20px;
`

const ViewText = styled.p`
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#616e7c')};
`

const ActionBtns = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
`

const ActionBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  font-family: 'Roboto', sans-serif;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  color: ${({isActive}) => (isActive ? '#2563eb' : '#64748b')};
  padding: 4px;
  transition: color 0.15s;
`

const ChannelRow = styled.div`
  display: flex;
  gap: 16px;
  align-items: flex-start;
  margin-bottom: 16px;
`

const ChannelImg = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  flex-shrink: 0;
`

const ChannelName = styled.p`
  font-family: 'Roboto', sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: ${({isDark}) => (isDark ? '#ffffff' : '#1e293b')};
  margin: 0 0 4px;
`

const Subs = styled.p`
  font-family: 'Roboto', sans-serif;
  font-size: 13px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#616e7c')};
  margin: 0;
`

const Description = styled.p`
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  color: ${({isDark}) => (isDark ? '#cbd5e1' : '#475569')};
  line-height: 1.7;
  margin-top: 12px;
`

const CenterBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;
  padding: 24px;
`

const StateImg = styled.img`
  width: 280px;
  margin-bottom: 24px;
`

const StateHeading = styled.h1`
  font-family: 'Roboto', sans-serif;
  font-size: 22px;
  color: ${({isDark}) => (isDark ? '#ffffff' : '#1e293b')};
  margin-bottom: 12px;
`

const StateText = styled.p`
  font-family: 'Roboto', sans-serif;
  font-size: 15px;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#616e7c')};
  margin-bottom: 24px;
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

class VideoItemDetails extends Component {
  state = {
    videoDetails: null,
    status: STATUS.LOADING,
    isLiked: false,
    isDisliked: false,
  }

  componentDidMount() {
    this.fetchVideoDetails()
  }

  fetchVideoDetails = async () => {
    this.setState({status: STATUS.LOADING})
    const {match} = this.props
    const {id} = match.params
    const token = Cookies.get('jwt_token')

    try {
      const response = await fetch(`https://apis.ccbp.in/videos/${id}`, {
        headers: {Authorization: `Bearer ${token}`},
      })
      const data = await response.json()

      if (response.ok) {
        const v = data.video_details
        this.setState({
          videoDetails: v,
          status: STATUS.SUCCESS,
        })
      } else {
        this.setState({status: STATUS.FAILURE})
      }
    } catch {
      this.setState({status: STATUS.FAILURE})
    }
  }

  onClickLike = () =>
    this.setState(p => ({isLiked: !p.isLiked, isDisliked: false}))

  onClickDislike = () =>
    this.setState(p => ({isDisliked: !p.isDisliked, isLiked: false}))

  render() {
    const {videoDetails, status, isLiked, isDisliked} = this.state

    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme, savedVideosList, addToSavedVideos, removeFromSavedVideos}) => {
          const isSaved =
            videoDetails !== null &&
            savedVideosList.some(v => v.id === videoDetails.id)

          const onClickSave = () => {
            if (isSaved) {
              removeFromSavedVideos(videoDetails.id)
            } else {
              addToSavedVideos(videoDetails)
            }
          }

          return (
            <PageLayout>
              <Header />
              <ContentRow>
                <Sidebar />
                <MainArea isDark={isDarkTheme}>
                  <DetailsContainer
                    data-testid="videoItemDetails"
                    isDark={isDarkTheme}
                  >
                    {status === STATUS.LOADING && (
                      <CenterBox>
                        <div
                          className="loader-container"
                          data-testid="loader"
                        >
                          <div style={{width: 50, height: 50}} />
                        </div>
                      </CenterBox>
                    )}

                    {status === STATUS.FAILURE && (
                      <CenterBox>
                        <StateImg
                          src={
                            isDarkTheme
                              ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                              : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
                          }
                          alt="failure view"
                        />
                        <StateHeading isDark={isDarkTheme}>
                          Oops! Something Went Wrong
                        </StateHeading>
                        <StateText isDark={isDarkTheme}>
                          We are having some trouble. Please try again.
                        </StateText>
                        <RetryBtn onClick={this.fetchVideoDetails}>
                          Retry
                        </RetryBtn>
                      </CenterBox>
                    )}

                    {status === STATUS.SUCCESS && videoDetails && (
                      <>
                        <PlayerWrap>
                          <iframe
                            src={`https://www.youtube.com/embed/${videoDetails.video_url.split('v=')[1]}`}
                            title={videoDetails.title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            width="100%"
                            height="100%"
                          />
                        </PlayerWrap>

                        <VideoTitle isDark={isDarkTheme}>
                          {videoDetails.title}
                        </VideoTitle>

                        <MetaRow isDark={isDarkTheme}>
                          <div>
                            <ViewText isDark={isDarkTheme}>
                              {videoDetails.view_count}
                            </ViewText>
                            <ViewText isDark={isDarkTheme}>
                              {videoDetails.published_at}
                            </ViewText>
                          </div>
                          <ActionBtns>
                            <ActionBtn
                              isActive={isLiked}
                              onClick={this.onClickLike}
                            >
                              <AiOutlineLike size={20} /> Like
                            </ActionBtn>
                            <ActionBtn
                              isActive={isDisliked}
                              onClick={this.onClickDislike}
                            >
                              <AiOutlineDislike size={20} /> Dislike
                            </ActionBtn>
                            <ActionBtn
                              isActive={isSaved}
                              onClick={onClickSave}
                            >
                              <MdPlaylistAdd size={20} />
                              {isSaved ? 'Saved' : 'Save'}
                            </ActionBtn>
                          </ActionBtns>
                        </MetaRow>

                        <ChannelRow>
                          <ChannelImg
                            src={videoDetails.channel.profile_image_url}
                            alt="channel logo"
                          />
                          <div>
                            <ChannelName isDark={isDarkTheme}>
                              {videoDetails.channel.name}
                            </ChannelName>
                            <Subs isDark={isDarkTheme}>
                              {videoDetails.channel.subscriber_count} subscribers
                            </Subs>
                            <Description isDark={isDarkTheme}>
                              {videoDetails.description}
                            </Description>
                          </div>
                        </ChannelRow>
                      </>
                    )}
                  </DetailsContainer>
                </MainArea>
              </ContentRow>
            </PageLayout>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default VideoItemDetails
