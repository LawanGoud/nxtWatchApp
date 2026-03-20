import {Component} from 'react'
import React from 'react'

class Popup extends Component {
  state = {isOpen: false}

  onOpen = () => this.setState({isOpen: true})

  onClose = () => this.setState({isOpen: false})

  render() {
    const {trigger, children, modal, className} = this.props
    const {isOpen} = this.state

    const triggerWithClick = trigger
      ? React.cloneElement(trigger, {
          onClick: e => {
            if (trigger.props.onClick) trigger.props.onClick(e)
            this.onOpen()
          },
        })
      : null

    return (
      <>
        {triggerWithClick}
        {isOpen && modal && (
          <div className="popup-overlay">
            <div className={`popup-content ${className || ''}`}>
              {typeof children === 'function'
                ? children(this.onClose)
                : children}
            </div>
          </div>
        )}
      </>
    )
  }
}

export default Popup
