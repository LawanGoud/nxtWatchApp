import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import styled from 'styled-components'
import NxtWatchContext from '../../context/NxtWatchContext'

const PageBg = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${({isDark}) => (isDark ? '#212121' : '#f9f9f9')};
  padding: 16px;
`

const Card = styled.div`
  background-color: ${({isDark}) => (isDark ? '#0f0f0f' : '#ffffff')};
  border-radius: 8px;
  padding: 40px 48px;
  width: 100%;
  max-width: 440px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 576px) {
    padding: 32px 24px;
  }
`

const Logo = styled.img`
  width: 160px;
  margin-bottom: 32px;
`

const FormGroup = styled.div`
  width: 100%;
  margin-bottom: 20px;
`

const Label = styled.label`
  display: block;
  font-family: 'Roboto', sans-serif;
  font-size: 12px;
  font-weight: 600;
  color: ${({isDark}) => (isDark ? '#94a3b8' : '#475569')};
  margin-bottom: 6px;
  letter-spacing: 0.3px;
`

const Input = styled.input`
  width: 100%;
  padding: 10px 14px;
  border-radius: 6px;
  border: 1px solid ${({isDark}) => (isDark ? '#475569' : '#d7dfe9')};
  background-color: ${({isDark}) => (isDark ? '#1e293b' : '#ffffff')};
  color: ${({isDark}) => (isDark ? '#ffffff' : '#1e293b')};
  font-size: 14px;
  font-family: 'Roboto', sans-serif;
  outline: none;
  box-sizing: border-box;

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    border-color: #4f46e5;
  }
`

const ShowPasswordRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  margin-bottom: 12px;
`

const Checkbox = styled.input`
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: #4f46e5;
`

const ShowLabel = styled.label`
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  color: ${({isDark}) => (isDark ? '#e2e8f0' : '#1e293b')};
  cursor: pointer;
`

const LoginBtn = styled.button`
  width: 100%;
  padding: 12px;
  background-color: #4f46e5;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 8px;
  font-family: 'Roboto', sans-serif;
  transition: background-color 0.2s;

  &:hover {
    background-color: #4338ca;
  }
`

const ErrorMsg = styled.p`
  color: #ff0b37;
  font-size: 13px;
  margin: 8px 0 0;
  font-family: 'Roboto', sans-serif;
  align-self: flex-start;
`

class Login extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    errorMsg: '',
    showError: false,
  }

  onSubmit = async () => {
    const {username, password} = this.state
    const {history} = this.props

    const response = await fetch('https://apis.ccbp.in/login', {
      method: 'POST',
      body: JSON.stringify({username, password}),
    })
    const data = await response.json()

    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      history.replace('/')
    } else {
      this.setState({showError: true, errorMsg: data.error_msg})
    }
  }

  onFormSubmit = e => {
    e.preventDefault()
    this.onSubmit()
  }

  render() {
    const {username, password, showPassword, errorMsg, showError} = this.state

    return (
      <NxtWatchContext.Consumer>
        {({isDarkTheme}) => {
          if (Cookies.get('jwt_token')) return <Redirect to="/" />

          const logoUrl = isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          return (
            <PageBg isDark={isDarkTheme}>
              <Card isDark={isDarkTheme}>
                <form onSubmit={this.onFormSubmit}>
                <Logo src={logoUrl} alt="website logo" />

                <FormGroup>
                  <Label htmlFor="username" isDark={isDarkTheme}>
                    USERNAME
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={e => this.setState({username: e.target.value})}
                    isDark={isDarkTheme}
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="password" isDark={isDarkTheme}>
                    PASSWORD
                  </Label>
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={password}
                    onChange={e => this.setState({password: e.target.value})}
                    isDark={isDarkTheme}
                  />
                </FormGroup>

                <ShowPasswordRow>
                  <Checkbox
                    id="showPassword"
                    type="checkbox"
                    checked={showPassword}
                    onChange={() =>
                      this.setState(p => ({showPassword: !p.showPassword}))
                    }
                  />
                  <ShowLabel htmlFor="showPassword" isDark={isDarkTheme}>
                    Show Password
                  </ShowLabel>
                </ShowPasswordRow>

                <LoginBtn type="submit">Login</LoginBtn>

                {showError && <ErrorMsg>*{errorMsg}</ErrorMsg>}
                </form>
              </Card>
            </PageBg>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Login
