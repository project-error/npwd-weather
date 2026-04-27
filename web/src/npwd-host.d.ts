declare module '@npwd/sdk' {
  import type { ComponentType, FC } from 'react';

  export interface WidgetComponentProps {
    size: 'small' | 'medium';
  }

  export interface WidgetDefinition {
    id: string;
    nameKey: string;
    sizes: ('small' | 'medium')[];
    component: FC<WidgetComponentProps>;
  }

  export interface RegisteredApp {
    id: string;
    path: string;
    nameKey: string;
    icon: ComponentType<{ className?: string }>;
    component: FC;
    widgets?: WidgetDefinition[];
  }

  export function registerApp(app: RegisteredApp): void;
  export function useBackHandler(handler?: () => void, enabled?: boolean): void;
  export const AppContainer: FC<{ className?: string; children?: React.ReactNode }>;
  export const transitions: {
    spring: any;
    springBouncy: any;
    smooth: any;
    snappy: any;
    slideView: any;
    [key: string]: any;
  };
  export function fetchNui<T = unknown>(event: string, data?: unknown): Promise<T>;
  export const isBrowserMode: boolean;
  export function createFetchNui(
    resourceName: string,
  ): <T = unknown>(event: string, data?: unknown) => Promise<T>;
}

declare module '@npwd/keyos' {
  import type {
    FC,
    ReactNode,
    HTMLAttributes,
    SVGAttributes,
    ButtonHTMLAttributes,
    InputHTMLAttributes,
    ForwardRefExoticComponent,
    RefAttributes,
  } from 'react';

  export const AppBar: ForwardRefExoticComponent<
    {
      title: string;
      onBack?: () => void;
      backLabel?: string;
      trailing?: ReactNode;
    } & HTMLAttributes<HTMLDivElement> &
      RefAttributes<HTMLDivElement>
  >;

  export const Button: ForwardRefExoticComponent<
    {
      variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';
      size?: 'default' | 'sm' | 'lg' | 'icon';
    } & ButtonHTMLAttributes<HTMLButtonElement> &
      RefAttributes<HTMLButtonElement>
  >;

  export const IconButton: ForwardRefExoticComponent<
    {
      variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost';
      size?: 'default' | 'sm' | 'lg';
    } & ButtonHTMLAttributes<HTMLButtonElement> &
      RefAttributes<HTMLButtonElement>
  >;

  export const Spinner: ForwardRefExoticComponent<
    { size?: 'sm' | 'md' | 'lg' } & SVGAttributes<SVGElement> & RefAttributes<SVGSVGElement>
  >;

  export const EmptyState: ForwardRefExoticComponent<
    {
      icon?: ReactNode;
      title: string;
      description?: string;
      action?: ReactNode;
    } & HTMLAttributes<HTMLDivElement> &
      RefAttributes<HTMLDivElement>
  >;

  export const ErrorState: ForwardRefExoticComponent<
    {
      icon?: ReactNode;
      title: string;
      description?: string;
      retryLabel?: string;
      onRetry?: () => void;
      action?: ReactNode;
    } & HTMLAttributes<HTMLDivElement> &
      RefAttributes<HTMLDivElement>
  >;

  export function cn(...inputs: any[]): string;
}

declare module 'motion/react' {
  export const motion: {
    div: any;
    span: any;
    button: any;
    [key: string]: any;
  };
  export const AnimatePresence: any;
}
