import type {
  StoryContext as StoryContextBase,
  WebRenderer
} from 'storybook/internal/types'
import type {
  AnyWritableSignal,
  WritableSignal,
  Accessor,
  AnyFn
} from 'nanoviews/store'
import type {
  Child,
  LazyChild,
  NonEmptyValue,
  EmptyValue
} from 'nanoviews'

export type { RenderContext } from 'storybook/internal/types'

export type AnyProps = Record<string, any>

export type OrAnyProps<T> = T extends AnyProps ? T : AnyProps

/**
 * An intersection as one flat object type. `& {}` makes editors show the type itself,
 * not the name of the alias.
 */
export type Simplify<T> = { [K in keyof T]: T[K] } & {}

/**
 * The same type with some of its keys optional.
 */
export type SetOptional<T, Keys extends keyof T> = Simplify<
  // Not `Omit`: beside an index signature it loses the known keys
  { [K in keyof T as K extends Keys ? never : K]: T[K] } & { [K in Keys]?: T[K] }
>

export type UniversalProps<T extends AnyProps> = {
  [K in keyof T]: T[K] extends EmptyValue
    ? T[K]
    : T[K] extends AnyWritableSignal
      ? T[K]
      : NonEmptyValue<T[K]> extends AnyFn
        ? T[K]
        // An optional prop may be left out, so its `undefined` stays outside the signal;
        // a required prop that takes `undefined` holds it inside
        : Exclude<T[K], AnyWritableSignal | ({} extends Pick<T, K> ? undefined : never)> extends infer Primitive
          ? Primitive | WritableSignal<Primitive> | Extract<T[K], AnyWritableSignal>
          : never
}

export type SignalProps<T extends AnyProps> = {
  [K in keyof T]: T[K] extends EmptyValue
    ? T[K]
    : T[K] extends AnyWritableSignal
      ? T[K]
      : NonEmptyValue<T[K]> extends AnyFn
        ? T[K]
        // An optional prop may be left out, so its `undefined` stays outside the signal;
        // a required prop that takes `undefined` holds it inside
        : Exclude<T[K], AnyWritableSignal | ({} extends Pick<T, K> ? undefined : never)> extends infer Primitive
          ? WritableSignal<Primitive> | Extract<T[K], AnyWritableSignal>
          : never
}

export type RawProps<T extends AnyProps> = {
  [K in keyof T]: T[K] extends EmptyValue
    ? T[K]
    : T[K] extends infer V
      ? V extends WritableSignal<infer U>
        ? U
        : V
      : never
}

/**
 * The plain args of a component. A prop that takes a value or an accessor, like `Signalish<T>`,
 * takes the value, and a signal prop takes what it holds. A prop that is only a function, like an
 * event handler, stays a function.
 */
export type ComponentArgs<T extends AnyProps> = {
  [K in keyof T]: T[K] extends EmptyValue
    ? T[K]
    : T[K] extends infer V
      ? NonEmptyValue<T[K]> extends AnyFn
        ? V extends WritableSignal<infer U>
          ? U
          : V
        : V extends Accessor<infer U>
          ? U
          : V
      : never
}

export type ComponentType<Props extends AnyProps = AnyProps> = (props: Props) => Child

/**
 * A story's own render: like any Nanoviews component, it gets signals and returns a view.
 */
export type Render<TArgs extends AnyProps> = (
  props: SignalProps<TArgs>,
  context: StoryContextBase<NanoviewsRenderer<TArgs>, SignalProps<TArgs>>
) => Child

export type WithRender<TAnnotations, TArgs extends AnyProps> = Omit<TAnnotations, 'render'> & {
  render?: Render<TArgs>
}

export interface NanoviewsRenderer<Props extends AnyProps | null = null> extends WebRenderer {
  component: ComponentType<Props extends null
    ? this['T'] extends AnyProps ? SignalProps<this['T']> : any
    : SignalProps<OrAnyProps<Props>>>
  storyResult: Child
}

/**
 * The renderer as seen after `applyDecorators`, which defers the whole decorated
 * story into a lazy child, built by the `mount` or the element it goes into.
 */
export interface NanoviewsMountRenderer<Props extends AnyProps | null = null> extends WebRenderer {
  component: ComponentType<Props extends null
    ? this['T'] extends AnyProps ? SignalProps<this['T']> : any
    : SignalProps<OrAnyProps<Props>>>
  storyResult: LazyChild
}

export type StoryContext = StoryContextBase<NanoviewsRenderer>
