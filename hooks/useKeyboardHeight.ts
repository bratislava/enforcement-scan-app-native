import { useEffect, useState } from 'react'
import { Keyboard, Platform } from 'react-native'

/**
 * Returns the current height of the on-screen keyboard (0 when it's hidden).
 * iOS uses the "will" events so the layout updates together with the keyboard animation,
 * Android only provides the "did" events.
 */
export const useKeyboardHeight = () => {
  const [keyboardHeight, setKeyboardHeight] = useState(0)

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow'
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide'

    const showSubscription = Keyboard.addListener(showEvent, (event) =>
      setKeyboardHeight(event.endCoordinates.height),
    )
    const hideSubscription = Keyboard.addListener(hideEvent, () => setKeyboardHeight(0))

    return () => {
      showSubscription.remove()
      hideSubscription.remove()
    }
  }, [])

  return keyboardHeight
}
