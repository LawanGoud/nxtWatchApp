import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import NxtWatchContext from './context/NxtWatchContext'
import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import VideoItemDetails from './components/VideoItemDetails'
import SavedVideos from './components/SavedVideos'
import NotFound from './components/NotFound'

const ProtectedRoute = ({component: RouteComponent, ...rest}) => (
  <Route
    {...rest}
    render={props => {
      const token = Cookies.get('jwt_token')
      if (token) return <RouteComponent {...props} />
      return <Redirect to="/login" />
    }}
  />
)

class App extends Component {
  state = {
    isDarkTheme: false,
    savedVideosList: [],
  }

  toggleTheme = () =>
    this.setState(prev => ({isDarkTheme: !prev.isDarkTheme}))

  addToSavedVideos = video => {
    const {savedVideosList} = this.state
    const exists = savedVideosList.find(v => v.id === video.id)
    if (!exists) {
      this.setState(prev => ({
        savedVideosList: [...prev.savedVideosList, video],
      }))
    }
  }

  removeFromSavedVideos = videoId =>
    this.setState(prev => ({
      savedVideosList: prev.savedVideosList.filter(v => v.id !== videoId),
    }))

  render() {
    const {isDarkTheme, savedVideosList} = this.state

    return (
      <NxtWatchContext.Provider
        value={{
          isDarkTheme,
          savedVideosList,
          toggleTheme: this.toggleTheme,
          addToSavedVideos: this.addToSavedVideos,
          removeFromSavedVideos: this.removeFromSavedVideos,
        }}
      >
        <Switch>
          <Route
            exact
            path="/login"
            render={props =>
              Cookies.get('jwt_token') ? (
                <Redirect to="/" />
              ) : (
                <Login {...props} />
              )
            }
          />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/videos/:id" component={VideoItemDetails} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </NxtWatchContext.Provider>
    )
  }
}

export default App
