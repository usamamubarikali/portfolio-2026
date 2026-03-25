import React, { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';
import styles from './Button.module.css';

type BaseProps = {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  className?: string;
  href?: string;
};

// Distinguish between button and anchor props
type ButtonAsButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;
type ButtonAsAnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>;
type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;

export default function Button(props: ButtonProps) {
  const { variant = 'primary', children, className = '', href, ...rest } = props;
  const combinedClassName = `${styles.button} ${styles[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClassName} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClassName} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
