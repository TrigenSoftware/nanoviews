export type NativeEvent = Event
export type NativeAnimationEvent = AnimationEvent
export type NativeClipboardEvent = ClipboardEvent
export type NativeCompositionEvent = CompositionEvent
export type NativeDragEvent = DragEvent
export type NativeFocusEvent = FocusEvent
export type NativeKeyboardEvent = KeyboardEvent
export type NativeMouseEvent = MouseEvent
export type NativeTouchEvent = TouchEvent
export type NativePointerEvent = PointerEvent
export type NativeTransitionEvent = TransitionEvent
export type NativeUIEvent = UIEvent
export type NativeWheelEvent = WheelEvent
export type NativeContentVisibilityAutoStateChangeEvent = ContentVisibilityAutoStateChangeEvent
export type NativeFormDataEvent = FormDataEvent
export type NativeInputEvent = InputEvent
export type NativeMediaEncryptedEvent = MediaEncryptedEvent
export type NativePictureInPictureEvent = PictureInPictureEvent
export type NativeSecurityPolicyViolationEvent = SecurityPolicyViolationEvent
export type NativeSubmitEvent = SubmitEvent
export type NativeToggleEvent = ToggleEvent

// Its own, as the DOM types have no `CommandEvent` before TypeScript 6
export interface NativeCommandEvent extends Event {
  readonly command: string
  readonly source: Element | null
}
