// 'use client';

// import * as React from 'react';

// import { cva, type VariantProps } from 'class-variance-authority';

// import { cn } from '@/lib/utils';

// export const textVariants = cva('text-base', {
//   variants: {
//     variant: {
//       default: 'text-foreground',
//       muted: 'text-muted-foreground',
//       subtle: 'text-gray-500',
//       danger: 'text-red-600',
//       success: 'text-green-600',
//       warning: 'text-yellow-600',
//       info: 'text-blue-600',
//     },
//     size: {
//       xs: 'text-xs',
//       sm: 'text-sm',
//       base: 'text-base',
//       lg: 'text-lg',
//       xl: 'text-xl',
//       '2xl': 'text-2xl',
//     },
//     weight: {
//       normal: 'font-normal',
//       medium: 'font-medium',
//       semibold: 'font-semibold',
//       bold: 'font-bold',
//       extrabold: 'font-extrabold',
//     },
//   },
//   defaultVariants: {
//     variant: 'default',
//     size: 'base',
//     weight: 'normal',
//   },
// });

// // ---------- Types ----------
// type AsProp<T extends React.ElementType> = {
//   as?: T;
// };

// type TextOwnProps = VariantProps<typeof textVariants> & {
//   className?: string;
//   children?: React.ReactNode;
// };

// type TextProps<T extends React.ElementType> = React.PropsWithChildren<
//   TextOwnProps & AsProp<T>
// > &
//   Omit<React.ComponentPropsWithoutRef<T>, keyof TextOwnProps | 'as'>;

// // ---------- Component ----------
// const TextComponent = <T extends React.ElementType = 'p'>(
//   { as, className, variant, size, weight, ...props }: TextProps<T>,
//   ref: React.Ref<unknown>,
// ) => {
//   const Component = as || 'p';
//   return (
//     <Component
//       ref={ref}
//       className={cn(textVariants({ variant, size, weight }), className)}
//       {...props}
//     />
//   );
// };

// const TextForwardRefBase = React.forwardRef(TextComponent);
// TextForwardRefBase.displayName = 'Text';

// const TextForwardRef = TextForwardRefBase as <
//   T extends React.ElementType = 'p',
// >(
//   props: TextProps<T> & { ref?: React.Ref<unknown> },
// ) => React.ReactElement | null;

// export { TextForwardRef as Text };
// export default TextForwardRef;





// 'use client';

// import * as React from 'react';

// import { cva, type VariantProps } from 'class-variance-authority';

// import { cn } from '@/lib/utils';

// export const textVariants = cva('text-base', {
//   variants: {
//     variant: {
//       default: 'text-foreground',
//       muted: 'text-muted-foreground',
//       subtle: 'text-gray-500',
//       danger: 'text-red-600',
//       success: 'text-green-600',
//       warning: 'text-yellow-600',
//       info: 'text-blue-600',
//     },
//     size: {
//       xs: 'text-xs',
//       sm: 'text-sm',
//       base: 'text-base',
//       lg: 'text-lg',
//       xl: 'text-xl',
//       '2xl': 'text-2xl',
//     },
//     weight: {
//       normal: 'font-normal',
//       medium: 'font-medium',
//       semibold: 'font-semibold',
//       bold: 'font-bold',
//       extrabold: 'font-extrabold',
//     },
//   },
//   defaultVariants: {
//     variant: 'default',
//     size: 'base',
//     weight: 'normal',
//   },
// });

// interface TextProps extends VariantProps<typeof textVariants> {
//   as?: React.ElementType;
//   className?: string;
//   children?: React.ReactNode;
// }

// const Text = React.forwardRef<HTMLElement, TextProps>(
//   (
//     { as: Component = 'p', className, variant, size, weight, ...props },
//     ref,
//   ) => {
//     return (
//       <Component
//         ref={ref}
//         className={cn(textVariants({ variant, size, weight }), className)}
//         {...props}
//       />
//     );
//   },
// );

// Text.displayName = 'Text';

// export { Text };
// export default Text;
